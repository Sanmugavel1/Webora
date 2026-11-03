(function () {
  var WA = "919345560306"; // client mobile from brief: +91 +91 93455 60306
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PHOTOS = [
    { f: "hero-house", c: "The tharavadu across its garden", t: "house" },
    { f: "house-front", c: "Wooden verandah with hanging plants", t: "house" },
    { f: "room-twin", c: "Premium heritage twin room", t: "rooms" },
    { f: "canal-boat", c: "Round boat on the canal", t: "water" },
    { f: "path-night", c: "Lamp-lit garden path", t: "night" },
    { f: "pavilion-bike", c: "Canal-side pavilion & bicycle", t: "water" },
    { f: "room-teak", c: "Teak-panelled room opening to the garden", t: "rooms" },
    { f: "river-view", c: "The Your City", t: "water" },
    { f: "dining-hall", c: "Open dining hall", t: "house" },
    { f: "house-night", c: "The house glowing over the canal", t: "night" },
    { f: "bath-open", c: "Open-air bathroom", t: "rooms" },
    { f: "garden-path", c: "Red-oxide walkway through the garden", t: "water" },
    { f: "doorway", c: "Carved wooden doorway", t: "rooms" },
    { f: "pavilion", c: "Pavilion by the canal", t: "water" },
    { f: "dining-river", c: "Dining table beside the water", t: "house" },
    { f: "river-road", c: "Village lane along the river", t: "water" },
    { f: "room-red", c: "Room with red bedspread", t: "rooms" },
    { f: "bath-court", c: "Bathroom courtyard", t: "rooms" },
    { f: "bath-aerial", c: "Bathroom & open shower from above", t: "rooms" }
  ];
  var grid = $("#grid");
  PHOTOS.forEach(function (p, i) {
    var b = document.createElement("button");
    b.className = "g"; b.type = "button"; b.dataset.i = i; b.dataset.t = p.t; b.dataset.cap = p.c;
    b.setAttribute("aria-label", "Open photo: " + p.c);
    b.innerHTML = '<img src="images/' + p.f + '.webp" alt="' + p.c + '" loading="lazy">';
    grid.appendChild(b);
  });

  $$(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".filters button").forEach(function (x) { x.classList.toggle("on", x === b); });
      var f = b.dataset.f;
      $$(".g", grid).forEach(function (g) { g.classList.toggle("hide", f !== "all" && g.dataset.t !== f); });
    });
  });

  var lb = $("#lb"), lbi = $("#lbi"), lbc = $("#lbc"), cur = 0, list = [];
  function visible() {
    return PHOTOS.map(function (p, i) { return i; }).filter(function (i) {
      var el = grid.children[i]; return el && !el.classList.contains("hide");
    });
  }
  function show(i) {
    cur = i; var p = PHOTOS[i];
    lbi.src = "images/" + p.f + ".webp"; lbi.alt = p.c; lbc.textContent = p.c;
  }
  function open(i) { list = visible(); if (list.indexOf(i) < 0) list = PHOTOS.map(function (p, k) { return k; }); show(i); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbx").focus(); }
  function close() { lb.hidden = true; document.body.style.overflow = ""; }
  function step(d) { var k = list.indexOf(cur); show(list[(k + d + list.length) % list.length]); }
  grid.addEventListener("click", function (e) { var g = e.target.closest(".g"); if (g) open(+g.dataset.i); });
  $$("[data-lb]").forEach(function (b) {
    b.addEventListener("click", function () {
      var i = PHOTOS.findIndex(function (p) { return p.f === b.dataset.lb; });
      if (i > -1) open(i);
    });
  });
  $("#lbx").onclick = close; $("#lbp").onclick = function () { step(-1); }; $("#lbn").onclick = function () { step(1); };
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close(); else if (e.key === "ArrowLeft") step(-1); else if (e.key === "ArrowRight") step(1);
  });

  var burger = $("#burger"), nav = $("#nav");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }); });

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12 });
  $$(".reveal").forEach(function (el) { io.observe(el); });
  var vio = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }, { threshold: .35 });
  $$("video").forEach(function (v) { vio.observe(v); });

  var launch = $("#launch");
  function endLaunch() { launch.classList.add("done"); document.body.style.overflow = ""; }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { launch.remove(); } else {
    document.body.style.overflow = "hidden";
    setTimeout(endLaunch, 3400);
    $("#skip").addEventListener("click", endLaunch);
  }

  var form = $("#form");
  function fmt(d) { if (!d) return ""; var p = d.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  var today = new Date().toISOString().slice(0, 10);
  form.in.min = today; form.out.min = today;
  form.in.addEventListener("change", function () { form.out.min = form.in.value || today; });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = form.name.value.trim();
    form.name.classList.toggle("bad", !n);
    if (!n) { form.name.focus(); return; }
    var lines = ["Hello Your Brand, I'd like to enquire about a stay.", "", "Name: " + n];
    if (form.in.value) lines.push("Check-in: " + fmt(form.in.value));
    if (form.out.value) lines.push("Check-out: " + fmt(form.out.value));
    lines.push("Guests: " + form.guests.value, "Meal plan: " + form.plan.value);
    if (form.msg.value.trim()) lines.push("Note: " + form.msg.value.trim());
    lines.push("", "(Sent from the Webora demo site)");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
})();
