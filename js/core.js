/* =====================================================================
   Спільне для всіх сторінок: хедер, меню, футер, мова, тема, прелоадер,
   курсор, плавний скрол, анімації появи, лайтбокс.
   ===================================================================== */
(function () {
  const S = window.SITE;
  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const isTouch = matchMedia("(hover: none), (pointer: coarse)").matches;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- мова ---------- */
  const lang = () => (doc.lang === "uk" ? "uk" : "en");
  const tr = (o) => (o == null ? "" : typeof o === "string" ? o : o[lang()] || o.en);
  // двомовний HTML: обидві версії в розмітці, CSS показує активну
  const T = (o) => (o == null ? "" : typeof o === "string" ? o : `<span data-l="en">${o.en}</span><span data-l="uk">${o.uk}</span>`);

  function applyLang(l) {
    doc.lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    const b = document.body;
    const t = b.dataset[l === "uk" ? "titleUk" : "titleEn"];
    if (t) document.title = t;
    applyAttrs(document, l);
    $$(".lang-btn").forEach((btn) => btn.setAttribute("aria-label", l === "uk" ? "Switch to English" : "Перемкнути на українську"));
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  }

  // перекладені атрибути: data-ph-en / data-ph-uk → placeholder, data-al-* → aria-label …
  function applyAttrs(root = document, l = lang()) {
    const map = { ph: "placeholder", al: "aria-label", alt: "alt", tt: "title" };
    for (const key in map) {
      $$(`[data-${key}-en]`, root).forEach((el) => el.setAttribute(map[key], el.dataset[key + (l === "uk" ? "Uk" : "En")]));
    }
  }

  /* ---------- тема ---------- */
  const darkMq = matchMedia("(prefers-color-scheme: dark)");
  const theme = () => doc.dataset.theme || (darkMq.matches ? "dark" : "light");
  function toggleTheme() {
    const next = theme() === "dark" ? "light" : "dark";
    doc.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  }

  /* ---------- іконки (тонкі лінійні) ---------- */
  const ic = (p, vb = 24) => `<svg viewBox="0 0 ${vb} ${vb}" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICONS = {
    instagram: ic('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/>'),
    telegram: ic('<path d="M21 4 3 11l6 2.2M21 4l-3.5 16-8.5-6.8M21 4 9 13.2v5.3l3-3"/>'),
    whatsapp: ic('<path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9.2 8.6c.2-.5.6-.6 1-.6l.6 1.5-.6.9c.4.9 1.2 1.7 2.2 2.2l.9-.6 1.5.6c0 .4-.1.8-.6 1-1.6.8-5.6-3.1-5-5z"/>'),
    mail: ic('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 7 8.5-7"/>'),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'),
    threads: ic('<path d="M16.5 11.2c-.6-3-4.8-3.6-6.4-1.3-1.3 1.9-.2 4.7 2.6 4.6 3.6-.2 3.9-4.4 3.2-6.5C15 5 12.6 3.8 10 4.3 6.2 5 4.5 8.4 4.7 12.3c.2 4.3 3.3 7.6 7.8 7.4 3.4-.1 6.3-2.4 6.3-5.4 0-2.1-1.5-3.3-3.6-3.4"/>'),
    sun: ic('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
    moon: ic('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
    chat: ic('<path d="M4 5h16v11H9l-5 4z"/>'),
    close: ic('<path d="M6 6l12 12M18 6 6 18"/>'),
    arrow: ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowUp: ic('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    left: ic('<path d="M15 5l-7 7 7 7"/>'),
    right: ic('<path d="M9 5l7 7-7 7"/>'),
    expand: ic('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    zoom: ic('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4M8.5 11h5M11 8.5v5"/>'),
    copy: ic('<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>')
  };

  /* ---------- розмітка спільних блоків ---------- */
  const NAV = [
    { href: "portfolio.html", page: "portfolio", t: { en: "Portfolio", uk: "Портфоліо" } },
    { href: "services.html", page: "services", t: { en: "Services", uk: "Послуги" } },
    { href: "about.html", page: "about", t: { en: "About", uk: "Про мене" } },
    { href: "reviews.html", page: "reviews", t: { en: "Reviews", uk: "Відгуки" } },
    { href: "contact.html", page: "contact", t: { en: "Contact", uk: "Контакти" } }
  ].filter((n) => n.page !== "reviews" || S.reviews.length); // «Відгуки» з'являться в меню, щойно в data.js буде перший відгук
  const C = S.contacts;
  const socials = [
    { k: "instagram", href: C.instagram, t: "Instagram" },
    { k: "threads", href: C.threads, t: "Threads" },
    { k: "telegram", href: C.telegram, t: "Telegram" },
    { k: "whatsapp", href: C.whatsapp, t: "WhatsApp" }
  ];
  const logo = `RETOUCHER<span class="logo-bar">|</span>KOTOVA`;

  function buildLayout() {
    const page = document.body.dataset.page;
    const navLinks = NAV.map((n) => `<a href="${n.href}" class="nav-link${n.page === page ? " is-active" : ""}"${n.page === page ? ' aria-current="page"' : ""}>${T(n.t)}</a>`).join("");

    const top = `
      <a class="skip-link" href="#main">${T({ en: "Skip to content", uk: "Перейти до змісту" })}</a>
      <div class="scroll-progress" aria-hidden="true"><span></span></div>
      <header class="hdr">
        <a class="logo" href="index.html" aria-label="RETOUCHER | KOTOVA">${logo}</a>
        <nav class="nav" aria-label="Main">${navLinks}</nav>
        <div class="hdr-tools">
          <button class="lang-btn" type="button"><span class="lang-uk">UA</span><span class="lang-sep">/</span><span class="lang-en">EN</span></button>
          <button class="icon-btn theme-btn" type="button" data-al-en="Switch theme" data-al-uk="Змінити тему"><span class="i-sun">${ICONS.sun}</span><span class="i-moon">${ICONS.moon}</span></button>
          <a class="btn btn--sm hdr-cta" href="contact.html" data-magnetic>${T({ en: "Discuss a project", uk: "Обговорити проєкт" })}</a>
          <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-al-en="Menu" data-al-uk="Меню"><span></span><span></span></button>
        </div>
      </header>
      <div class="menu" id="menu" aria-hidden="true">
        <div class="menu-bg" aria-hidden="true"><img src="assets/works/blue-light-portrait/after-sm.jpg" alt=""></div>
        <nav class="menu-nav" aria-label="Mobile">
          <a href="index.html" class="menu-link" style="--i:0"><small>00</small>${T({ en: "Home", uk: "Головна" })}</a>
          ${NAV.map((n, i) => `<a href="${n.href}" class="menu-link" style="--i:${i + 1}"><small>0${i + 1}</small>${T(n.t)}</a>`).join("")}
        </nav>
        <div class="menu-foot" style="--i:7">
          <a href="mailto:${C.email}">${C.email}</a>
          <a href="tel:${C.phone}">${C.phoneLabel}</a>
          <div class="menu-social">${socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.t}">${ICONS[s.k]}</a>`).join("")}</div>
        </div>
      </div>
      <div class="cursor" aria-hidden="true"><span class="cursor-label"></span></div>`;
    document.body.insertAdjacentHTML("afterbegin", top);

    const year = new Date().getFullYear();
    const foot = `
      <footer class="ftr">
        <div class="ftr-grid">
          <div class="ftr-brand">
            <a class="logo logo--big" href="index.html">${logo}</a>
            <p class="eyebrow">${T({ en: "Based in Ukraine · Open to projects worldwide", uk: "Based in Ukraine · Open to projects worldwide" })}</p>
          </div>
          <nav class="ftr-col" aria-label="Footer">
            <p class="eyebrow">${T({ en: "Menu", uk: "Меню" })}</p>
            ${NAV.map((n) => `<a class="link" href="${n.href}">${T(n.t)}</a>`).join("")}
            <a class="link" href="faq.html">FAQ</a>
          </nav>
          <div class="ftr-col">
            <p class="eyebrow">${T({ en: "Social", uk: "Соцмережі" })}</p>
            ${socials.map((s) => `<a class="link" href="${s.href}" target="_blank" rel="noopener">${s.t}</a>`).join("")}
          </div>
          <div class="ftr-col">
            <p class="eyebrow">${T({ en: "Contact", uk: "Контакти" })}</p>
            <a class="link" href="mailto:${C.email}">${C.email}</a>
            <a class="link" href="tel:${C.phone}">${C.phoneLabel}</a>
            <span class="muted">${T(C.timezone)}</span>
          </div>
        </div>
        <div class="ftr-bottom">
          <span>© ${year} Anna Kotova. ${T({ en: "All photos belong to their authors; copying is prohibited.", uk: "Усі фото належать їхнім авторам, копіювання заборонено." })}</span>
          <span class="ftr-legal"><a class="link" href="privacy.html">${T({ en: "Privacy", uk: "Конфіденційність" })}</a><a class="link" href="terms.html">${T({ en: "Terms", uk: "Умови співпраці" })}</a></span>
          <button class="to-top" type="button">${T({ en: "Back to top", uk: "Нагору" })} ${ICONS.arrowUp}</button>
        </div>
      </footer>
      <div class="fab">
        <div class="fab-menu" id="fab-menu">
          <a href="${C.whatsapp}" target="_blank" rel="noopener" style="--i:0">${ICONS.whatsapp}<span>WhatsApp</span></a>
          <a href="${C.telegram}" target="_blank" rel="noopener" style="--i:1">${ICONS.telegram}<span>Telegram</span></a>
          <a href="${C.instagram}" target="_blank" rel="noopener" style="--i:2">${ICONS.instagram}<span>Instagram</span></a>
          <a href="mailto:${C.email}" style="--i:3">${ICONS.mail}<span>Email</span></a>
        </div>
        <button class="fab-btn" type="button" aria-expanded="false" aria-controls="fab-menu" data-al-en="Contact me" data-al-uk="Зв'язатися"><span class="fab-open">${ICONS.chat}</span><span class="fab-close">${ICONS.close}</span></button>
      </div>`;
    document.body.insertAdjacentHTML("beforeend", foot);
  }

  /* ---------- прелоадер (лише перший візит за сесію) ---------- */
  function preloader() {
    if (!doc.classList.contains("pl")) return Promise.resolve();
    const el = document.createElement("div");
    el.className = "preloader";
    el.innerHTML = `<div class="pl-count"><span>0</span></div><div class="pl-name">${logo}</div>`;
    document.body.appendChild(el);
    const num = el.querySelector(".pl-count span");
    const dur = reduced ? 300 : 1900;
    // реальне завантаження перших зображень + мінімальна тривалість
    const imgs = $$("img[data-preload]").map((i) => (i.complete ? Promise.resolve() : new Promise((r) => { i.onload = i.onerror = r; })));
    let loaded = false;
    Promise.race([Promise.all(imgs), new Promise((r) => setTimeout(r, 4000))]).then(() => (loaded = true));
    return new Promise((resolve) => {
      const t0 = performance.now();
      (function step(now) {
        let p = Math.min(1, (now - t0) / dur);
        if (!loaded) p = Math.min(p, 0.9);
        const eased = 1 - Math.pow(1 - p, 3);
        num.textContent = Math.round(eased * 100);
        if (p < 1) return requestAnimationFrame(step);
        try { sessionStorage.setItem("pl", "1"); } catch (e) {}
        el.classList.add("is-done");
        doc.classList.remove("pl");
        setTimeout(() => { el.remove(); }, 1200);
        resolve();
      })(t0);
    });
  }

  /* ---------- плавний скрол + єдиний цикл кадрів ---------- */
  const scrollSubs = [];
  const onFrame = (fn) => scrollSubs.push(fn);
  let lastY = window.scrollY, vel = 0;
  function loop() {
    const y = window.scrollY;
    const dy = y - lastY;
    vel += (dy - vel) * 0.2;
    lastY = y;
    for (const fn of scrollSubs) fn(y, vel, dy);
    requestAnimationFrame(loop);
  }

  function smoothScroll() {
    if (isTouch || reduced || !window.Lenis) return;
    window.lenis = new window.Lenis({ autoRaf: true, lerp: 0.1, wheelMultiplier: 1 });
  }
  function scrollToY(y) {
    if (window.lenis) window.lenis.scrollTo(y, { duration: 1.4 });
    else window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
  }

  /* ---------- хедер: ховається при скролі вниз ---------- */
  function header() {
    const h = $(".hdr");
    const bar = $(".scroll-progress span");
    onFrame((y, v, dy) => {
      h.classList.toggle("is-solid", y > 10);
      if (!doc.classList.contains("menu-open")) {
        if (dy > 2 && y > 160) h.classList.add("is-hidden");
        else if (dy < -2 || y < 160) h.classList.remove("is-hidden");
      }
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    });

    $(".lang-btn").addEventListener("click", () => applyLang(lang() === "uk" ? "en" : "uk"));
    $(".theme-btn").addEventListener("click", toggleTheme);
    $(".to-top").addEventListener("click", () => scrollToY(0));

    // мобільне меню
    const burger = $(".burger"), menu = $("#menu");
    const setMenu = (open) => {
      doc.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open);
      menu.setAttribute("aria-hidden", !open);
      if (window.lenis) open ? window.lenis.stop() : window.lenis.start();
    };
    burger.addEventListener("click", () => setMenu(!doc.classList.contains("menu-open")));
    $$(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setMenu(false); setFab(false); } });

    // плаваюча кнопка зв'язку
    const fab = $(".fab"), fabBtn = $(".fab-btn");
    const setFab = (open) => { fab.classList.toggle("is-open", open); fabBtn.setAttribute("aria-expanded", open); };
    fabBtn.addEventListener("click", () => setFab(!fab.classList.contains("is-open")));
    document.addEventListener("click", (e) => { if (!fab.contains(e.target)) setFab(false); });
  }

  /* ---------- розбиття заголовків на слова ---------- */
  function splitText(root = document) {
    $$("[data-split]:not(.is-split)", root).forEach((el) => {
      const counters = {};
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        if (!node.textContent.trim()) return;
        const holder = node.parentElement.closest("[data-l]");
        const key = holder ? holder.dataset.l : "_";
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(" "));
          counters[key] = (counters[key] || 0) + 1;
          const w = document.createElement("span");
          w.className = "w";
          w.innerHTML = `<span class="wi" style="--i:${counters[key]}">${part.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`;
          frag.appendChild(w);
        });
        node.replaceWith(frag);
      });
      el.classList.add("is-split");
    });
  }

  /* ---------- поява при скролі (один раз) ---------- */
  let io;
  function reveal(root = document) {
    splitText(root);
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          io.unobserve(en.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }
    $$("[data-reveal]:not(.in), [data-split]:not(.in), .img-reveal:not(.in)", root).forEach((el) => io.observe(el));
  }

  /* ---------- паралакс ---------- */
  function parallax() {
    if (reduced) return;
    onFrame(() => {
      $$("[data-parallax]").forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) return;
        const f = parseFloat(el.dataset.parallax) || 0.08;
        const off = (r.top + r.height / 2 - innerHeight / 2) * -f;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0) scale(1.14)`;
      });
    });
  }

  /* ---------- біжучий рядок ---------- */
  function marquees() {
    $$(".marquee").forEach((m) => {
      const track = $(".marquee-track", m);
      track.innerHTML += track.innerHTML; // дублюємо для безкінечності
      let x = 0, dir = -1;
      onFrame((y, v) => {
        if (reduced) return;
        if (Math.abs(v) > 0.5) dir = v > 0 ? -1 : 1;
        const speed = 0.6 + Math.min(Math.abs(v) * 0.35, 14);
        x += speed * dir;
        const half = track.scrollWidth / 2;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
    });
  }

  /* ---------- курсор ---------- */
  function cursor() {
    const c = $(".cursor");
    if (isTouch || reduced) { c.remove(); return; }
    const label = $(".cursor-label", c);
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, shown = false;
    window.addEventListener("pointermove", (e) => {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; cx = x; cy = y; c.classList.add("is-on"); }
      const t = e.target.closest ? e.target.closest("[data-cursor], a, button, input, select, textarea, label") : null;
      const mode = t && t.dataset.cursor;
      const hide = mode === "none";
      c.classList.toggle("is-hidden", hide);
      c.classList.toggle("is-link", !!t && !mode && !hide);
      c.classList.toggle("is-label", !!mode && !hide);
      if (mode && !hide) {
        const words = { view: { en: "View", uk: "Дивитись" }, drag: { en: "Drag", uk: "Тягни" }, open: { en: "Open", uk: "Відкрити" }, hold: { en: "Hold", uk: "Затисни" } };
        label.textContent = tr(words[mode] || { en: mode, uk: mode });
      }
    }, { passive: true });
    document.addEventListener("pointerleave", () => { c.classList.remove("is-on"); shown = false; });
    (function tick() {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      c.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- магнітні кнопки ---------- */
  function magnetic() {
    if (isTouch || reduced) return;
    window.addEventListener("pointermove", (e) => {
      $$("[data-magnetic]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const mx = r.left + r.width / 2, my = r.top + r.height / 2;
        const dx = e.clientX - mx, dy = e.clientY - my;
        const radius = Math.max(r.width, r.height) / 2 + 80;
        if (Math.hypot(dx, dy) < radius) el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.35}px)`;
        else if (el.style.transform) el.style.transform = "";
      });
    }, { passive: true });
  }

  /* ---------- лічильники ---------- */
  function counters(root = document) {
    const cio = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      const el = en.target, end = parseFloat(el.dataset.count), t0 = performance.now(), d = reduced ? 1 : 1800;
      (function s(n) { const p = Math.min(1, (n - t0) / d); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(s); })(t0);
    }), { threshold: 0.4 });
    $$("[data-count]", root).forEach((el) => cio.observe(el));
  }

  /* ---------- захист фото (базовий) ---------- */
  function protect() {
    const isImg = (t) => t && (t.tagName === "IMG" || (t.closest && t.closest(".protect")));
    document.addEventListener("contextmenu", (e) => { if (isImg(e.target)) e.preventDefault(); });
    document.addEventListener("dragstart", (e) => { if (isImg(e.target)) e.preventDefault(); });
  }

  /* ---------- лайтбокс ---------- */
  const Lightbox = (function () {
    let el, items = [], index = 0, originEl = null;
    function build() {
      el = document.createElement("div");
      el.className = "lb";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.innerHTML = `
        <div class="lb-bg"></div>
        <figure class="lb-fig protect"><img class="lb-img" alt=""></figure>
        <div class="lb-bar">
          <span class="lb-count"></span>
          <span class="lb-cap"></span>
          <button class="icon-btn lb-close" type="button" aria-label="Close">${ICONS.close}</button>
        </div>
        <button class="icon-btn lb-prev" type="button" aria-label="Previous">${ICONS.left}</button>
        <button class="icon-btn lb-next" type="button" aria-label="Next">${ICONS.right}</button>`;
      document.body.appendChild(el);
      el.querySelector(".lb-close").onclick = close;
      el.querySelector(".lb-bg").onclick = close;
      el.querySelector(".lb-prev").onclick = () => go(-1);
      el.querySelector(".lb-next").onclick = () => go(1);
      document.addEventListener("keydown", (e) => {
        if (!el.classList.contains("is-open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      });
      // свайпи: вбік — гортання, вниз — закрити
      let sx = 0, sy = 0, down = false;
      const fig = el.querySelector(".lb-fig");
      fig.addEventListener("pointerdown", (e) => { down = true; sx = e.clientX; sy = e.clientY; });
      fig.addEventListener("pointermove", (e) => {
        if (!down) return;
        const dy = e.clientY - sy;
        if (dy > 0) { fig.style.transform = `translateY(${dy}px)`; el.querySelector(".lb-bg").style.opacity = Math.max(0.2, 1 - dy / 400); }
      });
      const end = (e) => {
        if (!down) return; down = false;
        const dx = e.clientX - sx, dy = e.clientY - sy;
        fig.style.transform = ""; el.querySelector(".lb-bg").style.opacity = "";
        if (dy > 110 && Math.abs(dy) > Math.abs(dx)) close();
        else if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      };
      fig.addEventListener("pointerup", end);
      fig.addEventListener("pointercancel", end);
    }
    function render() {
      const it = items[index];
      const img = el.querySelector(".lb-img");
      img.src = it.src;
      img.alt = it.alt || "";
      el.querySelector(".lb-count").textContent = `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
      el.querySelector(".lb-cap").innerHTML = it.caption || "";
      el.classList.toggle("is-single", items.length < 2);
    }
    function go(d) { index = (index + d + items.length) % items.length; render(); }
    function open(list, i, origin) {
      if (!el) build();
      items = list; index = i; originEl = origin;
      render();
      const img = el.querySelector(".lb-img");
      el.classList.add("is-open");
      if (window.lenis) window.lenis.stop();
      // «розкриття» з місця мініатюри (FLIP)
      if (origin && !reduced) {
        const o = origin.getBoundingClientRect();
        requestAnimationFrame(() => {
          const t = img.getBoundingClientRect();
          if (!t.width) return;
          img.animate([
            { transform: `translate(${o.left - t.left}px, ${o.top - t.top}px) scale(${o.width / t.width}, ${o.height / t.height})`, transformOrigin: "0 0" },
            { transform: "none", transformOrigin: "0 0" }
          ], { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
        });
      }
      el.querySelector(".lb-close").focus({ preventScroll: true });
    }
    function close() {
      el.classList.remove("is-open");
      if (window.lenis) window.lenis.start();
      if (originEl) originEl.focus && originEl.focus({ preventScroll: true });
    }
    return { open };
  })();

  /* ---------- перехід між сторінками: м'яке зникнення ---------- */
  function pageTransitions() {
    window.addEventListener("pageshow", () => doc.classList.remove("is-leaving"));
    if ("startViewTransition" in document && CSS.supports("view-transition-name: a")) return; // використаємо View Transitions (CSS)
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || reduced) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/.test(href)) return;
      e.preventDefault();
      doc.classList.add("is-leaving");
      setTimeout(() => (location.href = href), 450);
    });
  }

  /* ---------- старт ---------- */
  let readyResolve;
  const ready = new Promise((r) => (readyResolve = r));
  window.APP = { S, $, $$, T, tr, lang, ICONS, applyAttrs, isTouch, reduced, reveal, counters, onFrame, Lightbox, scrollToY, ready };

  function init() {
    buildLayout();
    applyLang(lang());
    header();
    smoothScroll();
    cursor();
    magnetic();
    marquees();
    parallax();
    protect();
    pageTransitions();
    requestAnimationFrame(loop);
    document.dispatchEvent(new Event("app:ready"));
    preloader().then(() => {
      doc.classList.add("is-ready");
      reveal();
      counters();
      readyResolve();
    });
  }
  // DOMContentLoaded настає після всіх defer-скриптів, тож сторінкові скрипти встигнуть підписатися
  if (document.readyState === "complete") init();
  else document.addEventListener("DOMContentLoaded", init);
})();
