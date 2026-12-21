/* =====================================================================
   Слайдер До/Після — головний компонент сайту.
   Compare.mount(контейнер, { slug, after, before, w, h, toolbar, demo,
                              zoom, focus:{x,y}, scale, small })
   ===================================================================== */
(function () {
  const A = () => window.APP;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const L = {
    before: { en: "Before", uk: "До" },
    after: { en: "After", uk: "Після" },
    drag: { en: "Drag", uk: "Потягніть" },
    slider: { en: "Slider", uk: "Повзунок" },
    hold: { en: "Hold", uk: "Утримання" },
    loupe: { en: "Loupe", uk: "Лупа" },
    side: { en: "Side by side", uk: "Поруч" },
    holdHint: { en: "Press and hold to see Before", uk: "Затисніть, щоб побачити «До»" },
    loupeHint: { en: "Move over the photo", uk: "Ведіть по фото" },
    zoomHint: { en: "Double-click to zoom", uk: "Подвійний клік — зум" }
  };

  function src(o, name) {
    return `assets/works/${o.slug}/${name}${o.small ? "-sm" : ""}.jpg`;
  }

  function mount(host, opts) {
    const { T, ICONS, isTouch, reduced, tr } = A();
    const o = Object.assign({ toolbar: false, demo: true, zoom: true, after: "after", before: "before", maxScale: 2 }, opts);
    const arrows = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/></svg>`;

    host.classList.add("cmp-wrap");
    host.innerHTML = `
      ${o.toolbar ? `<div class="cmp-tools" role="toolbar" aria-label="Compare mode">
        <div class="cmp-modes">
          ${["slider", "hold", "loupe", "side"].map((m, i) => `<button type="button" class="cmp-mode${i ? "" : " is-active"}" data-mode="${m}" aria-pressed="${!i}">${T(L[m])}</button>`).join("")}
        </div>
        <div class="cmp-actions">
          ${o.zoom ? `<button type="button" class="icon-btn cmp-zoom" data-al-en="Zoom 200%" data-al-uk="Зум 200%" aria-label="Zoom">${ICONS.zoom}</button>` : ""}
          <button type="button" class="icon-btn cmp-fs" data-al-en="Fullscreen" data-al-uk="На весь екран" aria-label="Fullscreen">${ICONS.expand}</button>
        </div>
      </div>` : ""}
      <div class="cmp protect" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"
           data-al-en="Before and after comparison" data-al-uk="Порівняння до і після" aria-label="Before and after comparison" data-cursor="drag">
        <div class="cmp-lq"></div>
        <div class="cmp-layer cmp-after"><img alt="" draggable="false"></div>
        <div class="cmp-layer cmp-before"><img alt="" draggable="false"></div>
        <div class="cmp-lens" aria-hidden="true"></div>
        <span class="cmp-label cmp-label--before">${T(L.before)}</span>
        <span class="cmp-label cmp-label--after">${T(L.after)}</span>
        <div class="cmp-handle" aria-hidden="true"><span class="cmp-knob">${arrows}</span></div>
        <div class="cmp-hint" aria-hidden="true"><span class="cmp-hint-arrow">${arrows}</span><span class="cmp-hint-text">${T(L.drag)}</span></div>
        <div class="cmp-note" aria-hidden="true"></div>
      </div>
      <div class="cmp-side" hidden>
        <figure><div class="cmp-side-img"><img alt="" draggable="false"></div><figcaption>${T(L.before)}</figcaption></figure>
        <figure><div class="cmp-side-img"><img alt="" draggable="false"></div><figcaption>${T(L.after)}</figcaption></figure>
      </div>`;

    const box = host.querySelector(".cmp");
    const imgA = host.querySelector(".cmp-after img");
    const imgB = host.querySelector(".cmp-before img");
    const lens = host.querySelector(".cmp-lens");
    const note = host.querySelector(".cmp-note");
    const side = host.querySelector(".cmp-side");
    const sideImgs = side.querySelectorAll("img");

    let pos = 50, mode = "slider", s = 1, tx = 0, ty = 0, W = 0, H = 0;
    let interacted = false, demoRaf = 0;
    const pointers = new Map();
    let drag = null; // 'slide' | 'pan' | 'pinch' | 'hold' | 'loupe'
    let pinch0 = null;

    /* --- зображення --- */
    function load(next) {
      Object.assign(o, next || {});
      host.classList.remove("is-loaded");
      box.style.aspectRatio = `${o.w} / ${o.h}`;
      box.style.setProperty("--arn", (o.w / o.h).toFixed(4));
      side.style.setProperty("--ar", `${o.w} / ${o.h}`);
      box.querySelector(".cmp-lq").style.backgroundImage = `url(assets/works/${o.slug}/${o.before}-lq.jpg)`;
      const a = src(o, o.after), b = src(o, o.before);
      const alt = o.alt || "";
      imgA.alt = alt ? `${alt} — after` : "After retouch";
      imgB.alt = alt ? `${alt} — before` : "Before retouch";
      const pa = new Image(), pb = new Image();
      pa.src = a; pb.src = b;
      Promise.all([pa.decode().catch(() => {}), pb.decode().catch(() => {})]).then(() => {
        imgA.src = a; imgB.src = b;
        sideImgs[0].src = b; sideImgs[1].src = a;
        lens.style.backgroundImage = `url(${b})`;
        host.classList.add("is-loaded");
        measure();
      });
    }

    /* --- позиція повзунка --- */
    function setPos(p) {
      pos = clamp(p, 0, 100);
      box.style.setProperty("--pos", pos + "%");
      box.setAttribute("aria-valuenow", Math.round(pos));
      box.setAttribute("aria-valuetext", `${tr(L.before)} ${Math.round(pos)}%`);
      box.classList.toggle("hide-before-label", pos < 14);
      box.classList.toggle("hide-after-label", pos > 86);
    }
    function posFromEvent(e) {
      const r = box.getBoundingClientRect();
      return ((e.clientX - r.left) / r.width) * 100;
    }

    /* --- зум / пан (обидва шари синхронно) --- */
    function applyZoom() {
      tx = clamp(tx, W - W * s, 0);
      ty = clamp(ty, H - H * s, 0);
      box.style.setProperty("--s", s);
      box.style.setProperty("--tx", tx + "px");
      box.style.setProperty("--ty", ty + "px");
      box.classList.toggle("is-zoomed", s > 1.01);
      const zb = host.querySelector(".cmp-zoom");
      if (zb) zb.classList.toggle("is-active", s > 1.01);
    }
    function zoomAt(px, py, ns) {
      const k = ns / s;
      tx = px - (px - tx) * k;
      ty = py - (py - ty) * k;
      s = ns;
      applyZoom();
    }
    function measure() {
      const r = box.getBoundingClientRect();
      W = r.width; H = r.height;
      if (o.focus) {
        // "native" — справжні 100%: один піксель фото = один піксель екрана
        s = o.scale === "native" ? Math.max(1.6, o.w / W / (window.devicePixelRatio || 1)) : o.scale || 2.5;
        tx = W / 2 - (o.focus.x / 100) * W * s;
        ty = H / 2 - (o.focus.y / 100) * H * s;
      }
      applyZoom();
    }
    new ResizeObserver(measure).observe(box);

    /* --- взаємодія --- */
    function firstTouch() {
      if (interacted) return;
      interacted = true;
      cancelAnimationFrame(demoRaf);
      host.classList.add("is-touched");
    }
    const local = (e) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

    function moveLens(e) {
      const [x, y] = local(e);
      const R = lens.offsetWidth / 2, k = 2;
      lens.style.transform = `translate(${x - R}px, ${y - R}px)`;
      lens.style.backgroundSize = `${W * k}px ${H * k}px`;
      lens.style.backgroundPosition = `${-(x * k - R)}px ${-(y * k - R)}px`;
    }

    box.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      firstTouch();
      pointers.set(e.pointerId, e);
      box.setPointerCapture(e.pointerId);
      if (pointers.size === 2 && o.zoom && !o.focus && mode === "slider") {
        const [p1, p2] = [...pointers.values()];
        pinch0 = { d: Math.hypot(p1.clientX - p2.clientX, p1.clientY - p2.clientY), s };
        drag = "pinch";
        return;
      }
      if (mode === "hold") { drag = "hold"; setPos(100); box.classList.add("is-holding"); return; }
      if (mode === "loupe") { drag = "loupe"; box.classList.add("lens-on"); moveLens(e); return; }
      const onHandle = e.target.closest(".cmp-handle");
      if (s > 1.01 && !onHandle) { drag = "pan"; return; }
      drag = "slide";
      setPos(posFromEvent(e));
    });
    box.addEventListener("pointermove", (e) => {
      if (mode === "loupe" && e.pointerType === "mouse") { box.classList.add("lens-on"); moveLens(e); }
      if (!pointers.has(e.pointerId)) return;
      const prev = pointers.get(e.pointerId);
      pointers.set(e.pointerId, e);
      if (drag === "slide") setPos(posFromEvent(e));
      else if (drag === "pan") { tx += e.clientX - prev.clientX; ty += e.clientY - prev.clientY; applyZoom(); }
      else if (drag === "loupe") moveLens(e);
      else if (drag === "pinch" && pointers.size === 2) {
        const [p1, p2] = [...pointers.values()];
        const d = Math.hypot(p1.clientX - p2.clientX, p1.clientY - p2.clientY);
        const r = box.getBoundingClientRect();
        const mx = (p1.clientX + p2.clientX) / 2 - r.left, my = (p1.clientY + p2.clientY) / 2 - r.top;
        zoomAt(mx, my, clamp(pinch0.s * (d / pinch0.d), 1, o.maxScale));
      }
    });
    const up = (e) => {
      pointers.delete(e.pointerId);
      if (drag === "hold") { setPos(0); box.classList.remove("is-holding"); }
      if (drag === "loupe" && e.pointerType !== "mouse") box.classList.remove("lens-on");
      if (pointers.size === 0) drag = null;
    };
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    box.addEventListener("pointerleave", (e) => { if (mode === "loupe" && e.pointerType === "mouse") box.classList.remove("lens-on"); });

    // подвійний клік — зум 200% у точці
    box.addEventListener("dblclick", (e) => {
      if (!o.zoom || o.focus || mode !== "slider") return;
      const [x, y] = local(e);
      if (s > 1.01) { s = 1; tx = 0; ty = 0; applyZoom(); }
      else zoomAt(x, y, o.maxScale);
    });

    // клавіатура: стрілки по 5%
    box.addEventListener("keydown", (e) => {
      const step = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -10, PageUp: 10 }[e.key];
      if (step != null) { e.preventDefault(); firstTouch(); setPos(pos + step); }
      if (e.key === "Home") { e.preventDefault(); firstTouch(); setPos(0); }
      if (e.key === "End") { e.preventDefault(); firstTouch(); setPos(100); }
    });

    /* --- режими --- */
    function setMode(m) {
      mode = m;
      host.querySelectorAll(".cmp-mode").forEach((b) => { b.classList.toggle("is-active", b.dataset.mode === m); b.setAttribute("aria-pressed", b.dataset.mode === m); });
      box.dataset.mode = m;
      box.dataset.cursor = m === "loupe" ? "none" : m === "hold" ? "hold" : "drag";
      box.classList.remove("lens-on", "is-holding");
      s = 1; tx = 0; ty = 0; applyZoom();
      const isSide = m === "side";
      box.hidden = isSide; side.hidden = !isSide;
      if (m === "slider") setPos(50);
      if (m === "hold" || m === "loupe") setPos(0);
      note.innerHTML = m === "hold" ? T(L.holdHint) : m === "loupe" ? T(L.loupeHint) : "";
      host.querySelector(".cmp-zoom") && (host.querySelector(".cmp-zoom").disabled = m !== "slider");
      if (!isSide) requestAnimationFrame(measure);
    }
    host.querySelectorAll(".cmp-mode").forEach((b) => b.addEventListener("click", () => { firstTouch(); setMode(b.dataset.mode); }));

    // «поруч»: синхронне збільшення однієї й тієї ж ділянки
    side.addEventListener("pointermove", (e) => {
      const wrap = e.target.closest(".cmp-side-img");
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      const ox = ((e.clientX - r.left) / r.width) * 100, oy = ((e.clientY - r.top) / r.height) * 100;
      side.style.setProperty("--ox", ox + "%"); side.style.setProperty("--oy", oy + "%");
      side.classList.add("is-zoom");
    });
    side.addEventListener("pointerleave", () => side.classList.remove("is-zoom"));

    const zb = host.querySelector(".cmp-zoom");
    if (zb) zb.addEventListener("click", () => {
      firstTouch();
      if (s > 1.01) { s = 1; tx = 0; ty = 0; applyZoom(); } else zoomAt(W / 2, H / 2, o.maxScale);
    });

    // повноекранний режим (з запасним варіантом для iPhone)
    const fs = host.querySelector(".cmp-fs");
    if (fs) fs.addEventListener("click", () => {
      firstTouch();
      if (document.fullscreenElement) return document.exitFullscreen();
      if (host.classList.contains("is-fs")) { host.classList.remove("is-fs"); document.documentElement.classList.remove("no-scroll"); return; }
      if (host.requestFullscreen) host.requestFullscreen().catch(() => pseudoFs());
      else pseudoFs();
    });
    function pseudoFs() { host.classList.add("is-fs"); document.documentElement.classList.add("no-scroll"); }
    document.addEventListener("fullscreenchange", () => requestAnimationFrame(measure));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && host.classList.contains("is-fs")) { host.classList.remove("is-fs"); document.documentElement.classList.remove("no-scroll"); } });

    /* --- демо-рух при першій появі: 50 → 25 → 75 → 50 --- */
    if (o.demo && !reduced) {
      const io = new IntersectionObserver((ents) => {
        if (!ents[0].isIntersecting) return;
        io.disconnect();
        A().ready.then(() => setTimeout(() => {
          if (interacted) return;
          const keys = [50, 25, 75, 50], seg = 800;
          const t0 = performance.now();
          (function step(now) {
            if (interacted) return;
            const t = (now - t0) / seg, i = Math.floor(t);
            if (i >= keys.length - 1) return setPos(50);
            setPos(keys[i] + (keys[i + 1] - keys[i]) * ease(t - i));
            demoRaf = requestAnimationFrame(step);
          })(t0);
        }, 350));
      }, { threshold: 0.5 });
      io.observe(box);
    } else host.classList.add("is-touched");

    document.addEventListener("langchange", () => setPos(pos));
    A().applyAttrs(host);
    setPos(50);
    load();
    return { load, setMode, el: host };
  }

  window.Compare = { mount };
})();
