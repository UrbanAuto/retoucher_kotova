/* =====================================================================
   ЗМІСТ САЙТУ — редагуйте тут.
   Кожен текст має дві мови: en (англійська) і uk (українська).
   Щоб додати роботу: створіть папку assets/works/<назва>/ з файлами
   after.jpg і before.jpg (та *-sm.jpg / *-lq.jpg — див. README.md)
   і додайте запис у масив works нижче.
   ===================================================================== */

window.SITE = {
  name: "RETOUCHER_KOTOVA",
  person: "Anna Kotova",
  url: "https://urbanauto.github.io/retoucher_kotova/",

  contacts: {
    email: "retoucher.kotova@gmail.com",
    phone: "+380955796074",
    phoneLabel: "+380 95 579 60 74",
    whatsapp: "https://wa.me/380955796074",
    telegram: "https://t.me/+380955796074",
    instagram: "https://www.instagram.com/retoucher_kotova/",
    instagramHandle: "@retoucher_kotova",
    threads: "https://www.threads.com/@retoucher_kotova",
    timezone: { en: "Kyiv, UTC+2", uk: "Київ, UTC+2" },
    replyTime: { en: "I reply within 24 hours", uk: "Відповідаю протягом 24 годин" }
  },

  categories: [
    { id: "beauty", en: "Beauty", uk: "Beauty" },
    { id: "fashion", en: "Fashion", uk: "Fashion" }
  ],

  roles: {
    photo: { en: "Photographer", uk: "Фотограф" },
    mua: { en: "Makeup", uk: "Візажист" },
    hair: { en: "Hair", uk: "Зачіска" },
    model: { en: "Model", uk: "Модель" },
    stylist: { en: "Stylist", uk: "Стиліст" },
    brand: { en: "Brand", uk: "Бренд" }
  },

  /* ---------------- РОБОТИ ----------------
     slug      — назва папки в assets/works і адреса сторінки кейсу
     featured  — показувати на головній
     pairs     — пари кадрів До/Після (файли в папці роботи)
     details   — наближення 100%: точка фокусу x/y у відсотках
     personal  — навчальний / власний проєкт (показується позначка)
     post      — код допису в Instagram (для стрічки на головній)       */
  works: [
    {
      slug: "blue-light-portrait",
      post: "DhENzh2JR12", // допис в Instagram
      title: { en: "Blue Hour", uk: "Синя година" },
      cats: ["beauty"],
      date: "2026-12-17",
      featured: true,
      w: 1134, h: 1512,
      credits: [{ role: "model", handle: "neeiaiesh" }],
      pairs: [
        { after: "after", before: "before" }
      ],
      summary: {
        en: "Editorial beauty under hard cobalt light: clean skin with real texture and a bold red lip.",
        uk: "Editorial beauty у жорсткому кобальтовому світлі: чиста шкіра з живою текстурою і яскраві червоні губи."
      },
      done: {
        en: ["Skin cleanup with preserved texture", "Dodge & burn, face volume", "Red lip recolour", "Eyes, brows and glasses reflections", "Cobalt colour palette"],
        uk: ["Чистка шкіри зі збереженням текстури", "Dodge & burn, обʼєм обличчя", "Перефарбування губ у червоний", "Очі, брови й відблиски окулярів", "Кобальтова кольорова палітра"]
      },
      details: [
        { x: 55, y: 43, label: { en: "Eyes", uk: "Очі" } },
        { x: 63, y: 60, label: { en: "Lips", uk: "Губи" } },
        { x: 40, y: 50, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "citrus-makeup",
      post: "DhQ3GfvlVyO", // допис в Instagram
      title: { en: "Citrus", uk: "Цитрус" },
      cats: ["beauty"],
      date: "2026-12-22",
      featured: true,
      w: 1080, h: 1620,
      credits: [{ role: "photo", handle: "mehdiesmaeiliph" }],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Graphic beauty portrait: blazing orange eye makeup on a sunny yellow background, even glowing skin and sleek hair.",
        uk: "Графічний beauty-портрет: яскравий помаранчевий макіяж очей на сонячному жовтому фоні, рівна сяйлива шкіра й гладке волосся."
      },
      done: {
        en: ["Skin retouch with preserved texture", "Dodge & burn, face volume", "Eye makeup and eye contrast", "Hair cleanup", "Color correction"],
        uk: ["Ретуш шкіри зі збереженням текстури", "Dodge & burn, об'єм обличчя", "Макіяж і контраст очей", "Чистка волосся", "Кольорокорекція"]
      },
      details: [
        { x: 36, y: 44, label: { en: "Eye", uk: "Око" } },
        { x: 52, y: 67, label: { en: "Lips", uk: "Губи" } },
        { x: 40, y: 55, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "ekaterina-natural-skin",
      post: "DhGWK-lFX4d", // допис в Instagram
      title: { en: "Natural Skin", uk: "Натуральна шкіра" },
      cats: ["beauty"],
      date: "2026-12-18",
      featured: true,
      w: 1080, h: 1350,
      credits: [{ role: "model", handle: "ekaterina_krasunia" }],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Skincare close-up: glowing, natural skin and a clean product texture — no plastic effect.",
        uk: "Skincare-кадр крупним планом: сяйлива натуральна шкіра і чиста текстура крему без ефекту «пластику»."
      },
      done: {
        en: ["Delicate skin cleanup", "Texture kept at 100%", "Cream texture shaping", "Warm, even skin tone"],
        uk: ["Делікатна чистка шкіри", "Текстура збережена на 100%", "Форма й текстура крему", "Теплий рівний тон шкіри"]
      },
      details: [
        { x: 40, y: 38, label: { en: "Eye", uk: "Око" } },
        { x: 64, y: 45, label: { en: "Product", uk: "Продукт" } },
        { x: 30, y: 58, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "lujain-rose",
      post: "Dg28VBECHsi", // допис в Instagram
      title: { en: "Golden Rose", uk: "Золота троянда" },
      cats: ["beauty"],
      date: "2026-12-12",
      featured: true,
      w: 1200, h: 1800,
      credits: [
        { role: "photo", handle: "victor_baz_photo" },
        { role: "mua", handle: "makeup_by_victor" },
        { role: "model", handle: "lujain_bassam1" }
      ],
      pairs: [{ after: "after", before: "before" }],
      extra: [{ file: "detail", w: 1200, h: 1600 }],
      summary: {
        en: "High-end beauty close-up: glass skin, freckles kept, deeper contrast and warm golden tones.",
        uk: "High-end beauty крупним планом: «скляна» шкіра, збережені веснянки, глибший контраст і теплі золоті тони."
      },
      done: {
        en: ["High-end skin retouch", "Freckles and pores preserved", "Dodge & burn", "Eyes and brows", "Warm colour grading"],
        uk: ["High-end ретуш шкіри", "Збережені веснянки й пори", "Dodge & burn", "Очі та брови", "Тепла кольорокорекція"]
      },
      details: [
        { x: 59, y: 29, label: { en: "Eye", uk: "Око" } },
        { x: 29, y: 70, label: { en: "Lips", uk: "Губи" } },
        { x: 62, y: 46, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "arina-fashion-color",
      post: "DhFnLMvlYvm", // допис в Instagram
      title: { en: "Bronze", uk: "Бронза" },
      cats: ["fashion"],
      date: "2026-12-18",
      featured: true,
      personal: true,
      w: 1080, h: 1350,
      credits: [
        { role: "photo", handle: "photography.retouch" },
        { role: "mua", handle: "tw_muah" },
        { role: "model", handle: "arinetsss" }
      ],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Fashion frame with a cinematic colour story: deep green backdrop, bronze skin, sculpted body.",
        uk: "Fashion-кадр з кінематографічним кольором: глибокий зелений фон, бронзова шкіра, скульптурне тіло."
      },
      done: {
        en: ["Skin and body retouch", "Fabric folds cleanup", "Background rebuild", "Cinematic colour grading"],
        uk: ["Ретуш шкіри й тіла", "Чистка складок тканини", "Перебудова фону", "Кінематографічна кольорокорекція"]
      }
    },
    {
      slug: "lujain-flowers",
      post: "DhBJLFECONu", // допис в Instagram
      title: { en: "Wild Flowers", uk: "Польові квіти" },
      cats: ["beauty"],
      date: "2026-12-16",
      w: 1000, h: 1500,
      credits: [
        { role: "photo", handle: "victor_baz_photo" },
        { role: "mua", handle: "makeup_by_victor" },
        { role: "model", handle: "lujain_bassam1" }
      ],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Fresh beauty portrait: luminous skin, soft blush and a natural smile — light, airy colour.",
        uk: "Свіжий beauty-портрет: сяйлива шкіра, ніжний рум'янець і природна усмішка — легкий, повітряний колір."
      },
      done: {
        en: ["Natural skin retouch", "Teeth and smile", "Flyaway hair cleanup", "Soft colour correction"],
        uk: ["Натуральна ретуш шкіри", "Зуби й усмішка", "Чистка волосся, що вибивається", "М'яка кольорокорекція"]
      },
      details: [
        { x: 38, y: 31, label: { en: "Eyes", uk: "Очі" } },
        { x: 30, y: 50, label: { en: "Smile", uk: "Усмішка" } },
        { x: 40, y: 44, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "blue-light-glasses",
      title: { en: "Blue Hour II", uk: "Синя година II" },
      cats: ["beauty"],
      date: "2026-12-17",
      w: 1134, h: 1700,
      credits: [{ role: "model", handle: "neeiaiesh" }],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "A strip of light across the face: clean skin with freckles, a deep red lip and saturated cobalt shadows.",
        uk: "Смуга світла на обличчі: чиста шкіра з веснянками, глибокі червоні губи й насичені кобальтові тіні."
      },
      done: {
        en: ["Skin cleanup with preserved texture", "Red lip recolour", "Eyes and glasses reflections", "Cobalt color correction"],
        uk: ["Чистка шкіри зі збереженням текстури", "Перефарбування губ у червоний", "Очі й відблиски окулярів", "Кобальтова кольорокорекція"]
      },
      details: [
        { x: 42, y: 54, label: { en: "Eyes", uk: "Очі" } },
        { x: 58, y: 80, label: { en: "Lips", uk: "Губи" } },
        { x: 34, y: 70, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "rose-blush-beauty",
      post: "DhBIrB0CHEW", // допис в Instagram
      title: { en: "Rose Blush", uk: "Рожевий рум'янець" },
      cats: ["beauty"],
      date: "2026-12-16",
      featured: true,
      w: 1133, h: 1700,
      credits: [],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Close-up beauty: wet-look skin, rosy makeup emphasised, crisp eyes.",
        uk: "Beauty крупним планом: шкіра з ефектом вологи, підкреслений рожевий макіяж, чіткі очі."
      },
      done: {
        en: ["Skin cleanup with texture", "Makeup enhancement", "Eye contrast", "Pink colour balance"],
        uk: ["Чистка шкіри з текстурою", "Підсилення макіяжу", "Контраст очей", "Рожевий кольоровий баланс"]
      },
      details: [
        { x: 40, y: 32, label: { en: "Eye", uk: "Око" } },
        { x: 61, y: 77, label: { en: "Lips", uk: "Губи" } },
        { x: 26, y: 50, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "studio-shadow-fashion",
      post: "DhBHdMOCOVi", // допис в Instagram
      title: { en: "Studio Shadows", uk: "Студійні тіні" },
      cats: ["fashion"],
      date: "2026-12-16",
      w: 1201, h: 1800,
      credits: [
        { role: "photo", handle: "inga__cebotari" },
        { role: "mua", handle: "nurcanmua" }
      ],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Fashion editorial: a flat studio frame turned into a moody scene with painted light and shadow.",
        uk: "Fashion editorial: плаский студійний кадр перетворено на атмосферну сцену з намальованим світлом і тінню."
      },
      done: {
        en: ["Creative background with light & shadow", "Skin and body", "Clothing cleanup", "Colour grading"],
        uk: ["Креативний фон зі світлом і тінню", "Шкіра й тіло", "Чистка одягу", "Кольорокорекція"]
      }
    },
    {
      slug: "blue-motion-grading",
      post: "Dg-z1bLiM6u", // допис в Instagram
      title: { en: "Blue Motion", uk: "Синій рух" },
      cats: ["fashion"],
      date: "2026-12-15",
      personal: true,
      w: 1134, h: 1700,
      credits: [],
      pairs: [{ after: "after", before: "before" }],
      summary: {
        en: "Colour experiment: a neutral studio shot reimagined with an icy blue palette and motion.",
        uk: "Експеримент із кольором: нейтральний студійний кадр, переосмислений у крижаній синій палітрі з рухом."
      },
      done: {
        en: ["Colour grading", "Motion effect", "Background toning", "Skin and denim retouch"],
        uk: ["Кольорокорекція", "Ефект руху", "Тонування фону", "Ретуш шкіри й деніму"]
      }
    }
  ],

  /* ---------------- ПОСЛУГИ ----------------
     price — ціна «від» за 1 фото в USD (число) або null = «за запитом».
     Прайс Анни від 22.12.2026.
     Курси валют для перемикача — у rates (скільки одиниць валюти за $1).
     Курс НБУ на 15.12.2026: $1 = 45,34 грн, €1 = 48,79 грн.          */
  currency: "USD",
  rates: { USD: 1, EUR: 0.93, UAH: 45.3 },

  services: [
    {
      id: "color", example: "arina-fashion-color", home: true,
      title: { en: "Color correction only", uk: "Лише кольорокорекція" },
      card: { en: "Color", uk: "Колір" },
      short: { en: "Basic color correction: clean color and balanced light, no retouching.", uk: "Базова кольорокорекція: чистий колір і збалансоване світло, без ретуші." },
      includes: { en: "Basic color correction. Retouching is not included", uk: "Базова кольорокорекція. Ретуш не входить" },
      price: 20
    },
    {
      id: "basic", example: "ekaterina-natural-skin", home: true,
      title: { en: "Basic skin retouching", uk: "Базова ретуш шкіри" },
      card: { en: "Basic skin", uk: "Базова ретуш" },
      short: { en: "Standard retouching: I remove the large, noticeable flaws and keep the skin alive.", uk: "Звичайна ретуш: прибираю великі, помітні недоліки й зберігаю живу шкіру." },
      includes: { en: "Removal of major flaws. Color correction is not included", uk: "Усунення значних недоліків. Кольорокорекція не входить" },
      price: 25
    },
    {
      id: "beauty", example: "citrus-makeup", home: true,
      title: { en: "Detailed beauty retouching with color correction", uk: "Детальна beauty-ретуш з кольорокорекцією" },
      card: { en: "Beauty retouch", uk: "Beauty-ретуш" },
      short: { en: "Full skin retouching, from major flaws to the smallest details, with harmonious tones and color.", uk: "Повна ретуш шкіри, від значних недоліків до найменших деталей, з гармонійними тонами й кольором." },
      includes: { en: "Major and minor skin flaws, evening out tones for harmony, hair work if needed, color correction", uk: "Значні й незначні недоліки шкіри, вирівнювання тонів для гармонійності, робота з волоссям за необхідності, кольорокорекція" },
      price: 35
    }
  ],

  // строк однаковий для всіх послуг: індивідуально
  time: { en: "Individually, depending on the number of photos and the complexity of the work", uk: "Індивідуально, залежно від кількості фото і складності роботи" },

  // термінова ретуш: у скільки разів зростає ціна
  urgent: { multiplier: 2 },

  prepayment: 50,

  process: [
    { en: ["Request", "A form or a message in any messenger."], uk: ["Заявка", "Форма або повідомлення в будь-якому месенджері."] },
    { en: ["Brief", "References, number of photos, price and deadline."], uk: ["Обговорення", "Референси, кількість фото, ціна і строк."] },
    { en: ["Prepayment & files", "50% prepayment and file transfer."], uk: ["Передоплата і файли", "Передоплата 50% і передача файлів."] },
    { en: ["Retouch & preview", "I retouch and show you the result."], uk: ["Ретуш і показ", "Ретушую і показую результат."] },
    { en: ["Final files", "Minor revisions, final payment, full-quality files."], uk: ["Фінальні файли", "Незначні правки, оплата решти, файли у високій якості."] }
  ],

  /* ---------------- FAQ (чернетка, перевірте відповіді) ---------------- */
  faq: [
    { q: { en: "How much does retouching cost and what affects the price?", uk: "Скільки коштує ретуш і від чого залежить ціна?" },
      a: { en: "Color correction starts from $20 per photo, basic skin retouching from $25, detailed beauty retouching with color correction from $35. The final price depends on the complexity, the number of photos and the deadline. Send me a few frames and I'll give you an exact quote the same day.", uk: "Кольорокорекція — від $20 за фото, базова ретуш шкіри — від $25, детальна beauty-ретуш з кольорокорекцією — від $35. Остаточна ціна залежить від складності, кількості фото і строку. Надішліть кілька кадрів — назву точну вартість того ж дня." } },
    { q: { en: "How fast do you work?", uk: "Як швидко ви робите роботу?" },
      a: { en: "The deadline is set individually: first I look at the number of photos and the complexity of the work. If it is urgent, I adjust to the time you need; urgent retouching costs double (×2).", uk: "Строк визначаємо індивідуально: спершу я оцінюю кількість фото і складність роботи. Якщо потрібно терміново, підлаштуюся під ваш час; термінова ретуш коштує вдвічі дорожче (×2)." } },
    { q: { en: "What format should I send files in?", uk: "У якому форматі надсилати файли?" },
      a: { en: "RAW or TIFF/JPEG in maximum quality, plus references and wishes. Google Drive or WeTransfer links work best.", uk: "RAW або TIFF/JPEG максимальної якості, а також референси й побажання. Найзручніше — посилання на Google Drive або WeTransfer." } },
    { q: { en: "Are revisions included in the price?", uk: "Чи входять правки у вартість?" },
      a: { en: "Minor revisions are included in the price. If the overall retouching concept we agreed on at the start changes, the work is done again from scratch. That is a new scope of work, so the total price doubles (×2).", uk: "Незначні правки входять у вартість. Якщо ж змінюється загальна концепція ретуші, яку ми погодили на початку співпраці, робота виконується заново, з чистого аркуша. Це вже новий обсяг роботи, тому загальна вартість подвоюється (×2)." } },
    { q: { en: "Do you work with international clients? How do I pay?", uk: "Чи працюєте з іноземними клієнтами і як оплатити?" },
      a: { en: "Yes, I take orders from any country. We agree on a convenient payment method before the start.", uk: "Так, беру замовлення з будь-якої країни. Зручний спосіб оплати узгоджуємо перед стартом." } },
    { q: { en: "Can you do a test photo?", uk: "Чи можна зробити тестове фото?" },
      a: { en: "Write to me and we'll discuss a test frame for your project.", uk: "Напишіть мені — обговоримо тестовий кадр для вашого проєкту." } },
    { q: { en: "Do you publish my photos in your portfolio?", uk: "Чи публікуєте ви мої фото в портфоліо?" },
      a: { en: "Only with your consent, and with credits to your team.", uk: "Лише з вашої згоди і з кредитами вашої команди." } },
    { q: { en: "Do you keep skin texture?", uk: "Чи зберігаєте ви текстуру шкіри?" },
      a: { en: "Always. My approach is to keep skin alive: pores, freckles and character stay — only distractions go.", uk: "Завжди. Мій підхід — зберегти живу шкіру: пори, веснянки й характер лишаються, зникає лише те, що відволікає." } }
  ],

  /* ---------------- ВІДГУКИ ----------------
     Додавайте лише реальні відгуки зі згоди авторів:
     { text: {en,uk}, name: "Ім'я", role: "photo|model|brand", handle: "nickname" } */
  reviews: [],

  /* ---------------- ЦИФРИ ----------------
     Блок «Факти» з'явиться на головній, щойно ви впишете реальні цифри:
     { value: 500, suffix: "+", label: { en: "photos retouched", uk: "оброблених фото" } } */
  stats: []
};
