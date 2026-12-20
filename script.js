/* Renders the page from window.SITE (see content.js) and runs the blueprint hero. */
(function () {
  'use strict';
  var S = window.SITE;
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  /* A user guide shows on a public site only after its approved flag is true. Always visible on localhost. */
  function guideOk(k) { var g = S.guides && S.guides[k]; return !!(g && (g.approved || LOCAL)); }
  if (!S) return;
  var $ = function (id) { return document.getElementById(id); };
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Text from data */
  if ($('status')) $('status').textContent = S.status;
  $('intro').textContent = S.intro;

  /* Navigation: only sections marked ready appear */
  var nav = $('nav');
  S.nav.filter(function (n) { return n.ready; }).forEach(function (n) {
    var li = el('li');
    var a = el('a', '', n.label);
    a.href = n.href;
    li.appendChild(a);
    nav.appendChild(li);
  });

  /* Theme */
  var root = document.documentElement, btn = $('theme');
  function paintTheme() {
    var dark = root.dataset.theme === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  btn.addEventListener('click', function () {
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* Journey ledger */
  var STATUS = { done: 'Done', current: 'Now', upcoming: 'Upcoming', future: 'Future goal' };
  var ledger = $('ledger');
  S.journey.forEach(function (j) {
    var li = el('li', 'row row--' + j.status);
    var node = el('span', 'row__node', String(S.journey.indexOf(j) + 1)); node.setAttribute('aria-hidden', 'true');
    li.appendChild(node);
    var mid = el('div', 'row__main');
    var meta = el('p', 'row__meta');
    meta.appendChild(el('span', 'row__when', j.when));
    meta.appendChild(el('span', 'row__status', STATUS[j.status] || j.status));
    mid.appendChild(meta);
    mid.appendChild(el('h3', 'row__title', j.title));
    if (j.org) mid.appendChild(el('p', 'row__org', j.org));
    mid.appendChild(el('p', 'row__body', j.body));
    if (j.result) { var rs = el('p', 'row__result'); rs.appendChild(el('b', '', 'Result ')); rs.appendChild(document.createTextNode(j.result)); mid.appendChild(rs); }
    li.appendChild(mid);
    ledger.appendChild(li);
  });


  /* Small preview for each proof item, built from the same data as the sections. */
  function proofThumb(p) {
    var box = el("span", "proof__thumb"); box.setAttribute("aria-hidden", "true");
    var D = S.skills && S.skills.demo, smp = S.samples && S.samples.items && S.samples.items[0];
    if (p.preview === "sample" && smp && (S.samples.approved || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname))) {
      box.classList.add("proof__thumb--doc");
      box.appendChild(el("span", "pt__title", smp.title));
      box.appendChild(el("span", "pt__h", "5. Procedure"));
      for (var i = 0; i < 4; i++) { var r = el("span", "pt__row"); r.appendChild(el("b", "", String(i + 1))); r.appendChild(el("i")); box.appendChild(r); }
    } else if (p.preview === "demo" && D) {
      box.classList.add("proof__thumb--demo");
      var l = el("span", "pt__col pt__col--before", D.before), rr = el("span", "pt__col");
      for (var k = 0; k < 4; k++) { var q = el("span", "pt__row"); q.appendChild(el("b", "", String(k + 1))); q.appendChild(el("i")); rr.appendChild(q); }
      box.appendChild(l); box.appendChild(rr);
    } else if (p.preview) {
      var im = el("img"); im.src = p.preview; im.alt = ""; im.loading = "lazy"; im.width = 1280; im.height = 800; box.appendChild(im);
    } else return null;
    return box;
  }

  /* What I Do: three rows, and a line figure that changes pose with the open row */
  var DO = S.does;
  if (DO) {
    $("doesh").textContent = DO.title; $("doesLede").textContent = DO.lede;
    var LN = function (d, delay, cls) { return "<path class=\"f ln" + (cls ? " " + cls : "") + "\" pathLength=\"1\" style=\"--d:" + delay + "s\" d=\"" + d + "\"/>"; };
    var POP = function (inner, delay) { return "<g class=\"pop\" style=\"--d:" + delay + "s\">" + inner + "</g>"; };
    var docRows = "";
    [[158, .4], [192, 1], [226, 1.6], [260, 2.2]].forEach(function (r) {
      docRows += POP("<circle class=\"f pl\" cx=\"140\" cy=\"" + r[0] + "\" r=\"9\"/><path class=\"f th\" d=\"M136 " + r[0] + "l3 3 5-6\"/>", r[1]) + LN("M160 " + r[0] + "h110", r[1]) + LN("M160 " + (r[0] + 12) + "h70", r[1], "th");
    });
    var POSES = {
      document: "<g class=\"prop\"><rect class=\"f pl\" x=\"110\" y=\"46\" width=\"200\" height=\"300\" rx=\"8\"/>" +
        POP("<rect class=\"f g\" x=\"130\" y=\"66\" width=\"64\" height=\"14\" rx=\"3\"/><path class=\"f th\" d=\"M210 73h80\"/><path class=\"f tt\" d=\"M130 104h130\"/><path class=\"f\" d=\"M130 128h60\"/>", 0) +
        docRows + POP("<rect class=\"f g\" x=\"130\" y=\"288\" width=\"160\" height=\"40\" rx=\"6\"/>", 2.8) + LN("M144 302h100", 2.9, "th") + LN("M144 314h60", 3.1, "th") +
        "<g class=\"penw\"><path class=\"f pen\" d=\"M0 0L20 -28\"/></g></g>",
      build: "<g class=\"prop\"><rect class=\"f pl\" x=\"50\" y=\"56\" width=\"140\" height=\"290\" rx=\"22\"/><path class=\"f\" d=\"M106 70h28\"/>" +
        POP("<rect class=\"f g\" x=\"64\" y=\"88\" width=\"112\" height=\"22\" rx=\"6\"/>", 0.1) +
        [[124, .4], [168, .8], [212, 1.2]].map(function (c) { return POP("<rect class=\"f pl\" x=\"64\" y=\"" + c[0] + "\" width=\"112\" height=\"36\" rx=\"8\"/><path class=\"f th\" d=\"M76 " + (c[0] + 13) + "h60M76 " + (c[0] + 25) + "h36\"/>", c[1]); }).join("") +
        POP("<circle class=\"f g\" cx=\"158\" cy=\"314\" r=\"15\"/><path class=\"f\" d=\"M152 314h12M158 308v12\"/>", 1.6) +
        "<rect class=\"f pl\" x=\"214\" y=\"98\" width=\"170\" height=\"190\" rx=\"10\"/><path class=\"f\" d=\"M214 122h170\"/><circle class=\"gdot\" cx=\"228\" cy=\"110\" r=\"4\"/><circle class=\"f\" cx=\"242\" cy=\"110\" r=\"3\"/><circle class=\"f\" cx=\"255\" cy=\"110\" r=\"3\"/>" +
        LN("M230 142l8 6-8 6M248 154h30", .2, "pen") + LN("M230 178h90", .8) + LN("M246 198h70", 1.2) + LN("M246 218h96", 1.6) + LN("M230 238h54", 2) + LN("M230 258h80", 2.4) +
        POP("<rect class=\"cur\" x=\"318\" y=\"248\" width=\"8\" height=\"16\"/>", 2.9) + "</g>",
      study: "<g class=\"prop\"><rect class=\"f pl\" x=\"60\" y=\"60\" width=\"200\" height=\"290\" rx=\"8\"/>" +
        [100, 128, 156, 212, 240, 268, 296].map(function (y, i) { return LN("M80 " + y + "h" + (150 - (i % 3) * 22), .2 + i * .2, "th"); }).join("") +
        POP("<rect class=\"f g\" x=\"76\" y=\"174\" width=\"168\" height=\"22\" rx=\"4\"/>", 1.6) + LN("M84 185h120", 1.8) +
        [[90, .6], [160, 1.2], [230, 1.8]].map(function (c) { return POP("<rect class=\"f pl\" x=\"288\" y=\"" + c[0] + "\" width=\"96\" height=\"52\" rx=\"10\"/><circle class=\"gdot\" cx=\"304\" cy=\"" + (c[0] + 16) + "\" r=\"4\"/><path class=\"f th\" d=\"M298 " + (c[0] + 32) + "h66\"/>", c[1]); }).join("") +
        "<g class=\"mag\"><circle class=\"f\" cx=\"0\" cy=\"0\" r=\"34\"/><path class=\"f pen\" d=\"M24 24l30 30\"/></g></g>",
      learn: "<g class=\"prop\">" +
        [[70, .1], [182, .8], [294, 1.5]].map(function (t) { return POP("<rect class=\"f pl\" x=\"" + t[0] + "\" y=\"50\" width=\"56\" height=\"56\" rx=\"12\"/>", t[1]); }).join("") +
        POP("<circle class=\"f\" cx=\"95\" cy=\"76\" r=\"10\"/><path class=\"f\" d=\"M102 83l11 11\"/>", .2) +
        POP("<path class=\"f g\" d=\"M200 94l3-12 17-17 9 9-17 17z\"/><path class=\"f\" d=\"M217 68l9 9\"/>", .9) +
        POP("<path class=\"f pen\" d=\"M308 78l10 10 18-20\"/>", 1.6) +
        LN("M132 78h40m-6-5l6 5-6 5", .5, "th") + LN("M244 78h40m-6-5l6 5-6 5", 1.2, "th") +
        "<path class=\"f pl\" d=\"M60 330C110 312 170 314 210 336V372C170 352 110 350 60 366z\"/><path class=\"f pl\" d=\"M360 330C310 312 250 314 210 336V372C250 352 310 350 360 366z\"/>" +
        "<path class=\"f th\" d=\"M80 346c34-8 68-6 108 10M80 358c34-8 68-6 108 10M340 346c-34-8-68-6-108 10M340 358c-34-8-68-6-108 10\"/>" +
        LN("M210 336C210 300 206 250 210 200", 1.9, "stem") +
        "<g class=\"leaf leaf--l\" style=\"--d:3s\"><path class=\"f g\" d=\"M208 280c-30-4-44-24-40-44 24 2 40 18 40 44z\"/></g>" +
        "<g class=\"leaf leaf--r\" style=\"--d:3.3s\"><path class=\"f g\" d=\"M211 246c30-4 44-24 40-44-24 2-40 18-40 44z\"/></g>" +
        "<g class=\"leaf leaf--t\" style=\"--d:3.6s\"><path class=\"f g\" d=\"M210 204c-12-8-14-22-8-34 12 6 16 20 8 34z\"/></g></g>",
    };
    var CAPS = { study: "Study: research before writing.", document: "Document: a procedure, written step by step.", build: "Build: an app taking shape.", learn: "Learn: understand, write, check, then grow." };
    var svgS = "<svg class=\"doer__svg\" viewBox=\"0 0 420 420\" aria-hidden=\"true\" focusable=\"false\">" +
      "<rect class=\"bp-sheet\" x=\"1\" y=\"1\" width=\"418\" height=\"418\" rx=\"16\"/><rect x=\"1\" y=\"1\" width=\"418\" height=\"418\" rx=\"16\" fill=\"url(#bpm)\"/>";
    var keys = DO.rows.map(function (r) { return r.key; });
    keys.forEach(function (k) { svgS += "<g class=\"pose\" data-pose=\"" + k + "\">" + (POSES[k] || "") + "</g>"; });
    svgS += "<g class=\"doer__marks\"><path d=\"M14 40V14h26M406 380v26h-26\"/></g></svg>";
    $("doerStage").innerHTML = svgS;
    var poseEls = {}; $("doerStage").querySelectorAll(".pose").forEach(function (g) { poseEls[g.getAttribute("data-pose")] = g; });
    var cap = $("doerCap"), openKey = keys[0], shownKey = null;
    function setPose(k) {
      if (k === shownKey) return; shownKey = k;
      keys.forEach(function (x) { poseEls[x].classList.toggle("is-on", x === k); });
      cap.textContent = CAPS[k] || "";
    }
    var dl = $("does"), rowEls = {};
    function open(k) {
      openKey = k;
      keys.forEach(function (x) {
        var on = x === k, r = rowEls[x];
        r.li.classList.toggle("is-open", on); r.btn.setAttribute("aria-expanded", String(on)); r.panel.setAttribute("aria-hidden", String(!on));
        r.panel.querySelectorAll("a").forEach(function (a) { a.tabIndex = on ? 0 : -1; });
      });
      setPose(k);
    }
    DO.rows.forEach(function (d, i) {
      var li = el("li", "drow"), btn = el("button", "drow__btn"); btn.type = "button"; btn.id = "drow-" + d.key;
      btn.setAttribute("aria-controls", "drowp-" + d.key);
      btn.appendChild(el("span", "drow__n", String(i + 1)));
      var tx = el("span", "drow__tx"); tx.appendChild(el("span", "drow__verb", d.verb)); tx.appendChild(el("span", "drow__tag", d.tag)); btn.appendChild(tx);
      var pl = el("span", "drow__plus"); pl.setAttribute("aria-hidden", "true"); btn.appendChild(pl);
      var panel = el("div", "drow__panel"); panel.id = "drowp-" + d.key; panel.setAttribute("role", "region"); panel.setAttribute("aria-labelledby", btn.id);
      var inner = el("div", "drow__inner"); inner.appendChild(el("p", "drow__line", d.line));
      var ul = el("ul", "drow__list"); d.items.forEach(function (t) { ul.appendChild(el("li", "", t)); }); inner.appendChild(ul);
      if (d.link) { var a = el("a", "wlink drow__link", d.link.text); a.href = d.link.href; if (d.link.needs) a.setAttribute("data-needs", d.link.needs); inner.appendChild(a); }
      panel.appendChild(inner); li.appendChild(btn); li.appendChild(panel); dl.appendChild(li);
      rowEls[d.key] = { li: li, btn: btn, panel: panel };
      btn.addEventListener("click", function () { open(d.key); });
      li.addEventListener("mouseenter", function () { setPose(d.key); });
    });
    dl.addEventListener("mouseleave", function () { setPose(openKey); });
    dl.addEventListener("focusin", function (e) { var li = e.target.closest(".drow"); if (li) keys.forEach(function (x) { if (rowEls[x].li === li) setPose(x); }); });
    open(keys[0]);
  }

  /* Hero card: an annotated mini guide (general example; data in content.js: heroCard) */
  var hd = $("heroDoc"), hc = S.heroCard;
  if (hd && hc) {
    var card = el("a", "hdoc hdoc--anat sheet"); card.href = hc.href; card.setAttribute("aria-label", hc.cta);
    var n = 0;
    function part(tag, node) {
      var w = el("div", "anat"); w.style.setProperty("--d", (0.3 + n * 0.45) + "s"); n++;
      w.appendChild(el("span", "anat__tag", tag)); w.appendChild(node); card.appendChild(w);
    }
    part(hc.parts.title, el("p", "hdoc__title", hc.title));
    part(hc.parts.before, el("p", "anat__txt", hc.before));
    var hol = el("ol", "hdoc__steps"); hc.steps.forEach(function (t) { hol.appendChild(el("li", "", t)); });
    part(hc.parts.steps, hol);
    part(hc.parts.result, el("p", "anat__txt", hc.result));
    card.appendChild(el("span", "hdoc__cta", hc.cta));
    hd.appendChild(card);
    hd.appendChild(el("p", "hdoc__cap", hc.caption));
    hd.hidden = false;
  }

  /* Skills */
  var K = S.skills;
  $("sh").textContent = K.title;
  function dot(level) { return el("span", "lv lv--" + level); }
  /* How I write: five habits, each with a before and after, all visible (just scroll) */
  var RU = S.rules;
  if (RU && $("hwh")) {
    $("hwh").innerHTML = "How I <span>write.</span>"; $("hwLede").textContent = RU.lede;
    var hwl = $("hwList");
    RU.items.forEach(function (r) {
      var li = el("li", "rule"); li.appendChild(el("h3", "rule__name", r.name));
      var pair = el("div", "rule__pair");
      var bf = el("div", "rl rl--before"); bf.appendChild(el("p", "rl__lab", "Before")); bf.appendChild(el("p", "rl__txt", r.before));
      var af = el("div", "rl rl--after"); af.appendChild(el("p", "rl__lab", "After"));
      if (Array.isArray(r.after)) { var ol = el("ol", "rl__steps"); r.after.forEach(function (t) { ol.appendChild(el("li", "", t)); }); af.appendChild(ol); }
      else af.appendChild(el("p", "rl__txt", r.after));
      pair.appendChild(bf); pair.appendChild(af); var ar = el("span", "rule__arrow"); ar.setAttribute("aria-hidden", "true"); ar.innerHTML = "<svg viewBox=\"0 0 48 20\" width=\"48\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path pathLength=\"1\" d=\"M3 10h40M35 3l8 7-8 7\"/></svg>"; pair.insertBefore(ar, af);
      li.appendChild(pair); li.appendChild(el("p", "rl__why", r.why)); hwl.appendChild(li);
    });
    if ("IntersectionObserver" in window && !reduced) {
      hwl.classList.add("is-anim");
      var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); rio.unobserve(e.target); } }); }, { threshold: 0.45 });
      hwl.querySelectorAll(".rule").forEach(function (n) { rio.observe(n); });
    }
  }

  /* "What I write" list removed from the page; its data (skills.writing) stays in content.js. */
  document.querySelectorAll("[data-needs=writing]").forEach(function (a) { a.classList.add("is-off"); a.setAttribute("aria-disabled", "true"); a.tabIndex = -1; });
  /* Tools: simple drawn icons, one tile each. These are original glyphs, not brand logos. */
  var ICONS = {
    doc: "<path d=\"M13 6h16l8 8v28H13z\"/><path d=\"M29 6v8h8M19 24h12M19 30h12M19 36h7\"/>",
    table: "<rect x=\"8\" y=\"10\" width=\"32\" height=\"28\" rx=\"3\"/><path d=\"M8 20h32M8 29h32M20 10v28\"/>",
    frame: "<rect x=\"8\" y=\"8\" width=\"32\" height=\"32\" rx=\"4\"/><circle cx=\"19\" cy=\"19\" r=\"4\"/><path d=\"M11 36l11-11 7 7 4-4 6 6\"/>",
    folder: "<path d=\"M6 14h13l4 4h19v22H6z\"/><circle cx=\"20\" cy=\"30\" r=\"2.5\"/><circle cx=\"31\" cy=\"25\" r=\"2.5\"/><circle cx=\"31\" cy=\"34\" r=\"2.5\"/><path d=\"M22 29l7-3M22 31l7 3\"/>",
    spark: "<path d=\"M24 6c1.5 10 5 14 18 18-13 4-16.500 8-18 18-1.500-10-5-14-18-18 13-4 16.500-8 18-18z\"/>",
    chat: "<path d=\"M8 10h32v22H22l-9 8v-8H8z\"/><path d=\"M16 19h16M16 25h10\"/>",
    burst: "<path d=\"M24 6v36M8.400 15l31.200 18M8.400 33l31.200-18\"/>",
    stars: "<path d=\"M19 10c1 7 3.500 9 10 10-6.500 1-9 3-10 10-1-7-3.500-9-10-10 6.500-1 9-3 10-10z\"/><path d=\"M35 28c.6 4 2 5.200 6 6-4 .8-5.400 2-6 6-.6-4-2-5.200-6-6 4-.8 5.400-2 6-6z\"/>"
  };
  var tools = $("tools");
  tools.appendChild(el("h3", "tools__title", K.toolsTitle || "Tools I use."));
  var decks = el("div", "decks");
  K.tools.forEach(function (g) {
    var card = el("article", "deckcard"), tiles = [], rows = [];
    function setActive(i) {
      tiles.forEach(function (t, k) { t.classList.toggle("is-front", k === i); t.classList.toggle("is-active", k === i && i > -1 && card.dataset.picked === "1"); });
      rows.forEach(function (r, k) { r.classList.toggle("is-on", k === i); });
    }
    var info = el("div", "deckcard__info");
    info.appendChild(el("h4", "deckcard__title", g.group));
    var names = el("ul", "deckcard__names");
    g.items.forEach(function (it, i) {
      var li = el("li"), b = el("button", "deckcard__name", it.name); b.type = "button";
      function pick() { card.dataset.picked = "1"; setActive(i); }
      b.addEventListener("mouseenter", pick); b.addEventListener("focus", pick);
      b.addEventListener("click", function () { pick(); card.classList.add("is-open"); deck.setAttribute("aria-pressed", "true"); });
      li.appendChild(b); names.appendChild(li); rows.push(b);
    });
    info.appendChild(names);
    if (g.note) info.appendChild(el("p", "deckcard__note", g.note));
    var hint = el("p", "deckcard__hint");
    hint.appendChild(el("span", "hint--hover", "Hover a tool to find its icon"));
    hint.appendChild(el("span", "hint--touch", "Tap a tool to find its icon"));
    info.appendChild(hint);
    card.appendChild(info);
    var deck = el("button", "deck"); deck.type = "button";
    deck.setAttribute("aria-pressed", "false"); deck.setAttribute("aria-label", g.group + ": fan out the icons");
    g.items.forEach(function (it, i) {
      var t = el("span", "deck__tile" + (i === 0 ? " is-front" : ""));
      t.style.setProperty("--i", i); t.style.zIndex = g.items.length - i;
      if (it.logo) { t.classList.add("has-logo"); var lg = el("img"); lg.src = it.logo; lg.alt = ""; lg.width = 38; lg.height = 38; t.appendChild(lg); }
      else {
        var ic = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        ic.setAttribute("viewBox", "0 0 48 48"); ic.setAttribute("aria-hidden", "true");
        ic.innerHTML = ICONS[it.icon] || ICONS.doc; t.appendChild(ic);
      }
      tiles.push(t); deck.appendChild(t);
    });
    deck.addEventListener("click", function () {
      var open = card.classList.toggle("is-open"); deck.setAttribute("aria-pressed", String(open));
      if (!open) { card.dataset.picked = ""; setActive(0); }
    });
    card.addEventListener("mouseleave", function () { card.dataset.picked = ""; setActive(0); });
    card.appendChild(deck); decks.appendChild(card);
    rows[0] && rows[0].classList.add("is-on");
  });
  tools.appendChild(decks);
  if (K.toolsMore) {
    var more = el("div", "toolsmore");
    K.toolsMore.forEach(function (m) {
      var row = el("div", "toolsmore__row"); row.appendChild(el("h4", "toolsmore__label", m.label));
      var ul = el("ul", "toolsmore__chips");
      m.items.forEach(function (n) { ul.appendChild(el("li", "", n)); });
      row.appendChild(ul); more.appendChild(row);
    });
    tools.appendChild(more);
  }
  /* Demo: the same advice, rough note versus clear steps */
  var D = K.demo, demo = $("demo");
  demo.appendChild(el("h3", "", D.title));
  demo.appendChild(el("p", "demo__hint", D.hint));
  var stage = el("div", "demo__stage");
  var rawBox = el("div", "demo__col demo__col--raw"); rawBox.appendChild(el("p", "rl__lab", "Before")); var raw = el("p", "demo__raw", D.before); rawBox.appendChild(raw);
  var clearBox = el("div", "demo__col demo__col--clear"); clearBox.appendChild(el("p", "rl__lab", "After")); var ol = el("ol", "demo__steps"); clearBox.appendChild(ol);
  D.steps.forEach(function (t, i) { var li = el("li", "", t); li.style.transitionDelay = (i * 70) + "ms"; ol.appendChild(li); });
  stage.appendChild(rawBox); stage.appendChild(clearBox); demo.appendChild(stage);
  demo.classList.add("is-both");

  /* A small top-to-bottom decision flowchart drawn as SVG from data. */
  function svgEl(name, attrs, text) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    return n;
  }
  function drawFlow(b) {
    var rows = b.questions.length + 1, H = 8 + rows * 44 + (rows - 1) * 32 + 8;
    var fig = el("figure", "flow");
    fig.appendChild(el("h5", "flow__title", b.title));
    var sc = el("div", "flow__scroll");
    var svg = svgEl("svg", { viewBox: "0 0 640 " + H, role: "img", "aria-labelledby": "fl-t fl-d" });
    svg.appendChild(svgEl("title", { id: "fl-t" }, b.title));
    svg.appendChild(svgEl("desc", { id: "fl-d" }, b.desc));
    var defs = svgEl("defs", {}), mk = svgEl("marker", { id: "fl-ah", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: "auto" });
    mk.appendChild(svgEl("path", { d: "M0 1L9 5L0 9z", fill: "currentColor" })); defs.appendChild(mk); svg.appendChild(defs);
    function box(x, y, w, t, cls) {
      var g = svgEl("g", { "class": "fn " + (cls || "") });
      g.appendChild(svgEl("rect", { x: x, y: y, width: w, height: 44, rx: 6 }));
      g.appendChild(svgEl("text", { x: x + w / 2, y: y + 27, "text-anchor": "middle" }, t));
      return g;
    }
    function arrow(d) { return svgEl("path", { d: d, "class": "fa", "marker-end": "url(#fl-ah)" }); }
    function label(x, y, t, anchor) { return svgEl("text", { x: x, y: y, "class": "fl", "text-anchor": anchor || "start" }, t); }
    b.questions.forEach(function (q, i) {
      var y = 8 + i * 76;
      svg.appendChild(arrow("M164 " + (y + 44) + "V" + (y + 76))); svg.appendChild(label(174, y + 64, "NO"));
      svg.appendChild(arrow("M304 " + (y + 22) + "H392")); svg.appendChild(label(348, y + 14, "YES", "middle"));
    });
    b.questions.forEach(function (q, i) { svg.appendChild(box(24, 8 + i * 76, 280, q)); svg.appendChild(box(392, 8 + i * 76, 224, b.yes[i], "o")); });
    svg.appendChild(box(24, 8 + b.questions.length * 76, 280, b.end, "f"));
    sc.appendChild(svg); fig.appendChild(sc); return fig;
  }

  /* Writing sample. Hidden on public sites until approved; always visible on localhost. */
  var W = S.samples;
  var local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (W && W.items && W.items.length && (W.approved || local)) {
    var sec = $("writing"); sec.hidden = false; document.querySelectorAll("[data-needs=writing]").forEach(function (a) { a.classList.remove("is-off"); a.removeAttribute("aria-disabled"); a.tabIndex = 0; }); $("heroWriting").hidden = false;
    if (!W.approved) {
      var bar = $("draftbar"); bar.hidden = false;
      bar.textContent = "Preview only. This sample is hidden on the public site until you are sure you are allowed to show it.";
    }
    $("wrh").textContent = W.title; $("wrLede").textContent = W.lede;
    var it = W.items[0], pane = $("docPane");
    $("docMeta").textContent = it.meta;
    var ctl = it.control || null;
    function buildBlock(b) {
      var n;
      if (b.t === "h") n = el("h4", "", b.text);
      else if (b.t === "p") n = el("p", "", b.text);
      else if (b.t === "note") n = el("p", "doc__note", b.text);
      else if (b.t === "ul" || b.t === "ol") { n = el(b.t); b.items.forEach(function (x) { n.appendChild(el("li", "", x)); }); }
      else if (b.t === "flow") { n = drawFlow(b); }
      else if (b.t === "table") {
        var wrap = el("div", "doc__table"); n = el("table");
        var tr = el("tr"); b.head.forEach(function (x) { var th = el("th", "", x); th.scope = "col"; tr.appendChild(th); });
        var thd = el("thead"); thd.appendChild(tr); n.appendChild(thd);
        var tb = el("tbody");
        b.rows.forEach(function (r) { var row = el("tr"); r.forEach(function (x) { row.appendChild(el("td", "", x)); }); tb.appendChild(row); });
        n.appendChild(tb); wrap.appendChild(n); n = wrap;
      }
      return n;
    }
    /* The first block carries the title and the document control box, like the front of a controlled document. */
    var front = el("div", "doc__front");
    front.appendChild(el("h3", "doc__title", it.title));
    if (ctl) {
      var box = el("div", "doc__control"), dl2 = el("dl", "doc__fields");
      ctl.fields.forEach(function (f) { var d = el("div"); d.appendChild(el("dt", "", f[0])); d.appendChild(el("dd", "", f[1])); dl2.appendChild(d); });
      box.appendChild(dl2);
      var rt = el("table", "doc__rev"), rc = el("caption", "", "Revision history"); rt.appendChild(rc);
      var rh = el("tr"); ["Version", "Date", "Change", "By"].forEach(function (x) { var th = el("th", "", x); th.scope = "col"; rh.appendChild(th); });
      var rhd = el("thead"); rhd.appendChild(rh); rt.appendChild(rhd);
      var rb = el("tbody"); ctl.revisions.forEach(function (r) { var row = el("tr"); r.forEach(function (x) { row.appendChild(el("td", "", x)); }); rb.appendChild(row); }); rt.appendChild(rb);
      box.appendChild(rt); front.appendChild(box);
    }
    var nodes = [front];
    it.blocks.forEach(function (bk) {
      var n = buildBlock(bk); if (!n) return;
      if (n.tagName === "OL" || n.tagName === "UL") n._items = Array.prototype.slice.call(n.children);
      nodes.push(n);
    });

    /* A page viewer: the procedure is laid out on real, numbered pages you can flip through. */
    var viewer = el("div", "viewer"), stage = el("div", "viewer__stage"), ctrl = el("div", "viewer__ctrl");
    var prev = el("button", "viewer__btn viewer__btn--prev"); prev.type = "button"; prev.setAttribute("aria-label", "Previous page");
    var next = el("button", "viewer__btn viewer__btn--next"); next.type = "button"; next.setAttribute("aria-label", "Next page");
    var lab = el("p", "viewer__label"); lab.setAttribute("aria-live", "polite");
    ctrl.appendChild(prev); ctrl.appendChild(lab); ctrl.appendChild(next);
    viewer.appendChild(ctrl); viewer.appendChild(stage); viewer.tabIndex = 0;
    viewer.setAttribute("aria-label", "Document pages. Use the left and right arrow keys to turn pages.");
    pane.appendChild(viewer);
    var pages = [], curPage = 0;
    function newSheet(flow) {
      var sh = el("section", "sheet" + (flow ? " sheet--flow" : ""));
      var hd = el("div", "sheet__head"), lf = el("span", "sheet__co"), lg = el("span", "sheet__logo"); lg.setAttribute("aria-hidden", "true");
      lf.appendChild(lg); lf.appendChild(document.createTextNode(ctl ? ctl.company : "")); hd.appendChild(lf);
      hd.appendChild(el("span", "sheet__code", ctl ? ctl.code + " \u00B7 Version " + ctl.version : ""));
      var bd = el("div", "sheet__body"), ft = el("div", "sheet__foot");
      ft.appendChild(el("span", "", "Fictional example for a portfolio"));
      var pn = el("span", "sheet__pn"); ft.appendChild(pn);
      sh.appendChild(hd); sh.appendChild(bd); sh.appendChild(ft);
      stage.appendChild(sh); pages.push({ sheet: sh, body: bd, pn: pn });
      return bd;
    }
    function show(n, dir) {
      curPage = Math.max(0, Math.min(pages.length - 1, n));
      pages.forEach(function (p, i) {
        p.sheet.hidden = i !== curPage;
        p.sheet.classList.remove("go-next", "go-prev");
        if (i === curPage && dir && !calm) { void p.sheet.offsetWidth; p.sheet.classList.add(dir > 0 ? "go-next" : "go-prev"); }
      });
      lab.textContent = "Page " + (curPage + 1) + " of " + pages.length;
      prev.disabled = curPage === 0; next.disabled = curPage === pages.length - 1;
    }
    var lastMode = "";
    function paginate() {
      if (pane.hidden) return;
      var keep = curPage;
      var flow = stage.clientWidth < 620 && stage.clientWidth > 0;
      stage.textContent = ""; pages = [];
      var body = newSheet(flow);
      function over() { return !flow && body.scrollHeight > body.clientHeight + 1; }
      /* A long list may continue on the next page, keeping its numbers */
      function placeList(n) {
        var items = n._items, idx = 0;
        while (idx < items.length) {
          var part = el(n.tagName.toLowerCase());
          if (n.tagName === "OL") part.setAttribute("start", String(idx + 1));
          body.appendChild(part);
          var added = 0;
          while (idx < items.length) {
            part.appendChild(items[idx]);
            if (over() && (added > 0 || body.children.length > 1)) { part.removeChild(items[idx]); break; }
            idx++; added++;
          }
          if (added === 0) {
            var before = part.previousElementSibling; body.removeChild(part);
            var carry = [];
            if (before && before.tagName === "H4") { body.removeChild(before); carry.push(before); }
            body = newSheet(false); carry.forEach(function (c) { body.appendChild(c); });
          } else if (idx < items.length) { body = newSheet(false); }
        }
      }
      nodes.forEach(function (n) {
        if (n._items && !flow) { placeList(n); return; }
        if (n._items) { var whole = el(n.tagName.toLowerCase()); n._items.forEach(function (x) { whole.appendChild(x); }); body.appendChild(whole); return; }
        body.appendChild(n);
        if (!flow && body.scrollHeight > body.clientHeight + 1 && body.children.length > 1) {
          body.removeChild(n);
          var carry = [n], last = body.lastElementChild;
          if (last && last.tagName === "H4") { body.removeChild(last); carry.unshift(last); }
          body = newSheet(false);
          carry.forEach(function (c) { body.appendChild(c); });
        }
      });
      pages.forEach(function (p, i) { p.pn.textContent = "Page " + (i + 1) + " of " + pages.length; });
      viewer.classList.toggle("viewer--flow", flow);
      show(keep, 0);
    }
    function inView() {
      var r = viewer.getBoundingClientRect();
      if (r.top < 70) window.scrollTo({ top: window.scrollY + r.top - 84, behavior: calm ? "auto" : "smooth" });
    }
    prev.addEventListener("click", function () { show(curPage - 1, -1); inView(); });
    next.addEventListener("click", function () { show(curPage + 1, 1); inView(); });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); show(curPage + 1, 1); inView(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); show(curPage - 1, -1); inView(); }
    });
    var rz; window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(paginate, 160); });
    paginate();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(paginate);

    /* Hero: a small preview of the sample procedure, linking to the full document */
    var sp = $("showsPane");
    sp.appendChild(el("h3", "doc__title", "What this sample shows"));
    var dl = el("dl", "shows__list");
    W.shows.forEach(function (x) { dl.appendChild(el("dt", "", x[0])); dl.appendChild(el("dd", "", x[1])); });
    sp.appendChild(dl);
    var t1 = $("tabDoc"), t2 = $("tabShows");
    function pick(first) {
      t1.setAttribute("aria-selected", String(first)); t2.setAttribute("aria-selected", String(!first));
      t1.tabIndex = first ? 0 : -1; t2.tabIndex = first ? -1 : 0;
      pane.hidden = !first; sp.hidden = first;
      if (first) paginate();
    }
    t1.addEventListener("click", function () { pick(true); });
    t2.addEventListener("click", function () { pick(false); });
    [t1, t2].forEach(function (t) {
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var f = t === t2; pick(f); (f ? t1 : t2).focus(); }
      });
    });
  }

  /* About */
  var A = S.about;
  $("aboutStatement").textContent = A.statement;
  var story = $("aboutStory");
  A.paragraphs.forEach(function (t) { story.appendChild(el("p", "", t)); });
  story.appendChild(el("p", "about__motto", A.motto));
  if (A.photo) {
    var img = el("img", "about__photo"); img.src = A.photo; img.alt = A.photoAlt || "";
    img.width = 480; img.height = 600; img.loading = "lazy";
    var frame = el("div", "about__frame"); frame.appendChild(img);
    story.parentNode.insertBefore(frame, story);
  }

  /* Work: each project is a short case study. Live previews load only on request. */
  var cases = $("workList");
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function showProject(i) {
    var node = document.getElementById("case-" + S.work[i].id); if (!node) return;
    node.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
    node.classList.remove("is-flash"); void node.offsetWidth; node.classList.add("is-flash");
  }
  S.work.forEach(function (p) {
    var a = el("article", "case"); a.id = "case-" + p.id; a.setAttribute("aria-labelledby", "ct-" + p.id);
    var head = el("div", "case__head");
    head.appendChild(el("p", "work__kind", p.kind));
    var h = el("h3", "work__name", p.name); h.id = "ct-" + p.id; head.appendChild(h);
    head.appendChild(el("p", "work__sum", p.summary));
    var acts = el("p", "work__links");
    if (p.live) { var lv = el("a", "btn btn--main", "Open live site"); lv.href = p.live; lv.target = "_blank"; lv.rel = "noopener"; acts.appendChild(lv); }
    if (guideOk(p.id)) { var ug = el("a", "btn", S.guides[p.id].title); ug.href = S.guides[p.id].href; acts.appendChild(ug); }
    if (p.repo) { var r = el("a", "btn", "View source"); r.href = p.repo; r.target = "_blank"; r.rel = "noopener"; acts.appendChild(r); }
    if (p.live) {
      var pv = el("button", "btn", "Preview here"); pv.type = "button";
      pv.addEventListener("click", function () {
        var f = el("iframe", "work__frame"); f.src = p.live; f.title = p.name + " live preview"; f.loading = "lazy";
        pv.replaceWith(f);
      });
      acts.appendChild(pv);
    }
    if (acts.children.length) head.appendChild(acts);
    if (p.stack && p.stack.length) {
      var ul = el("ul", "work__stack");
      p.stack.forEach(function (t) { ul.appendChild(el("li", "", t)); });
      head.appendChild(ul);
    }
    a.appendChild(head);
    if (p.image) {
      var fg = el("figure", "work__shot"), im = el("img"); im.src = p.image; im.alt = p.imageAlt || ""; im.width = (p.imageSize || [1280, 800])[0]; im.height = (p.imageSize || [1280, 800])[1]; im.loading = "lazy";
      fg.appendChild(im); fg.appendChild(el("figcaption", "", p.imageCaption || "Screenshots of the live app."));
      a.appendChild(fg);
    }
    if (p.case) {
      var trio = el("div", "case__trio");
      var c1 = el("div", "case__cell"); c1.appendChild(el("h4", "case__h", "The need")); c1.appendChild(el("p", "", p.case.need));
      var c2 = el("div", "case__cell"); c2.appendChild(el("h4", "case__h", "What I wrote"));
      var wl = el("ul", "case__list"); p.case.wrote.forEach(function (t) { wl.appendChild(el("li", "", t)); }); c2.appendChild(wl);
      var c3 = el("div", "case__cell"); c3.appendChild(el("h4", "case__h", "What it shows")); c3.appendChild(el("p", "", p.case.shows));
      trio.appendChild(c1); trio.appendChild(c2); trio.appendChild(c3); a.appendChild(trio);
    }
    var more = el("div", "case__more");
    if (p.guide) {
      var d1 = el("details", "work__more"); d1.appendChild(el("summary", "", p.guide.title + " I wrote"));
      var ol = el("ol", "work__steps"); p.guide.steps.forEach(function (t) { ol.appendChild(el("li", "", t)); });
      d1.appendChild(ol); more.appendChild(d1);
    }
    if (p.features && p.features.length) {
      var d2 = el("details", "work__more"); d2.appendChild(el("summary", "", "Everything it does"));
      p.features.forEach(function (g) {
        d2.appendChild(el("h4", "work__sub", g.title));
        var fl = el("ul", "work__feat"); g.items.forEach(function (t) { fl.appendChild(el("li", "", t)); }); d2.appendChild(fl);
      });
      more.appendChild(d2);
    }
    if (more.children.length) a.appendChild(more);
    cases.appendChild(a);
  });

  /* Footer contact card: a small chat, with one coloured reply card per channel. */
  var c = S.contact;
  $("footLede").textContent = c.pitch || "";
  var hire = $("hire");
  /* Easy first step: a ready-made email, a one-click copy, and what a good first message includes */
  (function () {
    var intro = document.querySelector(".foot__intro");
    if (!intro || !c.email) return;
    var act = el("div", "foot__act");
    var subject = "Technical writing enquiry";
    var body = "Hi Rommel,\r\n\r\nWhat it is (a procedure, a guide, a report...):\r\nWho will use it:\r\nWhen I need it:\r\n";
    var mail = el("a", "btn btn--sun", "Email me"); mail.href = "mailto:" + c.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    var copy = el("button", "btn", "Copy email address"); copy.type = "button";
    var say = el("span", "sr"); say.setAttribute("role", "status");
    copy.addEventListener("click", function () {
      function done(ok) {
        copy.textContent = ok ? "Copied" : c.email; copy.classList.toggle("is-done", ok); say.textContent = ok ? "Email address copied" : "";
        setTimeout(function () { copy.textContent = "Copy email address"; copy.classList.remove("is-done"); say.textContent = ""; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c.email).then(function () { done(true); }, function () { done(false); });
      else done(false);
    });
    act.appendChild(mail); act.appendChild(copy); act.appendChild(say);
    intro.appendChild(act);
    var brief = el("div", "foot__brief");
    brief.appendChild(el("p", "foot__briefh", "A good first message says"));
    var bl = el("ul");
    ["What it is: a procedure, a guide, a report", "Who will use it", "When you need it"].forEach(function (t) { bl.appendChild(el("li", "", t)); });
    brief.appendChild(bl); intro.appendChild(brief);
  })();
  var top = el("div", "chat__top");
  if (S.about && S.about.photo) { var av = el("img", "chat__photo"); av.src = S.about.photo; av.alt = ""; av.width = 56; av.height = 56; top.appendChild(av); }
  var who = el("div", "chat__who");
  who.appendChild(el("p", "chat__name", S.name));
  var pill = el("p", "chat__avail"); pill.appendChild(el("i")); pill.appendChild(document.createTextNode(c.availability || "Available")); who.appendChild(pill);
  var tm = el("p", "chat__time"); who.appendChild(tm);
  top.appendChild(who); hire.appendChild(top);
  function tick() {
    try { tm.textContent = (c.location || "") + " \u00B7 my time " + new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: c.timezone || undefined }).format(new Date()); }
    catch (x) { tm.textContent = c.location || ""; }
  }
  tick(); setInterval(tick, 30000);
  var talk = el("div", "chat__talk");
  talk.appendChild(el("p", "chat__bubble", c.greeting || ""));
  hire.appendChild(talk);
  if (c.seeking && c.seeking.length) {
    var dl = el("dl", "chat__seek");
    c.seeking.forEach(function (r) { var row = el("div"); row.appendChild(el("dt", "", r.label)); row.appendChild(el("dd", "", r.value)); dl.appendChild(row); });
    hire.appendChild(dl);
  }
  var stack = el("ul", "chat__stack");
  function digits(n) { return String(n || "").replace(/\D/g, ""); }
  var urls = { email: c.email && "mailto:" + c.email, linkedin: c.linkedin, github: c.github,
    whatsapp: /^https?:/.test(c.whatsapp || "") ? c.whatsapp : (digits(c.whatsapp) && "https://wa.me/" + digits(c.whatsapp)),
    viber: digits(c.viber) && "viber://chat?number=%2B" + digits(c.viber) };
  var shown = { email: c.email, linkedin: c.linkedin && c.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), github: c.github && c.github.replace(/^https?:\/\//, ""), whatsapp: /^https?:/.test(c.whatsapp || "") ? "Message me on WhatsApp" : c.whatsapp, viber: c.viber };
  (c.steps || []).forEach(function (st) {
    var u = urls[st.via]; if (!u) return; /* no link yet, so the card is skipped */
    var li = el("li"), a = el("a", "chat__card chat__card--" + st.via); a.href = u;
    if (st.via !== "email") { a.target = "_blank"; a.rel = "noopener"; }
    var BRAND = {
      whatsapp: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" aria-hidden=\"true\"><path fill=\"#25D366\" d=\"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z\"/></svg>",
      viber: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" aria-hidden=\"true\"><path fill=\"#7360F2\" d=\"M12 2.500C6.500 2.500 3.500 5.300 3.500 10.500c0 2.600 1 4.600 2.800 5.800V21l3.600-2.300c.7.100 1.400.2 2.100.2 5.500 0 8.500-2.800 8.500-8S17.500 2.500 12 2.500z\"/><path fill=\"#fff\" d=\"M9.200 7.400c.4-.3 1-.1 1.200.4l.6 1.200c.1.300.1.600-.2.800l-.5.500c.6 1.200 1.500 2.100 2.700 2.700l.5-.5c.2-.2.600-.3.900-.2l1.200.6c.5.200.7.800.4 1.200-.5.800-1.400 1.200-2.400 1-3.100-.9-5.300-3.100-6.200-6.200-.2-.9.200-1.800.8-2.200z\"/></svg>",
      email: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" aria-hidden=\"true\"><path fill=\"#4285F4\" d=\"M2 7.2v10.3A1.5 1.5 0 0 0 3.5 19H6.3V9.6z\"/><path fill=\"#34A853\" d=\"M21.9 7.2v10.3a1.5 1.5 0 0 1-1.5 1.5h-2.8V9.6z\"/><path fill=\"#FBBC04\" d=\"M17.6 5.4v4.2l4.3-3.2V5.9c0-1.7-1.9-2.6-3.2-1.7z\"/><path fill=\"#EA4335\" d=\"M6.3 9.6V5.4L12 9.7l5.6-4.3v4.2L12 13.9z\"/><path fill=\"#C5221F\" d=\"M2 5.9v1.3l4.3 2.4V5.4L5.3 4.2C4 3.300 2 4.200 2 5.900z\"/></svg>",
      linkedin: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" aria-hidden=\"true\"><rect width=\"24\" height=\"24\" rx=\"4.500\" fill=\"#0A66C2\"/><path fill=\"#fff\" d=\"M5.400 9.500h2.700V18H5.400zM6.750 5.400a1.550 1.550 0 1 1 0 3.100 1.550 1.550 0 0 1 0-3.100zM10 9.500h2.600v1.200h.04c.36-.7 1.250-1.400 2.570-1.400 2.750 0 3.260 1.800 3.260 4.150V18h-2.700v-3.900c0-.93-.02-2.130-1.300-2.130-1.300 0-1.500 1.020-1.500 2.060V18H10z\"/></svg>",
      github: "<svg viewBox=\"0 0 24 24\" width=\"26\" height=\"26\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 .297c-6.630 0-12 5.373-12 12 0 5.303 3.438 9.800 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.040-.015-2.040-3.338.724-4.042-1.610-4.042-1.610C4.422 18.070 3.633 17.700 3.633 17.700c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.070 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.930 0-1.310.465-2.380 1.235-3.220-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.300 1.230.96-.267 1.980-.399 3-.405 1.020.006 2.040.138 3 .405 2.280-1.552 3.285-1.230 3.285-1.230.645 1.653.24 2.873.12 3.176.765.84 1.230 1.910 1.230 3.220 0 4.610-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.220 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12\"/></svg>"
    };
    var ic = el("span", "chat__icon"); ic.setAttribute("aria-hidden", "true"); ic.innerHTML = BRAND[st.via] || "";
    if (ic.innerHTML) a.appendChild(ic);
    var t = el("span", "chat__text"); t.appendChild(el("span", "chat__what", st.text)); t.appendChild(el("span", "chat__where", shown[st.via]));
    a.appendChild(t); a.appendChild(el("span", "chat__go")); a.lastChild.setAttribute("aria-hidden", "true");
    li.appendChild(a); stack.appendChild(li);
  });
  hire.appendChild(stack);

  /* Blueprint focus: a gold marker slides along the dimension line to the chosen object. */
  var STATIONS = [300, 487, 675, 862, 1050];
  var focus = $("focus");
  var stations = document.querySelectorAll(".st");
  var callouts = document.querySelectorAll(".co-b");
  var hours = $("hours");
  var current = S.defaultMoment, shown = STATIONS[current], raf = 0;
  document.querySelectorAll(".st > *").forEach(function (n) { n.setAttribute("pathLength", "1"); });

  function drawBeam(cx) { focus.setAttribute("transform", "translate(" + cx + " 0)"); }
  function words(i) { return 'I ' + S.moments[i].verb.toLowerCase() + '.'; }
  function paintMoment(i) {
    stations.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    callouts.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    $('noteTime').textContent = S.moments[i].time;
    $('noteVerb').textContent = words(i);
    $('noteLine').textContent = S.moments[i].line;
    stations.forEach(function (s, k) { s.classList.toggle('done', k < i); });
    callouts.forEach(function (s, k) { s.classList.toggle('done', k < i); });
    var m = S.moments[i], fc = $('facts');
    if (fc && m.do) {
      fc.innerHTML = '';
      [['Do', m.do], ['Check', m.check], ['Output', m.out]].forEach(function (r) { var d = el('div'); d.appendChild(el('dt', '', r[0])); d.appendChild(el('dd', '', r[1])); fc.appendChild(d); });
      fc.classList.remove('is-in'); void fc.offsetWidth; fc.classList.add('is-in');
    }
  }
  function goTo(i, instant) {
    current = i;
    paintMoment(i);
    var from = shown, to = STATIONS[i];
    cancelAnimationFrame(raf);
    if (instant || reduced) { shown = to; drawBeam(to); return; }
    var t0 = performance.now(), dur = 900;
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 4); /* ease-out quartic */
      shown = from + (to - from) * e;
      drawBeam(shown);
      if (p < 1) raf = requestAnimationFrame(step);
    })(t0);
  }

  var howEl = $('how'), pinEl = howEl.querySelector('.how__pin'), inputs = [], PIN_TOP = 64, scrollTick = 0;
  var mins = S.moments.map(function (m) { var p = m.time.split(':'); return +p[0] * 60 + +p[1]; });
  function fmt(t) { t = Math.round(t); var h = Math.floor(t / 60), mm = t % 60; return (h < 10 ? '0' : '') + h + ':' + (mm < 10 ? '0' : '') + mm; }
  var reachedEnd = false;
  function usePin() { if (howEl.classList.contains('is-played')) return false; return !reduced && window.innerWidth >= 900 && window.innerHeight >= 640; }
  function span() { return Math.max(1, howEl.offsetHeight - pinEl.offsetHeight); }
  function onScroll() {
    scrollTick = 0;
    var r = howEl.getBoundingClientRect(), p = Math.max(0, Math.min(1, (PIN_TOP - r.top) / span()));
    if (p >= 0.999) reachedEnd = true;
    if (reachedEnd && r.bottom < 0) { collapsePin(); return; }
    var x = p * 4, seg = Math.min(3, Math.floor(x)), f = x - seg, pos = STATIONS[seg] + (STATIONS[seg + 1] - STATIONS[seg]) * f;
    var i = Math.min(4, Math.round(x));
    shown = pos; drawBeam(pos); $('pf').setAttribute('d', 'M' + STATIONS[0] + ' -52H' + pos);
    if (i !== current) { current = i; paintMoment(i); inputs.forEach(function (n, k) { n.checked = k === i; }); }
    $('noteTime').textContent = fmt(mins[seg] + (mins[seg + 1] - mins[seg]) * f);
  }
  /* Once the day has played and the visitor has scrolled past it, the long scroll effect is not repeated: the section collapses to its finished state, so scrolling back up is quick. */
  function collapsePin() {
    var ref = howEl.nextElementSibling, t0 = ref.getBoundingClientRect().top;
    howEl.classList.remove('is-scroll'); howEl.classList.add('is-played');
    var dy = ref.getBoundingClientRect().top - t0; /* keeps what the visitor sees in place, whether or not the browser already adjusted */
    if (Math.abs(dy) > 1) window.scrollBy({ top: dy, behavior: 'instant' });
    current = 4; goTo(4, true); $('pf').setAttribute('d', 'M' + STATIONS[0] + ' -52H' + STATIONS[4]); $('noteTime').textContent = S.moments[4].time;
    inputs.forEach(function (n, k) { n.checked = k === 4; });
  }
  function toMoment(i) {
    var top = window.scrollY + howEl.getBoundingClientRect().top - PIN_TOP + (i / 4) * span() + 1;
    window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
  }
  function applyMode() {
    var on = usePin(); howEl.classList.toggle('is-scroll', on);
    if (on) onScroll(); else { $('pf').setAttribute('d', 'M' + STATIONS[0] + ' -52H' + STATIONS[current]); goTo(current, true); }
  }
  window.addEventListener('scroll', function () { if (howEl.classList.contains('is-scroll') && !scrollTick) scrollTick = requestAnimationFrame(onScroll); }, { passive: true });
  window.addEventListener('resize', applyMode);

  S.moments.forEach(function (m, i) {
    var label = el('label', 'hr');
    label.style.left = (STATIONS[i] / 12) + '%';
    var input = el('input');
    input.type = 'radio'; input.name = 'moment'; input.value = i;
    input.setAttribute('aria-label', m.time + ', ' + m.verb);
    input.checked = i === current;
    inputs.push(input);
    input.addEventListener('change', function () { if (howEl.classList.contains('is-scroll')) toMoment(i); else goTo(i); });
    label.appendChild(input);
    label.appendChild(el('span', 'hr__t', m.time));
    label.appendChild(el('span', 'hr__v', m.verb));
    hours.appendChild(label);
  });

  /* One authored moment: the marker sweeps from the first object to the resting moment once. */
  paintMoment(current);
  if (usePin()) { current = 0; inputs.forEach(function (n, k) { n.checked = k === 0; }); paintMoment(0); applyMode(); }
  else if (reduced) { drawBeam(STATIONS[current]); applyMode(); }
  else {
    drawBeam(STATIONS[0]); shown = STATIONS[0];
    setTimeout(function () { goTo(current); $('pf').setAttribute('d', 'M' + STATIONS[0] + ' -52H' + STATIONS[current]); }, 350);
  }

  /* Blueprint ambience: a grid that drifts with the scroll, a spotlight that follows the pointer,
     and drafting marks that float at different depths. Everything stays behind the content. */
  (function () {
    var grid = el("div"), spot = el("div"), amb = el("div");
    grid.id = "grid"; spot.id = "grid2"; amb.id = "ambient";
    [grid, spot, amb].forEach(function (n) { n.setAttribute("aria-hidden", "true"); document.body.insertBefore(n, document.body.firstChild); });
    var NS = "http://www.w3.org/2000/svg";
    var SHAPES = {
      cross: [40, 40, "<circle cx=\"20\" cy=\"20\" r=\"7\"/><path d=\"M20 2v10M20 28v10M2 20h10M28 20h10\"/>"],
      plus: [22, 22, "<path d=\"M11 2v18M2 11h18\"/>"],
      dim: [150, 22, "<path d=\"M2 11H148M2 4V18M148 4V18M2 11l9-4M2 11l9 4M148 11l-9-4M148 11l-9 4\"/>"],
      angle: [58, 46, "<path d=\"M4 42H54M4 42L38 6M18 42A14 14 0 0 0 12.5 31\"/>"],
      radius: [54, 54, "<circle cx=\"27\" cy=\"27\" r=\"22\"/><path d=\"M27 27L43 11M25 27h4M27 25v4\"/>"],
      corner: [48, 48, "<path d=\"M4 20V4H20M28 44H44V28\"/>"],
      tri: [36, 34, "<path d=\"M18 4L33 30H3z\"/><path d=\"M18 14V22\"/>"],
      ring: [30, 30, "<circle cx=\"15\" cy=\"15\" r=\"11\"/><circle cx=\"15\" cy=\"15\" r=\"3\"/>"]
    };
    var MARKS = [
      ["cross", 6, .08, .22], ["dim", 80, .3, .35], ["angle", 90, .6, .28], ["ring", 14, .52, .2],
      ["radius", 70, .86, .3], ["plus", 96, .12, .24], ["corner", 4, .74, .26], ["tri", 48, .93, .32],
      ["dim", 12, .96, .18], ["cross", 58, .02, .27], ["angle", 30, .4, .2], ["ring", 88, .45, .23],
      ["plus", 34, .68, .3], ["corner", 62, .35, .22]
    ];
    var items = MARKS.map(function (m, i) {
      var d = SHAPES[m[0]], box = el("div", "mk" + (i % 2 ? " mk--odd" : ""));
      box.style.left = m[1] + "%";
      var sv = document.createElementNS(NS, "svg");
      sv.setAttribute("viewBox", "0 0 " + d[0] + " " + d[1]); sv.setAttribute("width", d[0]); sv.setAttribute("height", d[1]);
      sv.innerHTML = d[2]; sv.style.setProperty("--d", (12 + (i * 3) % 11) + "s"); sv.style.animationDelay = (-i * 1.7) + "s";
      box.appendChild(sv); amb.appendChild(box);
      return { box: box, base: m[2], speed: m[3] };
    });
    var SM = window.__sm = { hooks: [] };
    var ss = window.scrollY;
    var mx = -9999, my = -9999, sy = 0, ticking = false, canHover = matchMedia("(hover: hover)").matches;
    var prog = el("span", "prog"); prog.setAttribute("aria-hidden", "true"); document.body.appendChild(prog);
    var ledgerEl = $("ledger");
    function frame() {
      ticking = false;
      var vh = window.innerHeight, H = vh + 240;
      /* ease the scroll position so every scroll-linked thing glides instead of jumping */
      ss = reduced ? sy : ss + (sy - ss) * 0.12;
      var moving = Math.abs(sy - ss) > 0.4;
      if (!moving) ss = sy;
      amb.style.opacity = ss < vh * 0.55 ? "0" : "";
      var gy = reduced ? 0 : -((ss * 0.25) % 120);
      grid.style.transform = spot.style.transform = "translate3d(0," + gy + "px,0)";
      if (canHover) { spot.style.setProperty("--mx", mx + "px"); spot.style.setProperty("--my", (my + 120 - gy) + "px"); }
      if (!reduced) items.forEach(function (it) {
        var y = ((it.base * H - ss * it.speed) % H + H) % H - 120;
        it.box.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
      });
      var max = document.documentElement.scrollHeight - vh;
      prog.style.setProperty("--p", max > 0 ? Math.max(0, Math.min(1, ss / max)).toFixed(4) : 0);
      SM.hooks.forEach(function (h) { h(ss, vh); });
      /* Journey timeline: the gold line draws down the spine and lights each stop as it passes. */
      if (ledgerEl) {
        var lag = sy - ss, r = ledgerEl.getBoundingClientRect(), line = vh * 0.6;
        var p = Math.max(0, Math.min(1, (line - (r.top + lag)) / r.height));
        ledgerEl.style.setProperty("--tl", (p * 100).toFixed(2) + "%");
        ledgerEl.querySelectorAll(".row").forEach(function (row) {
          var n = row.querySelector(".row__node").getBoundingClientRect();
          row.classList.toggle("is-lit", reduced || n.top + lag + n.height / 2 < line);
        });
      }
    }
    function ask() { if (!ticking) { ticking = true; requestAnimationFrame(function () { frame(); if (Math.abs(sy - ss) > 0.4) ask(); }); } }
    window.addEventListener("scroll", function () { sy = window.scrollY; ask(); }, { passive: true });
    window.addEventListener("resize", ask);
    if (canHover) window.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; ask(); }, { passive: true });
    sy = window.scrollY; frame();
  })();

  /* Scroll reveals, heading dimension lines and the menu highlight. Content is visible by default;
     the hidden state is only applied to blocks that have not yet reached the viewport. */
  (function () {
    var heads = document.querySelectorAll("h2");
    heads.forEach(function (h) { h.classList.add("dimh"); });
    var blocks = document.querySelectorAll(".drow, .doer, .does__head, .skills__top > *, .wgroup, .deckcard, .toolsmore, .about__frame, .about__story, .case, .hire, .journey__lede");
    var targets = Array.prototype.slice.call(blocks).concat(Array.prototype.slice.call(heads));
    if (reduced || !("IntersectionObserver" in window)) { targets.forEach(function (t) { t.classList.add("in"); }); }
    else {
      var vh = window.innerHeight;
      targets.forEach(function (t, i) {
        if (t.getBoundingClientRect().top < vh * 0.9) { t.classList.add("in"); return; }
        if (!t.classList.contains("dimh")) t.classList.add("rv");
      });
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
      targets.forEach(function (t) { if (!t.classList.contains("in")) io.observe(t); });
    }
    /* Menu: gold underline on the section in view */
    var links = {};
    document.querySelectorAll("#nav a").forEach(function (a) { links[a.getAttribute("href")] = a; });
    var secs = Object.keys(links).map(function (h) { return document.querySelector(h); }).filter(Boolean);
    function spy() {
      var vh2 = window.innerHeight;
      document.querySelectorAll(".rv:not(.in)").forEach(function (t) { if (t.getBoundingClientRect().top < vh2 * 0.9) t.classList.add("in"); });
      var y = window.scrollY + window.innerHeight * 0.35, cur = null;
      secs.forEach(function (sec) { if (!sec.hidden && sec.offsetHeight && sec.getBoundingClientRect().top + window.scrollY <= y) cur = sec; });
      Object.keys(links).forEach(function (h) {
        var on = cur && ("#" + cur.id) === h;
        if (on) links[h].setAttribute("aria-current", "true"); else links[h].removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", spy, { passive: true }); window.addEventListener("resize", spy); spy();
  })();

  /* Micro-animations: step rail, word-by-word headings, staggered cards, floating menu.
     Everything is decoration over content that is already in the page. */
  (function () {
    var root = document.documentElement;
    var hero = document.getElementById("top");

    /* Split a heading into words that slide up out of a mask. Keeps child elements such as spans. */
    var wi = 0;
    function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var parts = n.nodeValue.split(/(\s+)/), frag = document.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            var w = el("span", "w"), i = el("span", "wi", p);
            i.style.setProperty("--i", wi++); w.appendChild(i); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { split(n); }
      });
    }
    if (!reduced) {
      document.querySelectorAll("h1, h2").forEach(function (h) { wi = 0; h.classList.add("split"); split(h); });
      root.classList.add("anim");
      requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("hero-in"); }); });
    }

    /* Step rail: the page read as a procedure. Each section is a step that gets ticked off as you reach it. */
    (function () {
      var links = Array.prototype.slice.call(document.querySelectorAll("#nav a"));
      var steps = links.map(function (a) { return { a: a, sec: document.querySelector(a.getAttribute("href")) }; }).filter(function (x) { return x.sec; });
      if (!steps.length) return;
      var rail = el("div", "steps"); rail.setAttribute("aria-hidden", "true");
      var line = el("span", "steps__line"), fill = el("span", "steps__fill"); line.appendChild(fill); rail.appendChild(line);
      var dots = steps.map(function (st, i) {
        var d = el("a", "step"); d.href = st.a.getAttribute("href"); d.tabIndex = -1;
        d.appendChild(el("span", "step__n", String(i + 1)));
        d.appendChild(el("span", "step__l", st.a.textContent));
        rail.appendChild(d); return d;
      });
      document.body.appendChild(rail);
      function paint() {
        var y = window.scrollY + window.innerHeight * 0.4, cur = -1;
        steps.forEach(function (st, i) { if (!st.sec.hidden && st.sec.offsetHeight && st.sec.getBoundingClientRect().top + window.scrollY <= y) cur = i; });
        dots.forEach(function (d, i) { d.classList.toggle("is-done", i < cur); d.classList.toggle("is-now", i === cur); });
        rail.classList.toggle("on", window.scrollY > window.innerHeight * 0.5);
      }
      window.addEventListener("scroll", paint, { passive: true }); window.addEventListener("resize", paint); paint();
      function glide(y, vh) {
        var probe = y + vh * 0.4, n = steps.length, cur = -1, tops = steps.map(function (st) { return st.sec.getBoundingClientRect().top + window.scrollY; });
        tops.forEach(function (t, i) { if (t <= probe) cur = i; });
        var v = 0;
        if (cur >= 0) { v = cur; if (cur < n - 1) v += Math.max(0, Math.min(1, (probe - tops[cur]) / Math.max(1, tops[cur + 1] - tops[cur]))); }
        fill.style.transform = "scaleY(" + (n > 1 ? Math.min(1, v / (n - 1)) : 1).toFixed(4) + ")";
      }
      if (window.__sm) window.__sm.hooks.push(glide);
    })();
    /* Header: becomes a floating pill once you scroll */
    var top = document.querySelector("header.top");
    function head() { top.classList.toggle("scrolled", window.scrollY > 24); }
    window.addEventListener("scroll", head, { passive: true }); head();

    /* Menu: one gold marker that slides to the section in view */
    var nav = document.getElementById("nav");
    var pill = el("span", "navpill"); pill.setAttribute("aria-hidden", "true"); nav.appendChild(pill);
    function place() {
      var a = nav.querySelector("a[aria-current]");
      if (!a) { pill.style.opacity = 0; return; }
      pill.style.opacity = 1;
      pill.style.width = a.offsetWidth + "px";
      pill.style.height = a.offsetHeight + "px";
      pill.style.transform = "translate(" + a.offsetLeft + "px," + a.offsetTop + "px)";
    }
    new MutationObserver(place).observe(nav, { attributes: true, subtree: true, attributeFilter: ["aria-current"] });
    window.addEventListener("resize", place); place();

    /* Staggered entrance: neighbours arrive one after another, then the delay is dropped so hovers stay quick */
    document.querySelectorAll(".rv").forEach(function (t) {
      var sibs = t.parentNode ? Array.prototype.filter.call(t.parentNode.children, function (c) { return c.classList.contains("rv"); }) : [];
      var i = sibs.indexOf(t);
      if (i > 0) {
        t.style.transitionDelay = Math.min(i, 5) * 90 + "ms";
        t.addEventListener("transitionend", function () { t.style.transitionDelay = ""; }, { once: true });
      }
    });
  })();
})();
