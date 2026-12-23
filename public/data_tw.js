// ==========================================
// === קובץ data_tw.js ===
// מרידיאן תלת-מחמם – Triple Warmer (Hand Shao Yang)
// מבוסס אך ורק על מצגת מכללת ארזים (16 נקודות + הכנה לתמונות)
// ==========================================

if (typeof data !== 'undefined') {
    data['TW'] = {
        title: "מרידיאן תלת מחמם (TRIPLE WARMER MERIDIAN - 三焦)",
        element: "אש",
        hours: "21:00-23:00 (מקביל בשעון: SP)",
        layer: "Hand Shao Yang",
        partner: "מעטפת הלב (PC) | בן זוג שכבתי: כיס המרה (GB)",
        insideM: "<br><strong>2. פנימי:</strong> PC ← מחמם אמצעי (REN-12) ← מחמם תחתון ← יורד אל הנקודה BL-39.<br><strong>3. מתחיל פנימי:</strong> REN-17 ← יוצא ב-supraclavicular fossa ← צוואר ← אחורי האוזן ומתעקל סביבה ← פנימי: רקה ← לחי ← תחתית העין.<br><strong>4. אוזן:</strong> נכנס לתוך האוזן ← יוצא בקדמת האוזן ← לחי ← קנטוס חיצוני של העין ונפגש עם מרידיאן ה-GB.",
        general: "<br><strong>1. חיצוני:</strong> חלק אולנארי של קצה אצבע 4 ← בין עצמות מטקרפאליות 4 ו-5 ← חלק פוסטריורי של האמה בין הרדיוס לאולנה ← אולקרנון ← חלק פוסטריורי-לטראלי של הזרוע ← חלק פוסטריורי של הכתף ← DU-14 ← ST-12 ← נכנס פנימה לנקודה REN-17.<br><br><strong>תפקודי TW:</strong><br>1. שר ההשקיה: וויסות נוזלים בכל הגוף, וויסות מעברי המים. קשר אש-מים: אחראי על וויסות טמפרטורה.<br>2. שדירת ה-YUAN QI: לקיחת אנרגיה מה-KID והפצתה לכל האיברים. תנועה הכרחית לתהליכי ייצור ותנועת הצ'י בגוף.<br>3. הרקמה המקשרת בין שלושת חלקי הגוף: אחראי על תקשורת בין החלקים.<br><br><strong>קשר לפתולוגיות:</strong><br>1. אלמנט האש: סימפטומים שקשורים בחום (חיצוני או פנימי).<br>2. סימפטומים שקשורים לנוזלים: בצקות, הצטברות ליחה, הצטברות שתן.<br>3. סטגנציות של נוזלים, צ'י ודם כגון נודולות, גושים, גידולים.<br>4. סינדרומים של SHAO YANG: חיצוני או פנימי (וויסות טמפ').<br>5. בעיות מערביות שקשורות ל: א. מערכת הלימפה (דלקות, נפיחויות, בעיות במערכת החיסון). ב. מערכת הורמונלית (בלוטת התריס, אדרנל). ג. רקמות חיבור.",
        points: [
            {
                id: 'TW-1',
                name: 'Guan Chong (Rushing Pass)',
                heb: '',
                elm: 'metal',
                elmN: 'אלמנט: מתכת',
                tags: ['באר - Jing-Well'],
                loc: '0.1 צון אולנרית לפינת הציפורן של אצבע הקמיצה.',
                func: '1. TMM.',
                ind: '-',
                img: 'images/TW/TW1.jpg'
            },
            {
                id: 'TW-2',
                name: 'Ye Men (Fluids Door)',
                heb: '',
                elm: 'water',
                elmN: 'אלמנט: מים',
                tags: ['מעיין - Ying-Spring'],
                loc: 'בין הקמיצה לזרת, 0.5 צון פרוקסימלית ל"קרום השחייה" ("קרום הברווז").',
                func: '1. מטיבה עם האוזניים.<br>2. עוזרת לוויסות נוזלים בגוף.',
                ind: '1. נוזלים באוזניים.',
                img: 'images/TW/TW2.jpg'
            },
            {
                id: 'TW-3',
                name: 'Zhong Zhu (Central Island)',
                heb: '',
                elm: 'wood',
                elmN: 'אלמנט: עץ',
                tags: ['פלג - Shu-Stream', 'חיזוק - Tonification'],
                loc: 'בצד הדורסלי של כף היד, בשקע מעט פרוקסימלית למפרק המטקרפו-פלאנגיאלי של העצמות הרביעית והחמישית.',
                func: '1. מוציאה רוח מה-SHAO YANG.<br>2. מיטיבה עם האוזניים.<br>3. מפעילה את המרידיאן ועוזרת לכאב.',
                ind: '1. כאבי אוזניים, דלקות אוזניים, טיניטוס.<br>2. כאבים לאורך המרידיאן.',
                img: 'images/TW/TW3.jpg'
            },
            {
                id: 'TW-4',
                name: 'Yang Chi (Yang Pool)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['מקור - Yuan'],
                loc: 'בצד הדורסלי של קפל שורש כף היד, בשקע בין הגידים EXTENSOR DIGITORUM COMMUNIS ו-EXTENSOR DIGITI MINIMI.',
                func: '1. מחזקת תפקוד ה-TW.<br>2. מפיצה ומפזרת YUAN QI.',
                ind: '-',
                img: 'images/TW/TW4.jpg'
            },
            {
                id: 'TW-5',
                name: 'Wai Guan (Outer Pass)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['חיבור - Luo', 'פתיחת Yang Wei'],
                loc: '2 צון פרוקסימלית ל-TW-4, בשקע שבין עצם הרדיוס ועצם האולנה, בצד הרדיאלי של גיד ה-EXTENSOR DIGITORUM COMMUNIS.',
                func: '1. מסלקת רוח ומשחררת חיצון.<br>2. מיטיבה עם הראש והאוזניים.<br>3. פותחת את ה-YANG WEI.<br>4. מוציאה חום.',
                ind: '1. חום, נזלת צהובה, כאבי ראש, לימפה נפוחה.<br>2. כאבים בפלג גוף עליון (SHAO YANG).',
                img: 'images/TW/TW5.jpg'
            },
            {
                id: 'TW-6',
                name: 'Zhi Gou (Branch Ditch)',
                heb: '',
                elm: 'fire',
                elmN: 'אלמנט: אש',
                tags: ['נהר - Jing-River', 'שעה - Horary'],
                loc: '3 צון פרוקסימלית ל-TW-4, בשקע שבין עצם הרדיוס ועצם האולנה, בצד הרדיאלי של גיד ה-EXTENSOR DIGITORUM COMMUNIS.',
                func: '1. מניעה QI ומוציאה חום משלושת המחממים.<br>2. מטיבה עם אזור הצלעות.<br>3. מניעה את המעיים.',
                ind: '1. כאבים באזור הצלעות.<br>2. עצירות.',
                img: 'images/TW/TW6.jpg'
            },
            {
                id: 'TW-7',
                name: 'Hui Zong (Converging and Gathering)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['הצטברות - Xi-Cleft'],
                loc: '3 צון פרוקסימלית ל-TW-4, בגובה ובצד האולנרי של TW-6, בשקע בין עצם האולנה וגיד ה-EXTENSOR DIGITORUM COMMUNIS.',
                func: '-',
                ind: '-',
                img: 'images/TW/TW7.jpg'
            },
            {
                id: 'TW-8',
                name: 'San Yang Luo',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: [],
                loc: '4 צון פרוקסימלית ל-TW-4, בשקע שבין עצם הרדיוס ועצם האולנה, בצד הרדיאלי של גיד ה-EXTENSOR DIGITORUM COMMUNIS.',
                func: '-',
                ind: '-',
                img: 'images/TW/TW8.jpg'
            },
            {
                id: 'TW-10',
                name: 'Tian Jing (Heavenly Well)',
                heb: '',
                elm: 'earth',
                elmN: 'אלמנט: אדמה',
                tags: ['ים - He-Sea', 'פיזור - Sedation'],
                loc: 'כאשר המרפק מכופף, הנקודה נמצאת בשקע 1 צון פרוקסימלית לאולקרנון.',
                func: '1. מתמירה ליחה ולחות, ומטפלת בגושים.',
                ind: '1. ציסטות, גוייטר, לימפה נפוחה.',
                img: 'images/TW/TW10.jpg'
            },
            {
                id: 'TW-14',
                name: 'Jian Liao (Shoulder Hollow)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: [],
                loc: 'בשקע פוסטריורי ואינפריורי לקצה הלטרלי של האקרומיון, מוצא שריר ה-DELTOID.',
                func: '1. מקומית לכתף.',
                ind: '1. כאבים בכתף.',
                img: 'images/TW/TW14.jpg'
            },
            {
                id: 'TW-15',
                name: 'Tian Liao (Heavenly Hollow)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: [],
                loc: 'בשקע באמצע הדרך בין GB-21 לבין SI-13.',
                func: '1. מניעה QI ומטפלת בכאב.',
                ind: '1. כאבים בכתף ובשריר ה-TRAPEZIUS.<br>2. יכולה להחליף את GB-21.',
                img: 'images/TW/TW15.jpg'
            },
            {
                id: 'TW-16',
                name: 'Tian You (Window of Heaven)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['אשנב לרקיע - Window of Heaven'],
                loc: 'בגבול הפוסטריורי של שריר ה-STERNOCLEIDOMASTOID בגובה זווית המנדיבולה.',
                func: '-',
                ind: '-',
                img: 'images/TW/TW16.jpg'
            },
            {
                id: 'TW-17',
                name: 'Yi Feng (Wind Screen)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: ['מפגש עם GB'],
                loc: 'מאחורי תנוך האוזן, בין ה-RAMUS של המנדיבולה לבין ה-MASTOID PROCESS.',
                func: '1. מוציאה רוח בעיקר מהפנים.<br>2. מטיבה עם האוזניים.',
                ind: '1. שיתוק פנים.<br>2. כאבי אוזניים.<br>3. טיניטוס.',
                img: 'images/TW/TW17.jpg'
            },
            {
                id: 'TW-20',
                name: 'Jiao Sun (Angle Vertex)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: [],
                loc: 'בצד הראש, בקו ה-APEX של האוזן, כאשר האוזן מקופלת קדימה.',
                func: '-',
                ind: '-',
                img: 'images/TW/TW20.jpg'
            },
            {
                id: 'TW-21',
                name: 'Er Men (Ear Gate)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: [],
                loc: 'בשקע אנטריורית ל-SUPRATRAGIC NOTCH ומעט סופריורית ל-CONDYLOID PROCESS של המנדיבולה.',
                func: '1. מטיבה עם האוזניים.',
                ind: '1. כאבים באוזניים.<br>2. טיניטוס.',
                img: 'images/TW/TW21.jpg'
            },
            {
                id: 'TW-23',
                name: 'Si Zhu Kong (Silk Bamboo Hollow)',
                heb: '',
                elm: 'none',
                elmN: '',
                tags: [],
                loc: 'בשקע ב-SUPRAORBITAL MARGIN בקצה הלטרלי של הגבה.',
                func: '1. מטיבה עם העיניים.',
                ind: '1. שיתוק פנים, בעיות של העפעף.',
                img: 'images/TW/TW23.jpg'
            }
        ]
    };
}