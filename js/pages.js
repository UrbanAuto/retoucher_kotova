/* =====================================================================
   Сторінки: головна, портфоліо, кейс, послуги, про мене, відгуки,
   FAQ, контакти. Сторінка визначається атрибутом <body data-page="...">.
   ===================================================================== */
document.addEventListener("app:ready", () => {
  const { S, $, $$, T, tr, lang, ICONS, isTouch, reduced, reveal, Lightbox, onFrame } = window.APP;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);

  /* ---------- допоміжне ---------- */
  const catName = (id) => (S.categories.find((c) => c.id === id) || { en: id, uk: id });
  const catsT = (w) => w.cats.map((c) => T(catName(c))).join(" · ");
  const year = (w) => w.date.slice(0, 4);
  const img = (w, name = "after", size = "-sm") => `assets/works/${w.slug}/${name}${size}.jpg`;
  const creditsT = (w, link) => w.credits.filter((c) => c.role !== "course").map((c) =>
    `<span class="credit"><span class="muted">${T(S.roles[c.role])}</span> ${link ? `<a class="link" href="https://www.instagram.com/${c.handle}/" target="_blank" rel="noopener">@${c.handle}</a>` : "@" + c.handle}</span>`).join("");
  const personalT = { en: "Personal project", uk: "Personal project" };
  const fmtDate = (d) => new Date(d).toLocaleDateString(lang() === "uk" ? "uk-UA" : "en-GB", { day: "numeric", month: "long", year: "numeric" });

  function card(w, i) {
    return `
      <a class="card" href="case.html?w=${w.slug}" data-cursor="view" data-cats="${w.cats.join(" ")}" data-slug="${w.slug}">
        <div class="card-media img-reveal" style="aspect-ratio:${w.w}/${w.h}">
          <img src="${img(w)}" alt="${tr(w.title)} — ${w.cats.join(", ")} retouch" loading="lazy" decoding="async" width="${w.w}" height="${w.h}">
          <div class="card-over">
            <span class="card-cats">${catsT(w)}</span>
            ${w.credits.length ? `<span class="card-credits">${creditsT(w, false)}</span>` : ""}
          </div>
        </div>
        <div class="card-info">
          <span class="card-num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="card-title">${T(w.title)}</h3>
          <span class="card-year">${w.personal ? `<span class="tag">${T(personalT)}</span>` : ""}${year(w)}</span>
        </div>
      </a>`;
  }

  // картка зі слайдером До/Після просто в сітці: фото порівнюють, назва веде в кейс
  function sliderCard(w, i) {
    return `
      <article class="card card--cmp" data-cats="${w.cats.join(" ")}" data-slug="${w.slug}">
        <div class="card-slider" data-reveal style="aspect-ratio:${w.w}/${w.h}"><div class="card-cmp"></div></div>
        <a class="card-info" href="case.html?w=${w.slug}">
          <span class="card-num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="card-title">${T(w.title)}</h3>
          <span class="card-open">${T({ en: "Case", uk: "Кейс" })} ${ICONS.arrow}</span>
        </a>
        ${w.personal || creditsT(w, false) ? `<p class="card-line">${w.personal ? `<span class="tag">${T(personalT)}</span>` : ""}${creditsT(w, true)}</p>` : ""}
      </article>`;
  }
  // слайдери вантажаться, лише коли картка наближається до екрана
  function mountSliders(root) {
    let first = true;
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const w = S.works.find((x) => x.slug === en.target.dataset.slug);
      window.Compare.mount($(".card-cmp", en.target), { slug: w.slug, w: w.w, h: w.h, small: true, zoom: false, demo: first, alt: tr(w.title), ...w.pairs[0] });
      first = false;
    }), { rootMargin: "500px 0px" });
    $$(".card--cmp", root).forEach((c) => io.observe(c));
  }

  // перед переходом у кейс: фото картки «перетікає» у фото кейсу (View Transitions)
  document.addEventListener("click", (e) => {
    const c = e.target.closest(".card, .row");
    if (!c || !e.target.closest("a")) return;
    const im = c.querySelector("img");
    if (im) im.style.viewTransitionName = "work-hero";
  });
  window.addEventListener("pageshow", () => $$(".card img, .row img").forEach((i) => (i.style.viewTransitionName = "")));

  // «Працювала з»: лише реальні замовлення з S.team, порожній блок приховано
  function teamBlock() {
    if (!S.team.length) return $("#team-section").remove();
    $("#team").innerHTML = S.team.map((c) => `<a href="https://www.instagram.com/${c.handle}/" target="_blank" rel="noopener" class="team-item"><span class="muted">${T(S.roles[c.role])}</span> @${c.handle}</a>`).join("");
  }

  /* =================== ГОЛОВНА =================== */
  function home() {
    // hero: лінза з версією «До» + легкий паралакс за мишею
    const hero = $(".hero");
    const media = $(".hero-media");
    if (media) {
      const setLens = (e) => {
        const r = media.getBoundingClientRect();
        media.style.setProperty("--lx", e.clientX - r.left + "px");
        media.style.setProperty("--ly", e.clientY - r.top + "px");
      };
      media.addEventListener("pointermove", (e) => { setLens(e); if (e.pointerType === "mouse") media.classList.add("lens-on"); });
      media.addEventListener("pointerleave", () => media.classList.remove("lens-on"));
      media.addEventListener("pointerdown", (e) => { setLens(e); media.classList.add("lens-on"); });
      media.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") media.classList.remove("lens-on"); });
      media.addEventListener("pointercancel", () => media.classList.remove("lens-on"));
      if (!isTouch && !reduced) {
        let mx = 0, my = 0, cx = 0, cy = 0;
        hero.addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
        onFrame(() => {
          cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
          media.style.setProperty("--px", (cx * -14).toFixed(2) + "px");
          media.style.setProperty("--py", (cy * -10).toFixed(2) + "px");
        });
      }
    }

    // вибрані роботи
    const featured = S.works.filter((w) => w.featured).slice(0, 6);
    $("#featured-grid").innerHTML = featured.map(card).join("");

    // головний слайдер До/Після з мініатюрами
    const showcase = ["blue-light-portrait", "lujain-rose", "ekaterina-natural-skin", "arina-fashion-color"].map((s) => S.works.find((w) => w.slug === s)).filter(Boolean);
    const thumbs = $("#showcase-thumbs");
    thumbs.innerHTML = showcase.map((w, i) => `
      <button type="button" class="thumb${i ? "" : " is-active"}" data-i="${i}" aria-pressed="${!i}">
        <img src="${img(w)}" alt="" loading="lazy"><span>${T(w.title)}</span>
      </button>`).join("");
    const info = $("#showcase-info");
    const setInfo = (w) => { info.innerHTML = `<p class="eyebrow">${catsT(w)}</p><h3 class="h3">${T(w.title)}</h3><p class="muted">${T(w.summary)}</p><a class="link link--arrow" href="case.html?w=${w.slug}">${T({ en: "Open case", uk: "Відкрити кейс" })} ${ICONS.arrow}</a>`; };
    const first = showcase[0];
    const cmp = window.Compare.mount($("#showcase-compare"), { slug: first.slug, w: first.w, h: first.h, alt: tr(first.title), toolbar: true });
    setInfo(first);
    thumbs.addEventListener("click", (e) => {
      const b = e.target.closest(".thumb");
      if (!b) return;
      const w = showcase[+b.dataset.i];
      $$(".thumb", thumbs).forEach((t) => { t.classList.toggle("is-active", t === b); t.setAttribute("aria-pressed", t === b); });
      cmp.load({ slug: w.slug, w: w.w, h: w.h, alt: tr(w.title), after: "after", before: "before" });
      setInfo(w);
    });

    // послуги коротко
    $("#home-services").innerHTML = S.services.filter((s) => s.home).map((s, i) => {
      const ex = S.works.find((w) => w.slug === s.example);
      return `
        <a class="svc-card" href="services.html#${s.id}" data-reveal style="--d:${i}">
          <div class="svc-card-bg" aria-hidden="true"><img src="${img(ex)}" alt="" loading="lazy"></div>
          <span class="svc-card-num">0${i + 1}</span>
          <h3 class="svc-card-title">${T(s.card)}</h3>
          <p class="svc-card-text">${T(s.short)}</p>
          <div class="svc-card-foot"><span class="svc-card-price">${priceT(s.price)}</span><span class="link link--arrow">${T({ en: "Details", uk: "Детальніше" })} ${ICONS.arrow}</span></div>
        </a>`;
    }).join("");

    // цифри — лише якщо замовниця їх вписала
    const stats = $("#stats");
    if (S.stats.length) {
      stats.querySelector(".stats").innerHTML = S.stats.map((s) => `<div class="stat" data-reveal><span class="stat-num"><span data-count="${s.value}">0</span>${s.suffix || ""}</span><span class="stat-label">${T(s.label)}</span></div>`).join("");
    } else stats.remove();

    // відгуки — лише реальні
    const rv = $("#home-reviews");
    if (S.reviews.length) reviewsSlider(rv.querySelector(".reviews"));
    else rv.remove();

    // стрічка Instagram
    $("#insta-grid").innerHTML = S.works.filter((w) => w.post).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map((w) => `
      <a class="insta-item" href="https://www.instagram.com/p/${w.post}/" target="_blank" rel="noopener" data-cursor="open">
        <img src="${img(w)}" alt="${tr(w.title)} — Instagram" loading="lazy">
        <span class="insta-icon">${ICONS.instagram}</span>
      </a>`).join("");
  }

  /* =================== ПОРТФОЛІО =================== */
  function portfolio() {
    const grid = $("#works-grid"), list = $("#works-list");
    const PAGE = 12;
    let shown = PAGE;
    const cat = S.categories.some((c) => c.id === params.get("cat")) ? params.get("cat") : "all";
    const tabs = $("#filters");
    const cats = [{ id: "all", en: "All", uk: "Усі" }, ...S.categories];
    tabs.innerHTML = cats.map((c) => `<button type="button" class="tab${c.id === cat ? " is-active" : ""}" data-cat="${c.id}" aria-pressed="${c.id === cat}">${T(c)}<sup>${c.id === "all" ? S.works.length : S.works.filter((w) => w.cats.includes(c.id)).length}</sup></button>`).join("");
    grid.innerHTML = S.works.map(sliderCard).join("");
    mountSliders(grid);
    list.innerHTML = S.works.map((w, i) => `
      <a class="row" href="case.html?w=${w.slug}" data-cats="${w.cats.join(" ")}" data-img="${img(w)}">
        <span class="row-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="row-title">${T(w.title)}</span>
        <span class="row-cats">${catsT(w)}</span>
        <span class="row-year">${year(w)}</span>
      </a>`).join("");
    $("#works-count").textContent = S.works.length;

    function apply(c, animate) {
      const cards = $$(".card", grid);
      const before = new Map(cards.map((el) => [el, el.getBoundingClientRect()]));
      let n = 0;
      [...cards, ...$$(".row", list)].forEach((el) => {
        const ok = c === "all" || el.dataset.cats.split(" ").includes(c);
        const isCard = el.classList.contains("card");
        if (ok && isCard) n++;
        el.hidden = !ok || (isCard && n > shown);
      });
      $("#more").hidden = cards.filter((el) => c === "all" || el.dataset.cats.split(" ").includes(c)).length <= shown;
      // FLIP: картки плавно переїжджають на нові місця
      if (animate && !reduced) {
        cards.forEach((el) => {
          if (el.hidden) return;
          const a = before.get(el), b = el.getBoundingClientRect();
          el.classList.add("in");
          el.querySelector(".img-reveal") && el.querySelector(".img-reveal").classList.add("in");
          if (!a.width) return el.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: "cubic-bezier(0.16,1,0.3,1)" });
          const dx = a.left - b.left, dy = a.top - b.top;
          if (dx || dy) el.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 800, easing: "cubic-bezier(0.16,1,0.3,1)" });
        });
      }
      const u = new URL(location.href);
      c === "all" ? u.searchParams.delete("cat") : u.searchParams.set("cat", c);
      history.replaceState(null, "", u);
    }
    let current = cat;
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".tab");
      if (!b) return;
      current = b.dataset.cat;
      $$(".tab", tabs).forEach((t) => { t.classList.toggle("is-active", t === b); t.setAttribute("aria-pressed", t === b); });
      apply(current, true);
    });
    $("#more").addEventListener("click", () => { shown += PAGE; apply(current, true); reveal(grid); });
    apply(cat, false);

    // перемикач вигляду: сітка / список
    const views = $("#view-toggle");
    views.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      $$("button", views).forEach((t) => { t.classList.toggle("is-active", t === b); t.setAttribute("aria-pressed", t === b); });
      const isList = b.dataset.view === "list";
      grid.hidden = isList; list.hidden = !isList;
      if (isList) reveal(list);
    });

    // у списку: прев'ю «пливе» за курсором з інерцією
    const prev = $("#row-preview");
    if (!isTouch) {
      let x = 0, y = 0, cx = 0, cy = 0, on = false;
      list.addEventListener("pointermove", (e) => {
        x = e.clientX; y = e.clientY;
        const r = e.target.closest(".row");
        if (r) { prev.querySelector("img").src = r.dataset.img; if (!on) { cx = x; cy = y; } on = true; prev.classList.add("is-on"); }
      });
      list.addEventListener("pointerleave", () => { on = false; prev.classList.remove("is-on"); });
      onFrame(() => { cx += (x - cx) * 0.12; cy += (y - cy) * 0.12; prev.style.transform = `translate3d(${cx + 24}px, ${cy - 140}px, 0)`; });
    }
  }

  /* =================== КЕЙС =================== */
  function caseStudy() {
    const idx = S.works.findIndex((w) => w.slug === params.get("w"));
    const root = $("#case");
    if (idx < 0) {
      root.innerHTML = `<section class="section container center"><h1 class="h1">${T({ en: "This case is not found", uk: "Кейс не знайдено" })}</h1><a class="btn" href="portfolio.html">${T({ en: "All works", uk: "Усі роботи" })}</a></section>`;
      return;
    }
    const w = S.works[idx];
    const prevW = S.works[(idx - 1 + S.works.length) % S.works.length];
    const nextW = S.works[(idx + 1) % S.works.length];
    document.body.dataset.titleEn = `${w.title.en} — Retouch case | RETOUCHER_KOTOVA`;
    document.body.dataset.titleUk = `${w.title.uk} — кейс ретуші | RETOUCHER_KOTOVA`;
    document.title = document.body.dataset[lang() === "uk" ? "titleUk" : "titleEn"];

    const gallery = [...w.pairs.map((p) => ({ file: p.after, w: p.w || w.w, h: p.h || w.h })), ...(w.extra || [])];
    root.innerHTML = `
      <section class="case-hero container">
        <nav class="crumbs" aria-label="Breadcrumbs"><a class="link" href="index.html">${T({ en: "Home", uk: "Головна" })}</a><span>/</span><a class="link" href="portfolio.html">${T({ en: "Portfolio", uk: "Портфоліо" })}</a><span>/</span><span aria-current="page">${T(w.title)}</span></nav>
        <div class="case-head">
          <div>
            <p class="eyebrow">${catsT(w)}${w.personal ? ` · ${T(personalT)}` : ""}</p>
            <h1 class="display" data-split>${T(w.title)}</h1>
          </div>
          <dl class="case-meta" data-reveal>
            <div><dt>${T({ en: "Date", uk: "Дата" })}</dt><dd class="case-date">${fmtDate(w.date)}</dd></div>
            ${w.credits.map((c) => `<div><dt>${T(S.roles[c.role])}</dt><dd><a class="link" href="https://www.instagram.com/${c.handle}/" target="_blank" rel="noopener">@${c.handle}</a></dd></div>`).join("")}
          </dl>
        </div>
      </section>
      <section class="container case-compare">
        <div id="case-compare" style="view-transition-name: work-hero"></div>
      </section>
      <section class="container case-body">
        <div class="case-text" data-reveal>
          <p class="eyebrow">${T({ en: "Task", uk: "Задача" })}</p>
          <p class="lead">${T(w.summary)}</p>
        </div>
        <div class="case-done" data-reveal>
          <p class="eyebrow">${T({ en: "What was done", uk: "Що зроблено" })}</p>
          <ul class="done-list">${w.done.en.map((_, i) => `<li>${T({ en: w.done.en[i], uk: w.done.uk[i] })}</li>`).join("")}</ul>
        </div>
      </section>
      ${w.pairs.length > 1 ? `<section class="container section-sm"><p class="eyebrow">${T({ en: "Another frame from this shoot", uk: "Ще один кадр цієї зйомки" })}</p><div id="case-compare-2" class="case-compare-2"></div></section>` : ""}
      ${w.details ? `<section class="container section-sm">
        <div class="section-head"><h2 class="h2" data-split>${T({ en: "Details at 100%", uk: "Деталі у 100%" })}</h2><p class="muted">${T({ en: "Close crops show that the texture stays.", uk: "Крупні кропи показують, що текстура лишається." })}</p></div>
        <div class="details">${w.details.map((d, i) => `<figure class="detail"><div class="detail-cmp" data-i="${i}"></div><figcaption>${T(d.label)}</figcaption></figure>`).join("")}</div>
      </section>` : ""}
      <section class="container section-sm">
        <div class="section-head"><h2 class="h2" data-split>${T({ en: "Gallery", uk: "Галерея" })}</h2></div>
        <div class="gallery">${gallery.map((g, i) => `<button type="button" class="gallery-item img-reveal" data-i="${i}" data-cursor="view" style="aspect-ratio:${g.w}/${g.h}"><img src="assets/works/${w.slug}/${g.file}-sm.jpg" alt="${tr(w.title)} ${i + 1}" loading="lazy"></button>`).join("")}</div>
      </section>
      <section class="container case-cta" data-reveal>
        <h2 class="h1">${T({ en: "Want the same for your shoot?", uk: "Хочете так само для своєї зйомки?" })}</h2>
        <a class="btn btn--lg" href="contact.html?type=beauty" data-magnetic>${T({ en: "I want the same", uk: "Хочу так само" })}</a>
      </section>
      <nav class="case-nav container" aria-label="Projects">
        <a class="case-nav-item" href="case.html?w=${prevW.slug}" data-cursor="view"><span class="eyebrow">${ICONS.left} ${T({ en: "Previous", uk: "Попередній" })}</span><span class="h3">${T(prevW.title)}</span><img src="${img(prevW)}" alt="" loading="lazy"></a>
        <a class="case-nav-item case-nav-item--next" href="case.html?w=${nextW.slug}" data-cursor="view"><span class="eyebrow">${T({ en: "Next project", uk: "Наступний проєкт" })} ${ICONS.right}</span><span class="h3">${T(nextW.title)}</span><img src="${img(nextW)}" alt="" loading="lazy"></a>
      </nav>`;

    window.Compare.mount($("#case-compare"), { slug: w.slug, w: w.w, h: w.h, alt: tr(w.title), toolbar: true, ...w.pairs[0] });
    if (w.pairs[1]) window.Compare.mount($("#case-compare-2"), { slug: w.slug, w: w.w, h: w.h, alt: tr(w.title), toolbar: true, ...w.pairs[1] });
    (w.details || []).forEach((d, i) => window.Compare.mount($(`.detail-cmp[data-i="${i}"]`), { slug: w.slug, w: w.w, h: w.h, focus: d, scale: "native", zoom: false, demo: false, alt: tr(w.title), ...w.pairs[0] }));

    const items = gallery.map((g, i) => ({ src: `assets/works/${w.slug}/${g.file}.jpg`, alt: `${tr(w.title)} ${i + 1}`, caption: `${T(w.title)} · ${creditsT(w, false)}` }));
    $$(".gallery-item").forEach((b) => b.addEventListener("click", () => Lightbox.open(items, +b.dataset.i, b.querySelector("img"))));
    document.addEventListener("langchange", () => { $(".case-date").textContent = fmtDate(w.date); });

    // хлібні крихти для пошуковиків
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: S.url },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: S.url + "portfolio.html" },
      { "@type": "ListItem", position: 3, name: w.title.en, item: S.url + "case.html?w=" + w.slug }] });
    document.head.appendChild(ld);
  }

  /* =================== ПОСЛУГИ =================== */
  let currency = (() => { try { return localStorage.getItem("cur") || S.currency; } catch (e) { return S.currency; } })();
  function money(v) {
    const rate = S.rates[currency];
    if (v == null || rate == null) return null;
    return new Intl.NumberFormat(lang() === "uk" ? "uk-UA" : "en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(v * rate);
  }
  function priceT(p, from = true) {
    const m = money(p);
    if (!m) return T({ en: "Price on request", uk: "Ціна за запитом" });
    return from ? T({ en: "from " + m, uk: "від " + m }) : m;
  }

  function services() {
    $("#svc-list").innerHTML = S.services.map((s, i) => {
      const ex = S.works.find((w) => w.slug === s.example);
      return `
        <article class="svc" id="${s.id}">
          <div class="svc-media"><div class="svc-cmp" data-i="${i}"></div></div>
          <div class="svc-info" data-reveal>
            <span class="svc-num">0${i + 1}</span>
            <h2 class="h2">${T(s.title)}</h2>
            <p class="lead">${T(s.short)}</p>
            <dl class="svc-dl">
              <div><dt>${T({ en: "Includes", uk: "Що входить" })}</dt><dd>${T(s.includes)}</dd></div>
              <div><dt>${T({ en: "Price per photo", uk: "Ціна за 1 фото" })}</dt><dd class="svc-price" data-price="${s.price}">${priceT(s.price)}</dd></div>
              <div><dt>${T({ en: "Turnaround", uk: "Строк" })}</dt><dd>${T(s.time)}</dd></div>
            </dl>
            <a class="link link--arrow" href="contact.html?type=${s.id}">${T({ en: "Order this service", uk: "Замовити цю послугу" })} ${ICONS.arrow}</a>
          </div>
        </article>`;
    }).join("") + `
      <article class="svc svc--urgent" data-reveal>
        <div class="svc-info">
          <span class="svc-num">+</span>
          <h2 class="h2">${T({ en: "Urgent retouch", uk: "Термінова ретуш" })}</h2>
          <p class="lead">${T({ en: `Any service within ${S.urgent.time.en}.`, uk: `Будь-яка з послуг за ${S.urgent.time.uk}.` })}</p>
          <p class="svc-urgent-price">+${S.urgent.percent}%</p>
        </div>
      </article>`;
    S.services.forEach((s, i) => {
      const ex = S.works.find((w) => w.slug === s.example);
      window.Compare.mount($(`.svc-cmp[data-i="${i}"]`), { slug: ex.slug, w: ex.w, h: ex.h, small: true, alt: tr(ex.title), demo: i === 0 });
    });

    // пакети
    $("#packages").innerHTML = S.packages.map((p) => `
      <div class="pkg${p.recommended ? " pkg--rec" : ""}" data-reveal>
        ${p.recommended ? `<span class="pkg-badge">${T({ en: "Recommended", uk: "Рекомендуємо" })}</span>` : ""}
        <h3 class="h3">${T(p.title)}</h3>
        <p class="pkg-count"><span>${p.photos}${p.plus ? "+" : ""}</span> ${T({ en: "photos", uk: "фото" })}</p>
        <p class="muted">${p.discount ? T({ en: `−${p.discount}% to the price`, uk: `−${p.discount}% від ціни` }) : T({ en: "Package discount — on request", uk: "Знижка пакета — за запитом" })}</p>
        <a class="btn ${p.recommended ? "" : "btn--ghost"}" href="contact.html?count=${p.photos}">${T({ en: "Choose", uk: "Обрати" })}</a>
      </div>`).join("");

    // процес
    $("#process").innerHTML = S.process.map((p, i) => `
      <li class="step" style="--i:${i}"><span class="step-dot"></span><span class="step-num">0${i + 1}</span><h3 class="step-title">${T({ en: p.en[0], uk: p.uk[0] })}</h3><p class="muted">${T({ en: p.en[1], uk: p.uk[1] })}</p></li>`).join("");
    const proc = $(".process");
    onFrame(() => {
      const r = proc.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.25)));
      proc.style.setProperty("--progress", p.toFixed(3));
      $$(".step", proc).forEach((st, i) => st.classList.toggle("is-done", p >= (i + 0.5) / S.process.length));
    });

    // калькулятор
    const f = $("#calc");
    f.service.innerHTML = S.services.map((s) => `<option value="${s.id}">${tr(s.title)}</option>`).join("");
    if (params.get("type")) f.service.value = params.get("type");
    const curBox = $("#currency");
    curBox.innerHTML = Object.keys(S.rates).map((c) => `<button type="button" data-cur="${c}" class="${c === currency ? "is-active" : ""}" ${S.rates[c] == null ? "disabled" : ""} aria-pressed="${c === currency}">${c}</button>`).join("");
    curBox.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      currency = b.dataset.cur;
      try { localStorage.setItem("cur", currency); } catch (er) {}
      $$("button", curBox).forEach((t) => { t.classList.toggle("is-active", t === b); t.setAttribute("aria-pressed", t === b); });
      update();
    });
    function update() {
      const s = S.services.find((x) => x.id === f.service.value);
      const n = Math.max(1, Math.min(500, parseInt(f.count.value, 10) || 1));
      const urgent = f.urgent.checked;
      const pkg = [...S.packages].reverse().find((p) => n >= p.photos && p.discount);
      const out = $("#calc-total");
      const note = $("#calc-note");
      if (s.price == null || S.rates[currency] == null) {
        out.innerHTML = T({ en: "On request", uk: "За запитом" });
        note.innerHTML = T({ en: "Send the details and I'll reply with the exact price within 24 hours.", uk: "Надішліть деталі — назву точну ціну протягом 24 годин." });
      } else {
        let total = s.price * n * (urgent ? 1 + S.urgent.percent / 100 : 1);
        if (pkg) total *= 1 - pkg.discount / 100;
        out.textContent = money(total);
        note.innerHTML = pkg ? T({ en: `Includes “${pkg.title.en}” package discount −${pkg.discount}%`, uk: `Враховано знижку пакета «${pkg.title.uk}» −${pkg.discount}%` }) : T({ en: "Approximate total", uk: "Орієнтовна сума" });
      }
      $("#calc-send").href = `contact.html?type=${s.id}&count=${n}${urgent ? "&urgent=1" : ""}`;
      $$(".svc-price").forEach((el) => (el.innerHTML = priceT(el.dataset.price === "null" ? null : +el.dataset.price)));
    }
    f.addEventListener("input", update);
    f.addEventListener("submit", (e) => e.preventDefault());
    document.addEventListener("langchange", () => { f.service.innerHTML = S.services.map((s) => `<option value="${s.id}">${tr(s.title)}</option>`).join(""); update(); });
    $("#revisions").textContent = S.revisions;
    update();
  }

  /* =================== ПРО МЕНЕ =================== */
  function about() {
    teamBlock();
  }

  /* =================== ВІДГУКИ =================== */
  function reviewsSlider(box) {
    let i = 0, timer;
    box.innerHTML = `<div class="rv-track">${S.reviews.map((r, k) => `
      <figure class="rv${k ? "" : " is-active"}">
        <blockquote class="rv-text">“${T(r.text)}”</blockquote>
        <figcaption><strong>${r.name}</strong> · ${T(S.roles[r.role] || { en: r.role, uk: r.role })}${r.handle ? ` · <a class="link" href="https://www.instagram.com/${r.handle}/" target="_blank" rel="noopener">@${r.handle}</a>` : ""}</figcaption>
      </figure>`).join("")}</div>
      <div class="rv-nav"><button class="icon-btn" type="button" data-d="-1" aria-label="Previous">${ICONS.left}</button><span class="rv-count"></span><button class="icon-btn" type="button" data-d="1" aria-label="Next">${ICONS.right}</button></div>`;
    const slides = $$(".rv", box);
    const go = (d) => { i = (i + d + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("is-active", k === i)); $(".rv-count", box).textContent = `${i + 1} / ${slides.length}`; };
    $$(".rv-nav button", box).forEach((b) => b.addEventListener("click", () => go(+b.dataset.d)));
    const play = () => { clearInterval(timer); timer = setInterval(() => go(1), 6000); };
    box.addEventListener("pointerenter", () => clearInterval(timer));
    box.addEventListener("pointerleave", play);
    // перетягування
    let sx = null;
    box.addEventListener("pointerdown", (e) => (sx = e.clientX));
    box.addEventListener("pointerup", (e) => { if (sx != null && Math.abs(e.clientX - sx) > 50) go(e.clientX < sx ? 1 : -1); sx = null; });
    go(0); play();
  }
  function reviewsPage() {
    const box = $("#reviews-box");
    if (!S.reviews.length) { $("#reviews-empty").hidden = false; box.remove(); return; }
    $("#reviews-empty").remove();
    const filters = $("#rv-filters");
    filters.hidden = false;
    const render = (role) => {
      const list = S.reviews.filter((r) => role === "all" || r.role === role);
      box.innerHTML = list.map((r) => `<figure class="rv-card" data-reveal><blockquote>“${T(r.text)}”</blockquote><figcaption><strong>${r.name}</strong> · ${T(S.roles[r.role] || { en: r.role, uk: r.role })}${r.handle ? ` · <a class="link" href="https://www.instagram.com/${r.handle}/" target="_blank" rel="noopener">@${r.handle}</a>` : ""}</figcaption></figure>`).join("");
      reveal(box);
    };
    filters.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", filters).forEach((t) => t.classList.toggle("is-active", t === b)); render(b.dataset.role); });
    render("all");
  }

  /* =================== FAQ =================== */
  function faq() {
    const box = $("#faq-list");
    box.innerHTML = S.faq.map((f, i) => `
      <div class="acc" data-reveal>
        <button class="acc-q" type="button" aria-expanded="false" aria-controls="acc-${i}" id="accq-${i}"><span class="acc-num">${String(i + 1).padStart(2, "0")}</span><span class="acc-title">${T(f.q)}</span><span class="acc-icon" aria-hidden="true"></span></button>
        <div class="acc-a" id="acc-${i}" role="region" aria-labelledby="accq-${i}"><div><p>${T(f.a)}</p></div></div>
      </div>`).join("");
    box.addEventListener("click", (e) => {
      const q = e.target.closest(".acc-q");
      if (!q) return;
      const open = q.getAttribute("aria-expanded") !== "true";
      q.setAttribute("aria-expanded", open);
      q.parentElement.classList.toggle("is-open", open);
    });
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: S.faq.map((f) => ({ "@type": "Question", name: f.q.en, acceptedAnswer: { "@type": "Answer", text: f.a.en } })) });
    document.head.appendChild(ld);
  }

  /* =================== КОНТАКТИ =================== */
  function contact() {
    const C = S.contacts;
    const f = $("#lead-form");
    // типи ретуші
    $("#types").innerHTML = S.services.map((s) => `<label class="chip"><input type="checkbox" name="types" value="${s.id}"><span>${T(s.title)}</span></label>`).join("");
    // попереднє заповнення з посилань «Хочу так само» і калькулятора
    const type = params.get("type");
    if (type) $$("input[name=types]", f).forEach((c) => (c.checked = c.value === type || (type === "color" && c.value === "color")));
    if (params.get("count")) f.count.value = params.get("count");
    if (params.get("urgent")) f.comment.value = lang() === "uk" ? "Потрібна термінова ретуш (24 год)." : "I need urgent retouch (24h).";
    f.deadline.min = new Date().toISOString().slice(0, 10);

    // плейсхолдер поля контакту залежить від способу зв'язку
    const ph = { email: ["name@example.com", "name@example.com"], telegram: ["@username", "@username"], whatsapp: ["+1 555 000 0000", "+380 00 000 00 00"], instagram: ["@username", "@username"] };
    const setPh = () => { const p = ph[f.method.value]; f.contact.dataset.phEn = p[0]; f.contact.dataset.phUk = p[1]; f.contact.placeholder = p[lang() === "uk" ? 1 : 0]; };
    f.method.addEventListener("change", () => { setPh(); validate(f.contact); });
    setPh();

    // валідація в реальному часі
    const msgs = {
      name: { en: "Please enter your name", uk: "Вкажіть, будь ласка, ім'я" },
      contact: { en: "Please enter a contact so I can reply", uk: "Вкажіть контакт, щоб я могла відповісти" },
      email: { en: "This email looks incomplete", uk: "Схоже, email неповний" },
      consent: { en: "Please confirm consent", uk: "Підтвердіть, будь ласка, згоду" }
    };
    function validate(el) {
      let m = null;
      if (el.name === "name" && el.value.trim().length < 2) m = msgs.name;
      if (el.name === "contact") {
        if (!el.value.trim()) m = msgs.contact;
        else if (f.method.value === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim())) m = msgs.email;
      }
      if (el.name === "consent" && !el.checked) m = msgs.consent;
      const field = el.closest(".field, .consent");
      field.classList.toggle("is-error", !!m);
      field.classList.toggle("is-valid", !m && (el.type === "checkbox" ? el.checked : !!el.value.trim()));
      const err = field.querySelector(".field-err");
      if (err) err.innerHTML = m ? T(m) : "";
      el.setAttribute("aria-invalid", !!m);
      return !m;
    }
    ["name", "contact"].forEach((n) => {
      f[n].addEventListener("blur", () => validate(f[n]));
      f[n].addEventListener("input", () => f[n].closest(".field").classList.contains("is-error") && validate(f[n]));
    });
    f.consent.addEventListener("change", () => validate(f.consent));

    function message() {
      const types = $$("input[name=types]:checked", f).map((c) => S.services.find((s) => s.id === c.value).title.en);
      const lines = [
        "Hello Anna! New retouch request from your website:",
        `Name: ${f.name.value.trim()}`,
        `Contact (${f.method.value}): ${f.contact.value.trim()}`,
        types.length && `Retouch: ${types.join(", ")}`,
        f.count.value && `Photos: ${f.count.value}`,
        f.deadline.value && `Deadline: ${f.deadline.value}`,
        f.budget.value && `Budget: ${f.budget.value}`,
        f.links.value.trim() && `Files / references: ${f.links.value.trim()}`,
        f.comment.value.trim() && `Comment: ${f.comment.value.trim()}`
      ].filter(Boolean);
      return lines.join("\n");
    }

    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = [f.name, f.contact, f.consent].map(validate).every(Boolean);
      if (!ok) { f.querySelector("[aria-invalid=true]").focus(); return; }
      if (f.website.value) return done(); // honeypot: бот — тихо «успіх»
      const text = message();
      const via = (e.submitter && e.submitter.value) || "whatsapp";
      if (via === "email") location.href = `mailto:${C.email}?subject=${encodeURIComponent("Retouch request — " + f.name.value.trim())}&body=${encodeURIComponent(text)}`;
      else window.open(`${C.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      done(text);
    });
    function done(text) {
      f.classList.add("is-sent");
      const ok = $("#form-success");
      ok.hidden = false;
      if (text) {
        $("#again-wa").href = `${C.whatsapp}?text=${encodeURIComponent(text)}`;
        $("#again-mail").href = `mailto:${C.email}?subject=${encodeURIComponent("Retouch request")}&body=${encodeURIComponent(text)}`;
      }
      ok.focus();
    }

    // копіювання email в один клік
    $$(".copy-email").forEach((b) => b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(C.email); } catch (e) {
        const t = document.createElement("textarea"); t.value = C.email; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
      }
      b.classList.add("is-copied");
      setTimeout(() => b.classList.remove("is-copied"), 1800);
    }));
  }

  const pages = { home, portfolio, case: caseStudy, services, about, reviews: reviewsPage, faq, contact };
  if (pages[page]) pages[page]();
});
