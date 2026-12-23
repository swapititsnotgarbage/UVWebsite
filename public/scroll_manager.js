// ==========================================
// === קובץ scroll_manager.js (v2) ===
// שמירת מיקום קריאה קבועה (localStorage) לכל כרטיסייה/פרק/דף ב-UV Website
// כוללת עוגן לפי כותרת/אחוז קריאה, פס התקדמות והודעת "המשך קריאה"
// ==========================================

(function () {
    if (window.__uvScrollManagerV2Init) return;
    window.__uvScrollManagerV2Init = true;

    const STORAGE = getSafeStorage();
    const STORAGE_KEY = 'uv_scroll_positions_v2';
    const LEGACY_KEY = 'uv_scroll_positions_v1';
    const ANCHOR_SELECTOR = '#content-area h1, #content-area h2, #content-area h3, #content-area h4, #content-area .herb-card, #content-area .point-card, #pointsDisplay .card';

    let scrollMap = loadAndMigrateMap();
    let lastObservedView = null;
    let lockedView = null;
    let lockedUntil = 0;
    let pendingAutoRestoreTimer = null;
    let activeRestoreCleanup = null;
    let isRestoring = false;
    let saveDebounceTimer = null;
    let toastHideTimer = null;

    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    function getSafeStorage() {
        try {
            const testKey = '__uv_storage_test__';
            window.localStorage.setItem(testKey, '1');
            window.localStorage.removeItem(testKey);
            return window.localStorage;
        } catch (e) {
            return window.sessionStorage;
        }
    }

    function normalizeEntry(val) {
        if (typeof val === 'number' && isFinite(val)) {
            return {
                y: Math.max(0, Math.round(val)),
                pct: 0,
                width: window.innerWidth || 0,
                anchorText: '',
                anchorOffset: 0,
                ts: 0
            };
        }
        if (val && typeof val === 'object') {
            return {
                y: Math.max(0, Math.round(Number(val.y) || 0)),
                pct: Math.min(1, Math.max(0, Number(val.pct) || 0)),
                width: Number(val.width) || 0,
                anchorText: typeof val.anchorText === 'string' ? val.anchorText : '',
                anchorOffset: Number(val.anchorOffset) || 0,
                ts: Number(val.ts) || 0
            };
        }
        return null;
    }

    function loadAndMigrateMap() {
        const result = {};
        try {
            const rawV2 = STORAGE.getItem(STORAGE_KEY);
            if (rawV2) {
                const parsed = JSON.parse(rawV2);
                Object.keys(parsed || {}).forEach(k => {
                    const entry = normalizeEntry(parsed[k]);
                    if (entry) result[k] = entry;
                });
            }
        } catch (e) {}

        // העברת מיקומים ישנים מ-sessionStorage / localStorage (v1) אם קיימים
        [window.sessionStorage, window.localStorage].forEach(store => {
            try {
                const rawOld = store && store.getItem(LEGACY_KEY);
                if (!rawOld) return;
                const parsed = JSON.parse(rawOld);
                Object.keys(parsed || {}).forEach(k => {
                    if (!result[k]) {
                        const entry = normalizeEntry(parsed[k]);
                        if (entry) result[k] = entry;
                    }
                });
            } catch (e) {}
        });

        return result;
    }

    function persistMap() {
        try {
            STORAGE.setItem(STORAGE_KEY, JSON.stringify(scrollMap));
        } catch (e) {
            // התעלמות מחסימת אחסון או חריגה ממכסה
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

    function isReadingCardView(key) {
        if (!key || /(_index|_quiz)$/.test(key)) return false;
        return /^(book_maciocia_|book_deadman_|herbs_|western_|pathology_western_|article_)/.test(key);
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

    function getContainerTop(target) {
        if (!target || target === window) return 0;
        return target.getBoundingClientRect().top;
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
            try {
                window.scrollTo({ top: safeY, left: 0, behavior: 'instant' });
            } catch (e) {
                window.scrollTo(0, safeY);
            }
        } else {
            target.scrollTop = safeY;
        }
    }

    function normalizeText(str) {
        return (str || '').replace(/\s+/g, ' ').trim().slice(0, 70);
    }

    function findBestAnchor(container) {
        const nodes = document.querySelectorAll(ANCHOR_SELECTOR);
        if (!nodes.length) return { anchorText: '', anchorOffset: 0 };

        const containerTop = getContainerTop(container);
        let bestEl = null;
        let bestTop = -Infinity;

        for (let i = 0; i < nodes.length; i++) {
            const el = nodes[i];
            if (!el.offsetParent && el.getClientRects().length === 0) continue;
            const topInView = el.getBoundingClientRect().top - containerTop;
            if (topInView <= 90 && topInView > bestTop) {
                const txt = normalizeText(el.textContent);
                if (txt.length >= 2) {
                    bestTop = topInView;
                    bestEl = el;
                }
            }
        }

        if (!bestEl) return { anchorText: '', anchorOffset: 0 };
        return {
            anchorText: normalizeText(bestEl.textContent),
            anchorOffset: Math.round(bestTop)
        };
    }

    function resolveTargetY(container, saved) {
        if (!saved || saved.y <= 0) return 0;
        const maxY = getMaxScrollTop(container);
        const currentWidth = window.innerWidth || 0;

        // באותו גודל מסך בקירוב – משתמשים במיקום הפיקסלי המדויק
        if (!saved.width || Math.abs(currentWidth - saved.width) <= 100) {
            return saved.y;
        }

        // במעבר בין דסקטופ למובייל – מנסים ליישר לפי כותרת/כרטיסייה עוגן, ואז לפי אחוז
        if (saved.anchorText) {
            const nodes = document.querySelectorAll(ANCHOR_SELECTOR);
            const containerTop = getContainerTop(container);
            const currentScroll = getScrollTop(container);
            for (let i = 0; i < nodes.length; i++) {
                const el = nodes[i];
                if (normalizeText(el.textContent) === saved.anchorText) {
                    const elTopInContainer = (el.getBoundingClientRect().top - containerTop) + currentScroll;
                    return Math.max(0, Math.round(elTopInContainer - (saved.anchorOffset || 0)));
                }
            }
        }

        if (saved.pct > 0 && maxY > 0) {
            return Math.round(saved.pct * maxY);
        }

        return saved.y;
    }

    function hasPendingImages() {
        const imgs = document.querySelectorAll('#content-area img, #pointsDisplay img');
        for (let i = 0; i < imgs.length; i++) {
            if (!imgs[i].complete) return true;
        }
        return false;
    }

    function injectReadingUiStyles() {
        if (document.getElementById('uv-scroll-ui-styles')) return;
        const style = document.createElement('style');
        style.id = 'uv-scroll-ui-styles';
        style.textContent = `
            #uv-read-progress-bar {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                height: 3px;
                z-index: 9998;
                pointer-events: none;
                background: transparent;
                opacity: 0;
                transition: opacity 0.2s ease;
            }
            #uv-read-progress-bar.visible { opacity: 1; }
            #uv-read-progress-fill {
                height: 100%;
                width: 0%;
                background: linear-gradient(90deg, #f39c12, #e74c3c);
                margin-right: 0;
                margin-left: auto;
                transition: width 0.1s linear;
            }
            #uv-resume-toast {
                position: fixed;
                bottom: 22px;
                left: 22px;
                z-index: 9999;
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px 14px;
                border-radius: 12px;
                background: rgba(30, 41, 59, 0.94);
                color: #f8fafc;
                font-size: 0.9rem;
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
                backdrop-filter: blur(6px);
                direction: rtl;
                max-width: calc(100vw - 44px);
            }
            body.dark-mode #uv-resume-toast {
                background: rgba(15, 23, 42, 0.96);
                border: 1px solid rgba(255, 255, 255, 0.14);
            }
            #uv-resume-toast button.uv-toast-restart {
                background: rgba(255, 255, 255, 0.16);
                color: #fff;
                border: none;
                border-radius: 8px;
                padding: 5px 10px;
                font-size: 0.82rem;
                font-weight: 600;
                cursor: pointer;
                font-family: inherit;
                white-space: nowrap;
            }
            #uv-resume-toast button.uv-toast-restart:hover {
                background: rgba(255, 255, 255, 0.28);
            }
            #uv-resume-toast button.uv-toast-close {
                background: transparent;
                color: #cbd5e1;
                border: none;
                cursor: pointer;
                font-size: 1rem;
                line-height: 1;
                padding: 2px 4px;
            }
        `;
        document.head.appendChild(style);
    }

    function updateProgressBar(containerOpt, viewKeyOpt) {
        injectReadingUiStyles();
        let bar = document.getElementById('uv-read-progress-bar');
        if (!bar && document.body) {
            bar = document.createElement('div');
            bar.id = 'uv-read-progress-bar';
            bar.innerHTML = '<div id="uv-read-progress-fill"></div>';
            document.body.appendChild(bar);
        }
        if (!bar) return;

        const viewKey = viewKeyOpt || getViewKey();
        const container = containerOpt || getScrollContainer();
        const maxY = getMaxScrollTop(container);

        if (!isReadingCardView(viewKey) || maxY < 120) {
            bar.classList.remove('visible');
            return;
        }

        const pct = Math.min(100, Math.max(0, Math.round((getScrollTop(container) / maxY) * 100)));
        const fill = document.getElementById('uv-read-progress-fill');
        if (fill) fill.style.width = pct + '%';
        bar.classList.add('visible');
    }

    function hideResumeToast() {
        if (toastHideTimer) {
            clearTimeout(toastHideTimer);
            toastHideTimer = null;
        }
        const existing = document.getElementById('uv-resume-toast');
        if (existing) existing.remove();
    }

    function showResumeToast(viewKey, saved, container) {
        if (!isReadingCardView(viewKey) || !saved || saved.y < 120 || !document.body) {
            hideResumeToast();
            return;
        }

        injectReadingUiStyles();
        hideResumeToast();

        const maxY = getMaxScrollTop(container);
        const pctNum = saved.pct > 0
            ? Math.round(saved.pct * 100)
            : (maxY > 0 ? Math.round(Math.min(1, saved.y / maxY) * 100) : 0);
        const label = pctNum > 0
            ? `ממשיכים מהמקום שבו עצרת (${pctNum}%)`
            : 'ממשיכים מהמקום שבו עצרת';

        const toast = document.createElement('div');
        toast.id = 'uv-resume-toast';
        toast.innerHTML = `
            <span>📍 ${label}</span>
            <button type="button" class="uv-toast-restart">התחל מההתחלה</button>
            <button type="button" class="uv-toast-close" aria-label="סגור">✕</button>
        `;

        toast.querySelector('.uv-toast-restart').addEventListener('click', function () {
            forceScrollTop();
        });
        toast.querySelector('.uv-toast-close').addEventListener('click', function () {
            hideResumeToast();
        });

        document.body.appendChild(toast);
        toastHideTimer = setTimeout(hideResumeToast, 5500);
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

        if (!force && (isRestoring || (now < lockedUntil && viewKey === lockedView) || (lastObservedView && viewKey !== lastObservedView))) {
            return;
        }

        const container = getScrollContainer();
        const y = Math.round(getScrollTop(container));
        const maxScroll = getMaxScrollTop(container);
        const prevEntry = scrollMap[viewKey];

        // הגנה מפני דריסה ל-0 בזמן ניקוי DOM רגעי
        if (y === 0 && maxScroll < 50 && prevEntry && prevEntry.y > 120) {
            return;
        }

        const pct = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        const anchor = (isReadingCardView(viewKey) && y > 0)
            ? findBestAnchor(container)
            : { anchorText: '', anchorOffset: 0 };

        scrollMap[viewKey] = {
            y: Math.max(0, y),
            pct: Number(pct.toFixed(4)),
            width: window.innerWidth || 0,
            anchorText: anchor.anchorText,
            anchorOffset: anchor.anchorOffset,
            ts: now
        };
        persistMap();
        updateProgressBar(container, viewKey);
    }

    function saveCurrentScroll(force) {
        // איפוס המפה והחזרת תצוגת הכרטיסיות (כמו ב-saveCurrentScroll המקורי של app_core.js)
        const mapArea = document.getElementById('interactive-map-area');
        const pointsDisplay = document.getElementById('pointsDisplay');
        if (mapArea) mapArea.style.display = 'none';
        if (pointsDisplay) pointsDisplay.style.display = 'grid';
        if (typeof removeCoordinateTracker === 'function') removeCoordinateTracker();
        if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }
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
        if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }
        if (pendingAutoRestoreTimer) {
            clearTimeout(pendingAutoRestoreTimer);
            pendingAutoRestoreTimer = null;
        }
        cancelActiveRestore();

        const viewKey = explicitViewKey || getViewKey();
        lastObservedView = viewKey;
        const saved = normalizeEntry(scrollMap[viewKey]);
        const container = getScrollContainer();

        if (!saved || saved.y <= 0) {
            setScrollTop(container, 0);
            hideResumeToast();
            updateProgressBar(container, viewKey);
            return;
        }

        isRestoring = true;
        const timers = [];
        let cleaned = false;
        let toastShown = false;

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
            updateProgressBar(getScrollContainer(), viewKey);
        };

        const apply = function () {
            if (cleaned) return;
            const activeContainer = getScrollContainer();
            const targetY = resolveTargetY(activeContainer, saved);
            setScrollTop(activeContainer, targetY);

            const currentY = getScrollTop(activeContainer);
            const maxY = getMaxScrollTop(activeContainer);
            updateProgressBar(activeContainer, viewKey);

            if (!toastShown && maxY >= 120 && targetY >= 120) {
                toastShown = true;
                showResumeToast(viewKey, saved, activeContainer);
            }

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
        if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }
        lastObservedView = getViewKey();
        cancelActiveRestore();
        hideResumeToast();
        const viewKey = getViewKey();
        const container = getScrollContainer();
        scrollMap[viewKey] = {
            y: 0,
            pct: 0,
            width: window.innerWidth || 0,
            anchorText: '',
            anchorOffset: 0,
            ts: Date.now()
        };
        persistMap();
        setScrollTop(container, 0);
        updateProgressBar(container, viewKey);
    }

    function resetViewScroll(viewKey) {
        const key = viewKey || getViewKey();
        delete scrollMap[key];
        persistMap();
    }

    function clearAllSavedScrolls() {
        scrollMap = {};
        persistMap();
        hideResumeToast();
        updateProgressBar();
    }

    function getViewReadingProgress(viewKey) {
        const entry = normalizeEntry(scrollMap[viewKey]);
        if (!entry || entry.y <= 0) return null;
        return {
            y: entry.y,
            pct: Math.round(entry.pct * 100),
            ts: entry.ts
        };
    }

    // שמירה ועדכון פס התקדמות תוך כדי גלילה
    document.addEventListener('scroll', function () {
        const container = getScrollContainer();
        const viewKey = getViewKey();
        updateProgressBar(container, viewKey);

        if (isRestoring) return;
        if (Date.now() < lockedUntil && viewKey === lockedView) return;

        if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
        saveDebounceTimer = setTimeout(function () {
            saveScrollNow(false);
        }, 120);
    }, { passive: true, capture: true });

    // לכידת המיקום רגע לפני לחיצה על ניווט / כרטיסייה / כפתור חזרה
    document.addEventListener('click', function (e) {
        if (e.target.closest('#uv-resume-toast')) return;

        const interactive = e.target.closest('.menu-item, .topic-card, button, a, [onclick]');
        if (!interactive) return;
        if (saveDebounceTimer) { clearTimeout(saveDebounceTimer); saveDebounceTimer = null; }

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

    // שמירה אמינה ברענון, מעבר טאב או סגירת דפדפן (כולל מובייל)
    window.addEventListener('pagehide', function () { saveScrollNow(true); });
    window.addEventListener('beforeunload', function () { saveScrollNow(true); });
    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') saveScrollNow(true);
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
    window.getViewReadingProgress = getViewReadingProgress;
})();

// ==========================================
// === תגיות התקדמות קריאה אוטומטיות על כרטיסיות האינדקס ===
// ==========================================
(function () {
    if (window.__uvCardBadgesInit) return;
    window.__uvCardBadgesInit = true;

    const CARD_PATTERNS = [
        { re: /openMaciociaChapter\(\s*['"]([^'"]+)['"]\s*\)/, prefix: 'book_maciocia_' },
        { re: /openDeadmanChapter\(\s*['"]([^'"]+)['"]\s*\)/, prefix: 'book_deadman_' },
        { re: /openHerbsCategory\(\s*['"]([^'"]+)['"]\s*\)/, prefix: 'herbs_' },
        { re: /openWesternArticle\(\s*['"]([^'"]+)['"]\s*\)/, prefix: 'western_' },
        { re: /openPathologyWesternArticle\(\s*['"]([^'"]+)['"]\s*\)/, prefix: 'pathology_western_' }
    ];

    function injectCardBadgeStyles() {
        if (document.getElementById('uv-card-progress-styles')) return;
        const style = document.createElement('style');
        style.id = 'uv-card-progress-styles';
        style.textContent = `
            .uv-card-progress-wrap {
                margin-top: 12px;
                padding-top: 8px;
                border-top: 1px solid rgba(127, 140, 141, 0.2);
            }
            .uv-card-progress-label {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 0.78rem;
                font-weight: 600;
                color: #d35400;
                margin-bottom: 5px;
            }
            .uv-card-progress-wrap.done .uv-card-progress-label {
                color: #16a085;
            }
            body.dark-mode .uv-card-progress-label {
                color: #f39c12;
            }
            body.dark-mode .uv-card-progress-wrap.done .uv-card-progress-label {
                color: #2ecc71;
            }
            .uv-card-progress-track {
                width: 100%;
                height: 5px;
                border-radius: 999px;
                background: rgba(127, 140, 141, 0.22);
                overflow: hidden;
            }
            .uv-card-progress-fill {
                height: 100%;
                border-radius: 999px;
                background: linear-gradient(90deg, #f39c12, #e67e22);
                transition: width 0.25s ease;
            }
            .uv-card-progress-wrap.done .uv-card-progress-fill {
                background: linear-gradient(90deg, #16a085, #2ecc71);
            }
        `;
        document.head.appendChild(style);
    }

    function mapOnclickToViewKey(onclickAttr) {
        if (!onclickAttr) return null;
        for (let i = 0; i < CARD_PATTERNS.length; i++) {
            const m = onclickAttr.match(CARD_PATTERNS[i].re);
            if (m && m[1]) return CARD_PATTERNS[i].prefix + m[1];
        }
        return null;
    }

    let rafPending = false;
    function annotateTopicCards() {
        rafPending = false;
        if (typeof window.getViewReadingProgress !== 'function') return;

        const cards = document.querySelectorAll('#content-area .topic-card[onclick]');
        if (!cards.length) return;

        injectCardBadgeStyles();

        cards.forEach(card => {
            const viewKey = mapOnclickToViewKey(card.getAttribute('onclick'));
            if (!viewKey) return;

            const prog = window.getViewReadingProgress(viewKey);
            const existing = card.querySelector('.uv-card-progress-wrap');

            if (!prog || prog.y < 80 || prog.pct <= 0) {
                if (existing) existing.remove();
                return;
            }

            const pct = Math.min(100, Math.max(1, prog.pct));
            const isDone = pct >= 95;
            const fillWidth = isDone ? 100 : pct;
            const stateKey = isDone ? 'done' : String(pct);

            if (existing && existing.getAttribute('data-uv-state') === stateKey) return;

            const labelText = isDone ? '\u2705 הושלם' : '\uD83D\uDCCD המשך קריאה';
            const wrap = existing || document.createElement('div');
            wrap.className = 'uv-card-progress-wrap' + (isDone ? ' done' : '');
            wrap.setAttribute('data-uv-state', stateKey);
            wrap.innerHTML =
                '<div class="uv-card-progress-label">' +
                    '<span>' + labelText + '</span>' +
                    '<span>' + fillWidth + '%</span>' +
                '</div>' +
                '<div class="uv-card-progress-track">' +
                    '<div class="uv-card-progress-fill" style="width:' + fillWidth + '%;"></div>' +
                '</div>';

            if (!existing) {
                const host = card.querySelector('.topic-card-content') || card;
                host.appendChild(wrap);
            }
        });
    }

    function scheduleAnnotate() {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(annotateTopicCards);
    }

    function initCardBadges() {
        const contentArea = document.getElementById('content-area');
        if (!contentArea) return;
        const observer = new MutationObserver(scheduleAnnotate);
        observer.observe(contentArea, { childList: true, subtree: true });
        scheduleAnnotate();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCardBadges);
    } else {
        initCardBadges();
    }
})();
