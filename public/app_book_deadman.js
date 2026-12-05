// ==========================================
// === קובץ app_book_deadman.js ===
// תצוגת כרטיסיות ומאמרי פרקים עבור A Manual of Acupuncture (Peter Deadman)
// ==========================================

let deadmanFilter = 'all'; // 'all' | 'theory' | 'channels'
let deadmanSearchTerm = '';

function injectDeadmanBookStyles() {
    if (document.getElementById('deadman-book-styles')) return;
    const style = document.createElement('style');
    style.id = 'deadman-book-styles';
    style.innerHTML = `
        .deadman-hero {
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            color: white;
            border-radius: 18px;
            padding: 28px 24px;
            text-align: center;
            margin-bottom: 24px;
            box-shadow: 0 6px 20px rgba(30, 60, 114, 0.22);
        }
        .deadman-controls {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            justify-content: center;
            align-items: center;
            margin-bottom: 22px;
        }
        .deadman-tab-btn {
            background: rgba(42, 82, 152, 0.08);
            color: var(--ink);
            border: 1px solid rgba(42, 82, 152, 0.28);
            padding: 8px 18px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: bold;
            font-family: inherit;
            transition: all 0.2s;
        }
        .deadman-tab-btn.active, .deadman-tab-btn:hover {
            background: #2a5298;
            color: white !important;
        }
        body.dark-mode .deadman-tab-btn {
            background: rgba(116, 185, 255, 0.12);
            color: #f1f2f6;
        }
        .deadman-search-input {
            padding: 9px 16px;
            border-radius: 25px;
            border: 1px solid #ccc;
            min-width: 240px;
            font-family: inherit;
            font-size: 0.95rem;
        }
        .deadman-section-heading {
            margin: 26px 0 14px 0;
            padding-right: 12px;
            border-right: 5px solid #2a5298;
            color: var(--ink);
            font-size: 1.3rem;
        }
        .deadman-cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 18px;
        }
        .deadman-chapter-card {
            border-radius: 16px;
            padding: 20px;
            cursor: pointer;
            border-top: 4px solid #2a5298;
            transition: transform 0.2s, box-shadow 0.2s;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .deadman-chapter-card.channels {
            border-top-color: #16a085;
        }
        .deadman-chapter-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
        }
        .deadman-badge {
            display: inline-block;
            font-size: 0.78rem;
            font-weight: bold;
            padding: 3px 10px;
            border-radius: 12px;
            background: #2a5298;
            color: white;
        }
        .deadman-chapter-card.channels .deadman-badge {
            background: #16a085;
        }
        .deadman-article-wrapper {
            border-radius: 18px;
            padding: 28px;
            line-height: 1.8;
        }
        .deadman-article-wrapper h2 {
            border-right: 4px solid #2a5298;
            padding-right: 12px;
            margin-top: 24px;
            color: var(--ink);
        }
        .deadman-article-wrapper h3 {
            margin-top: 18px;
            color: var(--ink);
        }
        .deadman-article-wrapper table.theory-table th,
        .deadman-article-wrapper table.theory-table td {
            border: 1px solid #ddd;
            padding: 10px 12px;
            text-align: right;
            vertical-align: top;
        }
        .deadman-article-wrapper table.theory-table th {
            background: rgba(42, 82, 152, 0.1);
        }
    `;
    document.head.appendChild(style);
}

function openDeadmanIndex() {
    injectDeadmanBookStyles();
    if (typeof saveCurrentScroll === 'function') saveCurrentScroll();
    currentView = 'book_deadman';

    const welcome = document.getElementById('welcome-view');
    if (welcome) welcome.style.display = 'none';
    const pointsDisplay = document.getElementById('pointsDisplay');
    if (pointsDisplay) pointsDisplay.innerHTML = '';
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) searchInput.value = '';
    const filterBtn = document.getElementById('filterBtn');
    if (filterBtn) filterBtn.style.display = 'none';

    document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active-menu'));
    const btn = document.getElementById('btn-book_deadman');
    if (btn) btn.classList.add('active-menu');

    renderDeadmanLobby();
    window.scrollTo(0, 0);
    if (typeof updateStudyToolsVisibility === 'function') updateStudyToolsVisibility();
}

function setDeadmanFilter(sec) {
    deadmanFilter = sec;
    renderDeadmanLobby();
}

function handleDeadmanSearch(val) {
    deadmanSearchTerm = (val || '').trim().toLowerCase();
    renderDeadmanLobby();
}

function renderDeadmanLobby() {
    if (typeof deadmanBookData === 'undefined') return;

    const filtered = deadmanBookData.filter(ch => {
        const matchSec = deadmanFilter === 'all' || ch.section === deadmanFilter;
        const matchSearch = !deadmanSearchTerm ||
            ch.title.toLowerCase().includes(deadmanSearchTerm) ||
            ch.subtitle.toLowerCase().includes(deadmanSearchTerm) ||
            ch.summary.toLowerCase().includes(deadmanSearchTerm) ||
            ch.content.toLowerCase().includes(deadmanSearchTerm);
        return matchSec && matchSearch;
    });

    const buildCard = (ch) => `
        <div class="deadman-chapter-card theme-box ${ch.section}" onclick="openDeadmanChapter('${ch.id}')">
            <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span class="deadman-badge">${ch.chapterNum}</span>
                    <span style="font-size:0.82rem; color:#7f8c8d;">${ch.pages}</span>
                </div>
                <div style="display:flex; align-items:flex-start; gap:10px; margin-bottom:8px;">
                    <span style="font-size:1.8rem;">${ch.icon}</span>
                    <div>
                        <h3 style="margin:0 0 4px 0; color:var(--ink); font-size:1.12rem;">${ch.title}</h3>
                        <div style="font-size:0.86rem; color:#636e72; font-weight:600;">${ch.subtitle}</div>
                    </div>
                </div>
                <p style="font-size:0.9rem; color:#636e72; line-height:1.5; margin:10px 0 0 0;">${ch.summary}</p>
            </div>
            <div style="margin-top:14px; font-weight:bold; color:#2a5298; font-size:0.9rem;">
                קרא פרק מלא ⬅️
            </div>
        </div>
    `;

    const theoryList = filtered.filter(c => c.section === 'theory');
    const channelsList = filtered.filter(c => c.section === 'channels');

    let sectionsHtml = '';
    if (theoryList.length) {
        sectionsHtml += `
            <h2 class="deadman-section-heading">חלק א׳ – יסודות התיאוריה, קטגוריות נקודות ובטיחות</h2>
            <div class="deadman-cards-grid">${theoryList.map(buildCard).join('')}</div>
        `;
    }
    if (channelsList.length) {
        sectionsHtml += `
            <h2 class="deadman-section-heading" style="border-right-color:#16a085;">חלק ב׳ – ערוצים, פרשנויות ושילובים קלאסיים</h2>
            <div class="deadman-cards-grid">${channelsList.map(buildCard).join('')}</div>
        `;
    }
    if (!sectionsHtml) {
        sectionsHtml = `<p style="text-align:center; padding:30px;">לא נמצאו פרקים התואמים לחיפוש.</p>`;
    }

    document.getElementById('content-area').innerHTML = `
        <div class="deadman-hero">
            <span style="background:rgba(255,255,255,0.2); padding:4px 14px; border-radius:20px; font-size:0.85rem; font-weight:bold;">Peter Deadman • Mazin Al-Khafaji • Kevin Baker</span>
            <h1 style="margin:12px 0 8px 0; color:white;">📘 A Manual of Acupuncture</h1>
            <p style="margin:0; opacity:0.95;">סיכום פרקי הספר, טבלאות נקודות, שיטות בחירה, בטיחות בדיקור ושילובים קלאסיים (${deadmanBookData.length} פרקים זמינים כעת)</p>
        </div>

        <div class="deadman-controls">
            <button class="deadman-tab-btn ${deadmanFilter === 'all' ? 'active' : ''}" onclick="setDeadmanFilter('all')">הכל (${deadmanBookData.length})</button>
            <button class="deadman-tab-btn ${deadmanFilter === 'theory' ? 'active' : ''}" onclick="setDeadmanFilter('theory')">📖 יסודות ותיאוריה</button>
            <button class="deadman-tab-btn ${deadmanFilter === 'channels' ? 'active' : ''}" onclick="setDeadmanFilter('channels')">🪡 ערוצים ונקודות</button>
            <input type="text" class="deadman-search-input" placeholder="חיפוש בתוך דדמן (למשל Hui, LU-7, פנאומוטורקס)..." value="${deadmanSearchTerm.replace(/"/g, '&quot;')}" oninput="handleDeadmanSearch(this.value)">
        </div>

        ${sectionsHtml}
    `;
}

function openDeadmanChapter(chapterId) {
    injectDeadmanBookStyles();
    if (typeof deadmanBookData === 'undefined') return;
    const idx = deadmanBookData.findIndex(c => c.id === chapterId);
    if (idx === -1) return;

    const ch = deadmanBookData[idx];
    const prevCh = idx > 0 ? deadmanBookData[idx - 1] : null;
    const nextCh = idx < deadmanBookData.length - 1 ? deadmanBookData[idx + 1] : null;

    document.getElementById('content-area').innerHTML = `
        <button onclick="openDeadmanIndex()" style="background:var(--ink); color:#fff; padding:9px 18px; border:none; border-radius:8px; margin-bottom:18px; cursor:pointer;">⬅ חזור לאינדקס A Manual of Acupuncture</button>

        <div class="article-container deadman-article-wrapper theme-box">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
                <span class="deadman-badge" style="font-size:0.88rem; padding:4px 12px;">${ch.sectionLabel} • ${ch.chapterNum}</span>
                <span style="color:#7f8c8d; font-size:0.9rem;">${ch.pages}</span>
            </div>
            <h1 style="margin:6px 0; color:var(--ink);">${ch.icon} ${ch.title}</h1>
            <p style="color:#636e72; font-weight:600; margin-top:0; padding-bottom:16px; border-bottom:1px solid #eaeaea;">${ch.subtitle}</p>

            <div class="article-content">
                ${ch.content}
            </div>

            <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-top:30px; padding-top:18px; border-top:1px solid #eaeaea;">
                ${prevCh ? `<button class="deadman-tab-btn" onclick="openDeadmanChapter('${prevCh.id}')">➡️ ${prevCh.chapterNum}: ${prevCh.title}</button>` : '<div></div>'}
                ${nextCh ? `<button class="deadman-tab-btn active" onclick="openDeadmanChapter('${nextCh.id}')">${nextCh.chapterNum}: ${nextCh.title} ⬅️</button>` : ''}
            </div>
        </div>
    `;
    window.scrollTo(0, 0);
}