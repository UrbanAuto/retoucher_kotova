/* =====================================================================
   ЗМІСТ САЙТУ — редагуйте тут.
   Кожен текст має дві мови: en (англійська) і uk (українська).
   Щоб додати роботу: створіть папку assets/works/<назва>/ з файлами
   after.jpg і before.jpg (та *-sm.jpg / *-lq.jpg — див. README.md)
   і додайте запис у масив works нижче.
   ===================================================================== */

window.SITE = {
  name: "RETOUCHER | KOTOVA",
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
    { id: "fashion", en: "Fashion", uk: "Fashion" },
    { id: "commercial", en: "Commercial", uk: "Commercial" },
    { id: "color", en: "Color grading", uk: "Кольорокорекція" }
  ],

  roles: {
    photo: { en: "Photographer", uk: "Фотограф" },
    mua: { en: "Makeup", uk: "Візажист" },
    hair: { en: "Hair", uk: "Зачіска" },
    model: { en: "Model", uk: "Модель" },
    course: { en: "Course", uk: "Курс" },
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
      cats: ["beauty", "color"],
      date: "2026-12-17",
      featured: true,
      w: 1134, h: 1512,
      credits: [{ role: "model", handle: "neeiaiesh" }],
      pairs: [
        { after: "after", before: "before" },
        { after: "after-2", before: "before-2" }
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
      slug: "ekaterina-natural-skin",
      post: "DhGWK-lFX4d", // допис в Instagram
      title: { en: "Natural Skin", uk: "Натуральна шкіра" },
      cats: ["beauty", "commercial"],
      date: "2026-12-18",
      featured: true,
      w: 1078, h: 1350,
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
      w: 1200, h: 1600,
      credits: [
        { role: "photo", handle: "victor_baz_photo" },
        { role: "mua", handle: "makeup_by_victor" },
        { role: "model", handle: "lujain_bassam1" }
      ],
      pairs: [{ after: "after", before: "before" }],
      extra: ["detail"],
      summary: {
        en: "High-end beauty close-up: glass skin, freckles kept, deeper contrast and warm golden tones.",
        uk: "High-end beauty крупним планом: «скляна» шкіра, збережені веснянки, глибший контраст і теплі золоті тони."
      },
      done: {
        en: ["High-end skin retouch", "Freckles and pores preserved", "Dodge & burn", "Eyes and brows", "Warm colour grading"],
        uk: ["High-end ретуш шкіри", "Збережені веснянки й пори", "Dodge & burn", "Очі та брови", "Тепла кольорокорекція"]
      },
      details: [
        { x: 57, y: 27, label: { en: "Eye", uk: "Око" } },
        { x: 28, y: 74, label: { en: "Lips", uk: "Губи" } },
        { x: 62, y: 52, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "arina-fashion-color",
      post: "DhFnLMvlYvm", // допис в Instagram
      title: { en: "Bronze", uk: "Бронза" },
      cats: ["fashion", "color"],
      date: "2026-12-18",
      featured: true,
      personal: true,
      w: 1080, h: 1350,
      credits: [
        { role: "photo", handle: "photography.retouch" },
        { role: "mua", handle: "tw_muah" },
        { role: "model", handle: "arinetsss" },
        { role: "course", handle: "zubrich_photo" }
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
      featured: true,
      w: 1000, h: 1333,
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
        { x: 31, y: 32, label: { en: "Eyes", uk: "Очі" } },
        { x: 30, y: 52, label: { en: "Smile", uk: "Усмішка" } },
        { x: 44, y: 44, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "rose-blush-beauty",
      post: "DhBIrB0CHEW", // допис в Instagram
      title: { en: "Rose Blush", uk: "Рожевий рум'янець" },
      cats: ["beauty"],
      date: "2026-12-16",
      featured: true,
      w: 1133, h: 1391,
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
        { x: 42, y: 22, label: { en: "Eye", uk: "Око" } },
        { x: 62, y: 78, label: { en: "Lips", uk: "Губи" } },
        { x: 30, y: 48, label: { en: "Skin", uk: "Шкіра" } }
      ]
    },
    {
      slug: "studio-shadow-fashion",
      post: "DhBHdMOCOVi", // допис в Instagram
      title: { en: "Studio Shadows", uk: "Студійні тіні" },
      cats: ["fashion", "color"],
      date: "2026-12-16",
      w: 1201, h: 1601,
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
      cats: ["color", "fashion"],
      date: "2026-12-15",
      personal: true,
      w: 1134, h: 1512,
      credits: [{ role: "course", handle: "zubrich_photo" }],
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
     Ціни — стартові, за ринковими орієнтирами грудня 2026:
       Україна: 100–500 грн за фото; світ: beauty $20–50, e-commerce $3–12.
     Курси валют для перемикача — у rates (скільки одиниць валюти за $1).
     Курс НБУ на 15.12.2026: $1 = 45,34 грн, €1 = 48,79 грн.          */
  currency: "USD",
  rates: { USD: 1, EUR: 0.93, UAH: 45.3 },

  services: [
    {
      id: "beauty", example: "lujain-rose", home: true,
      title: { en: "Beauty retouch (high-end)", uk: "Beauty-ретуш (high-end)" },
      short: { en: "Glass skin that still has pores. Eyes, brows, lips and hair — polished, never plastic.", uk: "«Скляна» шкіра, на якій лишаються пори. Очі, брови, губи й волосся — доглянуті, але не пластикові." },
      includes: { en: "Skin with texture, dodge & burn, eyes, brows, lips, hair, colour", uk: "Шкіра з текстурою, dodge & burn, очі, брови, губи, волосся, колір" },
      price: 15, time: { en: "1–3 days", uk: "1–3 дні" }
    },
    {
      id: "natural", example: "ekaterina-natural-skin",
      title: { en: "Natural skin retouch", uk: "Natural skin ретуш" },
      short: { en: "A delicate clean-up that keeps the person recognisable.", uk: "Делікатна чистка, після якої людину легко впізнати." },
      includes: { en: "Delicate cleanup, no “plastic” effect", uk: "Делікатна чистка, без «пластику»" },
      price: 10, time: { en: "1–2 days", uk: "1–2 дні" }
    },
    {
      id: "fashion", example: "arina-fashion-color", home: true,
      title: { en: "Fashion retouch", uk: "Fashion-ретуш" },
      short: { en: "Skin, body, fabric and background — a clean editorial frame ready for print.", uk: "Шкіра, тіло, тканина й фон — чистий editorial-кадр, готовий до друку." },
      includes: { en: "Skin, clothing, folds, shape, background, colour", uk: "Шкіра, одяг, складки, форма, фон, колір" },
      price: 15, time: { en: "2–3 days", uk: "2–3 дні" }
    },
    {
      id: "commercial", example: "ekaterina-natural-skin", home: true,
      title: { en: "Commercial / e-commerce", uk: "Commercial / e-commerce" },
      short: { en: "Consistent series for brands: product, background, shadows and colour that match.", uk: "Однакові серії для брендів: продукт, фон, тіні й колір, що збігаються." },
      includes: { en: "Product, background, shadows, series of identical frames", uk: "Предмет, фон, тіні, серії однакових кадрів" },
      price: 5, time: { en: "by volume", uk: "за обсягом" }
    },
    {
      id: "color", example: "blue-motion-grading",
      title: { en: "Colour grading", uk: "Кольорокорекція" },
      short: { en: "A signature colour and one mood across the whole series.", uk: "Авторський колір і один настрій для всієї серії." },
      includes: { en: "Signature colour, series style", uk: "Авторський колір, стиль серії" },
      price: 5, time: { en: "1–2 days", uk: "1–2 дні" }
    }
  ],

  urgent: { percent: 50, time: { en: "24 hours", uk: "24 год" } },

  packages: [
    { id: "start", photos: 5, discount: 5, title: { en: "Start", uk: "Старт" } },
    { id: "portfolio", photos: 15, discount: 10, recommended: true, title: { en: "Portfolio", uk: "Портфоліо" } },
    { id: "brand", photos: 30, plus: true, discount: 15, title: { en: "Brand", uk: "Бренд" } }
  ],

  revisions: 2,
  prepayment: 50,

  process: [
    { en: ["Request", "A form or a message in any messenger."], uk: ["Заявка", "Форма або повідомлення в будь-якому месенджері."] },
    { en: ["Brief", "References, number of photos, price and deadline."], uk: ["Обговорення", "Референси, кількість фото, ціна і строк."] },
    { en: ["Prepayment & files", "50% prepayment and file transfer."], uk: ["Передоплата і файли", "Передоплата 50% і передача файлів."] },
    { en: ["Retouch & preview", "I retouch and show you the result."], uk: ["Ретуш і показ", "Ретушую і показую результат."] },
    { en: ["Final files", "Revisions, final payment, full-quality files."], uk: ["Фінальні файли", "Правки, оплата решти, файли у високій якості."] }
  ],

  /* ---------------- FAQ (чернетка, перевірте відповіді) ---------------- */
  faq: [
    { q: { en: "How much does retouching cost and what affects the price?", uk: "Скільки коштує ретуш і від чого залежить ціна?" },
      a: { en: "It depends on the type of retouch, the number of photos and the deadline. Send me a few frames and I'll give you an exact quote the same day.", uk: "Ціна залежить від типу ретуші, кількості фото і строку. Надішліть кілька кадрів — назву точну вартість того ж дня." } },
    { q: { en: "How fast do you work?", uk: "Як швидко ви робите роботу?" },
      a: { en: "Usually 1–3 days per photo depending on the service. Urgent retouch within 24 hours is +50%.", uk: "Зазвичай 1–3 дні на фото залежно від послуги. Термінова ретуш за 24 години — +50%." } },
    { q: { en: "What format should I send files in?", uk: "У якому форматі надсилати файли?" },
      a: { en: "RAW or TIFF/JPEG in maximum quality, plus references and wishes. Google Drive or WeTransfer links work best.", uk: "RAW або TIFF/JPEG максимальної якості, а також референси й побажання. Найзручніше — посилання на Google Drive або WeTransfer." } },
    { q: { en: "How many revisions are included?", uk: "Скільки правок входить у вартість?" },
      a: { en: "Two rounds of revisions are included in the price.", uk: "У вартість входять два раунди правок." } },
    { q: { en: "Do you work with international clients? How do I pay?", uk: "Чи працюєте з іноземними клієнтами і як оплатити?" },
      a: { en: "Yes — I work with photographers and models from different countries. We agree on a convenient payment method before the start.", uk: "Так — працюю з фотографами й моделями з різних країн. Зручний спосіб оплати узгоджуємо перед стартом." } },
    { q: { en: "Can you do a test photo?", uk: "Чи можна зробити тестове фото?" },
      a: { en: "Write to me and we'll discuss a test frame for your project.", uk: "Напишіть мені — обговоримо тестовий кадр для вашого проєкту." } },
    { q: { en: "Do you publish my photos in your portfolio?", uk: "Чи публікуєте ви мої фото в портфоліо?" },
      a: { en: "Only with your consent and always with credits to the whole team.", uk: "Лише з вашої згоди і завжди з кредитами всієї команди." } },
    { q: { en: "Do you keep skin texture?", uk: "Чи зберігаєте ви текстуру шкіри?" },
      a: { en: "Always. My approach is to keep skin alive: pores, freckles and character stay — only distractions go.", uk: "Завжди. Мій підхід — зберегти живу шкіру: пори, веснянки й характер лишаються, зникає лише те, що відволікає." } }
  ],

  /* ---------------- ВІДГУКИ ----------------
     Додавайте лише реальні відгуки зі згоди авторів:
     { text: {en,uk}, name: "Ім'я", role: "photographer|model|brand", handle: "nickname" } */
  reviews: [],

  /* ---------------- ЦИФРИ ----------------
     Блок «Факти» з'явиться на головній, щойно ви впишете реальні цифри:
     { value: 500, suffix: "+", label: { en: "photos retouched", uk: "оброблених фото" } } */
  stats: []
};
