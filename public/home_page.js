// ==========================================
// === קובץ home_page.js ===
// דף פתיחה, הסבר על האתר, קרדיטים והבהרות משפטיות ל-UV Website
// ==========================================

(function () {
    if (window.__uvHomePageInit) return;
    window.__uvHomePageInit = true;

    const DASHBOARD_ID = 'uv-home-dashboard';

    function getActiveView() {
        try {
            if (typeof currentView !== 'undefined' && currentView) {
                return String(currentView);
            }
        } catch (e) {}
        return 'home';
    }

    function isVisible(el) {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden';
    }

    function injectHomeStyles() {
        if (document.getElementById('uv-home-page-styles')) return;
        const style = document.createElement('style');
        style.id = 'uv-home-page-styles';
        style.textContent = `
            #${DASHBOARD_ID} {
                direction: rtl;
                text-align: right;
                max-width: 980px;
                margin: 26px auto 56px;
                padding: 0 20px;
                box-sizing: border-box;
                color: #2c3e50;
                font-family: inherit;
                line-height: 1.65;
            }
            #${DASHBOARD_ID} * {
                box-sizing: border-box;
            }
            .uv-home-intro-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: #2c3e50;
                color: #ffffff;
                font-size: 0.82rem;
                font-weight: 600;
                padding: 5px 14px;
                border-radius: 999px;
                margin-bottom: 12px;
            }
            .uv-home-card {
                background: #ffffff;
                border: 1px solid rgba(44, 62, 80, 0.09);
                border-radius: 18px;
                padding: 22px 24px;
                margin-bottom: 20px;
                box-shadow: 0 6px 22px rgba(44, 62, 80, 0.05);
            }
            .uv-home-card h3 {
                margin: 0 0 10px;
                font-size: 1.18rem;
                color: #2c3e50;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .uv-home-card p {
                margin: 0 0 10px;
                color: #4a5a6a;
                font-size: 0.96rem;
            }
            .uv-home-card p:last-child {
                margin-bottom: 0;
            }
            .uv-home-section-title {
                margin: 28px 0 14px;
                font-size: 1.2rem;
                font-weight: 700;
                color: #2c3e50;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .uv-home-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
                gap: 14px;
                margin-bottom: 26px;
            }
            .uv-home-tile {
                background: #ffffff;
                border: 1px solid rgba(44, 62, 80, 0.09);
                border-radius: 16px;
                padding: 18px 20px;
                box-shadow: 0 4px 16px rgba(44, 62, 80, 0.04);
                display: flex;
                flex-direction: column;
                gap: 8px;
                transition: transform 0.18s ease, box-shadow 0.18s ease;
            }
            .uv-home-tile:hover {
                transform: translateY(-2px);
                box-shadow: 0 8px 24px rgba(44, 62, 80, 0.09);
            }
            .uv-home-tile-title {
                font-size: 1.03rem;
                font-weight: 700;
                color: #2c3e50;
                display: flex;
                align-items: center;
                gap: 8px;
            }
            .uv-home-tile-desc {
                font-size: 0.89rem;
                color: #5b6b7c;
                margin: 0;
                flex: 1;
            }
            .uv-home-actions {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin-top: 6px;
            }
            .uv-home-btn {
                appearance: none;
                border: 1px solid rgba(44, 62, 80, 0.18);
                background: #f5f7fa;
                color: #2c3e50;
                border-radius: 10px;
                padding: 6px 12px;
                font-size: 0.84rem;
                font-weight: 600;
                cursor: pointer;
                font-family: inherit;
                transition: background 0.15s ease, color 0.15s ease;
            }
            .uv-home-btn:hover {
                background: #2c3e50;
                color: #ffffff;
                border-color: #2c3e50;
            }
            .uv-home-btn.primary {
                background: #2c3e50;
                color: #ffffff;
                border-color: #2c3e50;
            }
            .uv-home-btn.primary:hover {
                background: #1e2d3b;
            }
            .uv-home-tip {
                display: inline-block;
                margin-top: 4px;
                font-size: 0.82rem;
                color: #7a8896;
            }
            .uv-home-legal-card {
                background: #fbfaf7;
                border: 1px solid rgba(44, 62, 80, 0.12);
                border-right: 4px solid #2c3e50;
                border-radius: 16px;
                padding: 20px 22px;
                margin-top: 10px;
            }
            .uv-home-legal-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
                gap: 14px;
                margin-top: 12px;
            }
            .uv-home-legal-item {
                background: #ffffff;
                border: 1px solid rgba(44, 62, 80, 0.08);
                border-radius: 12px;
                padding: 14px 16px;
            }
            .uv-home-legal-item strong {
                display: block;
                font-size: 0.94rem;
                color: #2c3e50;
                margin-bottom: 6px;
            }
            .uv-home-legal-item p {
                margin: 0;
                font-size: 0.86rem;
                color: #556473;
                line-height: 1.6;
            }
            .uv-home-legal-item.warn {
                border-right: 3px solid #c0392b;
            }
            .uv-home-legal-item.credit {
                border-right: 3px solid #16a085;
            }
            .uv-home-legal-item.copyright {
                border-right: 3px solid #2c3e50;
            }
            .uv-home-legal-item.accuracy {
                border-right: 3px solid #d35400;
            }
            .uv-home-inline-link {
                background: none;
                border: none;
                padding: 0;
                font: inherit;
                font-weight: 700;
                color: #8b1c31;
                text-decoration: underline;
                cursor: pointer;
            }
            .uv-home-footer {
                text-align: center;
                margin-top: 26px;
                padding: 16px 12px 6px;
                border-top: 1px solid rgba(44, 62, 80, 0.1);
                font-size: 0.83rem;
                color: #6c7a89;
            }

            /* התאמה למצב לילה */
            body.dark-mode #${DASHBOARD_ID},
            body.dark-mode .uv-home-section-title,
            body.dark-mode .uv-home-card h3,
            body.dark-mode .uv-home-tile-title,
            body.dark-mode .uv-home-legal-item strong {
                color: #f1f5f9;
            }
            body.dark-mode .uv-home-intro-badge {
                background: #334155;
                color: #f8fafc;
            }
            body.dark-mode .uv-home-card,
            body.dark-mode .uv-home-tile,
            body.dark-mode .uv-home-legal-item {
                background: rgba(30, 41, 59, 0.92);
                border-color: rgba(255, 255, 255, 0.1);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
            }
            body.dark-mode .uv-home-legal-card {
                background: rgba(15, 23, 42, 0.85);
                border-color: rgba(255, 255, 255, 0.12);
                border-right-color: #64748b;
            }
            body.dark-mode .uv-home-card p,
            body.dark-mode .uv-home-tile-desc,
            body.dark-mode .uv-home-legal-item p,
            body.dark-mode .uv-home-footer {
                color: #cbd5e1;
            }
            body.dark-mode .uv-home-tip {
                color: #94a3b8;
            }
            body.dark-mode .uv-home-btn {
                background: rgba(255, 255, 255, 0.08);
                color: #f1f5f9;
                border-color: rgba(255, 255, 255, 0.18);
            }
            body.dark-mode .uv-home-btn:hover,
            body.dark-mode .uv-home-btn.primary {
                background: #475569;
                color: #ffffff;
                border-color: #64748b;
            }
            body.dark-mode .uv-home-inline-link {
                color: #fbbf24;
            }
            body.dark-mode .uv-home-footer {
                border-top-color: rgba(255, 255, 255, 0.1);
            }
        `;
        document.head.appendChild(style);
    }

    function openMenuByText(searchText) {
        const candidates = document.querySelectorAll('.menu-item, nav button, nav a, aside button, aside a');
        for (let i = 0; i < candidates.length; i++) {
            const el = candidates[i];
            if (el.closest('#' + DASHBOARD_ID)) continue;
            const txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
            if (txt.includes(searchText)) {
                el.click();
                return true;
            }
        }
        document.body.classList.remove('sidebar-closed');
        return false;
    }

    window.uvHomeOpenMenu = openMenuByText;
    window.uvHomeRun = function (fnName, fallbackMenuText) {
        if (typeof window[fnName] === 'function') {
            window[fnName]();
            return;
        }
        if (fallbackMenuText) openMenuByText(fallbackMenuText);
    };

    function buildDashboardElement() {
        const root = document.createElement('section');
        root.id = DASHBOARD_ID;
        root.setAttribute('aria-label', 'דף פתיחה והבהרות');
        root.innerHTML = `
            <div class="uv-home-card">
                <span class="uv-home-intro-badge">📚 מרחב לימוד אישי • רפואה סינית</span>
                <h3>על האתר</h3>
                <p>
                    <strong>UV Website</strong> נבנה ומתוחזק על ידי <strong>יובל לוי</strong> כדי לרכז במקום אחד את כל חומרי הלימוד, הסיכומים, המרידיאנים וכלי התרגול ברפואה סינית – בגישה מהירה, מסודרת ונוחה גם במחשב וגם בטלפון.
                </p>
                <p>
                    בכל כרטיסייה של ספר, צמחי מרפא או רפואה מערבית נשמר אוטומטית המקום שבו עצרת לקרוא (שמירה מקומית בדפדפן), כדי שתוכל לחזור בדיוק לאותה נקודה גם אחרי סגירת הלשונית.
                </p>
            </div>

            <div class="uv-home-section-title">🧭 מה מחכה לך כאן?</div>
            <div class="uv-home-grid">
                <div class="uv-home-tile">
                    <div class="uv-home-tile-title">📍 מרידיאנים ונקודות דיקור</div>
                    <p class="uv-home-tile-desc">מסלולים, אלמנטים, מיקומים אנטומיים, תפקודים, אינדיקציות ותמונות של נקודות הדיקור לפי חלוקה לאלמנטים.</p>
                    <span class="uv-home-tip">בחירה מהתפריט בצד תחת "מרידיאנים"</span>
                </div>

                <div class="uv-home-tile">
                    <div class="uv-home-tile-title">📖 ספרים מסוכמים</div>
                    <p class="uv-home-tile-desc">פרקים מסודרים בכרטיסיות עם שמירת התקדמות קריאה מתוך <em>The Foundations of Chinese Medicine</em> ו-<em>A Manual of Acupuncture</em>.</p>
                    <div class="uv-home-actions">
                        <button type="button" class="uv-home-btn primary" onclick="uvHomeRun('openMaciociaIndex', 'ג')">ספר ג'ובאני</button>
                        <button type="button" class="uv-home-btn" onclick="uvHomeRun('openDeadmanIndex', 'דדמן')">ספר דדמן</button>
                    </div>
                </div>

                <div class="uv-home-tile">
                    <div class="uv-home-tile-title">🌿 צמחי מרפא</div>
                    <p class="uv-home-tile-desc">חלוקה לקטגוריות וצמחים עם תמונות מוגדלות ומעקב אחרי הקטגוריות שנקראו.</p>
                    <div class="uv-home-actions">
                        <button type="button" class="uv-home-btn" onclick="uvHomeRun('openHerbsIndex', 'צמח')">לצמחי מרפא</button>
                    </div>
                </div>

                <div class="uv-home-tile">
                    <div class="uv-home-tile-title">🩺 רפואה מערבית ופתולוגיה</div>
                    <p class="uv-home-tile-desc">מאמרים, אנטומיה, אורתופדיה, פתולוגיה מערבית וקישורים לתמונות אנטומיות + חידון תרגול.</p>
                    <div class="uv-home-actions">
                        <button type="button" class="uv-home-btn" onclick="uvHomeRun('openWesternIndex', 'מערבית')">אורתופדיה ומערבית</button>
                        <button type="button" class="uv-home-btn" onclick="uvHomeRun('openPathologyWesternIndex', 'פתולוגיה')">פתולוגיה</button>
                    </div>
                </div>

                <div class="uv-home-tile">
                    <div class="uv-home-tile-title">🧪 תרגול קליני ומבחנים</div>
                    <p class="uv-home-tile-desc">חדר קליניקה מדומה עם מקרי מטופלים, סימולטור מבחנים עיוניים ובחינות עצמיות לחיזוק הזיכרון.</p>
                    <span class="uv-home-tip">נגיש דרך התפריט הצדדי</span>
                </div>

                <div class="uv-home-tile">
                    <div class="uv-home-tile-title">🛠️ כלי סטודנטים</div>
                    <p class="uv-home-tile-desc">יומן שיעורים ומבחנים, צ'אט הסטודנטים, פרופיל אישי, מצב לילה וכפתור דיווח מהיר על טעויות בחומר.</p>
                    <div class="uv-home-actions">
                        <button type="button" class="uv-home-btn" onclick="uvHomeOpenMenu('יומן שיעורים')">יומן</button>
                        <button type="button" class="uv-home-btn" onclick="uvHomeOpenMenu('צ\'אט')">צ'אט</button>
                    </div>
                </div>
            </div>

            <div class="uv-home-legal-card">
                <h3 style="margin:0; font-size:1.12rem;">⚖️ זכויות יוצרים, מקורות והבהרה משפטית</h3>
                <div class="uv-home-legal-grid">
                    <div class="uv-home-legal-item copyright">
                        <strong>© זכויות יוצרים – שמירת האתר והקוד</strong>
                        <p>
                            כל הזכויות על הקוד, העיצוב, המבנה, ממשק המשתמש והסיכומים המקוריים באתר <strong>UV Website</strong> שמורות במלואן ל<strong>יובל לוי</strong> (© 2026). אין להעתיק, לשכפל או לעשות שימוש מסחרי באתר או בקוד המקור שלו ללא אישור מפורש בכתב.
                        </p>
                    </div>

                    <div class="uv-home-legal-item credit">
                        <strong>📚 קרדיט למכללת ארזים ולמקורות המקוריים</strong>
                        <p>
                            חלק מהמידע, הסיכומים והתמונות באתר (לרבות במרידיאנים ובנקודות הדיקור) נלקחו ועובדו מתוך <strong>מצגות הלימוד של מכללת ארזים – המרכז לרפואה שלמה</strong>, וכן מסיכומים חופשיים המבוססים על הספרות המקצועית (<em>The Foundations of Chinese Medicine</em> מאת Giovanni Maciocia ו-<em>A Manual of Acupuncture</em> מאת Peter Deadman) – לצורכי לימוד אישי ושינון בלבד. כל הזכויות על המצגות, האיורים, התמונות והספרים המקוריים שמורות במלואן לבעלי הזכויות המקוריים. במידה ובעל זכויות מבקש להסיר פריט או לעדכן קרדיט, ניתן לפנות דרך
                            <button type="button" class="uv-home-inline-link" onclick="uvHomeOpenMenu('דיווח על טעויות')">דיווח על טעויות בחומר</button>
                            והפנייה תטופל בהקדם.
                        </p>
                    </div>

                    <div class="uv-home-legal-item warn">
                        <strong>⚠️ הבהרה רפואית (אין כאן ייעוץ רפואי)</strong>
                        <p>
                            התכנים באתר מיועדים למטרות לימוד, חזרה ותרגול אקדמי בלבד. אין במידע שמופיע כאן משום ייעוץ רפואי, אבחון, חוות דעת מקצועית או תחליף לטיפול על ידי רופא או מטפל מוסמך. השימוש במידע המופיע באתר הוא באחריות המשתמש בלבד.
                        </p>
                    </div>

                    <div class="uv-home-legal-item accuracy">
                        <strong>📝 דיוק התכנים ופרטיות מקומית</strong>
                        <p>
                            האתר מבוסס על סיכומי לימוד של סטודנט, ועלולים ליפול בו אי-דיוקים, שגיאות הקלדה או חוסרים – מומלץ להצליב תמיד מול המצגות, הספרות המקורית והנחיות המרצים. מצאת טעות? אפשר לעדכן דרך כפתור
                            <button type="button" class="uv-home-inline-link" onclick="uvHomeOpenMenu('דיווח על טעויות')">דיווח על טעויות בחומר</button>
                            שבתפריט. מיקומי הקריאה וההעדפות נשמרים מקומית בדפדפן שלך בלבד (<code>localStorage</code>).
                        </p>
                    </div>
                </div>
            </div>

            <footer class="uv-home-footer">
                © 2026 <strong>UV Website</strong> • נבנה ומתוחזק על ידי <strong>יובל לוי</strong> • כל הזכויות על האתר והקוד שמורות לבעל האתר • זכויות המצגות והתמונות שמורות ל<strong>מכללת ארזים – המרכז לרפואה שלמה</strong> ולבעלי הזכויות המקוריים.
            </footer>
        `;
        return root;
    }

    function getHomeHost() {
        const welcomeView = document.getElementById('welcome-view');
        if (isVisible(welcomeView)) return welcomeView;
        const contentArea = document.getElementById('content-area');
        if (isVisible(contentArea)) return contentArea;
        return null;
    }

    let syncScheduled = false;
    function syncHomePage() {
        syncScheduled = false;
        const view = getActiveView();
        const existing = document.getElementById(DASHBOARD_ID);

        if (view !== 'home') {
            if (existing) {
                const welcomeView = document.getElementById('welcome-view');
                if (welcomeView && welcomeView.contains(existing)) {
                    existing.style.display = 'none';
                } else {
                    existing.remove();
                }
            }
            return;
        }

        const host = getHomeHost();
        if (!host) return;

        injectHomeStyles();

        if (existing && existing.parentElement === host) {
            existing.style.display = '';
            return;
        }

        if (existing) existing.remove();
        host.appendChild(buildDashboardElement());
    }

    function scheduleSync() {
        if (syncScheduled) return;
        syncScheduled = true;
        requestAnimationFrame(syncHomePage);
    }

    function init() {
        const targets = [
            document.getElementById('welcome-view'),
            document.getElementById('content-area')
        ].filter(Boolean);

        if (targets.length) {
            const observer = new MutationObserver(scheduleSync);
            targets.forEach(el => observer.observe(el, {
                childList: true,
                attributes: true,
                attributeFilter: ['style', 'class']
            }));
        }

        if (typeof window.goHome === 'function' && !window.goHome.__uvHomeWrapped) {
            const origGoHome = window.goHome;
            const wrapped = function () {
                const res = origGoHome.apply(this, arguments);
                scheduleSync();
                return res;
            };
            wrapped.__uvHomeWrapped = true;
            window.goHome = wrapped;
        }

        scheduleSync();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();