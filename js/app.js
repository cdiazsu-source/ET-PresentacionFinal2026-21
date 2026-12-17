/* Informe Final Estrategias Tecnológicas 2026-2 · UIFCE
   Presentación interactiva sin dependencias. */
(function () {
  "use strict";

  var BASE_W = 1280, BASE_H = 720;
  var TITLE = "Informe Final Estrategias Tecnológicas 2026-2";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var viewport = document.getElementById("viewport");
  var stage = document.getElementById("stage");
  var slides = Array.prototype.slice.call(document.querySelectorAll("#deck > .slide"));
  var total = slides.length;
  var current = -1;

  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var btnOverview = document.getElementById("btn-overview");
  var btnFull = document.getElementById("btn-full");
  var btnHelp = document.getElementById("btn-help");
  var counter = document.getElementById("counter");
  var progress = document.querySelector("#progress i");
  var controls = document.getElementById("controls");
  var overview = document.getElementById("overview");
  var ovGrid = document.getElementById("ov-grid");
  var help = document.getElementById("help");
  var lightbox = document.getElementById("lightbox");

  /* ---------- Pie de página en cada diapositiva de contenido ---------- */
  slides.forEach(function (s) {
    if (s.classList.contains("s-content") || s.classList.contains("s-divider")) {
      var f = document.createElement("footer");
      f.className = "foot";
      f.innerHTML =
        "<p>Correo: uniic_bog@unal.edu.co<br>Teléfono: 3165000 ext 12301</p>" +
        '<img src="assets/logo-uifce.png" alt="UIFCE, Unidad de Informática">';
      s.appendChild(f);
    }
  });

  /* ---------- Escala del lienzo ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H);
    stage.style.transform = "translate(" + (-BASE_W * s) / 2 + "px," + (-BASE_H * s) / 2 + "px) scale(" + s + ")";
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- Cifras animadas ---------- */
  function countUp(slide) {
    var els = slide.querySelectorAll("[data-count]");
    Array.prototype.forEach.call(els, function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var pre = el.getAttribute("data-prefix") || "";
      var suf = el.getAttribute("data-suffix") || "";
      var final = pre + target + suf;
      if (reduced || isNaN(target) || target < 2) { el.textContent = final; return; }
      var start = null, dur = 900;
      function step(t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + Math.round(target * eased) + suf;
        if (p < 1 && slides[current] === slide) requestAnimationFrame(step);
        else el.textContent = final;
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- Navegación ---------- */
  function go(n, opts) {
    n = Math.max(0, Math.min(total - 1, n));
    if (n === current) return;
    slides.forEach(function (s, i) {
      s.classList.toggle("active", i === n);
      s.classList.toggle("before", i < n);
      s.setAttribute("aria-hidden", i === n ? "false" : "true");
    });
    current = n;
    counter.textContent = n + 1 + " / " + total;
    progress.style.width = ((n + 1) / total) * 100 + "%";
    btnPrev.disabled = n === 0;
    btnNext.disabled = n === total - 1;
    var t = slides[n].getAttribute("data-title");
    document.title = (n === 0 ? TITLE : t + " · " + TITLE);
    if (!(opts && opts.noHash)) {
      history.replaceState(null, "", "#" + (n + 1));
    }
    countUp(slides[n]);
    playVideos(slides[n]);
    showControls();
  }
  /* ---------- Video de la ruleta: se reproduce solo en la diapositiva activa ---------- */
  var reduceMotion = reduced;
  function playVideos(active) {
    Array.prototype.forEach.call(document.querySelectorAll("#deck video"), function (v) {
      var on = active.contains(v);
      if (on) {
        if (!v.getAttribute("src") && v.dataset.src) { v.preload = "auto"; v.src = v.dataset.src; }
        if (!reduceMotion && !v.dataset.userPaused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      } else { v.pause(); }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".vid-box"), function (box) {
    var v = box.querySelector("video"), play = box.querySelector(".vid-play"), rs = box.querySelector(".vid-restart"), snd = box.querySelector(".vid-sound");
    function label() { play.textContent = v.paused ? "Reproducir" : "Pausar"; play.setAttribute("aria-pressed", v.paused); }
    v.addEventListener("play", label); v.addEventListener("pause", label);
    play.addEventListener("click", function () {
      if (!v.getAttribute("src") && v.dataset.src) { v.preload = "auto"; v.src = v.dataset.src; }
      if (v.paused) { delete v.dataset.userPaused; v.play(); } else { v.dataset.userPaused = "1"; v.pause(); }
    });
    rs.addEventListener("click", function () {
      if (!v.getAttribute("src") && v.dataset.src) { v.preload = "auto"; v.src = v.dataset.src; }
      v.currentTime = 0; delete v.dataset.userPaused; v.play();
    });
    snd.addEventListener("click", function () {
      v.muted = !v.muted; snd.setAttribute("aria-pressed", !v.muted); snd.textContent = v.muted ? "Activar sonido" : "Silenciar";
    });
    if (reduceMotion) label();
  });

  function next() { go(current + 1); }
  function prev() { go(current - 1); }

  function fromHash() {
    var m = /^#(\d+)$/.exec(location.hash);
    var n = m ? parseInt(m[1], 10) - 1 : 0;
    go(isNaN(n) ? 0 : n, { noHash: true });
  }
  window.addEventListener("hashchange", fromHash);

  btnPrev.addEventListener("click", prev);
  btnNext.addEventListener("click", next);

  /* ---------- Controles que se ocultan ---------- */
  var hideTimer;
  function showControls() {
    controls.classList.remove("hide");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      if (!controls.matches(":hover") && !controls.contains(document.activeElement)) controls.classList.add("hide");
    }, 3200);
  }
  ["mousemove", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, showControls, { passive: true });
  });

  /* ---------- Pantalla completa ---------- */
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  }
  btnFull.addEventListener("click", toggleFull);
  document.addEventListener("fullscreenchange", function () {
    btnFull.setAttribute("aria-label", document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa");
  });

  /* ---------- Capas (vista general, ayuda, imagen ampliada) ---------- */
  var openLayer = null, opener = null;
  function openOverlay(el) {
    opener = document.activeElement;
    openLayer = el;
    el.hidden = false;
    viewport.inert = true;
    var c = el.querySelector(".ov-close");
    if (c) c.focus();
  }
  function closeOverlay() {
    if (!openLayer) return;
    openLayer.hidden = true;
    openLayer = null;
    viewport.inert = false;
    if (opener && opener.focus) opener.focus();
  }
  [overview, help, lightbox].forEach(function (el) {
    el.addEventListener("click", function (e) {
      if (e.target === el || e.target.classList.contains("ov-close") || el === lightbox) closeOverlay();
    });
  });

  function buildOverview() {
    ovGrid.innerHTML = "";
    slides.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ov-item" + (i === current ? " current" : "");
      var thumb = document.createElement("div");
      thumb.className = "ov-thumb";
      var clone = s.cloneNode(true);
      clone.classList.remove("active", "before");
      clone.removeAttribute("aria-hidden");
      Array.prototype.forEach.call(clone.querySelectorAll("[id]"), function (n) { n.removeAttribute("id"); });
      Array.prototype.forEach.call(clone.querySelectorAll("a, button"), function (n) { n.setAttribute("tabindex", "-1"); });
      thumb.appendChild(clone);
      var label = document.createElement("span");
      label.className = "ov-label";
      label.innerHTML = "<b>" + (i + 1) + "</b>";
      label.appendChild(document.createTextNode(s.getAttribute("data-title")));
      b.appendChild(thumb);
      b.appendChild(label);
      b.addEventListener("click", function () { closeOverlay(); go(i); });
      ovGrid.appendChild(b);
    });
  }
  function scaleThumbs() {
    Array.prototype.forEach.call(ovGrid.querySelectorAll(".ov-thumb"), function (t) {
      var k = t.clientWidth / BASE_W;
      t.firstChild.style.transform = "scale(" + k + ")";
    });
  }
  function openOverviewPanel() {
    buildOverview();
    openOverlay(overview);
    scaleThumbs();
    var cur = ovGrid.querySelector(".current");
    if (cur) { cur.focus(); cur.scrollIntoView({ block: "center" }); }
  }
  window.addEventListener("resize", function () { if (openLayer === overview) scaleThumbs(); });
  btnOverview.addEventListener("click", openOverviewPanel);
  btnHelp.addEventListener("click", function () { openOverlay(help); });

  /* ---------- Imagen ampliada ---------- */
  document.addEventListener("click", function (e) {
    var img = e.target.closest && e.target.closest("img[data-zoom]");
    if (!img || openLayer) return;
    var big = lightbox.querySelector("img");
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    lightbox.querySelector("figcaption").textContent = img.alt;
    openOverlay(lightbox);
  });

  /* ---------- Pestañas de Cursos Libres ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".tabs"), function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role=tab]"));
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", on);
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var j = null;
        if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
        if (j !== null) { e.preventDefault(); e.stopPropagation(); select(tabs[j], true); }
      });
    });
  });

  /* ---------- Carretes: pausar y reanudar ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".reel-wrap .reel-btn"), function (btn) {
    btn.addEventListener("click", function () {
      var wrap = btn.closest(".reel-wrap");
      var paused = wrap.classList.toggle("paused");
      btn.setAttribute("aria-pressed", paused);
      btn.textContent = paused ? "Reanudar" : "Pausar";
    });
  });

  /* ---------- Teclado ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { if (openLayer) { e.preventDefault(); closeOverlay(); } return; }
    if (openLayer) return;
    var onControl = e.target.closest && e.target.closest("button, a, [role=tab]");
    switch (e.key) {
      case "ArrowRight": case "ArrowDown": case "PageDown":
        e.preventDefault(); next(); break;
      case "ArrowLeft": case "ArrowUp": case "PageUp":
        e.preventDefault(); prev(); break;
      case " ":
        if (!onControl) { e.preventDefault(); e.shiftKey ? prev() : next(); }
        break;
      case "Home": e.preventDefault(); go(0); break;
      case "End": e.preventDefault(); go(total - 1); break;
      case "g": case "G": openOverviewPanel(); break;
      case "f": case "F": toggleFull(); break;
      case "?": openOverlay(help); break;
    }
  });

  /* ---------- Gestos táctiles ---------- */
  var tx = 0, ty = 0, tracking = false;
  viewport.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { tracking = false; return; }
    tracking = true; tx = e.touches[0].clientX; ty = e.touches[0].clientY;
  }, { passive: true });
  viewport.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  /* ---------- Inicio ---------- */
  fromHash();
  if (current === -1) go(0);
})();
