/* Duolingo-style journey screens. Installed by js/app.js so progress, Back, and Home stay on the same engine. */
(function () {
  "use strict";
  const R = window.RLRA;
  R.bootJourney = function (api) {
    const SCREENS = api.SCREENS;
    const esc = api.esc, go = api.go, save = api.save, render = api.render;
    const S = () => api.state();
    const T = () => api.temp();
    const pic = api.pic, say = api.say;
    const openPart = (text, id) => { if (R.openPart) R.openPart(text, id); };

    function drops(n) {
      const s = S();
      s.drops = (s.drops || 0) + n;
      const dates = new Set((s.streak && s.streak.dates) || []);
      dates.add(api.today());
      s.streak = { n: dates.size, asOf: api.today(), dates: Array.from(dates) };
      save();
    }
    function videoUrl() {
      return (window.INTRO_VIDEO_URL || R.config.introVideoUrl || "").trim();
    }
    function scriptHtml() {
      return R.introScript.map((row) => "<p><b>" + esc(row.t + " · " + row.h) + "</b><br>" + esc(row.p) + "</p>").join("");
    }
    function playerHtml() {
      const url = videoUrl();
      const i = Math.min(T().cap || 0, R.introScript.length - 1);
      const row = R.introScript[i];
      const pct = Math.round(((T().playAt || 0) / 180) * 100);
      const media = url
        ? '<video id="introVid" playsinline preload="metadata" src="' + esc(url) + '"></video>'
        : '<div class="vid-fallback" aria-hidden="true">' + pic("lexi", "sm") + "<p>Illustrated preview. The finished video can drop into this player.</p></div>";
      return '<div class="vid">' + media +
        '<div class="vid-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
        '<p class="caption" id="introCap">' + esc(row.t + " · " + row.p) + "</p>" +
        '<div class="vid-controls"><button type="button" id="vidPlay">' + (T().playing ? "Pause" : "Play") + '</button><button type="button" id="vidText" aria-expanded="' + (T().transcript ? "true" : "false") + '">Read the transcript</button></div>' +
        (T().transcript ? '<div class="transcript">' + scriptHtml() + "</div>" : "") +
        "</div>";
    }
    function bindPlayer(root) {
      const play = root.querySelector("#vidPlay");
      const text = root.querySelector("#vidText");
      const vid = root.querySelector("#introVid");
      if (text) text.onclick = () => { T().transcript = !T().transcript; render(); };
      if (!play) return;
      play.onclick = () => {
        const t = T();
        t.playing = !t.playing;
        if (vid) { if (t.playing) vid.play().catch(() => {}); else vid.pause(); }
        render();
        if (t.playing && !vid) tickFallback();
      };
      if (vid) {
        vid.ontimeupdate = () => {
          const t = T();
          t.playAt = vid.currentTime || 0;
          const bar = document.querySelector(".vid-bar i");
          if (bar) bar.style.width = Math.min(100, Math.round((t.playAt / Math.max(vid.duration || 180, 1)) * 100)) + "%";
          const idx = t.playAt < 35 ? 0 : t.playAt < 105 ? 1 : t.playAt < 155 ? 2 : 3;
          const cap = document.getElementById("introCap");
          if (cap && R.introScript[idx]) cap.textContent = R.introScript[idx].t + " · " + R.introScript[idx].p;
        };
        vid.onended = () => { T().playing = false; render(); };
      } else if (T().playing) tickFallback();
    }
    let fallTimer = 0;
    function tickFallback() {
      clearTimeout(fallTimer);
      fallTimer = setTimeout(() => {
        const t = T();
        if (!t.playing || S().route.v !== "intro") return;
        t.playAt = Math.min(180, (t.playAt || 0) + 5);
        t.cap = t.playAt < 35 ? 0 : t.playAt < 105 ? 1 : t.playAt < 155 ? 2 : 3;
        if (t.playAt >= 180) t.playing = false;
        render();
      }, 700);
    }

    SCREENS.intro = (r) => {
      const i = r.i || 0;
      const title = "Opening";
      if (i === 0) return { title, env: "river", kicker: "Opening · Video", cardClass: "duo", html: "<h1>Welcome to the river</h1>" + playerHtml() + '<p class="instr">Play the welcome, or read the transcript. Then continue.</p>',
        main: { label: "Continue", fn: () => go({ v: "intro", i: 1 }) },
        links: [{ label: "Skip intro", fn: () => go({ v: "intro", i: 1 }) }], bind: bindPlayer };
      if (i >= 1 && i <= 4) {
        const c = R.introCards[i - 1];
        return { title, env: "river", kicker: "Opening · Card " + i + " of 4", cardClass: "duo", html: pic("lexi", "sm") + "<h1>" + esc(c.title) + "</h1>" + say(c.who, esc(c.text)) + '<p class="instr">Tap Continue.</p>',
          main: { label: "Continue", fn: () => go({ v: "intro", i: i + 1 }) } };
      }
      if (i >= 5 && i <= 7) {
        const q = R.frameworkQs[i - 5], picked = T().pick, checked = T().checked;
        const fb = checked ? (picked === q.ans ? '<p class="fb-ok">' + esc(q.why) + "</p>" : '<p class="fb-no">Not yet. ' + esc(q.why) + "</p>") : "";
        return { title, env: "river", kicker: "Framework check · " + (i - 4) + " of 3", cardClass: "duo", html: "<h1>" + esc(q.q) + "</h1>" + opts(q.opts, picked) + fb + '<p class="instr">Tap one answer, then Check.</p>',
          main: { label: checked && picked === q.ans ? "Continue" : "Check", disabled: picked == null, fn: () => { if (T().checked && T().pick === q.ans) { drops(2); go({ v: "intro", i: i + 1 }); } else { T().checked = 1; render(); } } },
          bind: (root) => root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { T().pick = +b.dataset.opt; T().checked = 0; render(); }) };
      }
      const order = T().order || [];
      const done = order.length === 3 && order.every((x, j) => x === j);
      const shown = [2, 0, 1];
      return { title, env: "river", kicker: "Framework check · Order", cardClass: "duo", html: "<h1>Tap the steps in order</h1><p>Find the Leak. Fix the Plan. Build the Legacy.</p>" +
        '<div class="opts">' + shown.map((j) => '<button type="button" class="opt" data-ord="' + j + '" aria-pressed="' + order.includes(j) + '">' + (order.includes(j) ? '<span class="n">' + (order.indexOf(j) + 1) + "</span>" : "") + esc(R.frameworkOrder[j]) + "</button>").join("") + "</div>" +
        (T().checked ? (done ? '<p class="fb-ok">That is the order.</p>' : '<p class="fb-no">Start with Find the Leak, then Fix the Plan, then Build the Legacy.</p>') : "") +
        '<p class="instr">Tap each step once, in order.</p>',
        main: { label: T().checked && done ? "Start the 12 questions" : "Check", disabled: order.length < 3, fn: () => {
          if (T().checked && done) { S().introSeen = true; drops(3); save(); go(S().name ? (S().age ? { v: "qa", ph: "pre", i: 0 } : { v: "pg", i: 2 }) : { v: "pg", i: 1 }); }
          else { T().checked = 1; render(); }
        } },
        links: [{ label: "Clear my order", fn: () => { T().order = []; T().checked = 0; render(); } }],
        bind: (root) => root.querySelectorAll("[data-ord]").forEach((b) => b.onclick = () => { const j = +b.dataset.ord; const o = T().order || []; if (!o.includes(j)) o.push(j); T().order = o; T().checked = 0; render(); }) };
    };

    function opts(list, picked) {
      return '<div class="opts">' + list.map((o, i) => '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + esc(o) + "</button>").join("") + "</div>";
    }
    function matchReady(q, a) {
      if (!a || typeof a !== "object") return false;
      return q.left.every((pair) => a[pair[0]]);
    }
    function matchHtml(q, a, prefix) {
      a = a || {};
      const used = {};
      Object.keys(a).forEach((k) => { used[a[k]] = k; });
      const left = q.left.map((pair) => '<button type="button" class="opt" data-ml="' + pair[0] + '" aria-pressed="' + (T().ml === pair[0] || !!a[pair[0]]) + '">' + esc(pair[1]) + (a[pair[0]] ? " · matched" : "") + "</button>").join("");
      const right = q.right.map((pair) => '<button type="button" class="opt" data-mr="' + pair[0] + '" aria-pressed="' + !!used[pair[0]] + '">' + esc(pair[1]) + "</button>").join("");
      return '<p class="note">Tap a word, then tap its meaning. Tap a matched word to undo.</p><div class="match"><div>' + left + '</div><div>' + right + "</div></div>";
    }
    function bindMatch(root, q, get, set) {
      root.querySelectorAll("[data-ml]").forEach((b) => b.onclick = () => {
        const a = Object.assign({}, get() || {});
        const id = b.dataset.ml;
        if (a[id]) { delete a[id]; set(a); T().ml = ""; render(); return; }
        T().ml = id; render();
      });
      root.querySelectorAll("[data-mr]").forEach((b) => b.onclick = () => {
        const a = Object.assign({}, get() || {});
        const rid = b.dataset.mr;
        const owner = Object.keys(a).find((k) => a[k] === rid);
        if (owner) { delete a[owner]; set(a); render(); return; }
        if (!T().ml) return;
        a[T().ml] = rid; T().ml = ""; set(a); render();
      });
    }

    const oldQa = SCREENS.qa;
    SCREENS.qa = (r) => {
      const s = S();
      if (s[r.ph] && s[r.ph].done) return oldQa(r);
      const q = R.questions[r.i], P = s[r.ph], a = P.ans[q.id];
      const last = r.i === 11;
      const nextR = r.ret || last ? { v: "qreview", ph: r.ph } : { v: "qa", ph: r.ph, i: r.i + 1 };
      const set = (v) => { P.ans[q.id] = v; save(); };
      let body = "", ready = false;
      if (q.type === "num") { body = '<label class="f" for="qn">Your answer</label><input class="txt" id="qn" inputmode="decimal" autocomplete="off" value="' + esc(a == null || a === "unsure" ? "" : a) + '">'; ready = !!(a && a !== "unsure"); }
      else if (q.type === "one") { body = opts(q.opts, a); ready = a != null && a !== ""; }
      else if (q.type === "match") { body = matchHtml(q, a); ready = matchReady(q, a); }
      const pillar = (R.pillars.find((p) => p.id === q.lane) || {}).name || "";
      return { title: r.ph === "pre" ? "Pre-Assessment" : "Post-Assessment", env: "nav", kicker: (r.ph === "pre" ? "Pre-Assessment" : "Post-Assessment") + " · Question " + (r.i + 1) + " of 12 · " + pillar, cardClass: "duo",
        html: "<h1>" + esc(q.q) + "</h1>" + body + '<p class="instr">Answer on your own. You can change this before you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last && !r.ret ? "Review my answers" : "Next", disabled: !ready, fn: () => go(nextR) },
        bind: (root) => {
          if (q.type === "num") { const el = root.querySelector("#qn"); el.oninput = () => { set(el.value.trim()); api.enable(!!el.value.trim()); }; }
          if (q.type === "one") root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { set(+b.dataset.opt); render(); });
          if (q.type === "match") bindMatch(root, q, () => P.ans[q.id], set);
        } };
    };

    SCREENS.qconf = (r) => {
      const s = S();
      if (s[r.ph].done) return oldQa({ ph: r.ph });
      const P = s[r.ph];
      return { title: "Navigation Station", env: "nav", kicker: "Ready check", cardClass: "duo", html: "<h1>How ready do you feel" + (r.ph === "post" ? " now" : "") + "?</h1><p>1 = not ready yet · 5 = very ready</p>" + '<div class="stars">' + [1, 2, 3, 4, 5].map((n) => '<button type="button" data-c="' + n + '" aria-pressed="' + (P.conf === n) + '">' + n + "</button>").join("") + '</div><p class="instr">Tap one.</p>',
        main: { label: "See my score", disabled: !P.conf, fn: () => {
          P.score = api.scoreOf(P.ans); P.done = true; P.date = api.today(); save();
          go(r.ph === "pre" ? { v: "fivef", when: "day1", i: 0 } : { v: "fivef", when: "week8", i: 0 });
        } },
        bind: (root) => root.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => { P.conf = +b.dataset.c; save(); render(); }) };
    };

    function fiveBag(when) {
      const s = S();
      if (!s.fivef) s.fivef = { day1: {}, week8: {} };
      if (!s.fivef[when]) s.fivef[when] = {};
      return s.fivef[when];
    }
    SCREENS.fivef = (r) => {
      const when = r.when === "week8" ? "week8" : "day1";
      const i = r.i || 0;
      const bag = fiveBag(when);
      if (i >= 5) {
        const day = fiveBag("day1"), now = fiveBag("week8");
        const rows = R.fiveF.map((f) => "<tr><th>" + esc(f.title) + "</th><td>" + esc((day[f.id] && day[f.id].chips || []).join(", ") || "—") + "</td>" + (when === "week8" ? "<td>" + esc((now[f.id] && now[f.id].chips || []).join(", ") || "—") + "</td>" : "") + "</tr>").join("");
        const pre = S().pre.score, post = S().post.score;
        const scores = when === "week8" && pre && post ? R.pillars.map((p) => "<tr><th>" + esc(p.name) + "</th><td>" + (pre.lanes[p.id] || 0) + " of 2</td><td>" + (post.lanes[p.id] || 0) + " of 2</td></tr>").join("") : "";
        return { title: "You vs. You", env: "gold", kicker: when === "week8" ? "Day 1 You vs. Week 8 You" : "My You vs. You Blueprint", cardClass: "duo",
          html: "<h1>" + (when === "week8" ? "Day 1 You vs. Week 8 You" : "My You vs. You Blueprint") + "</h1><table class=\"t\"><tr><th>F</th><th>Day 1</th>" + (when === "week8" ? "<th>Week 8</th>" : "") + "</tr>" + rows + "</table>" +
            (scores ? "<h2>Six topics</h2><table class=\"t\"><tr><th>Topic</th><th>Pre</th><th>Post</th></tr>" + scores + "</table><p><b>" + pre.total + " of 12 → " + post.total + " of 12</b></p>" : "<p>Pre-Assessment: " + (pre ? pre.total + " of 12" : "saved") + "</p>") +
            say("LEXI", when === "week8" ? "\"Same river. Look at what changed.\"" : "\"This is Day 1 You. Week 1 is open.\""),
          main: { label: when === "week8" ? "See my growth report" : "Open Week 1", gold: true, fn: () => {
            if (when === "day1") { S().fivef.day1Done = true; S().preDone = true; save(); go({ v: "home" }); }
            else { S().fivef.week8Done = true; save(); go({ v: "fin", i: 1 }); }
          } } };
      }
      const f = R.fiveF[i];
      const cur = bag[f.id] || { chips: [], note: "" };
      const scoreBlock = f.id === "finance" ? pillarScores(when) : "";
      return { title: "You vs. You", env: "river", kicker: (when === "day1" ? "Day 1" : "Week 8") + " · " + f.title, cardClass: "duo",
        html: pic("lexi", "sm") + "<h1>" + esc(f.title) + "</h1><p>" + esc(f.prompt) + "</p>" + scoreBlock +
          (f.chips.length ? '<div class="chips">' + f.chips.map((c) => '<button type="button" class="chip" data-chip="' + esc(c) + '" aria-pressed="' + cur.chips.includes(c) + '">' + esc(c) + "</button>").join("") + "</div>" : "") +
          '<label class="f" for="fnote">One sentence, if you want</label><input class="txt" id="fnote" maxlength="90" value="' + esc(cur.note || "") + '"><p class="instr">Tap what fits. A note is optional.</p>',
        main: { label: i === 4 ? "Save my blueprint" : "Continue", disabled: f.id !== "finance" && !cur.chips.length, fn: () => { bag[f.id] = cur; save(); go({ v: "fivef", when, i: i + 1 }); } },
        bind: (root) => {
          root.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => { const c = b.dataset.chip; const p = cur.chips.indexOf(c); if (p >= 0) cur.chips.splice(p, 1); else cur.chips.push(c); bag[f.id] = cur; save(); render(); });
          const note = root.querySelector("#fnote");
          note.oninput = () => { cur.note = note.value.slice(0, 90); bag[f.id] = cur; save(); };
        } };
    };
    function pillarScores(when) {
      const sc = when === "week8" ? (S().post.score || S().pre.score) : S().pre.score;
      if (!sc) return "";
      return '<div class="res">' + R.pillars.map((p) => "<div><b>" + esc(p.name) + "</b> · " + (sc.lanes[p.id] || 0) + " of 2</div>").join("") + "</div>";
    }

    function lessonOf(n) { return R.lessons[n]; }
    function cardAt(n, i) { return lessonOf(n).cards[i]; }
    SCREENS.lesson = (r) => {
      const s = S();
      const n = r.n || 1;
      if (!api.weekOpen(n)) return { title: "Week " + n, env: "river", kicker: "Locked", html: "<h1>This week is still locked</h1><p>Finish the step before it.</p>", main: { label: "Back to Home", fn: () => go({ v: "home" }) } };
      const lesson = lessonOf(n);
      const i = Math.min(r.i || 0, lesson.cards.length);
      if (i === 0 && !r.started) {
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · River chapter", cardClass: "duo", html: pic("lexi", "sm") + "<h1>" + esc(lesson.title) + "</h1><p>" + esc(lesson.open) + "</p>" + say("LEXI", "\"Design and Legacy are telling Adriane Mayes and Enyka Gaines's Grand River story. I will guide the practice.\""),
          main: { label: "Start Week " + n, fn: () => go({ v: "lesson", n, i: 0, started: 1 }) } };
      }
      if (i >= lesson.cards.length) {
        return { title: lesson.title, env: "gold", kicker: "Week " + n + " · River Drops", cardClass: "duo", html: "<h1>Week " + n + " is done</h1><p>River Drops: " + (s.drops || 0) + "</p>" + say("LEXI", "\"I can. I will. I am victorious.\""),
          main: { label: n === 8 ? "Start the Post-Assessment" : "Back to Home", gold: true, fn: () => {
            const w = api.weekWrite(n); w.done = true; w.i = lesson.cards.length; save();
            if (n === 8) go({ v: "fin", i: 0 }); else go({ v: "home" });
          } } };
      }
      const c = lesson.cards[i];
      const next = () => { const w = api.weekWrite(n); w.i = i + 1; save(); go({ v: "lesson", n, i: i + 1, started: 1 }); };
      if (c.k === "teach" || c.k === "activity") return { title: lesson.title, env: "river", kicker: "Week " + n + " · Teach", cardClass: "duo", html: pic("lexi", "sm") + "<h1>" + esc(c.title) + "</h1><p>" + esc(c.body) + "</p>" + say("LEXI", "\"" + esc(c.say) + "\""), main: { label: "Continue", fn: next } };
      if (c.k === "try") {
        const picked = T().pick, checked = T().checked;
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · Try", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.q) + "</p>" + opts(c.opts, picked) + (checked ? (picked === c.ans ? '<p class="fb-ok">' + esc(c.why) + "</p>" : '<p class="fb-no">Not yet. ' + esc(c.why) + "</p>") : ""),
          main: { label: checked && picked === c.ans ? "Continue" : "Check", disabled: picked == null, fn: () => { if (T().checked && T().pick === c.ans) { drops(2); next(); } else { T().checked = 1; render(); } } },
          bind: (root) => root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { T().pick = +b.dataset.opt; T().checked = 0; render(); }) };
      }
      if (c.k === "doc") return docScreen(lesson, n, c, next);
      if (c.k === "paper") return paperScreen(lesson, n, c, next);
      if (c.k === "calc") {
        const v = T().num, checked = T().checked, ok = api.toNum(v) === c.ans;
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · Calculator", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.q) + '</p><label class="f" for="cn">Your answer</label><input class="txt" id="cn" inputmode="decimal" value="' + esc(v || "") + '">' + (checked ? (ok ? '<p class="fb-ok">' + esc(c.work) + "</p>" : '<p class="fb-no">Not yet. Check the math and try again.</p>') : ""),
          main: { label: checked && ok ? "Continue" : "Check", disabled: !v, fn: () => { if (T().checked && api.toNum(T().num) === c.ans) { drops(2); next(); } else { T().checked = 1; render(); } } },
          bind: (root) => { const el = root.querySelector("#cn"); el.oninput = () => { T().num = el.value; T().checked = 0; api.enable(!!el.value.trim()); }; } };
      }
      if (c.k === "sort") return sortScreen(lesson, n, c, next);
      if (c.k === "match") {
        const a = T().match || {};
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · Match", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.q) + "</p>" + matchHtml(c, a),
          main: { label: "Check", disabled: !matchReady(c, a), fn: () => {
            const ok = c.left.every((p) => a[p[0]] === c.ans[p[0]]);
            if (ok) { drops(2); next(); } else { T().bad = 1; render(); }
          } },
          links: T().bad ? [] : [],
          bind: (root) => bindMatch(root, c, () => T().match, (v) => { T().match = v; T().bad = 0; }) };
      }
      if (c.k === "check") return checkScreen(lesson, n, c, i);
      return { title: lesson.title, html: "<p>…</p>", main: { label: "Continue", fn: next } };
    };

    function docScreen(lesson, n, c, next) {
      const t = T();
      if (!t.seen) t.seen = {};
      const lines = c.lines.map((row) => '<button type="button" class="phone-line' + (t.hot === row[0] ? " hot" : "") + (t.seen[row[0]] ? " seen" : "") + '" data-line="' + row[0] + '"><span>' + esc(row[1]) + "</span><b>" + esc(row[2]) + "</b></button>").join("");
      const bands = c.bands ? '<div class="res"><b>Score bands</b><br>Poor under 580 · Fair 580–669 · Good 670–739 · Excellent 740+</div>' : "";
      const full = t.zoom ? '<div class="pay-full"><article class="phone-doc">' + c.lines.map((row) => "<p><b>" + esc(row[1]) + "</b><br>" + esc(row[2]) + "</p>").join("") + "</article></div>" : "";
      const ready = c.lines.every((row) => t.seen[row[0]]);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · Simulation", cardClass: "duo",
        html: "<h1>" + esc(c.title) + "</h1><p class=\"paper-banner\">" + esc(c.doc) + "</p>" + bands + '<article class="phone-doc"><header class="phone-doc-h"><b>' + esc(c.title) + "</b><span>Pretend practice</span></header>" + lines + "</article>" +
          '<button type="button" class="phone-zoom" data-zoom="1">' + (t.zoom ? "Hide the full form" : "See the full form") + "</button>" + full + '<p class="note">' + Object.keys(t.seen).length + " of " + c.lines.length + " parts opened.</p>",
        main: { label: "Continue", disabled: !ready, fn: next },
        bind: (root) => {
          root.querySelectorAll("[data-line]").forEach((b) => b.onclick = () => {
            const row = c.lines.find((x) => x[0] === b.dataset.line);
            t.hot = row[0]; t.seen[row[0]] = 1; render();
            openPart(row[3], row[0]);
          });
          const z = root.querySelector("[data-zoom]");
          if (z) z.onclick = () => { t.zoom = !t.zoom; render(); };
          if (t.hot) { const row = c.lines.find((x) => x[0] === t.hot); if (row) openPart(row[3], row[0]); }
        } };
    }
    function paperScreen(lesson, n, c, next) {
      const t = T();
      const html = R.paperHtml ? R.paperHtml(c.form, t) : "<p>Form practice.</p>";
      const form = R.grand && R.grand.PAPERS && R.grand.PAPERS[c.form];
      const ready = form && form.parts.every((p) => t.seen && t.seen[p[0]]);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · " + c.title, cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>Tap each part. LEXI explains it on this screen.</p>" + html,
        main: { label: "Continue", disabled: !ready, fn: () => { t.seen = {}; t.hot = ""; t.zoom = false; next(); } },
        bind: (root) => {
          root.querySelectorAll("[data-line]").forEach((b) => b.onclick = () => { t.hot = b.dataset.line; if (!t.seen) t.seen = {}; t.seen[t.hot] = 1; render(); });
          root.querySelectorAll("[data-pstep]").forEach((b) => b.onclick = () => { if (R.stepPaper) R.stepPaper(root, { T: t, render }, +b.dataset.pstep); });
          const z = root.querySelector("[data-zoom]");
          if (z) z.onclick = () => { t.zoom = !t.zoom; render(); };
          if (R.revealPaper) R.revealPaper({ T: t });
        } };
    }
    function sortScreen(lesson, n, c, next) {
      const t = T();
      if (!t.sort) t.sort = {};
      const left = c.items.filter((it) => !t.sort[it[0]]);
      const current = left[0];
      const rows = c.items.map((it) => "<p><b>" + esc(it[0]) + "</b> · " + esc(t.sort[it[0]] || "not sorted") + "</p>").join("");
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · Activity", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.prompt) + "</p>" + rows + (current ? "<h2>" + esc(current[0]) + '</h2><div class="opts"><button type="button" class="opt" data-sort="helps">Helps</button><button type="button" class="opt" data-sort="hurts">Hurts</button></div>' : '<p class="fb-ok">Every item is sorted.</p>'),
        main: { label: "Continue", disabled: !!current, fn: next },
        bind: (root) => root.querySelectorAll("[data-sort]").forEach((b) => b.onclick = () => {
          if (!current) return;
          if (b.dataset.sort !== current[1]) { t.bad = current[0]; render(); return; }
          t.sort[current[0]] = b.dataset.sort; t.bad = ""; drops(1); render();
        }) };
    }
    function checkItemOk(it, a) {
      if (it.type === "num") return api.toNum(a) === it.ans;
      if (it.type === "one") return a === it.ans;
      if (it.type === "match") return it.left.every((p) => a && a[p[0]] === it.ans[p[0]]);
      return false;
    }
    function checkScreen(lesson, n, c, i) {
      const t = T();
      const k = t.ck || 0;
      if (t.ckDone) {
        const ans = t.ckAns || [];
        const right = c.items.filter((it, j) => checkItemOk(it, ans[j])).length;
        const pct = Math.round(right / c.items.length * 100);
        const met = pct >= 80;
        return { title: lesson.title, env: "nav", kicker: "Week " + n + " · Weekly Check", cardClass: "duo", html: "<h1>Check submitted</h1><p>You got " + right + " of " + c.items.length + ".</p><p>" + (met ? "That meets the 80% bar." : "You can try the check again.") + "</p>",
          main: { label: met ? "Continue" : "Try again", fn: () => {
            S().kcheck["lesson" + n] = { pct, met, right, total: c.items.length };
            save();
            if (met) { drops(5); const w = api.weekWrite(n); w.i = i + 1; save(); go({ v: "lesson", n, i: i + 1, started: 1 }); }
            else { t.ck = 0; t.ckAns = []; t.ckDone = 0; render(); }
          } } };
      }
      const it = c.items[k];
      const a = (t.ckAns || [])[k];
      let body = "", ready = false;
      if (it.type === "one") { body = opts(it.opts, a); ready = a != null; }
      else if (it.type === "num") { body = '<label class="f" for="ckn">Your answer</label><input class="txt" id="ckn" inputmode="decimal" value="' + esc(a || "") + '">'; ready = !!a; }
      else { body = matchHtml(it, a); ready = matchReady(it, a); }
      const last = k === c.items.length - 1;
      return { title: lesson.title, env: "nav", kicker: "Week " + n + " · Weekly Check · Question " + (k + 1) + " of " + c.items.length, cardClass: "duo",
        html: "<h1>" + esc(it.q) + "</h1>" + body + '<p class="instr">Answers stay hidden until you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last ? "Submit my answers" : "Next", disabled: !ready, fn: () => { if (last) { t.ckDone = 1; render(); } else { t.ck = k + 1; render(); } } },
        bind: (root) => {
          const set = (v) => { if (!t.ckAns) t.ckAns = []; t.ckAns[k] = v; };
          if (it.type === "one") root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { set(+b.dataset.opt); render(); });
          if (it.type === "num") { const el = root.querySelector("#ckn"); el.oninput = () => { set(el.value.trim()); api.enable(!!el.value.trim()); }; }
          if (it.type === "match") bindMatch(root, it, () => (t.ckAns || [])[k], set);
        } };
    }

    api.afterPreName = function () {
      const s = S();
      if (!s.introSeen) return null;
      if (s.route.v === "pg" && (s.route.i === 1 || s.route.i === 2)) return true;
      return null;
    };
  };
})();
