// ==========================================
// === קובץ app_book_deadman.js ===
// ניהול מדור "ספרים" - A Manual of Acupuncture (Peter Deadman)
// מותאם 1:1 לעיצוב הכרטיסיות של app_books.js
// ==========================================

const DEADMAN_CARD_GRADIENTS = [
    ['#1e3c72', '#2a5298'], // פרק 1 - ערוצים
    ['#6c5ce7', '#a29bfe'], // פרק 2 - קטגוריות נקודות
    ['#0984e3', '#00cec9'], // פרק 3 - שיטות בחירה
    ['#d63031', '#e17055'], // פרק 4 - מיקום ובטיחות
    ['#00b894', '#55efc4'], // פרק 5 - ריאות
    ['#e67e22', '#f39c12'], // המשך פרקים
    ['#2c3e50', '#4ca1af'],
    ['#8e44ad', '#c0392b']
];

function getDeadmanChaptersList() {
    if (typeof deadmanBookData === 'undefined') return [];
    if (Array.isArray(deadmanBookData)) return deadmanBookData;
    return Object.keys(deadmanBookData).map(key => ({
        id: key,
        ...deadmanBookData[key]
    }));
}

function getDeadmanColors(item, index) {
    if (item.color1 && item.color2) return [item.color1, item.color2];
    return DEADMAN_CARD_GRADIENTS[index % DEADMAN_CARD_GRADIENTS.length];
}

function openDeadmanIndex() {
    if (typeof saveCurrentScroll === 'function') saveCurrentScroll();
    currentView = 'book_deadman_index';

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

    const chapters = getDeadmanChaptersList();
    let cardsHTML = '<div class="topics-grid">';

    chapters.forEach((item, idx) => {
        const [c1, c2] = getDeadmanColors(item, idx);
        const gradientStyle = `background: linear-gradient(135deg, ${c1} 0%, ${c2} 100%);`;
        const displayTitle = item.chapterNum ? `${item.chapterNum}: ${item.title}` : item.title;

        cardsHTML += `
            <div class="topic-card theme-box" onclick="openDeadmanChapter('${item.id}')">
                <div class="topic-gradient-header" style="${gradientStyle}">
                    <div class="topic-icon-floating">${item.icon || '📘'}</div>
                </div>
                <div class="topic-card-content">
                    <h3>${displayTitle}</h3>
                    <p>${item.subtitle || item.summary || ''}</p>
                </div>
            </div>
        `;
    });

    cardsHTML += '</div>';

    document.getElementById('content-area').innerHTML = `
        <div style="text-align: center; margin-bottom: 35px;">
            <span style="background: #2a5298; color: white; padding: 4px 14px; border-radius: 50px; font-size: 0.85rem; font-weight: bold;">${chapters.length} פרקים זמינים • יסודות ומרידיאנים</span>
            <h1 style="color: var(--ink); margin: 12px 0 8px 0;">A Manual of Acupuncture</h1>
            <p style="color: #636e72; font-size: 1.1rem; margin: 0;">סיכומי עומק בעברית מתוך ספרם של Peter Deadman, Mazin Al-Khafaji & Kevin Baker</p>
        </div>
        ${cardsHTML}
    `;

    window.scrollTo(0, 0);
    if (typeof updateStudyToolsVisibility === 'function') updateStudyToolsVisibility();
}

function openDeadmanChapter(chapterId) {
    const chapters = getDeadmanChaptersList();
    const idx = chapters.findIndex(c => c.id === chapterId);
    if (idx === -1) {
        console.error('Deadman chapter not found:', chapterId);
        return;
    }

    const chapter = chapters[idx];
    const [c1, c2] = getDeadmanColors(chapter, idx);
    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    if (typeof saveCurrentScroll === 'function') saveCurrentScroll();
    currentView = 'book_deadman_' + chapterId;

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

    const navFooterHTML = `
        <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eaeaea;">
            ${prevCh ? `<button onclick="openDeadmanChapter('${prevCh.id}')" style="background: var(--ink); color: #fff; padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer;">➡️ ${prevCh.chapterNum || ''}: ${prevCh.title}</button>` : '<div></div>'}
            ${nextCh ? `<button onclick="openDeadmanChapter('${nextCh.id}')" style="background: linear-gradient(135deg, ${c1} 0%, ${c2} 100%); color: #fff; padding: 10px 18px; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">${nextCh.chapterNum || ''}: ${nextCh.title} ⬅️</button>` : ''}
        </div>
    `;

    document.getElementById('content-area').innerHTML = `
        <button onclick="openDeadmanIndex()" style="background: var(--ink); color: #fff; padding: 10px 20px; border: none; border-radius: 8px; margin-bottom: 20px; cursor: pointer; transition: 0.2s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">⬅ חזור לפרקי הספר</button>
        <div class="article-container theme-box">
            <div style="background: linear-gradient(135deg, ${c1} 0%, ${c2} 100%); padding: 30px; border-radius: 15px; margin-bottom: 30px; color: white; text-align: center; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                <div style="font-size: 3rem; margin-bottom: 10px;">${chapter.icon || '📘'}</div>
                <h1 style="margin: 0 0 10px 0; font-size: 2.1rem; color: white;">${chapter.chapterNum ? `${chapter.chapterNum}: ` : ''}${chapter.title}</h1>
                <p style="margin: 0; font-size: 1.05rem; opacity: 0.95;">${chapter.subtitle || ''}</p>
            </div>
            
            <div class="article-content" style="font-size: 1.1rem; line-height: 1.75; color: var(--ink);">
                ${chapter.content}
                ${navFooterHTML}
            </div>
        </div>
    `;

    window.scrollTo(0, 0);
    if (typeof updateStudyToolsVisibility === 'function') updateStudyToolsVisibility();
}