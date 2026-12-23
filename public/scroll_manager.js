// ==========================================
// === קובץ scroll_manager.js ===
// שמירה ושחזור גלילה (Scroll Position) בכל הדפים ב-UV Website
// ==========================================

(function () {
    if (window.__uvScrollManagerInit) return;
    window.__uvScrollManagerInit = true;

    // אם תרצה שהמיקום יישמר גם אחרי סגירת הדפדפן, החלף sessionStorage ב-localStorage
    const STORAGE = window.sessionStorage;
    const STORAGE_KEY = 'uv_scroll_positions_v1';

    let scrollMap = loadMap();
    let lastObservedView = null;
    let lockedView = null;
    let lockedUntil = 0;
    let pendingAutoRestoreTimer = null;
    let activeRestoreCleanup = null;
    let isRestoring = false;
    let saveDebounceTimer = null;

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    function loadMap() {
        try {
            const raw = STORAGE.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    function persistMap() {
        try {
            STORAGE.setItem(STORAGE_KEY, JSON.stringify(scrollMap));
        } catch (e) {
            // התעלמות משגיאות מכסה או חסימת אחסון בדפדפן
        }
    }

    function getViewKey() {
        try {
            if (typeof currentView !== 'undefined' && currentView) {
                return String(currentView);
            }
        } catch (e) {}
        return 'home';
    }

    function isElementScrollable(el) {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        return (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2;
    }

    function getScrollContainer() {
        const mainEl = document.querySelector('main');
        if (isElementScrollable(mainEl)) return mainEl;
        const contentEl = document.getElementById('content-area');
        if (isElementScrollable(contentEl)) return contentEl;
        return window;
    }

    function getScrollTop(target) {
        if (!target || target === window) {
            return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
        }
        return target.scrollTop || 0;
    }

    function getMaxScrollTop(target) {
        if (!target || target === window) {
            const docHeight = Math.max(
                document.documentElement.scrollHeight,
                document.body.scrollHeight
            );
            return Math.max(0, docHeight - window.innerHeight);
        }
        return Math.max(0, target.scrollHeight - target.clientHeight);
    }

    function setScrollTop(target, y) {
        const safeY = Math.max(0, Math.round(y));
        if (!target || target === window) {
            window.scrollTo({ top: safeY, left: 0, behavior: 'auto' });
        } else {
            target.scrollTop = safeY;
        }
    }

    function hasPendingImages() {
        const imgs = document.querySelectorAll('#content-area img, #pointsDisplay img');
        for (let i = 0; i < imgs.length; i++) {
            if (!imgs[i].complete) return true;
        }
        return false;
    }

    function cancelActiveRestore() {
        if (activeRestoreCleanup) {
            activeRestoreCleanup();
            activeRestoreCleanup = null;
        }
        isRestoring = false;
    }

    function saveScrollNow(force) {
        const viewKey = getViewKey();
        const now = Date.now();

        if (!force && (isRestoring || (now < lockedUntil && viewKey === lockedView))) {
            return;
        }

        const container = getScrollContainer();
        const y = Math.round(getScrollTop(container));
        const maxScroll = getMaxScrollTop(container);

        // הגנה מפני דריסה ל-0 בזמן ניקוי DOM רגעי
        if (!force && y === 0 && maxScroll < 50 && (scrollMap[viewKey] || 0) > 150) {
            return;
        }

        scrollMap[viewKey] = Math.max(0, y);
        persistMap();
    }

    function saveCurrentScroll(force) {
        const prevView = getViewKey();
        if (isRestoring) {
            cancelActiveRestore();
        } else if (!force && Date.now() < lockedUntil && prevView === lockedView) {
            return;
        } else {
            saveScrollNow(force);
        }

        lockedView = prevView;
        lockedUntil = Date.now() + 280;

        // גיבוי לפונקציות ישנות שקוראות ל-saveCurrentScroll() אבל מסתיימות ב-window.scrollTo(0, 0)
        if (pendingAutoRestoreTimer) clearTimeout(pendingAutoRestoreTimer);
        pendingAutoRestoreTimer = setTimeout(function () {
            pendingAutoRestoreTimer = null;
            const newView = getViewKey();
            if (newView !== prevView) {
                lastObservedView = newView;
                restoreCurrentScroll(newView);
            }
        }, 70);
    }

    function restoreCurrentScroll(explicitViewKey) {
        if (pendingAutoRestoreTimer) {
            clearTimeout(pendingAutoRestoreTimer);
            pendingAutoRestoreTimer = null;
        }
        cancelActiveRestore();

        const viewKey = explicitViewKey || getViewKey();
        lastObservedView = viewKey;
        const targetY = Number(scrollMap[viewKey]) || 0;

        if (targetY <= 0) {
            setScrollTop(getScrollContainer(), 0);
            return;
        }

        isRestoring = true;
        const timers = [];
        let cleaned = false;

        const finish = function () {
            if (cleaned) return;
            cleaned = true;
            timers.forEach(t => clearTimeout(t));
            document.removeEventListener('load', onMediaLoad, true);
            window.removeEventListener('wheel', onUserScroll, true);
            window.removeEventListener('touchmove', onUserScroll, true);
            window.removeEventListener('keydown', onUserKey, true);
            isRestoring = false;
            activeRestoreCleanup = null;
        };

        const apply = function () {
            if (cleaned) return;
            const container = getScrollContainer();
            setScrollTop(container, targetY);
            const currentY = getScrollTop(container);
            const maxY = getMaxScrollTop(container);
            if (Math.abs(currentY - targetY) <= 5 && maxY >= targetY - 5 && !hasPendingImages()) {
                finish();
            }
        };

        const onMediaLoad = function (e) {
            if (e.target && e.target.tagName === 'IMG') {
                apply();
            }
        };

        const onUserScroll = function () {
            finish();
        };

        const onUserKey = function (e) {
            if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
                finish();
            }
        };

        activeRestoreCleanup = finish;
        document.addEventListener('load', onMediaLoad, true);
        window.addEventListener('wheel', onUserScroll, { passive: true, capture: true });
        window.addEventListener('touchmove', onUserScroll, { passive: true, capture: true });
        window.addEventListener('keydown', onUserKey, true);

        requestAnimationFrame(apply);
        [60, 180, 400, 800, 1400].forEach(ms => {
            timers.push(setTimeout(apply, ms));
        });
        timers.push(setTimeout(finish, 2200));
    }

    function forceScrollTop() {
        cancelActiveRestore();
        const viewKey = getViewKey();
        scrollMap[viewKey] = 0;
        persistMap();
        setScrollTop(getScrollContainer(), 0);
    }

    function resetViewScroll(viewKey) {
        const key = viewKey || getViewKey();
        delete scrollMap[key];
        persistMap();
    }

    function clearAllSavedScrolls() {
        scrollMap = {};
        persistMap();
    }

    // שמירה שוטפת תוך כדי גלילה (ב-window או בקונטיינר פנימי)
    document.addEventListener('scroll', function () {
        if (isRestoring) return;
        const viewKey = getViewKey();
        if (Date.now() < lockedUntil && viewKey === lockedView) return;

        if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
        saveDebounceTimer = setTimeout(function () {
            saveScrollNow(false);
        }, 120);
    }, { passive: true, capture: true });

    // לכידת המיקום רגע לפני לחיצה על ניווט / כרטיסייה / כפתור חזרה (גם לדפים שלא קוראים ל-saveCurrentScroll)
    document.addEventListener('click', function (e) {
        const interactive = e.target.closest('.menu-item, .topic-card, button, a, [onclick]');
        if (!interactive) return;

        if (isRestoring) {
            cancelActiveRestore();
        } else if (!(Date.now() < lockedUntil && getViewKey() === lockedView)) {
            saveScrollNow(true);
        }

        const clickPrevView = getViewKey();
        lockedView = clickPrevView;
        lockedUntil = Date.now() + 250;

        if (pendingAutoRestoreTimer) clearTimeout(pendingAutoRestoreTimer);
        pendingAutoRestoreTimer = setTimeout(function () {
            pendingAutoRestoreTimer = null;
            const nowView = getViewKey();
            if (nowView !== clickPrevView) {
                lastObservedView = nowView;
                restoreCurrentScroll(nowView);
            }
        }, 90);
    }, true);

    // שמירה לפני רענון או סגירת טאב
    window.addEventListener('pagehide', function () {
        saveScrollNow(true);
    });

    // זיהוי החלפת דף אוטומטית דרך שינויים ב-DOM
    function initObserver() {
        lastObservedView = getViewKey();
        const targets = [
            document.getElementById('content-area'),
            document.getElementById('pointsDisplay'),
            document.getElementById('welcome-view')
        ].filter(Boolean);

        if (!targets.length) return;

        const observer = new MutationObserver(function () {
            const nowView = getViewKey();
            if (nowView !== lastObservedView) {
                lastObservedView = nowView;
                if (pendingAutoRestoreTimer) clearTimeout(pendingAutoRestoreTimer);
                pendingAutoRestoreTimer = setTimeout(function () {
                    pendingAutoRestoreTimer = null;
                    restoreCurrentScroll(nowView);
                }, 70);
            }
        });

        targets.forEach(el => observer.observe(el, { childList: true, attributes: true, attributeFilter: ['style'] }));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initObserver);
    } else {
        initObserver();
    }

    window.saveCurrentScroll = saveCurrentScroll;
    window.restoreCurrentScroll = restoreCurrentScroll;
    window.forceScrollTop = forceScrollTop;
    window.resetViewScroll = resetViewScroll;
    window.clearAllSavedScrolls = clearAllSavedScrolls;
})();