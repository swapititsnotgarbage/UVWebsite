// ==========================================
// === קובץ data_pc.js ===
// מרידיאן מעטפת הלב – Pericardium (Hand Jue Yin)
// מבוסס אך ורק על מצגת מכללת ארזים (8 נקודות + הכנה לתמונות)
// ==========================================

if (typeof data !== 'undefined') {
    data['PC'] = {
        title: "מרידיאן מעטפת הלב (PERICARDIUM MERIDIAN - 心包)",
        element: "אש",
        hours: "19:00-21:00 (מקביל בשעון: ST)",
        layer: "Hand Jue Yin",
        partner: "מחמם משולש (TW) | בן זוג שכבתי: כבד (LIV)",
        insideM: "<br><strong>1. פנימי:</strong> מתחיל בחזה מה-Pericardium, יורד אל הבטן דרך המחמם העליון, מחמם אמצעי ומחמם תחתון.<br><strong>2. פנימי:</strong> Pericardium ← מרווח בין-צלעי רביעי, 1 צון לטראלית לפיטמה (5 צון מקו האמצע).<br><strong>4. פנימי:</strong> PC-8 ← קצה אצבע רביעית ונפגש עם מרידיאן ה-TW.",
        general: "<br><strong>3. חיצוני:</strong> מתעקל סביב הקפל האקסילארי ויורד בחלק האנטריורי של הזרוע בין מרידיאן ה-HT ומרידיאן ה-LU, ממשיך לאורך האמה בין הגידים Palmaris Longus ו-Flexor Carpi Radialis למרכז כף היד ומסתיים בקצה האצבע השלישית.<br><br><strong>תפקודי PC:</strong><br>1. הגנה על הלב – בעיקר מפני פתוגנים של חום, ליחה/לחות.<br><br><strong>יחסים ב-5 האלמנטים:</strong><br>האש היא האמא של האדמה, היא הבן של העץ, היא מבקרת את המתכת, המים מבקרים אותה.",
        points: [
            {
                id: 'PC-1',
                name: 'Tian Chi (Heavenly Pool)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['אשנב לרקיע - Window of Heaven'],
                loc: '1 צון לטרלית ומעט מעל לפטמה, בגובה המרווח הבין-צלעי הרביעי.',
                func: '1. מטיבה עם החזה.<br>2. מרגיעה את הנפש.',
                ind: '1. מסטיטיס.',
                img: 'images/PC/PC1.jpg'
            },
            {
                id: 'PC-3',
                name: 'Qu Ze (Bended Pool)',
                heb: '',
                elm: 'water',
                elmN: 'אלמנט: מים',
                tags: ['ים - He-Sea'],
                loc: 'בקפל הקוביטלי, בשקע בצד האולנרי של גיד השריר ה-BICEPS BRACHII.',
                func: '1. מוציאה חום מרמת ה-QI, XUE, YING.<br>2. מהרמנת קיבה ומעיים ומפסיקה הקאות.',
                ind: '1. מחלות חום, בעיות עור, חוסר מנוחה.<br>2. פה יבש, דימומים, פרכוסי חום, מאניה.<br>3. הקאות דמיות, דלקת מעיים אקוטית.',
                img: 'images/PC/PC3.jpg'
            },
            {
                id: 'PC-4',
                name: 'Xi Men (Cleft Gate)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['הצטברות - Xi-Cleft'],
                loc: '5 צון פרוקסימלית ל-PC-7, בין הגידים PALMARIS LONGUS ו-FLEXOR CARPI RADIALIS.',
                func: '1. מניעה צ\'י ודם בחזה.',
                ind: '1. כאבים בחזה, קצב לב לא סדיר, אנגינה פקטוריס.',
                img: 'images/PC/PC4.jpg'
            },
            {
                id: 'PC-5',
                name: 'Jian Shi (Intermediate Assistance)',
                heb: '',
                elm: 'metal',
                elmN: 'אלמנט: מתכת',
                tags: ['נהר - Jing-River'],
                loc: '3 צון פרוקסימלית ל-PC-7, בין הגידים PALMARIS LONGUS ו-FLEXOR CARPI RADIALIS.',
                func: '1. מתמירה ליחה בעיקר במחמם עליון.<br>2. מרגיעה ומשקיטה את הנפש.',
                ind: '1. אי שקט, בלבול, אי בהירות מנטאלית.<br>2. בחילות, גלעין שיזף, לחץ בחזה.',
                img: 'images/PC/PC5.jpg'
            },
            {
                id: 'PC-6',
                name: 'Nei Guan (Inner Pass)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['חיבור - Luo', 'פתיחת Yin Wei', 'שליטה - Command Point (בית חזה)'],
                loc: '2 צון פרוקסימלית ל-PC-7, בין הגידים PALMARIS LONGUS ו-FLEXOR CARPI RADIALIS.',
                func: '1. מניעה QI בבית החזה.<br>2. מרגיעה את הלב והנפש.<br>3. מהרמנת את הקיבה ומרגיעה בחילות והקאות.<br>4. פותחת את YIN WEI.',
                ind: '1. כאבים בחזה, מועקה בחזה.<br>2. פלפיטציות, אינסומניה, אי שקט.<br>3. בחילות והקאות.',
                img: 'images/PC/PC6.jpg'
            },
            {
                id: 'PC-7',
                name: 'Da Ling (Great Mound)',
                heb: '',
                elm: 'earth',
                elmN: 'אלמנט: אדמה',
                tags: ['פלג - Shu-Stream', 'מקור - Yuan', 'פיזור - Sedation'],
                loc: 'בקפל שורש כף היד, בין הגידים PALMARIS LONGUS ו-FLEXOR CARPI RADIALIS.',
                func: '1. מנקה חום מהלב ומרגיעה את הנפש.<br>2. מהרמנת קיבה ומעיים.',
                ind: '1. אי שקט, אינסומניה.<br>2. כאב בטן עוויתי, הקאות, עוויתות במעיים.',
                img: 'images/PC/PC7.jpg'
            },
            {
                id: 'PC-8',
                name: 'Lao Gong (Work Palace)',
                heb: '',
                elm: 'fire',
                elmN: 'אלמנט: אש',
                tags: ['מעיין - Ying-Spring', 'שעה - Horary'],
                loc: 'בכף היד, בין העצמות המטקרפו-פלאנגיאליות השנייה והשלישית, פרוקסימלית למפרק המטקרפו-פלאנגיאלי.',
                func: '1. מוציאה חום מהלב וה-PC.<br>2. מרגיעה נפש.',
                ind: '1. מאניה דיפרסיה, פריקרדיטיס, צחוק לא מידתי.',
                img: 'images/PC/PC8.jpg'
            },
            {
                id: 'PC-9',
                name: 'Zhong Chong (Middle Rush)',
                heb: '',
                elm: 'wood',
                elmN: 'אלמנט: עץ',
                tags: ['באר - Jing-Well', 'חיזוק - Tonification'],
                loc: 'הנקודה נמצאת במרכז קצה האמה.',
                func: '1. מוציאה חום מה-PC, ומשיבה להכרה.',
                ind: '-',
                img: 'images/PC/PC9.jpg'
            }
        ]
    };
}