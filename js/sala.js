/* Demostración animada del plano de la Sala 1 (ET en Marcha). Datos de ejemplo. */
(function () {
  var svg = document.getElementById("sala-svg");
  if (!svg) return;
  var panel = document.getElementById("sala-panel");
  var stepsBox = document.getElementById("sala-steps");
  var pauseBtn = document.getElementById("sala-pause");
  var slide = svg.closest(".slide");
  var NS = "http://www.w3.org/2000/svg";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var RED = "#EB6640", PINK = "#FF5C9A", BLUE = "#2428EB", GREEN = "#1A693A";
  var LAYOUT = [
    { b: 1, r: 1, c: RED, p: [[255, 511], [342, 511], [429, 511], [516, 511], [603, 511]] },
    { b: 1, r: 2, c: PINK, p: [[168, 428], [255, 428], [342, 428], [429, 428], [516, 428], [603, 428]] },
    { b: 1, r: 3, c: BLUE, p: [[168, 345], [255, 345], [342, 345], [429, 345], [516, 345], [603, 345]] },
    { b: 1, r: 4, c: GREEN, p: [[168, 262], [255, 262], [342, 262], [429, 262], [516, 262], [603, 262]] },
    { b: 2, r: 2, c: PINK, p: [[732, 428], [818, 428], [905, 467], [962, 537]] },
    { b: 2, r: 3, c: BLUE, p: [[732, 345], [818, 345], [903, 345], [973, 380], [1003, 443], [1033, 522]] },
    { b: 2, r: 4, c: GREEN, p: [[732, 262], [818, 262], [895, 262], [960, 283], [1045, 322], [1092, 413], [1118, 508]] }
  ];
  var SW = [
    { k: "excel", l: "Excel", c: "#16A34A", n: 40, p: 0 },
    { k: "powerbi", l: "Power BI", c: "#D97706", n: 36, p: 3 },
    { k: "spss", l: "IBM SPSS", c: "#1D4ED8", n: 29, p: 6 },
    { k: "r", l: "R / RStudio", c: "#2563EB", n: 33, p: 4 },
    { k: "anaconda", l: "Anaconda (Python)", c: "#15803D", n: 30, p: 5 },
    { k: "siigo", l: "Siigo", c: "#7C3AED", n: 24, p: 6 },
    { k: "stata", l: "STATA", c: "#0E7490", n: 20, p: 8 }
  ];

  var seats = [], n = 1;
  [2, 1].forEach(function (blk) {
    LAYOUT.filter(function (l) { return l.b === blk; }).forEach(function (l) {
      l.p.forEach(function (pt) { seats.push({ n: n++, x: pt[0], y: pt[1], c: l.c, b: l.b, r: l.r }); });
    });
  });
  var seed = 7;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
  var data = {};
  SW.forEach(function (s) {
    var ids = seats.map(function (x) { return x.n; }).sort(function () { return rnd() - 0.5; });
    data[s.k] = { on: ids.slice(0, s.n), pend: ids.slice(s.n, s.n + s.p) };
  });
  function setSt(k, num, st) {
    var d = data[k];
    d.on = d.on.filter(function (x) { return x !== num; });
    d.pend = d.pend.filter(function (x) { return x !== num; });
    if (st === "on") d.on.push(num); else if (st === "pend") d.pend.push(num);
  }
  setSt("excel", 12, "on"); setSt("powerbi", 12, "on"); setSt("spss", 12, "pend"); setSt("r", 12, "on"); setSt("siigo", 12, "none");
  function stOf(k, num) { return data[k].on.indexOf(num) > -1 ? "on" : data[k].pend.indexOf(num) > -1 ? "pend" : "none"; }
  function cnt(k) { return [data[k].on.length, data[k].pend.length]; }
  function seat(num) { return seats[num - 1]; }

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function txt(parent, x, y, size, str, extra) {
    var t = el("text", { x: x, y: y, "font-size": size, "font-weight": 500, fill: "currentColor" }, parent);
    for (var a in (extra || {})) t.setAttribute(a, extra[a]);
    t.textContent = str; return t;
  }
  function path(d, w, op, parent) { return el("path", { d: d, fill: "none", stroke: "currentColor", "stroke-width": w, "stroke-opacity": op || 1, "stroke-linejoin": "round" }, parent); }

  svg.style.color = "#13161c";
  var g0 = el("g", {}, svg);
  path("M95 187 H1058 L1240 412 L1142 658 L1136 672 H180 V560 H95 Z", 4, 1, g0);
  path("M105 197 H1054 L1228 412 L1134 648 H190 V560 H105 Z", 2, 0.5, g0);
  [[1086, 229, 1243, 418], [1098, 226, 1252, 410], [1210, 462, 1150, 624], [1222, 466, 1162, 628]].forEach(function (l) {
    el("line", { x1: l[0], y1: l[1], x2: l[2], y2: l[3], stroke: "currentColor", "stroke-width": 3, "stroke-linecap": "round" }, g0);
  });
  txt(g0, 1142, 278, 28, "VENTANA");
  path("M190 560 A80 80 0 0 1 270 640", 2.5, 1, g0);
  el("line", { x1: 190, y1: 560, x2: 190, y2: 642, stroke: "currentColor", "stroke-width": 3 }, g0);
  txt(g0, 62, 608, 26, "ENTRADA");
  el("line", { x1: 667, y1: 200, x2: 671, y2: 606, stroke: "currentColor", "stroke-width": 3 }, g0);
  txt(g0, 378, 585, 24, "Bloque #1", { "text-anchor": "middle", "font-style": "italic", opacity: 0.75 });
  txt(g0, 830, 585, 24, "Bloque #2", { "text-anchor": "middle", "font-style": "italic", opacity: 0.75 });
  LAYOUT.forEach(function (l) {
    path(l.p.map(function (q, i) { return (i ? "L" : "M") + q[0] + " " + q[1]; }).join(" "), 70, 0.18, g0).setAttribute("stroke", l.c);
  });
  var desk = el("g", { transform: "translate(817 522)" }, g0);
  el("rect", { x: -36, y: -33, width: 72, height: 66, rx: 14, fill: RED, "fill-opacity": 0.18 }, desk);
  el("rect", { x: -24, y: -22, width: 48, height: 44, rx: 4, fill: "#fff", stroke: RED, "stroke-width": 2.5 }, desk);
  txt(desk, 0, -6, 11, "Mesa", { "text-anchor": "middle", opacity: 0.7 }); txt(desk, 0, 9, 11, "prof.", { "text-anchor": "middle", opacity: 0.7 });
  [[318, 620, 309, "PROYECTOR"], [627, 620, 82, ""], [709, 620, 356, "BOARD"]].forEach(function (r) {
    el("rect", { x: r[0], y: r[1], width: r[2], height: 42, fill: "#fff", stroke: "currentColor", "stroke-width": 2.5 }, g0);
    if (r[3]) txt(g0, r[0] + r[2] / 2, 642, 25, r[3], { "text-anchor": "middle", "dominant-baseline": "central" });
  });

  var seatEls = {};
  seats.forEach(function (s, i) {
    var outer = el("g", { transform: "translate(" + s.x + " " + s.y + ")" }, svg);
    var g = el("g", { "class": "seat", "data-n": s.n, style: "--c:" + s.c + ";--i:" + i }, outer);
    el("rect", { x: -27, y: -27, width: 54, height: 54, fill: "transparent" }, g);
    el("rect", { "class": "ring", x: -29, y: -29, width: 58, height: 47, rx: 7, fill: "none", stroke: "#F59E0B", "stroke-width": 2, "stroke-dasharray": "5 4" }, g);
    el("rect", { "class": "body", x: -24, y: -24, width: 48, height: 37, rx: 4 }, g);
    el("rect", { x: -19, y: -19, width: 38, height: 27, rx: 2, fill: "none", stroke: s.c, "stroke-opacity": 0.35, "stroke-width": 1.5 }, g);
    el("line", { x1: 0, y1: 13, x2: 0, y2: 20, stroke: s.c, "stroke-width": 2.5 }, g);
    el("line", { x1: -10, y1: 21, x2: 10, y2: 21, stroke: s.c, "stroke-width": 2.5, "stroke-linecap": "round" }, g);
    var t = el("text", { "class": "num", y: -5, "text-anchor": "middle", "dominant-baseline": "central", "font-size": 17, "font-weight": 700 }, g);
    t.textContent = s.n;
    var bd = el("g", { "class": "badge", transform: "translate(22 -22)" }, g);
    el("circle", { r: 10 }, bd);
    el("path", { d: "M-4.5 0.5 L-1.2 4 L5 -3.5", fill: "none", stroke: "#fff", "stroke-width": 2.6, "stroke-linecap": "round", "stroke-linejoin": "round" }, bd);
    seatEls[s.n] = g;
    g.addEventListener("click", function () { manual(function () { if (st.view === "report") toggleFault(s.n); else { st.view = "ficha"; st.sel = s.n; } }); });
  });
  var pulse = el("circle", { "class": "pulse", r: 14, cx: -100, cy: -100, fill: "none", stroke: "#F8D33D", "stroke-width": 6 }, svg);
  var cur = el("g", { "class": "cur" }, svg);
  el("path", { d: "M0 0 L0 30 L8 23 L14 36 L20 33 L14 21 L25 21 Z", fill: "#13161c", stroke: "#fff", "stroke-width": 2.5, "stroke-linejoin": "round" }, cur);
  function moveTo(x, y) { cur.style.transform = "translate(" + x + "px," + y + "px)"; }
  function click(x, y) { pulse.setAttribute("cx", x); pulse.setAttribute("cy", y); pulse.classList.remove("go"); void pulse.getBoundingClientRect(); pulse.classList.add("go"); }
  moveTo(1180, 230);

  var st = { view: "software", key: "powerbi", sel: null, faults: [], text: "", msg: "" };
  function toggleFault(num) { var i = st.faults.indexOf(num); if (i > -1) st.faults.splice(i, 1); else st.faults.push(num); st.faults.sort(function (a, b) { return a - b; }); st.msg = ""; }

  function swLabel(k) { return SW.filter(function (s) { return s.k === k; })[0]; }
  function pillSt(v) { return v === "on" ? '<b class="ok">Instalado</b>' : v === "pend" ? '<b class="pe">Pendiente</b>' : '<b class="no">No</b>'; }
  function render() {
    var active = st.view === "software" && st.key ? swLabel(st.key) : null;
    seats.forEach(function (s) {
      var g = seatEls[s.n], on = false, pe = false;
      if (active) { on = data[active.k].on.indexOf(s.n) > -1; pe = data[active.k].pend.indexOf(s.n) > -1; }
      g.classList.toggle("on", on); g.classList.toggle("pend", pe);
      g.classList.toggle("dim", !!active && !on && !pe);
      g.classList.toggle("sel", st.view === "ficha" && st.sel === s.n);
      g.classList.toggle("bad", st.view === "report" && st.faults.indexOf(s.n) > -1);
      if (active) g.style.setProperty("--sw", active.c);
    });
    var si = { plano: 0, software: 1, ficha: 2, report: 3 }[st.view === "plan" ? "plano" : st.view];
    Array.prototype.forEach.call(stepsBox.children, function (b, i) { b.classList.toggle("on", i === si); });
    var h = "";
    if (st.view === "plan") {
      h = '<h3>Un módulo por sala</h3><ul class="sp-list"><li>Un módulo en <b>ET en Marcha</b> para cada sala de informática</li><li>Plano real de la Sala 1: <b>40 equipos</b> y proyector</li><li>Control del <b>software instalado</b> en cada equipo</li><li>Reporte de equipos dañados desde el plano</li><li>Piezas de software de cada sala entregadas</li></ul>' +
        '<div class="sp-leg"><span><i style="background:' + RED + '"></i>Fila 1</span><span><i style="background:' + PINK + '"></i>Fila 2</span><span><i style="background:' + BLUE + '"></i>Fila 3</span><span><i style="background:' + GREEN + '"></i>Fila 4</span></div>';
    } else if (st.view === "software") {
      h = '<h3>Software por equipo</h3><p class="sp-sub">' + (active ? active.l + ": " + cnt(active.k)[0] + " instalados y " + cnt(active.k)[1] + " pendientes de 40 equipos" : "Elige un programa para ver en qué equipos está instalado") + '</p><div class="sp-sw">' +
        SW.map(function (s) {
          var c = cnt(s.k), on = active && active.k === s.k;
          return '<button type="button" class="sp-row' + (on ? " on" : "") + '" data-k="' + s.k + '" style="--sw:' + s.c + '"><i></i><span>' + s.l + '</span><b>' + c[0] + '/40</b></button>';
        }).join("") + '</div><p class="sp-note">Anillo punteado = instalación pendiente</p>';
    } else if (st.view === "ficha") {
      var q = st.sel, s0 = seat(q);
      h = '<h3>Equipo ' + q + '</h3><p class="sp-sub">Bloque #' + s0.b + ' · fila ' + s0.r + '</p><div class="sp-field"><small>Nombre del equipo</small>UIFCE-' + (q < 10 ? "0" : "") + q + '</div><div class="sp-card">' +
        ["excel", "powerbi", "spss", "r", "siigo"].map(function (k) { return '<div class="sp-line"><span>' + swLabel(k).l + '</span>' + pillSt(stOf(k, q)) + '</div>'; }).join("") +
        '</div><div class="sp-field"><small>Fondo de pantalla actual</small>QR al Linktree de la UIFCE</div><div class="sp-field"><small>Observaciones</small>Pendiente actualización de Windows</div>';
    } else {
      h = '<h3 class="red">Reportar errores</h3><p class="sp-sub">Toca en el plano los equipos con fallas.</p><p class="sp-sel">' + (st.faults.length ? st.faults.length + (st.faults.length === 1 ? " equipo: " : " equipos: ") + st.faults.join(", ") : "Ningún equipo seleccionado.") + '</p><div class="sp-field"><small>Descripción de la falla</small>' + (st.text || "&nbsp;") + '</div><div class="sp-send' + (st.faults.length && st.text ? " ready" : "") + '">Enviar reporte</div><p class="sp-msg">' + st.msg + '</p><p class="sp-note">El reporte queda como observación en la ficha de cada equipo.</p>';
    }
    panel.innerHTML = h;
  }
  panel.addEventListener("click", function (e) {
    var b = e.target.closest(".sp-row"); if (!b) return;
    manual(function () { st.view = "software"; st.key = st.key === b.dataset.k ? null : b.dataset.k; });
  });

  var timers = [], playing = false, userPaused = false;
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function stop() { timers.forEach(clearTimeout); timers = []; playing = false; }
  function manual(fn) { stop(); userPaused = true; pauseBtn.textContent = "Reanudar demo"; seatsIntro(false); fn(); render(); }
  function seatsIntro(on) { svg.classList.toggle("intro", on); }
  function scene(i) {
    stop(); seatsIntro(false);
    st.sel = null; st.faults = []; st.text = ""; st.msg = ""; st.key = null;
    if (i === 0) st.view = "plan"; else if (i === 1) { st.view = "software"; st.key = "powerbi"; }
    else if (i === 2) { st.view = "ficha"; st.sel = 12; } else { st.view = "report"; st.faults = [5, 6, 23]; st.text = "Pantalla parpadea · Sin internet"; st.msg = "Falla reportada en 3 equipos."; }
    render();
  }
  function play() {
    stop(); playing = true; userPaused = false; pauseBtn.textContent = "Pausar demo";
    st = { view: "plan", key: null, sel: null, faults: [], text: "", msg: "" };
    moveTo(1180, 230); seatsIntro(false); void svg.getBoundingClientRect(); seatsIntro(true); render();
    var t = 3200;
    ["excel", "powerbi", "spss", "r"].forEach(function (k) {
      later(t, function () { st.view = "software"; st.key = k; seatsIntro(false); render(); }); t += 2400;
    });
    t += 300;
    later(t, function () { st.view = "plan"; st.key = null; render(); var p = seat(12); moveTo(p.x + 8, p.y + 6); });
    later(t + 1300, function () { var p = seat(12); click(p.x, p.y); st.view = "ficha"; st.sel = 12; render(); });
    t += 7200;
    later(t, function () { st.view = "report"; st.sel = null; st.faults = []; st.text = ""; st.msg = ""; render(); });
    [5, 6, 23].forEach(function (num, i) {
      later(t + 700 + i * 1500, function () { var p = seat(num); moveTo(p.x + 8, p.y + 6); });
      later(t + 1500 + i * 1500, function () { var p = seat(num); click(p.x, p.y); toggleFault(num); render(); });
    });
    later(t + 5800, function () { st.text = "Pantalla parpadea · Sin internet"; render(); });
    later(t + 7000, function () { st.msg = "Falla reportada en 3 equipos."; render(); });
    later(t + 10500, function () { if (playing) play(); });
  }
  Array.prototype.forEach.call(stepsBox.children, function (b) {
    b.addEventListener("click", function () { userPaused = true; pauseBtn.textContent = "Reanudar demo"; scene(+b.dataset.s); });
  });
  pauseBtn.addEventListener("click", function () {
    if (playing) { stop(); userPaused = true; pauseBtn.textContent = "Reanudar demo"; seatsIntro(false); }
    else if (!reduced) play();
  });
  function sync() {
    var on = slide.classList.contains("active");
    if (on && !playing && !userPaused && !reduced) play();
    else if (!on) { stop(); userPaused = false; pauseBtn.textContent = "Pausar demo"; }
  }
  new MutationObserver(sync).observe(slide, { attributes: true, attributeFilter: ["class"] });
  render(); sync();
})();
