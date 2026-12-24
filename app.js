/* Ghana CP Community: app logic. All content comes from data.js. */
(function () {
  "use strict";

  var D = window.CPC_DATA;
  var KEY_PROGRESS = "ghanacpc.progress.v1";
  var KEY_THEME = "ghanacpc.theme";
  var KEY_LANG = "ghanacpc.lang";
  var EXPORT_TAG = "ghana-cpc-progress";

  /* ---------- Safe storage (works even if localStorage is blocked) ---------- */
  var memory = {};
  var storageBroken = false;

  function storeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      storageBroken = true;
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
    }
  }

  function storeSet(key, value) {
    memory[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      storageBroken = true;
    }
  }

  function showStorageWarning() {
    $("storage-warning").hidden = !storageBroken;
  }

  /* ---------- DOM helpers ---------- */
  function $(id) { return document.getElementById(id); }

  function el(tag, props, children) {
    var node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        if (k === "text") node.textContent = props[k];
        else if (k === "class") node.className = props[k];
        else node.setAttribute(k, props[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  var SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  // Three ascending bars; `level` of them are solid. Drawn, not an emoji.
  function levelGlyph(level) {
    var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
    [7, 12, 17].forEach(function (h, i) {
      s.appendChild(svgEl("rect", {
        x: 3 + i * 7, y: 21 - h, width: 4, height: h,
        rx: 1.5, fill: "currentColor", opacity: i < level ? "1" : "0.25"
      }));
    });
    return s;
  }

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }

  function extLink(link, cls) {
    return el("a", {
      href: link.url,
      "class": cls || "chip ext",
      target: "_blank",
      rel: "noopener noreferrer",
      text: link.label
    });
  }

  var toastTimer = null;
  function say(message) {
    var box = $("status");
    box.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.textContent = ""; }, 4500);
  }

  /* ---------- Progress state ---------- */
  var done = {};     // taskId -> true
  var learning = {}; // taskId -> true (started, not finished)
  var skipped = {};  // taskId -> true (left out; not counted in the totals)

  function toMap(list) {
    var m = {};
    if (Array.isArray(list)) list.forEach(function (id) { if (typeof id === "string") m[id] = true; });
    return m;
  }

  function loadProgress() {
    done = {}; learning = {}; skipped = {};
    var raw = storeGet(KEY_PROGRESS);
    if (!raw) return;
    try {
      var parsed = JSON.parse(raw);
      if (parsed) {
        done = toMap(parsed.done);
        learning = toMap(parsed.learning);
        skipped = toMap(parsed.skipped);
      }
    } catch (e) {
      done = {}; learning = {}; skipped = {};
    }
  }

  function saveProgress() {
    storeSet(KEY_PROGRESS, JSON.stringify({ done: Object.keys(done), learning: Object.keys(learning), skipped: Object.keys(skipped) }));
    showStorageWarning();
  }

  function statusOf(id) { return done[id] ? "done" : learning[id] ? "learning" : skipped[id] ? "skip" : ""; }
  function statusLabel(s) { return s === "done" ? "Done" : s === "learning" ? "Learning" : s === "skip" ? "Skipped" : ""; }

  // s: "done" | "learning" | "skip" | "" (none)
  function setStatus(id, s) {
    delete done[id]; delete learning[id]; delete skipped[id];
    if (s === "done") done[id] = true;
    else if (s === "learning") learning[id] = true;
    else if (s === "skip") skipped[id] = true;
    saveProgress();
    syncUI();
  }

  // Only tasks that currently exist in data.js are counted.
  /* ---------- Language (C++, Java, Python) ---------- */
  var LANGS = D.languages || [];
  var lang = "";   // "" until the user picks one

  function langById(id) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === id) return LANGS[i];
    return null;
  }
  function isVisible(task) { return !task.lang || task.lang === lang; }

  function stepCounts(step) {
    var n = 0, total = 0;
    step.tasks.forEach(function (t) {
      if (!isVisible(t) || skipped[t.id]) return;
      total++;
      if (done[t.id]) n++;
    });
    return { done: n, total: total };
  }

  function tierCounts(tier) {
    var d = 0, t = 0;
    tier.steps.forEach(function (s) {
      var c = stepCounts(s);
      d += c.done;
      t += c.total;
    });
    return { done: d, total: t };
  }

  function overallCounts() {
    var d = 0, t = 0;
    D.tiers.forEach(function (tier) {
      var c = tierCounts(tier);
      d += c.done;
      t += c.total;
    });
    return { done: d, total: t };
  }

  function nextTask() {
    var order = MAIN.concat(SIDE);
    for (var j = 0; j < order.length; j++) {
      var s = order[j];
      for (var k = 0; k < s.tasks.length; k++) {
        if (isVisible(s.tasks[k]) && !done[s.tasks[k].id] && !skipped[s.tasks[k].id]) return { tier: STEP[s.id].tier, step: s, task: s.tasks[k] };
      }
    }
    return null;
  }

  /* ---------- Progress bar widget ---------- */
  var bars = [];

  // decorative: the bar sits inside a link whose text already says "x of y done",
  // so hide it from assistive tech instead of nesting a progressbar in a link.
  function makeProgress(label, getCounts, decorative) {
    var text = el("span", { "class": "progress-text" });
    var fill = el("div", { "class": "progress-fill" });
    var bar = el("div", decorative
      ? { "class": "progress-bar", "aria-hidden": "true" }
      : { "class": "progress-bar", role: "progressbar", "aria-label": label, "aria-valuemin": "0" },
      [fill]);
    var wrap = el("div", null, [text, bar]);
    bars.push({ text: text, bar: bar, fill: fill, getCounts: getCounts });
    return wrap;
  }

  function refreshBars() {
    bars.forEach(function (b) {
      var c = b.getCounts();
      var pct = c.total ? Math.round((c.done / c.total) * 100) : 0;
      b.text.textContent = c.done + " of " + c.total + " done";
      b.fill.style.width = pct + "%";
      if (b.bar.getAttribute("role") === "progressbar") {
        b.bar.setAttribute("aria-valuemax", String(c.total));
        b.bar.setAttribute("aria-valuenow", String(c.done));
        b.bar.setAttribute("aria-valuetext", c.done + " of " + c.total + " done");
      }
    });
  }

  /* ---------- Course structure ---------- */
  var taskRefs = {};  // task id -> { btn, li, mark, sr, task }  (lesson nodes)
  var stepEls = {};   // step id -> { count, row, fill, flag, step }  (module nodes)
  var tierEls = {};   // tier id -> element
  var STEP = {};      // step id -> { step, tier, ti }
  var TASK = {};      // task id -> { task, step, tier }
  D.tiers.forEach(function (tier, ti) {
    tier.steps.forEach(function (step) {
      STEP[step.id] = { step: step, tier: tier, ti: ti };
      step.tasks.forEach(function (t) { TASK[t.id] = { task: t, step: step, tier: tier }; });
    });
  });

  // "3. Sets, maps and sorting" -> { num: "3", name: "Sets, maps and sorting" }
  function splitTitle(title) {
    var m = /^(\d+)\.\s*(.*)$/.exec(title);
    return m ? { num: m[1], name: m[2] } : { num: "", name: title };
  }

  var TYPES = ["Learn", "Read", "Watch", "Look up", "Practice", "Contest", "Check", "Upsolve"];
  // "Learn: input and output" -> { type: "Learn", name: "Input and output" }
  function splitLabel(label) {
    var i = label.indexOf(": ");
    if (i > 0 && TYPES.indexOf(label.slice(0, i)) !== -1) {
      var rest = label.slice(i + 2);
      return { type: label.slice(0, i), name: rest.charAt(0).toUpperCase() + rest.slice(1) };
    }
    return { type: "", name: label };
  }

  function aboutFor(url) {
    var map = D.about || {}, best = "";
    if (!url) return {};
    Object.keys(map).forEach(function (k) {
      if (url.indexOf(k) === 0 && k.length > best.length) best = k;
    });
    return best ? map[best] : {};
  }

  function taskInfo(task) {
    var info = aboutFor(task.url);
    return {
      source: task.source || info.name || hostOf(task.url),
      resource: task.about || info.about || "",
      summary: task.summary || "",
      skills: task.skills || "",
      todo: task.todo || ""
    };
  }

  var SRC_TAGS = [["youtube.com", "YouTube"], ["cses.fi", "CSES"], ["usaco.guide", "USACO"], ["cp-algorithms.com", "CP-Algorithms"],
    ["codeforces.com", "Codeforces"], ["neetcode.io", "NeetCode"], ["leetcode.com", "LeetCode"], ["icpc.global", "ICPC"],
    ["learncpp.com", "LearnCpp"], ["www.learncpp.com", "LearnCpp"], ["en.cppreference.com", "cppreference"],
    ["java-programming.mooc.fi", "Helsinki MOOC"], ["docs.oracle.com", "Oracle"], ["algs4.cs.princeton.edu", "Princeton"],
    ["greenteapress.com", "Green Tea"], ["chrismayfield.github.io", "Think Java"], ["docs.python.org", "Python docs"],
    ["cs50.harvard.edu", "CS50"], ["ocw.mit.edu", "MIT OCW"], ["visualgo.net", "VisuAlgo"],
    ["opendatastructures.org", "ODS"], ["python.swaroopch.com", "Byte of Python"], ["www.py4e.com", "PY4E"], ["math.hws.edu", "Javanotes"], ["jeffe.cs.illinois.edu", "Erickson"]];
  function srcTag(task) {
    if (!task.url) return "";
    var h = hostOf(task.url);
    if (task.tag) return task.tag;
    for (var i = 0; i < SRC_TAGS.length; i++) if (h === SRC_TAGS[i][0]) return SRC_TAGS[i][1];
    return h;
  }

  function tickIcon() {
    var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
    s.appendChild(svgEl("path", { d: "M5 12.5l4.5 4.5L19 7.5", fill: "none", stroke: "currentColor", "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round" }));
    return s;
  }

  /* ---------- Module order ---------- */
  // The Interview track is an optional side track; contest modules run straight on.
  var MAIN = [], SIDE = [];
  D.tiers.forEach(function (tier) {
    tier.steps.forEach(function (s) { (s.track === "Interview" ? SIDE : MAIN).push(s); });
  });

  function visibleTasks(step) { return step.tasks.filter(isVisible); }

  /* ---------- Roadmap: one flowchart ---------- */
  var HINTS = ["start here", "pick next", "pick later"];

  function typeClass(t) { return "type type-" + t.toLowerCase().replace(/ /g, ""); }

  function subItem(task) {
    var sl = splitLabel(task.label);
    var mark = el("span", { "class": "rm-mark", "aria-hidden": "true" }, [tickIcon()]);
    var sr = el("span", { "class": "sr-only" });
    var btn = el("button", { type: "button", "class": "rm-sub" }, [
      mark,
      el("span", { "class": "rm-sub-text" }, [
        sl.type ? el("span", { "class": typeClass(sl.type), text: sl.type }) : null,
        el("span", { "class": "rm-sub-name", text: sl.name })
      ].filter(Boolean)),
      sr
    ]);
    btn.addEventListener("click", function () { location.hash = "#l/" + task.id; });
    var li = el("li", null, [btn]);
    taskRefs[task.id] = { btn: btn, li: li, mark: mark, sr: sr, task: task };
    return li;
  }

  function stepItem(step, n, lvl) {
    var parts = splitTitle(step.title);
    var optional = step.track === "Interview";
    var fill = el("span", { "class": "rm-main-fill" });
    var count = el("span", { "class": "num" });
    var flag = el("span", { "class": "rm-flag" });
    var main = el("a", { "class": "rm-main", href: "#m/" + step.id }, [
      el("span", { "class": "rm-main-kicker", text: parts.num ? "Module " + parts.num : (optional ? "Optional" : "Module") }),
      el("span", { "class": "rm-main-name", text: parts.name }),
      el("span", { "class": "rm-main-bar", "aria-hidden": "true" }, [fill]),
      el("span", { "class": "rm-main-meta" }, [count, flag]),
      el("span", { "class": "rm-main-tick", "aria-hidden": "true" }, [tickIcon()])
    ]);
    var subs = el("ul", { "class": "rm-subs", "aria-label": parts.name + ": lessons" });
    step.tasks.forEach(function (t) { subs.appendChild(subItem(t)); });
    var li = el("li", { "class": "rm-step lvl-" + lvl + " " + (n % 2 ? "side-l" : "side-r") + (optional ? " is-optional" : "") }, [
      el("div", { "class": "rm-main-wrap" }, [main]),
      subs
    ]);
    stepEls[step.id] = { count: count, row: li, fill: fill, flag: flag, step: step };
    return li;
  }

  function buildLegend() {
    var tiers = el("ul", { "class": "rm-legend-list" });
    D.tiers.forEach(function (t, i) {
      tiers.appendChild(el("li", { "class": "lvl-" + (i + 1) }, [el("span", { "class": "lg-swatch" }), el("span", { text: t.title + ": " + HINTS[i] })]));
    });
    tiers.appendChild(el("li", null, [el("span", { "class": "lg-swatch lg-opt" }), el("span", { text: "Optional side track" })]));
    var status = el("ul", { "class": "rm-legend-list rm-legend-status" });
    [["done", "Done"], ["learning", "Learning"], ["skip", "Skipped"]].forEach(function (p) {
      status.appendChild(el("li", null, [el("span", { "class": "rm-mark m-" + p[0], "aria-hidden": "true" }, [tickIcon()]), el("span", { text: p[1] })]));
    });
    return el("aside", { "class": "rm-legend", "aria-label": "Legend" }, [
      tiers,
      status,
      el("p", { "class": "rm-legend-tip", text: "Click a module to see its lessons. Click a lesson to read about it and mark it Learning, Done or Skip." })
    ]);
  }

  function buildRoadmap() {
    var body = $("roadmap-body");
    var pills = $("stage-pills");
    $("rm-key").appendChild(buildLegend());

    var path = el("ol", { "class": "rm-path" });
    path.appendChild(el("li", { "class": "rm-start" }, [
      el("div", { "class": "rm-start-card" }, [
        el("span", { "class": "rm-start-pill", text: "Start here" }),
        el("h2", { id: "start-lang-title", text: "Pick your language" }),
        el("p", { "class": "rm-stage-who", text: "Lessons that teach C++, Java or Python only appear for the language you choose. You can change it any time from the menu at the top." }),
        el("div", { "class": "lang-picker", "data-slot": "lang", role: "radiogroup", "aria-labelledby": "start-lang-title" })
      ])
    ]));

    var shown = 0;
    D.tiers.forEach(function (tier, ti) {
      var lvl = ti + 1;
      pills.appendChild(el("a", { "class": "stage-pill lvl-" + lvl, href: "#" + tier.id }, [el("span", { "class": "pill-dot" }), el("span", { text: tier.name })]));

      var stage = el("li", { "class": "rm-stage lvl-" + lvl, id: "tier-" + tier.id }, [
        el("div", { "class": "rm-stage-card" }, [
          el("span", { "class": "rm-stage-kicker", text: "Stage " + lvl }),
          el("h2", { text: tier.title }),
          el("p", { "class": "rm-stage-who", text: tier.who + " " + tier.focus }),
          makeProgress(tier.title + " progress", function () { return tierCounts(tier); })
        ])
      ]);
      tierEls[tier.id] = stage;
      path.appendChild(stage);

      var prevTrack = "";
      tier.steps.forEach(function (step) {
        var track = step.track || "";
        if (track === "Interview" && prevTrack !== "Interview") {
          path.appendChild(el("li", { "class": "rm-branch lvl-" + lvl }, [el("span", { "class": "rm-branch-pill", text: "Optional: interview track" })]));
        }
        prevTrack = track;
        path.appendChild(stepItem(step, shown++, lvl));
      });

      var more = [];
      if (tier.notes && tier.notes.length) {
        var nl = el("ul", { "class": "plain-list" });
        tier.notes.forEach(function (t) { nl.appendChild(el("li", { text: t })); });
        more.push(nl);
      }
      if (tier.resources && tier.resources.length) {
        var resList = el("ul", { "class": "list" });
        tier.resources.forEach(function (r) {
          resList.appendChild(el("li", null, [el("a", { "class": "res-row ext", href: r.url, target: "_blank", rel: "noopener noreferrer" }, [
            el("span", null, [el("span", { "class": "res-label", text: r.label })]),
            el("span", { "class": "res-host", text: hostOf(r.url) })
          ])]));
        });
        more.push(el("h4", { "class": "aside-title", text: "Key resources" }), resList);
      }
      if (tier.tips && tier.tips.length) {
        var tl = el("ul");
        tier.tips.forEach(function (t) { tl.appendChild(el("li", { text: t })); });
        more.push(el("div", { "class": "tips" }, [el("h4", { text: tier.tipsTitle || "Tips" }), tl]));
      }
      if (more.length) {
        path.appendChild(el("li", { "class": "rm-more" }, [
          el("details", { "class": "tier-more" }, [el("summary", { text: tier.title + ": key resources and habits" }), el("div", { "class": "tier-more-body" }, more)])
        ]));
      }
    });
    body.appendChild(path);

    // Highlight the pill of the stage that is on screen.
    var pillEls = Array.prototype.slice.call(pills.children);
    var spyQueued = false;
    function spy() {
      spyQueued = false;
      if ($("view-roadmap").hidden) return;
      var active = -1;
      D.tiers.forEach(function (t, i) {
        if ((rmView === "list" ? listTiers : tierEls)[t.id].getBoundingClientRect().top <= 300) active = i;
      });
      pillEls.forEach(function (p, i) {
        if (i === active) p.setAttribute("aria-current", "true"); else p.removeAttribute("aria-current");
      });
    }
    function queueSpy() { if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); } }
    window.addEventListener("scroll", queueSpy, { passive: true });
    window.addEventListener("hashchange", queueSpy);
    window.addEventListener("resize", queueSpy);
    queueSpy();

    $("jump-here").addEventListener("click", function () {
      var cur = document.querySelector(".rm-step.is-current") || document.querySelector(".rm-step");
      if (rmView === "list") {
        var n = nextTask();
        cur = listSteps[(n ? n.step : D.tiers[0].steps[0]).id];
        cur.open = true;
      }
      if (cur) cur.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }

  /* ---------- Roadmap: list view (the same course as collapsible modules) ---------- */
  var KEY_VIEW = "ghanacpc.roadmapView";
  var listRefresh = [];
  var listTiers = {}, listSteps = {};
  var rmView = "map";

  function buildList() {
    var box = $("roadmap-list");
    D.tiers.forEach(function (tier, ti) {
      var stage = el("section", { "class": "rl-stage lvl-" + (ti + 1) }, [
        el("div", { "class": "rl-head" }, [
          el("div", null, [el("h2", { text: tier.title }), el("p", { "class": "muted", text: tier.who + " " + tier.focus })]),
          makeProgress(tier.title + " progress", function () { return tierCounts(tier); })
        ])
      ]);
      listTiers[tier.id] = stage;
      tier.steps.forEach(function (step) {
        var parts = splitTitle(step.title);
        var count = el("span", { "class": "rl-count num" });
        var fill = el("span");
        var list = el("ul");
        var det = el("details", { "class": "rl-mod" }, [
          el("summary", null, [
            el("span", { "class": "ol-num num", text: parts.num || "+" }),
            el("span", { "class": "rl-name" }, [
              el("strong", { text: parts.name }),
              step.goal ? el("span", { text: step.goal }) : null
            ]),
            el("span", { "class": "rl-prog" }, [count, el("span", { "class": "rd-bar", "aria-hidden": "true" }, [fill])])
          ]),
          list
        ]);
        listSteps[step.id] = det;
        step.tasks.forEach(function (t) {
          var sl = splitLabel(t.label);
          var mark = el("span", { "class": "rm-mark", "aria-hidden": "true" }, [tickIcon()]);
          var sr = el("span", { "class": "sr-only" });
          var li = el("li", null, [el("a", { "class": "rl-item", href: "#l/" + t.id }, [
            mark,
            el("span", { "class": "rl-item-name", text: sl.name }),
            sl.type ? el("span", { "class": typeClass(sl.type), text: sl.type }) : null,
            el("span", { "class": "rl-src", text: srcTag(t) }),
            sr
          ])]);
          list.appendChild(li);
          listRefresh.push(function () {
            var s = statusOf(t.id);
            li.hidden = !isVisible(t);
            mark.className = "rm-mark" + (s ? " m-" + s : "");
            sr.textContent = s ? ", " + statusLabel(s) : "";
          });
        });
        listRefresh.push(function () {
          var c = stepCounts(step);
          count.textContent = c.done + "/" + c.total;
          fill.style.width = (c.total ? Math.round(c.done / c.total * 100) : 0) + "%";
        });
        stage.appendChild(det);
      });
      box.appendChild(stage);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-rmview]"), function (b) {
      b.addEventListener("click", function () { setRoadmapView(b.getAttribute("data-rmview"), true); });
    });
    setRoadmapView(storeGet(KEY_VIEW) === "list" ? "list" : "map");
  }

  function setRoadmapView(v, fromUser) {
    rmView = v;
    $("roadmap-body").hidden = v !== "map";
    $("roadmap-list").hidden = v !== "list";
    $("key-btn").hidden = v !== "map";
    Array.prototype.forEach.call(document.querySelectorAll("[data-rmview]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-rmview") === v ? "true" : "false");
    });
    if (fromUser) { storeSet(KEY_VIEW, v); window.dispatchEvent(new Event("resize")); }
  }

  /* ---------- Drawer: opens over the roadmap for a module or a lesson ---------- */
  var dlg = $("drawer");
  var drawerTarget = null; // { kind: "m"|"l"|"r", id }  (r = the in-app reader)
  var drawerRefresh = null;
  var pendingReturn = null; // lesson id whose link was just opened
  var returnShow = null;    // shows the "did you finish?" box for the open lesson
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && pendingReturn && drawerTarget && drawerTarget.kind !== "m" && drawerTarget.id === pendingReturn && returnShow) returnShow();
  });

  function drawerShell(eyebrowText, titleText, body, foot) {
    var close = el("button", { type: "button", "class": "icon-btn drawer-close", "aria-label": "Close" }, [
      (function () {
        var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
        s.appendChild(svgEl("path", { d: "M6 6l12 12M18 6L6 18", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round" }));
        return s;
      })()
    ]);
    close.addEventListener("click", function () { dlg.close(); });
    var children = [
      el("div", { "class": "drawer-top" }, [el("p", { "class": "eyebrow", text: eyebrowText }), close]),
      el("div", { "class": "drawer-body" }, [(function () {
        var h = el("h2", { id: "drawer-title" });
        if (typeof titleText === "string") h.textContent = titleText;
        else h.appendChild(titleText);
        return h;
      })()].concat(body))
    ];
    if (foot) children.push(foot);
    return el("div", { "class": "drawer-inner" }, children);
  }

  /* Say exactly what the button does and where it goes. */
  function ctaLabel(task, inf) {
    var site = inf.source || "the site";
    var verb = (task.label.split(":")[0] || "").toLowerCase();
    if (/youtube\.com/.test(task.url)) {
      var who = site.replace(/^YouTube,?\s*/, "");
      return "Watch the video on YouTube" + (who ? " (" + who + ")" : "");
    }
    if (verb === "watch") return "Watch the video on " + site;
    if (verb === "learn") return "Open the lesson on " + site;
    if (verb === "read") return "Read it on " + site;
    if (verb === "look up") return "Look it up on " + site;
    if (verb === "practice") return "Solve the problems on " + site;
    if (verb === "check") return "Open it on " + site;
    if (verb === "build" || verb === "contest") return "Open " + site;
    return "Solve this problem on " + site;
  }

  /* ---------- In-app reader: what can be shown inside this site ---------- */
  // Returns { src, video } when the lesson can be shown in a frame here, else null.
  // Sites that refuse to be framed are listed in data.js (`noEmbed`).
  function embedFor(task) {
    var url;
    if (!task.url || task.embed === false) return null;
    try { url = new URL(task.url); } catch (e) { return null; }
    if (url.protocol !== "https:") return null;
    var host = url.hostname.replace(/^www\./, "");
    if (host === "youtube.com") {
      var v = url.searchParams.get("v");
      // YouTube refuses to play when this page is opened straight from a file.
      if (!v || location.protocol === "file:") return null;
      return { src: "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(v), video: true };
    }
    if ((D.noEmbed || []).indexOf(host) !== -1) return null;
    // Most phone browsers cannot show a PDF inside a page.
    if (/\.pdf$/i.test(url.pathname) && navigator.pdfViewerEnabled === false) return null;
    return { src: task.url, video: false };
  }

  // Where Back, Next and "what comes after this" point for a lesson.
  function neighbours(id) {
    var info = TASK[id], step = info.step;
    var vis = visibleTasks(step), idx = vis.indexOf(info.task);
    var list = step.track === "Interview" ? SIDE : MAIN;
    return { prev: vis[idx - 1], next: vis[idx + 1], nextMod: list[list.indexOf(step) + 1] || null };
  }

  function nextButton(id, nb, hrefFor) {
    var task = TASK[id].task, next = nb.next, nextMod = nb.nextMod;
    var href, name;
    if (next) { href = hrefFor(next); name = splitLabel(next.label).name; }
    else if (nextMod) { href = "#m/" + nextMod.id; name = "Module: " + splitTitle(nextMod.title).name; }
    else { href = "#roadmap"; name = "Back to the roadmap"; }
    var a = el("a", { "class": "btn btn-primary drawer-next", href: href }, [
      el("span", { "class": "dn-text" }, [el("span", { "class": "dn-label", text: next ? "Next" : nextMod ? "Next module" : "Finish" }), el("span", { "class": "dn-name", text: name })]),
      el("span", { "class": "db-arrow", "aria-hidden": "true", text: "\u2192" })
    ]);
    a.addEventListener("click", function () {
      var st = statusOf(id);
      // A lesson with a link counts as done once you started it and moved on.
      // A lesson with no link counts as done when you press Next (unless you skipped it).
      if (task.url ? st === "learning" : (st === "" || st === "learning")) { pendingReturn = null; setStatus(id, "done"); }
    });
    return a;
  }

  var KEY_OUTLINE = "ghanacpc.outline"; // "closed" once the learner hides the sidebar
  var sideTab = "outline";              // which sidebar tab is showing
  var openModules = {};                 // step id -> expanded in the outline
  var closeOverlay = null;              // set while the sidebar covers the page (small screens)
  var narrow = window.matchMedia("(max-width: 899px)");

  function icon(paths) {
    var s = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", "class": "ri" });
    paths.forEach(function (d) { s.appendChild(svgEl("path", { d: d })); });
    return s;
  }
  var I_PANEL = ["M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z", "M9 5v14"];
  var I_CLOSE = ["M6 6l12 12", "M18 6L6 18"];
  var I_PREV = ["M19 12H5", "M11 18l-6-6 6-6"];
  var I_NEXT = ["M5 12h14", "M13 6l6 6-6 6"];
  var I_OUT = ["M14 4h6v6", "M20 4l-9 9", "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"];

  function hrefForTask(t) { return (embedFor(t) ? "#r/" : "#l/") + t.id; }

  // The course outline: every stage, its modules, and their lessons.
  function buildOutline(currentId, refreshers) {
    var box = el("nav", { "class": "ol-root", "aria-label": "Course outline" });
    D.tiers.forEach(function (tier, ti) {
      var group = el("section", { "class": "ol-stage lvl-" + (ti + 1) }, [el("h3", { text: tier.title })]);
      tier.steps.forEach(function (step) {
        var parts = splitTitle(step.title);
        var count = el("span", { "class": "ol-count num" });
        var det = el("details", { "class": "ol-mod" }, [
          el("summary", null, [
            el("span", { "class": "ol-num num", text: parts.num || "+" }),
            el("span", { "class": "ol-mod-name", text: parts.name }),
            count
          ])
        ]);
        var here = TASK[currentId].step === step;
        det.open = here || !!openModules[step.id];
        if (here) det.classList.add("is-here");
        det.addEventListener("toggle", function () { openModules[step.id] = det.open; });
        var list = el("ul");
        step.tasks.forEach(function (t) {
          var sl = splitLabel(t.label);
          var mark = el("span", { "class": "rm-mark", "aria-hidden": "true" }, [tickIcon()]);
          var sr = el("span", { "class": "sr-only" });
          var a = el("a", { "class": "ol-item", href: hrefForTask(t) }, [
            mark,
            el("span", { "class": "ol-text" }, [
              el("span", { "class": "ol-name", text: sl.name }),
              el("span", { "class": "ol-meta", text: [sl.type, srcTag(t)].filter(Boolean).join(" \u00b7 ") })
            ]),
            sr
          ]);
          if (t.id === currentId) a.setAttribute("aria-current", "page");
          var li = el("li", null, [a]);
          list.appendChild(li);
          refreshers.push(function () {
            var s = statusOf(t.id);
            li.hidden = !isVisible(t) && t.id !== currentId;
            mark.className = "rm-mark" + (s ? " m-" + s : "");
            sr.textContent = s ? ", " + statusLabel(s) : "";
          });
        });
        det.appendChild(list);
        group.appendChild(det);
        refreshers.push(function () { var c = stepCounts(step); count.textContent = c.done + "/" + c.total; });
      });
      box.appendChild(group);
    });
    return box;
  }

  function buildNotes(id, inf) {
    var box = el("div", { "class": "rn-root" });
    var task = TASK[id].task;
    if (inf.todo) box.appendChild(el("div", { "class": "rn-todo" }, [el("h3", { text: "What to do" }), el("p", { text: inf.todo })]));
    [["What this lesson is", inf.summary], ["What it practises", inf.skills], ["Where this is from", inf.resource]].forEach(function (f) {
      if (f[1]) box.appendChild(el("div", null, [el("h3", { text: f[0] }), el("p", { text: f[1] })]));
    });
    var skip = el("button", { type: "button", "class": "btn btn-sm" });
    skip.addEventListener("click", function () { setStatus(task.id, statusOf(task.id) === "skip" ? "" : "skip"); });
    box.appendChild(skip);
    return { box: box, skip: skip };
  }

  function readerView(id) {
    var info = TASK[id], task = info.task, step = info.step;
    var parts = splitTitle(step.title), sl = splitLabel(task.label), inf = taskInfo(task);
    var emb = embedFor(task);
    var refreshers = [];

    // Previous and next run straight across module boundaries.
    var flat = [];
    (step.track === "Interview" ? SIDE : MAIN).forEach(function (s) {
      s.tasks.forEach(function (t) { if (isVisible(t) || t === task) flat.push(t); });
    });
    var at = flat.indexOf(task), prev = flat[at - 1], next = flat[at + 1];

    /* ---- top bar ---- */
    var toggle = el("button", { type: "button", "class": "rd-iconbtn", "aria-controls": "rd-side" }, [icon(I_PANEL)]);
    var close = el("button", { type: "button", "class": "rd-iconbtn", "aria-label": "Close the reader" }, [icon(I_CLOSE)]);
    close.addEventListener("click", function () { dlg.close(); });
    var modFill = el("span"), modCount = el("span", { "class": "num" });
    var out = el("a", { "class": "rd-btn rd-out", href: task.url, target: "_blank", rel: "noopener noreferrer", "aria-label": "Open on " + inf.source + " in a new tab" }, [icon(I_OUT), el("span", { "class": "rd-label", text: "New tab" })]);
    out.addEventListener("click", function () { pendingReturn = id; });
    var top = el("header", { "class": "rd-top" }, [
      toggle,
      el("div", { "class": "rd-title" }, [
        el("p", { text: (parts.num ? "Module " + parts.num + " \u00b7 " : "") + parts.name }),
        el("h2", { id: "drawer-title", text: sl.name })
      ]),
      el("div", { "class": "rd-progress" }, [modCount, el("span", { "class": "rd-bar", "aria-hidden": "true" }, [modFill])]),
      out,
      close
    ]);

    /* ---- sidebar ---- */
    var outline = buildOutline(id, refreshers);
    var notes = buildNotes(id, inf);
    var panes = { outline: outline, notes: notes.box };
    var tabs = el("div", { "class": "rd-tabs", role: "group", "aria-label": "Sidebar" });
    var tabBtns = {};
    function showTab(name) {
      sideTab = name;
      Object.keys(panes).forEach(function (k) {
        panes[k].hidden = k !== name;
        tabBtns[k].setAttribute("aria-pressed", k === name ? "true" : "false");
      });
    }
    [["outline", "Outline"], ["notes", "Notes"]].forEach(function (p) {
      var b = el("button", { type: "button", text: p[1] });
      b.addEventListener("click", function () { showTab(p[0]); });
      tabBtns[p[0]] = b;
      tabs.appendChild(b);
    });
    showTab(sideTab);
    var sideBody = el("div", { "class": "rd-side-body" }, [outline, notes.box]);
    var side = el("aside", { "class": "rd-side", id: "rd-side" }, [tabs, sideBody]);
    var scrim = el("div", { "class": "rd-scrim" });

    /* ---- the framed page ---- */
    var frame = el("iframe", { src: emb.src, title: sl.name + " (" + inf.source + ")", referrerpolicy: "strict-origin-when-cross-origin" });
    if (emb.video) {
      frame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen");
      frame.setAttribute("allowfullscreen", "");
    } else if (!/\.pdf($|#|\?)/i.test(emb.src)) {
      // No "allow-top-navigation": the framed site cannot take over this tab.
      // (A sandbox also stops the browser's PDF viewer, so PDFs go without.)
      frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads");
    }
    var stage = el("div", { "class": "rd-stage" + (emb.video ? " is-video" : "") }, [
      el("p", { "class": "rd-loading", "aria-hidden": "true", text: "Loading\u2026" }),
      frame
    ]);

    /* ---- bottom bar ---- */
    var prevLink = el("a", { "class": "rd-btn rd-prev", href: prev ? hrefForTask(prev) : "#m/" + step.id, "aria-label": prev ? "Previous: " + splitLabel(prev.label).name : "Back to the module" }, [
      icon(I_PREV), el("span", { "class": "rd-label", text: "Previous" })
    ]);
    var hint = el("p", { "class": "rd-hint", text: hostOf(task.url) === "cses.fi" && /\/problemset\//.test(task.url)
      ? "To log in and submit, open in a new tab."
      : "Page not loading? Open it in a new tab." });
    var doneBtn = el("button", { type: "button", "class": "rd-btn rd-done", "aria-pressed": "false" }, [tickIcon(), el("span")]);
    doneBtn.addEventListener("click", function () {
      pendingReturn = null;
      setStatus(id, statusOf(id) === "done" ? "learning" : "done");
    });
    var nextLink = el("a", { "class": "rd-btn rd-next", href: next ? hrefForTask(next) : "#roadmap" }, [
      el("span", { "class": "rd-next-text" }, [
        el("small", { text: next ? "Next" : "Finish" }),
        el("span", { text: next ? splitLabel(next.label).name : "Back to the roadmap" })
      ]),
      icon(I_NEXT)
    ]);
    nextLink.addEventListener("click", function () {
      if (statusOf(id) === "learning") { pendingReturn = null; setStatus(id, "done"); }
    });
    var foot = el("footer", { "class": "rd-foot" }, [prevLink, hint, doneBtn, nextLink]);
    // Links inside the framed page belong to the other site: we cannot see or
    // change them. A second load means one was followed, so offer the way back.
    var loads = 0;
    var backBtn = el("button", { type: "button", "class": "rd-btn", text: "Back to the lesson" });
    var away = el("div", { "class": "rd-away", role: "status", hidden: "" }, [
      el("p", { text: "You followed a link. If the page is blank or refused, that site cannot be shown here." }),
      backBtn
    ]);
    frame.addEventListener("load", function () { loads++; away.hidden = loads < 2; });
    backBtn.addEventListener("click", function () { loads = 0; away.hidden = true; frame.src = emb.src; });
    var main = el("div", { "class": "rd-main" }, [away, stage, foot]);

    var root = el("div", { "class": "reader lvl-" + (STEP[step.id].ti + 1) }, [top, el("div", { "class": "rd-body" }, [side, scrim, main])]);

    /* ---- showing and hiding the sidebar ---- */
    function setSide(open, remember) {
      root.classList.toggle("side-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Hide the sidebar" : "Show the course outline");
      var covering = open && narrow.matches;
      if (covering) main.setAttribute("inert", ""); else main.removeAttribute("inert");
      closeOverlay = covering ? function () { setSide(false); toggle.focus(); } : null;
      if (remember && !narrow.matches) storeSet(KEY_OUTLINE, open ? "" : "closed");
      if (open) requestAnimationFrame(showCurrent);
    }
    function showCurrent() {
      var cur = outline.querySelector('[aria-current="page"]');
      if (!cur || outline.hidden) return;
      var a = cur.getBoundingClientRect(), b = sideBody.getBoundingClientRect();
      if (a.top < b.top || a.bottom > b.bottom) sideBody.scrollTop += a.top - b.top - b.height / 3;
    }
    toggle.addEventListener("click", function () { setSide(!root.classList.contains("side-open"), true); });
    scrim.addEventListener("click", function () { setSide(false); });
    // On a small screen the sidebar starts closed, so the lesson is what you see.
    setSide(!narrow.matches && storeGet(KEY_OUTLINE) !== "closed");

    drawerRefresh = function () {
      var s = statusOf(id), c = stepCounts(step);
      var d = s === "done";
      doneBtn.lastChild.textContent = d ? "Done" : "Mark done";
      doneBtn.setAttribute("aria-pressed", d ? "true" : "false");
      notes.skip.textContent = s === "skip" ? "Stop skipping this lesson" : "Skip this lesson";
      modCount.textContent = c.done + " of " + c.total + " done";
      modFill.style.width = (c.total ? Math.round(c.done / c.total * 100) : 0) + "%";
      refreshers.forEach(function (f) { f(); });
    };
    returnShow = null;
    return root;
  }

  function lessonDrawer(id) {
    var info = TASK[id], task = info.task, step = info.step, tier = info.tier;
    var parts = splitTitle(step.title), sl = splitLabel(task.label), inf = taskInfo(task);
    var body = [];

    var tags = el("p", { "class": "tag-row" }, [
      sl.type ? el("span", { "class": typeClass(sl.type), text: sl.type }) : null,
      inf.source ? el("span", { "class": "task-src", text: inf.source }) : null
    ].filter(Boolean));
    if (tags.children.length) body.push(tags);

    // The lesson is for a different language than the one chosen
    if (task.lang && task.lang !== lang) {
      var want = langById(task.lang);
      var sw = el("button", { type: "button", "class": "btn btn-sm", text: "Switch to " + want.name });
      sw.addEventListener("click", function () { setLang(task.lang, true); });
      body.push(el("div", { "class": "note lang-mismatch" }, [
        el("p", { text: "This lesson is for " + want.name + ". " + (lang ? "Your language is " + langById(lang).name + "." : "You have not chosen a language yet.") }),
        sw
      ]));
    }

    if (id === "f1-language") {
      var pickBlock = el("div", { "class": "lang-block" }, [
        el("p", { "class": "lang-block-title", text: "Your language" }),
        el("div", { "class": "lang-picker", "data-slot": "lang", role: "radiogroup", "aria-label": "Your language" }),
        el("p", { "class": "lang-block-note", "data-slot": "lang-note" })
      ]);
      fillLangPickers(pickBlock);
      body.push(pickBlock);
    }

    // The main action. Opening the resource marks the lesson as Learning.
    var returnBox = null;
    var emb = embedFor(task);
    if (task.url) {
      var cta = emb
        ? el("a", { "class": "btn btn-primary btn-lg", href: "#r/" + id, text: emb.video ? "Watch it here" : "Open it here" })
        : el("a", { "class": "btn btn-primary btn-lg ext", href: task.url, target: "_blank", rel: "noopener noreferrer", text: ctaLabel(task, inf) });
      cta.addEventListener("click", function () {
        if (!emb) pendingReturn = id;
        if (!statusOf(id)) setStatus(id, "learning");
      });
      body.push(cta);
      if (emb) {
        var alt = el("a", { "class": "alt-link ext", href: task.url, target: "_blank", rel: "noopener noreferrer", text: "Or open it on " + inf.source });
        alt.addEventListener("click", function () {
          pendingReturn = id;
          if (!statusOf(id)) setStatus(id, "learning");
        });
        body.push(alt);
      }
      returnBox = el("div", { "class": "return-box", hidden: "" }, [
        el("p", { "class": "return-title", text: "Welcome back. Did you finish this lesson?" }),
        el("div", { "class": "btn-row" }, [
          (function () { var b = el("button", { type: "button", "class": "btn btn-primary btn-sm", text: "Yes, mark it Done" }); b.addEventListener("click", function () { pendingReturn = null; setStatus(id, "done"); }); return b; })(),
          (function () { var b = el("button", { type: "button", "class": "btn btn-sm", text: "Not yet" }); b.addEventListener("click", function () { pendingReturn = null; returnBox.hidden = true; }); return b; })()
        ])
      ]);
      body.push(returnBox);
    }
    body.push(el("p", { "class": "muted fineprint auto-note", text:
      id === "f1-language" ? "Choosing a language marks this lesson Done."
      : task.url ? "Opening the lesson marks it Learning. Pressing Next marks it Done."
      : "Pressing Next marks this lesson Done." }));

    var facts = el("dl", { "class": "facts" });
    [["Where this is from", inf.resource], ["What this lesson is", inf.summary], ["What it practises", inf.skills]].forEach(function (f) {
      if (!f[1]) return;
      facts.appendChild(el("div", null, [el("dt", { text: f[0] }), el("dd", { text: f[1] })]));
    });
    if (facts.children.length) body.push(facts);
    if (inf.todo) body.push(el("div", { "class": "todo" }, [el("h3", { text: "What to do" }), el("p", { text: inf.todo })]));

    // Progress is set automatically. This control is only for changing it by hand.
    var btns = {};
    var seg = el("div", { "class": "seg", role: "group", "aria-label": "Your progress on this lesson" });
    [["learning", "Learning"], ["done", "Done"], ["skip", "Skip"]].forEach(function (p) {
      var b = el("button", { type: "button", "class": "s-" + p[0], "aria-pressed": "false", text: p[1] });
      b.addEventListener("click", function () { setStatus(id, statusOf(id) === p[0] ? "" : p[0]); });
      btns[p[0]] = b;
      seg.appendChild(b);
    });
    body.push(el("div", { "class": "progress-ctl" }, [el("p", { "class": "progress-ctl-label", text: "Your progress on this lesson" }), seg, el("p", { "class": "muted fineprint", text: "This is set for you. Change it here if you need to, or Skip a lesson you already know." })]));

    var nb = neighbours(id), prev = nb.prev;
    var backHref = prev ? "#l/" + prev.id : "#m/" + step.id;
    var foot = el("div", { "class": "drawer-foot" }, [
      el("a", { "class": "btn drawer-back", href: backHref, "aria-label": prev ? "Back to " + splitLabel(prev.label).name : "Back to the module" }, [
        el("span", { "class": "db-arrow", "aria-hidden": "true", text: "\u2190" }), el("span", { text: "Back" })
      ]),
      nextButton(id, nb, function (t) { return "#l/" + t.id; })
    ]);

    drawerRefresh = function () {
      var s = statusOf(id);
      Object.keys(btns).forEach(function (k) { btns[k].setAttribute("aria-pressed", s === k ? "true" : "false"); });
      if (returnBox && s !== "learning") returnBox.hidden = true;
    };
    returnShow = returnBox ? function () { if (statusOf(id) === "learning") returnBox.hidden = false; } : null;
    return el("div", { "class": "drawer-wrap lvl-" + (STEP[step.id].ti + 1) }, [
      drawerShell((parts.num ? "Module " + parts.num + " · " : "") + parts.name, sl.name, body, foot)
    ]);
  }

  function pagerLink(dir, href, kicker, title) {
    return el("a", { "class": "pager-link pager-" + dir, href: href }, [
      el("span", { "class": "pager-kicker", text: kicker }),
      el("span", { "class": "pager-title", text: title })
    ]);
  }

  function moduleDrawer(id) {
    var info = STEP[id], step = info.step, tier = info.tier;
    var parts = splitTitle(step.title);
    var body = [];
    if (step.goal) body.push(el("p", { "class": "drawer-goal", text: step.goal }));

    // progress: bar and count on one line
    var fill = el("span", { "class": "stop-fill" });
    var count = el("span", { "class": "num drawer-count" });
    body.push(el("div", { "class": "drawer-prog" }, [el("span", { "class": "stop-bar", "aria-hidden": "true" }, [fill]), count]));

    // one primary action: start or continue
    var go = el("a", { "class": "btn btn-primary btn-lg drawer-go", href: "#l/" + step.tasks[0].id });
    body.push(go);

    // language: collapsed to one line, the full picker is one tap away
    var hasLang = step.tasks.some(function (t) { return t.lang; });
    var langDet = null, langSum = null;
    if (hasLang) {
      langSum = el("summary", null, [el("span", { "class": "ld-label", text: "Language" }), el("span", { "class": "ld-value" }), el("span", { "class": "ld-change", text: "Change" })]);
      var picker = el("div", { "class": "lang-picker lang-picker-sm", "data-slot": "lang", role: "radiogroup", "aria-label": "Your language" });
      langDet = el("details", { "class": "lang-details" }, [langSum, el("div", { "class": "ld-body" }, [picker])]);
      fillLangPickers(langDet);
      body.push(langDet);
    }

    var list = el("ol", { "class": "dm-list", "aria-label": "Lessons in this module" });
    var items = [];
    step.tasks.forEach(function (t) {
      var sl = splitLabel(t.label), tag = srcTag(t);
      var mark = el("span", { "class": "rm-mark", "aria-hidden": "true" }, [tickIcon()]);
      var sr = el("span", { "class": "sr-only" });
      var a = el("a", { "class": "dm-item", href: "#l/" + t.id }, [
        mark,
        el("span", { "class": "rm-sub-text" }, [
          sl.type ? el("span", { "class": typeClass(sl.type), text: sl.type }) : null,
          el("span", { "class": "rm-sub-name", text: sl.name })
        ].filter(Boolean)),
        tag ? el("span", { "class": "task-src", text: tag }) : null,
        sr
      ].filter(Boolean));
      var li = el("li", null, [a]);
      list.appendChild(li);
      items.push({ task: t, li: li, a: a, mark: mark, sr: sr });
    });
    body.push(el("h3", { "class": "drawer-sub", text: "Lessons" }), list);

    drawerRefresh = function () {
      var c = stepCounts(step);
      fill.style.width = (c.total ? Math.round(c.done / c.total * 100) : 0) + "%";
      count.textContent = c.done + "/" + c.total;
      items.forEach(function (it) {
        var s = statusOf(it.task.id);
        it.li.hidden = !isVisible(it.task);
        it.mark.className = "rm-mark" + (s ? " m-" + s : "");
        it.a.className = "dm-item" + (s === "skip" ? " s-skip" : "");
        it.sr.textContent = s ? ", " + statusLabel(s) : "";
      });
      var nxt = null;
      for (var i = 0; i < step.tasks.length; i++) {
        var t = step.tasks[i];
        if (isVisible(t) && !done[t.id] && !skipped[t.id]) { nxt = t; break; }
      }
      if (nxt) {
        go.hidden = false;
        go.setAttribute("href", "#l/" + nxt.id);
        go.textContent = (c.done > 0 ? "Continue: " : "Start: ") + splitLabel(nxt.label).name;
      } else {
        go.hidden = true;
      }
      if (langDet) {
        var cur = langById(lang);
        langSum.querySelector(".ld-value").textContent = cur ? cur.name : "Not chosen yet";
        langSum.querySelector(".ld-change").textContent = cur ? "Change" : "Choose";
        if (!cur) { langDet.open = true; langDet.setAttribute("data-auto", "1"); }
        else if (langDet.hasAttribute("data-auto")) { langDet.open = false; langDet.removeAttribute("data-auto"); }
      }
    };
    var badge = parts.num ? el("span", { "class": "mod-badge num", "aria-hidden": "true", text: parts.num }) : null;
    var title = el("span", { "class": "drawer-title-row" }, [badge, el("span", { text: (parts.num ? "" : "") + parts.name })].filter(Boolean));
    return el("div", { "class": "drawer-wrap lvl-" + (info.ti + 1) }, [
      drawerShell("Stage " + (info.ti + 1) + " · " + tier.title + (step.track ? " · " + step.track + " track" : ""), title, body, null)
    ]);
  }

  function showDrawer(target) {
    drawerTarget = target;
    closeOverlay = null;
    dlg.textContent = "";
    dlg.classList.toggle("is-reader", target.kind === "r");
    var views = { m: moduleDrawer, l: lessonDrawer, r: readerView };
    dlg.appendChild(views[target.kind](target.id));
    if (!dlg.open) dlg.showModal();
    var b = dlg.querySelector(".drawer-body");
    if (b) b.scrollTop = 0;
    applyLangPickers();
    syncUI();
  }

  function hideDrawer() {
    drawerTarget = null;
    drawerRefresh = null;
    closeOverlay = null;
    if (dlg.open) dlg.close();
    dlg.textContent = ""; // drop any framed page so a video stops playing
  }

  // Escape closes an open sidebar first, then the reader.
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && closeOverlay) { e.preventDefault(); closeOverlay(); } });
  dlg.addEventListener("close", function () {
    // Closed with the X, Escape or a click outside: drop the #m/, #l/ or #r/ part of the address.
    if (/^#[mlr]\//.test(location.hash)) location.hash = "#roadmap";
  });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* ---------- Home: continue ---------- */
  function renderUpNext() {
    var box = $("upnext");
    box.textContent = "";
    var n = nextTask();
    var cta = $("hero-cta"), hcta = $("header-cta");
    if (!n) {
      box.appendChild(el("p", { "class": "upnext-label", text: "All lessons complete" }));
      box.appendChild(el("p", { "class": "upnext-title", text: "Nice work. Keep solving and join a contest." }));
      cta.textContent = "Review the roadmap";
      cta.setAttribute("href", "#roadmap");
      hcta.textContent = "Roadmap";
      hcta.setAttribute("href", "#roadmap");
      return;
    }
    var started = overallCounts().done > 0;
    cta.textContent = started ? "Continue learning" : "Start learning";
    cta.setAttribute("href", "#l/" + n.task.id);
    hcta.textContent = started ? "Continue" : "Start";
    hcta.setAttribute("href", "#l/" + n.task.id);
    box.appendChild(el("a", { "class": "upnext-link", href: "#l/" + n.task.id, "aria-label": "Up next: " + n.task.label }, [
      el("span", { "class": "upnext-body" }, [
        el("span", { "class": "upnext-label", text: started ? "Up next" : "Start here" }),
        el("span", { "class": "upnext-title", text: splitLabel(n.task.label).name }),
        el("span", { "class": "upnext-meta", text: n.tier.title + ": " + splitTitle(n.step.title).name })
      ]),
      el("span", { "class": "upnext-go", "aria-hidden": "true" })
    ]));
  }

  /* ---------- Language ---------- */
  var pickerCount = 0;
  function fillLangPickers(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-slot="lang"]'), function (picker) {
      if (picker.children.length) return;
      var group = "lang" + (pickerCount++);
      LANGS.forEach(function (l) {
        var input = el("input", { type: "radio", name: group, value: l.id });
        input.addEventListener("change", function () { setLang(l.id, true); });
        picker.appendChild(el("label", { "class": "lang-opt" }, [input, el("span", { text: l.name })]));
      });
    });
  }

  function applyLangPickers() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-slot="lang"] input'), function (i) { i.checked = i.value === lang; });
    var cur = langById(lang);
    Array.prototype.forEach.call(document.querySelectorAll('[data-slot="lang-note"]'), function (n) {
      n.textContent = cur ? cur.note : "Pick one. You can change it any time and your progress is kept.";
    });
    $("lang-btn-text").textContent = cur ? cur.name : "Language";
    $("lang-btn").classList.toggle("is-unset", !cur);
    var t = $("start-lang-title");
    if (t) t.textContent = cur ? "Your language: " + cur.name : "Pick your language";
  }

  function setLang(id, fromUser) {
    if (id && !langById(id)) id = "";
    lang = id;
    if (fromUser) {
      storeSet(KEY_LANG, lang);
      if (lang && !done["f1-language"]) { delete learning["f1-language"]; delete skipped["f1-language"]; done["f1-language"] = true; saveProgress(); }
    }
    if (fromUser) {
      var pop = $("lang-pop");
      if (pop.matches(":popover-open")) pop.hidePopover();
      if (lang) say("Language set to " + langById(lang).name + ".");
    }
    applyLang();
  }

  function applyLang() {
    applyLangPickers();
    if (libUI) { libState.lang = lang; renderLibrary(); }
    syncUI();
  }

  /* ---------- Language menu (header popover) ---------- */
  $("lang-pop").addEventListener("beforetoggle", function (e) {
    if (e.newState !== "open") return;
    var r = $("lang-btn").getBoundingClientRect();
    this.style.top = Math.round(r.bottom + 8) + "px";
    this.style.right = Math.max(8, Math.round(document.documentElement.clientWidth - r.right)) + "px";
  });

  $("rm-key").addEventListener("beforetoggle", function (e) {
    if (e.newState !== "open") return;
    var r = $("key-btn").getBoundingClientRect(), vw = document.documentElement.clientWidth;
    var w = Math.min(320, vw - 16);
    this.style.top = Math.round(r.bottom + 8) + "px";
    this.style.maxHeight = Math.max(160, window.innerHeight - Math.round(r.bottom) - 20) + "px";
    this.style.left = Math.max(8, Math.min(Math.round(r.right - w), vw - w - 8)) + "px";
  });

  /* ---------- Stats card: progress ring plus one bar per tier ---------- */
  var RING_R = 44, RING_LEN = 2 * Math.PI * RING_R;
  var statRefs = null;

  function buildStats() {
    var arc = svgEl("circle", {
      cx: 50, cy: 50, r: RING_R, fill: "none", "stroke-width": 7, "stroke-linecap": "round",
      "stroke-dasharray": RING_LEN, "stroke-dashoffset": RING_LEN, transform: "rotate(-90 50 50)", "class": "ring-arc"
    });
    var svg = svgEl("svg", { viewBox: "0 0 100 100", "aria-hidden": "true", "class": "ring-svg" }, []);
    svg.appendChild(svgEl("circle", { cx: 50, cy: 50, r: RING_R, fill: "none", "stroke-width": 7, "class": "ring-track" }));
    svg.appendChild(arc);
    var num = el("span", { "class": "ring-num num" });
    var total = el("span", { "class": "ring-total num" });
    var ring = el("div", { "class": "ring" }, [
      svg,
      el("div", { "class": "ring-center" }, [
        el("span", null, [num, total]),
        el("span", { "class": "ring-sub", text: "Solved" })
      ])
    ]);
    var rows = el("ul", { "class": "stat-rows", "aria-label": "Progress by tier" });
    var tiers = D.tiers.map(function (tier, i) {
      var count = el("span", { "class": "stat-count num" });
      var fill = el("div", { "class": "stat-fill" });
      rows.appendChild(el("li", { "class": "stat-row lvl-" + (i + 1) }, [
        el("div", { "class": "stat-head" }, [el("span", { "class": "stat-name", text: tier.title }), count]),
        el("div", { "class": "stat-bar", "aria-hidden": "true" }, [fill])
      ]));
      return { tier: tier, count: count, fill: fill };
    });
    statRefs = { arc: arc, num: num, total: total, ring: ring, tiers: tiers };
    return el("div", { "class": "stats" }, [ring, rows]);
  }

  function updateStats() {
    if (!statRefs) return;
    var c = overallCounts();
    var frac = c.total ? c.done / c.total : 0;
    statRefs.num.textContent = c.done;
    statRefs.total.textContent = "/" + c.total;
    statRefs.arc.setAttribute("stroke-dashoffset", String(RING_LEN * (1 - frac)));
    statRefs.ring.setAttribute("role", "img");
    statRefs.ring.setAttribute("aria-label", c.done + " of " + c.total + " tasks done");
    statRefs.tiers.forEach(function (t) {
      var tc = tierCounts(t.tier);
      t.count.textContent = tc.done + "/" + tc.total;
      t.fill.style.width = (tc.total ? Math.round(tc.done / tc.total * 100) : 0) + "%";
    });
  }

  function buildHome() {
    $("home-title").textContent = D.site.headline || D.site.name;
    $("tagline").textContent = D.site.tagline;
    $("overall-progress").appendChild(buildStats());
    $("start-intro").textContent = D.start.intro || "";
    $("start-intro").hidden = !D.start.intro;
    $("start-guidance").textContent = D.start.guidance;

    var list = $("start-tiers");
    D.tiers.forEach(function (tier, i) {
      var row = el("a", { "class": "tier-row lvl-" + (i + 1), href: "#" + tier.id }, [
        el("span", { "class": "tier-glyph" }, [levelGlyph(i + 1)]),
        el("span", { "class": "tier-name", text: tier.title }),
        el("span", { "class": "tier-line tier-row-who", text: tier.who }),
        el("span", { "class": "tier-line tier-row-focus", text: tier.focus }),
        makeProgress(tier.title + " progress", function () { return tierCounts(tier); }, true),
        el("span", { "class": "tier-chev", "aria-hidden": "true" })
      ]);
      list.appendChild(el("li", null, [row]));
    });

    var groups = $("group-list");
    D.groups.forEach(function (g) {
      var isPlaceholder = !g.url || g.url.indexOf("REPLACE_ME") !== -1;
      var info = el("span", null, [
        el("span", { "class": "group-name", text: g.name }),
        g.desc ? el("span", { "class": "group-desc", text: g.desc }) : null
      ]);
      var action = isPlaceholder
        ? el("span", { "class": "soon", text: "Link coming soon" })
        : el("a", {
            "class": "btn btn-primary btn-sm",
            href: g.url,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Join",
            "aria-label": "Join the " + g.name + " WhatsApp group"
          });
      groups.appendChild(el("li", { "class": "group-row" }, [info, action]));
    });
  }

  /* ---------- Build: resource library ---------- */
  var LIB_TYPES = [["book", "Books"], ["video", "Videos"], ["course", "Courses"], ["interactive", "Interactive"], ["reference", "References"], ["practice", "Practice"], ["contest", "Contests"]];
  var LIB_LABEL = { book: "Book", video: "Video course", course: "Course or guide", interactive: "Interactive", reference: "Reference", practice: "Practice", contest: "Contests" };
  var libState = { type: "", lang: "", q: "" };
  var libUI = null;

  function libMatches(it, ignoreType) {
    if (!ignoreType && libState.type && it.type !== libState.type) return false;
    if (libState.lang && it.langs && it.langs.length && it.langs.indexOf(libState.lang) === -1) return false;
    if (libState.q) {
      var hay = (it.title + " " + (it.by || "") + " " + it.desc + " " + LIB_LABEL[it.type] + " " + (it.level || "") + " " +
        (it.langs || []).map(function (l) { return (langById(l) || {}).name || l; }).join(" ")).toLowerCase();
      var words = libState.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) === -1) return false;
    }
    return true;
  }

  // Every resource is the same row: title, what it is, then one line of details.
  function libRow(it) {
    var langs = (it.langs || []).map(function (l) { return (langById(l) || {}).name || l; }).join(", ");
    var meta = [hostOf(it.url), it.level, langs].filter(Boolean).join(" \u00b7 ");
    return el("li", { "class": "lib-item" }, [
      el("h3", { "class": "lib-title" }, [el("a", { "class": "lib-link ext", href: it.url, target: "_blank", rel: "noopener noreferrer", text: it.title })]),
      el("p", { "class": "lib-desc", text: it.desc }),
      el("p", { "class": "lib-meta", text: meta })
    ]);
  }

  function renderLibrary() {
    var items = D.resources || [];
    var grid = $("lib-grid"), fgrid = $("lib-featured-grid");
    grid.textContent = ""; fgrid.textContent = "";

    // type filters with counts (counts respect language and search)
    libUI.types.forEach(function (t) {
      var n = items.filter(function (it) { return libMatches(it, true) && (!t.id || it.type === t.id); }).length;
      t.count.textContent = n;
      t.btn.setAttribute("aria-pressed", libState.type === t.id ? "true" : "false");
      t.btn.disabled = n === 0 && libState.type !== t.id;
    });
    libUI.langs.forEach(function (l) { l.btn.setAttribute("aria-pressed", libState.lang === l.id ? "true" : "false"); });

    var shown = items.filter(function (it) { return libMatches(it, false); });
    var plain = !libState.type && !libState.q;
    var feat = plain ? shown.filter(function (it) { return it.featured; }) : [];
    feat.forEach(function (it) { fgrid.appendChild(libRow(it)); });
    $("lib-featured").hidden = feat.length === 0;

    // everything else, grouped under one heading per type
    LIB_TYPES.forEach(function (p) {
      var group = shown.filter(function (it) { return it.type === p[0] && feat.indexOf(it) === -1; });
      if (!group.length) return;
      grid.appendChild(el("section", { "class": "lib-group" }, [
        el("h2", { "class": "lib-shelf-title", text: p[1] }),
        el("ul", { "class": "lib-list" }, group.map(libRow))
      ]));
    });

    var cur = libState.lang ? (langById(libState.lang) || {}).name : "";
    $("lib-count").textContent = shown.length + (shown.length === 1 ? " resource" : " resources") + (cur ? " for " + cur + ", plus ones that suit any language" : "");
    $("lib-empty").hidden = shown.length > 0;
    grid.hidden = grid.children.length === 0;
  }

  function buildResources() {
    $("resources-intro").textContent = D.resourcesIntro || "";
    $("resources-intro").hidden = !D.resourcesIntro;
    libUI = { types: [], langs: [] };
    var typeBox = $("lib-types"), langBox = $("lib-lang");
    [["", "All"]].concat(LIB_TYPES).forEach(function (p) {
      var count = el("span", { "class": "lib-n num" });
      var btn = el("button", { type: "button", "class": "lib-chip", "aria-pressed": "false" }, [el("span", { text: p[1] }), count]);
      btn.addEventListener("click", function () { libState.type = p[0]; renderLibrary(); });
      typeBox.appendChild(btn);
      libUI.types.push({ id: p[0], btn: btn, count: count });
    });
    [["", "All"]].concat(LANGS.map(function (l) { return [l.id, l.name]; })).forEach(function (p) {
      var btn = el("button", { type: "button", "class": "lib-chip lib-chip-sm", "aria-pressed": "false", text: p[1] });
      btn.addEventListener("click", function () { libState.lang = p[0]; renderLibrary(); });
      langBox.appendChild(btn);
      libUI.langs.push({ id: p[0], btn: btn });
    });
    $("lib-q").addEventListener("input", function () { libState.q = this.value.trim(); renderLibrary(); });
    $("lib-reset").addEventListener("click", function () { libState = { type: "", lang: "", q: "" }; $("lib-q").value = ""; renderLibrary(); });
    renderLibrary();
  }

  /* ---------- Build: help ---------- */
  function buildHelp() {
    var h = D.help;
    $("guide-title").textContent = h.guideTitle;
    $("guide-intro").textContent = h.guideIntro || "";
    h.guide.forEach(function (g, i) {
      var img = el("img", { src: g.img, alt: g.alt, width: g.w, height: g.h, loading: "lazy", decoding: "async" });
      $("guide-steps").appendChild(el("li", { "class": "guide-step" + (g.w > g.h ? " is-wide" : "") }, [
        el("div", { "class": "guide-text" }, [
          el("span", { "class": "guide-num", text: String(i + 1), "aria-hidden": "true" }),
          el("h3", { text: g.title }),
          el("p", { text: g.text })
        ]),
        el("figure", { "class": "guide-shot" }, [img])
      ]));
    });
    $("template-title").textContent = h.templateTitle;
    $("template-intro").textContent = h.templateIntro || "";
    $("template-intro").hidden = !h.templateIntro;
    $("help-lead").textContent = h.lead || "";
    $("template-text").textContent = h.template;
    $("checklist-title").textContent = h.checklistTitle;
    $("etiquette-title").textContent = h.etiquetteTitle;
    h.checklist.forEach(function (t) { $("checklist").appendChild(el("li", null, [el("span", { text: t })])); });
    h.etiquette.forEach(function (t) { $("etiquette").appendChild(el("li", { text: t })); });

    // "On this page": plain buttons, because the address hash is used for routing.
    Array.prototype.forEach.call(document.querySelectorAll("[data-jump]"), function (b) {
      b.addEventListener("click", function () { $(b.getAttribute("data-jump")).scrollIntoView({ behavior: "smooth" }); });
    });
    $("copy-template").addEventListener("click", function () {
      copyText(h.template).then(
        function () { say("Template copied. Paste it into the group."); },
        function () { say("Copy failed. Select the text and copy it by hand."); }
      );
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand("copy")) resolve(); else reject();
      } catch (e) {
        reject(e);
      }
      document.body.removeChild(ta);
    });
  }

  /* ---------- Progress tools: export / import / reset ---------- */
  function buildTools() {
    var slots = document.querySelectorAll('[data-slot="tools"]');
    Array.prototype.forEach.call(slots, function (slot) {
      var exportBtn = el("button", { type: "button", "class": "btn btn-sm", text: "Export", "aria-label": "Export progress" });
      var importBtn = el("button", { type: "button", "class": "btn btn-sm", text: "Import", "aria-label": "Import progress" });
      var resetBtn = el("button", { type: "button", "class": "btn btn-sm btn-danger", text: "Reset", "aria-label": "Reset progress" });
      exportBtn.addEventListener("click", exportProgress);
      importBtn.addEventListener("click", function () { $("import-file").click(); });
      resetBtn.addEventListener("click", resetProgress);
      slot.appendChild(el("div", { "class": "btn-row" }, [exportBtn, importBtn, resetBtn]));
    });

    $("import-file").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (file) importProgress(file);
    });
  }

  function exportProgress() {
    var payload = {
      app: EXPORT_TAG,
      version: 1,
      exported: new Date().toISOString(),
      lang: lang,
      done: Object.keys(done),
      learning: Object.keys(learning),
      skipped: Object.keys(skipped)
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "ghana-cpc-progress.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    say("Progress exported.");
  }

  function importProgress(file) {
    var reader = new FileReader();
    reader.onerror = function () { say("Could not read that file."); };
    reader.onload = function () {
      var data;
      try {
        data = JSON.parse(String(reader.result));
      } catch (e) {
        say("That file is not valid JSON.");
        return;
      }
      if (!data || data.app !== EXPORT_TAG || !Array.isArray(data.done)) {
        say("That does not look like a Ghana CP progress file.");
        return;
      }
      var incoming = toMap(data.done), inLearning = toMap(data.learning), inSkipped = toMap(data.skipped);
      if (Object.keys(done).length + Object.keys(learning).length + Object.keys(skipped).length > 0 &&
          !window.confirm("Replace the progress saved in this browser with the imported file?")) {
        return;
      }
      done = incoming; learning = inLearning; skipped = inSkipped;
      saveProgress();
      if (typeof data.lang === "string" && langById(data.lang)) {
        lang = data.lang;
        storeSet(KEY_LANG, lang);
      }
      applyLang();
      say("Progress imported.");
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (!window.confirm("Reset all progress? This clears every lesson mark in this browser and cannot be undone. Tip: use Export progress first to keep a copy.")) return;
    done = {}; learning = {}; skipped = {};
    saveProgress();
    syncUI();
    say("Progress reset.");
  }

  /* ---------- Sync UI with state ---------- */
  function syncUI() {
    var nt = nextTask();
    var curStep = nt ? nt.step : null;
    Object.keys(taskRefs).forEach(function (id) {
      var ref = taskRefs[id], st = statusOf(id);
      ref.li.hidden = !isVisible(ref.task);
      ref.mark.className = "rm-mark" + (st ? " m-" + st : "");
      ref.btn.className = "rm-sub" + (st ? " s-" + st : "");
      ref.sr.textContent = st ? ", " + statusLabel(st) : "";
    });
    Object.keys(stepEls).forEach(function (id) {
      var s = stepEls[id];
      var c = stepCounts(s.step);
      s.count.textContent = c.done + "/" + c.total + " lessons";
      s.fill.style.width = (c.total ? Math.round(c.done / c.total * 100) : 0) + "%";
      var complete = c.total > 0 && c.done === c.total;
      var isCur = !!curStep && curStep.id === id;
      s.row.classList.toggle("is-complete", complete);
      s.row.classList.toggle("is-current", isCur);
      s.flag.textContent = complete ? "Done" : isCur ? "You are here" : "";
    });
    var oc = overallCounts();
    $("rm-total").textContent = oc.done + " of " + oc.total + " lessons done";
    if (drawerRefresh) drawerRefresh();
    listRefresh.forEach(function (f) { f(); });
    refreshBars();
    updateStats();
    renderUpNext();
  }

  /* ---------- Routing (hash based) ---------- */
  var currentView = null;
  var lastHash = null;
  var tierIds = D.tiers.map(function (t) { return t.id; });
  var VIEWS = ["home", "roadmap", "resources", "help"];

  function route(initial) {
    var h = (location.hash || "").replace(/^#/, "");
    var parts = h.split("/");
    var view = "home";
    var tierAnchor = null;
    var target = null;

    if (parts[0] === "m" && STEP[parts[1]]) { view = "roadmap"; target = { kind: "m", id: parts[1] }; }
    else if (parts[0] === "l" && TASK[parts[1]]) { view = "roadmap"; target = { kind: "l", id: parts[1] }; }
    else if (parts[0] === "r" && TASK[parts[1]]) {
      // A lesson that cannot be framed falls back to its notes.
      view = "roadmap"; target = { kind: embedFor(TASK[parts[1]].task) ? "r" : "l", id: parts[1] };
    }
    else if (h === "roadmap" || h === "syllabus") view = "roadmap";
    else if (tierIds.indexOf(h) !== -1) { view = "roadmap"; tierAnchor = h; }
    else if (h === "help") view = "help";
    else if (h === "resources") view = "resources";

    var prevView = currentView;
    VIEWS.forEach(function (v) { $("view-" + v).hidden = v !== view; });

    var navKey = h === "join" ? "join" : view === "roadmap" ? "course" : view;
    Array.prototype.forEach.call(document.querySelectorAll("[data-nav]"), function (a) {
      if (a.getAttribute("data-nav") === navKey) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });

    var changed = h !== lastHash;
    lastHash = h;
    currentView = view;

    if (target) {
      if (prevView !== "roadmap") {
        var node = target.kind === "m" ? stepEls[target.id].row : taskRefs[target.id].li;
        node.scrollIntoView({ block: "center" });
      }
      showDrawer(target);
      // Arriving on the reader by Next or by a shared address also counts as opening it.
      if (target.kind === "r" && !statusOf(target.id)) setStatus(target.id, "learning");
      return;
    }
    hideDrawer();

    if (tierAnchor) {
      (rmView === "list" ? listTiers : tierEls)[tierAnchor].scrollIntoView();
    } else if (h === "join") {
      $("join").scrollIntoView();
    } else if (!initial && changed && !(prevView === "roadmap" && view === "roadmap")) {
      window.scrollTo(0, 0);
      var heading = $(view + "-title");
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  /* ---------- Theme ---------- */
  function effectiveTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function updateThemeButton() {
    var next = effectiveTheme() === "dark" ? "light" : "dark";
    var btn = $("theme-toggle");
    btn.setAttribute("data-next", next);
    btn.setAttribute("aria-label", "Switch to " + next + " mode");
  }

  function initTheme() {
    var saved = storeGet(KEY_THEME);
    if (saved === "light" || saved === "dark") document.documentElement.setAttribute("data-theme", saved);
    updateThemeButton();
    $("theme-toggle").addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      storeSet(KEY_THEME, next);
      updateThemeButton();
    });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () { updateThemeButton(); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------- Init ---------- */
  initTheme();
  loadProgress();
  buildHome();
  buildRoadmap();
  buildList();
  fillLangPickers(document);
  buildResources();
  buildHelp();
  buildTools();
  var savedLang = storeGet(KEY_LANG);
  if (savedLang && langById(savedLang)) lang = savedLang;
  applyLangPickers();
  libState.lang = lang;
  renderLibrary();
  syncUI();
  showStorageWarning();
  window.addEventListener("hashchange", function () { route(false); });
  route(true);
})();
