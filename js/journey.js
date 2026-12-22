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
    function face(who) {
      const key = who === "Design" ? "design" : who === "Legacy" ? "legacy" : "lexi";
      const alt = key === "design" ? "Design the owl" : key === "legacy" ? "Legacy the key" : "LEXI the elephant";
      return '<div class="pic sm"><img src="' + R.art[key] + '" alt="' + alt + '"></div>';
    }
    function bookHtml(book) {
      if (!book) return "";
      return '<div class="book"><b>' + esc(book.label || "From the Book") + "</b><p>“" + esc(book.text) + "”</p><p>" + esc(book.by) + " · Building Wealth and Legacy with AI</p></div>";
    }
    const openPart = (text, id) => { if (R.openPart) R.openPart(text, id); };

    function drops(n) {
      const s = S();
      s.drops = (s.drops || 0) + n;
      const dates = new Set((s.streak && s.streak.dates) || []);
      dates.add(api.today());
      s.streak = { n: dates.size, asOf: api.today(), dates: Array.from(dates) };
      save();
    }
    const INTRO = {
      vertical: "https://srgubknzyucpyxirvyqj.supabase.co/storage/v1/object/public/academy-media/intro/RLR-Academy-Intro-Vertical-1080x1920.mp4",
      wide: "https://srgubknzyucpyxirvyqj.supabase.co/storage/v1/object/public/academy-media/intro/RLR-Academy-Intro-Widescreen-1280x720.mp4",
      captions: "https://srgubknzyucpyxirvyqj.supabase.co/storage/v1/object/public/academy-media/intro/RLR-Academy-Intro-Captions.vtt"
    };
    function portraitPhone() {
      return window.innerWidth < 768 || window.innerHeight > window.innerWidth;
    }
    function videoUrl() {
      const forced = (window.INTRO_VIDEO_URL || "").trim();
      if (forced) return forced;
      return portraitPhone() ? INTRO.vertical : INTRO.wide;
    }
    function weekMedia(n) {
      const base = "https://srgubknzyucpyxirvyqj.supabase.co/storage/v1/object/public/academy-media/weeks/Week" + n;
      return {
        video: portraitPhone() ? base + "-Vertical-1080x1920.mp4" : base + "-Widescreen-1280x720.mp4",
        captions: base + "-Captions.vtt"
      };
    }
    function parseVtt(text) {
      return String(text || "").split(/\n\n+/).map((block) => block.split("\n").filter((line) => line && line !== "WEBVTT" && !/^\d+$/.test(line) && line.indexOf("-->") < 0).join(" ").replace(/<[^>]+>/g, "").trim()).filter(Boolean);
    }
    function loadWeekTranscript(n) {
      R.weekVtt = R.weekVtt || {};
      if (R.weekVtt[n] || R.weekVtt["loading" + n]) return;
      R.weekVtt["loading" + n] = 1;
      fetch(weekMedia(n).captions).then((r) => r.text()).then((text) => {
        R.weekVtt[n] = parseVtt(text);
        delete R.weekVtt["loading" + n];
        if (S().route.v === "lesson" && S().route.n === n) render();
      }).catch(() => { R.weekVtt[n] = ["The transcript could not load. You can still watch the video or continue."]; delete R.weekVtt["loading" + n]; render(); });
    }
    function weekPlayerHtml(n) {
      const media = weekMedia(n);
      const tall = portraitPhone();
      const lines = R.weekVtt && R.weekVtt[n];
      const transcript = T().weekText ? '<div class="transcript">' + (lines ? lines.map((line) => "<p>" + esc(line) + "</p>").join("") : "<p>Loading transcript…</p>") + "</div>" : "";
      return '<div class="vid"><video id="weekVid" class="' + (tall ? "vert" : "wide") + '" crossorigin="anonymous" playsinline controls preload="metadata" src="' + esc(media.video) + '"><track kind="captions" srclang="en" label="English" src="' + esc(media.captions) + '" default></video>' +
        '<div class="vid-controls"><button type="button" id="weekText" aria-expanded="' + (T().weekText ? "true" : "false") + '">Read transcript</button></div>' + transcript + "</div>";
    }
    function bindWeekPlayer(root, n) {
      const text = root.querySelector("#weekText");
      if (!text) return;
      text.onclick = () => { T().weekText = !T().weekText; if (T().weekText) loadWeekTranscript(n); render(); };
    }
    function scriptHtml() {
      return R.introScript.map((row) => "<p><b>" + esc(row.t + " · " + row.h) + "</b><br>" + esc(row.p) + "</p>").join("");
    }
    function playerHtml() {
      const url = videoUrl();
      const i = Math.min(T().cap || 0, R.introScript.length - 1);
      const row = R.introScript[i];
      const pct = Math.round(((T().playAt || 0) / 180) * 100);
      const tall = portraitPhone();
      const media = '<video id="introVid" class="' + (tall ? "vert" : "wide") + '" crossorigin="anonymous" playsinline controls preload="metadata" src="' + esc(url) + '"><track kind="captions" srclang="en" label="English" src="' + esc(INTRO.captions) + '" default></video>';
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
        if (T().playAt) try { vid.currentTime = T().playAt; } catch (e) { /* metadata not ready */ }
        if (T().playing) vid.play().catch(() => {});
      }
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
        return { title, env: "river", kicker: "Opening · Card " + i + " of 4", cardClass: "duo", html: face(c.who) + "<h1>" + esc(c.title) + "</h1>" + say(c.who, esc(c.text)) + '<p class="instr">Tap Continue.</p>',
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

    function stableOrder(key, n) {
      const storeKey = "rlra_ord_" + key;
      let raw = null;
      try { raw = localStorage.getItem(storeKey); } catch (e) { raw = null; }
      let order = raw ? raw.split(",").map(Number) : null;
      if (!order || order.length !== n || order.some((x) => !(x >= 0 && x < n))) {
        order = Array.from({ length: n }, (_, i) => i);
        let seed = 0;
        for (let i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
        for (let i = n - 1; i > 0; i--) { seed = (seed * 1664525 + 1013904223) >>> 0; const j = seed % (i + 1); const t = order[i]; order[i] = order[j]; order[j] = t; }
        try { localStorage.setItem(storeKey, order.join(",")); } catch (e) { /* private mode */ }
      }
      return order;
    }
    function opts(list, picked) {
      const key = list.join("|");
      const order = stableOrder("opt:" + key, list.length);
      return '<div class="opts">' + order.map((i) => '<button type="button" class="opt" data-opt="' + i + '" aria-pressed="' + (picked === i) + '">' + esc(list[i]) + "</button>").join("") + "</div>";
    }
    function matchReady(q, a) {
      if (!a || typeof a !== "object") return false;
      return q.left.every((pair) => a[pair[0]]);
    }
    function matchHtml(q, a, prefix) {
      a = a || {};
      const used = {};
      Object.keys(a).forEach((k) => { used[a[k]] = k; });
      const leftOrder = stableOrder("ml:" + q.q, q.left.length);
      let rightOrder = stableOrder("mr:" + q.q, q.right.length);
      const ansMap = q.ans || (q.id && R.key && R.key[q.id]) || null;
      const straight = leftOrder.every((li, i) => ansMap && q.right[rightOrder[i]] && ansMap[q.left[li][0]] === q.right[rightOrder[i]][0]);
      if (straight && rightOrder.length > 1) rightOrder = rightOrder.slice(1).concat(rightOrder[0]);
      const left = leftOrder.map((j) => { const pair = q.left[j]; return '<button type="button" class="opt" data-ml="' + pair[0] + '" aria-pressed="' + (T().ml === pair[0] || !!a[pair[0]]) + '">' + esc(pair[1]) + (a[pair[0]] ? " · matched" : "") + "</button>"; }).join("");
      const right = rightOrder.map((j) => { const pair = q.right[j]; return '<button type="button" class="opt" data-mr="' + pair[0] + '" aria-pressed="' + !!used[pair[0]] + '">' + esc(pair[1]) + "</button>"; }).join("");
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
      if (q.type === "num") {
        const shown = a == null || a === "unsure" ? "" : a;
        const pct = q.unit === "%";
        const raw = api.toNum(shown);
        const cue = pct && raw != null && raw > 0 && raw < 1 ? '<p class="fb-no">0.3 is not a whole percent. 0.3 × 100 = 30. Enter the whole percent.</p>' : "";
        body = '<label class="f" for="qn">Your answer</label><input class="txt" id="qn" inputmode="decimal" autocomplete="off" value="' + esc(shown) + '">' + (pct ? '<span class="unit">%</span>' : "") + (q.hint ? '<p class="note">' + esc(q.hint) + "</p>" : "") + cue;
        ready = a === "unsure" || !!(a && a !== "");
      }
      else if (q.type === "one") { body = opts(q.opts, a); ready = a != null && a !== ""; }
      else if (q.type === "match") { body = matchHtml(q, a === "unsure" ? {} : a); ready = a === "unsure" || matchReady(q, a); }
      const pillar = (R.pillars.find((p) => p.id === q.lane) || {}).name || "";
      const links = [];
      if (q.type === "num" || q.type === "match") links.push({ label: "I'm not sure yet", fn: () => { set("unsure"); go(nextR); } });
      return { title: r.ph === "pre" ? "Pre-Assessment" : "Post-Assessment", env: "nav", kicker: (r.ph === "pre" ? "Pre-Assessment" : "Post-Assessment") + " · Question " + (r.i + 1) + " of 12 · " + pillar, cardClass: "duo",
        html: "<h1>" + esc(q.q) + "</h1>" + body + (a === "unsure" ? '<p class="note">Marked not sure yet. That is okay for a starting point.</p>' : "") + '<p class="instr">Answer on your own. You can change this before you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last && !r.ret ? "Review my answers" : "Next", disabled: !ready, fn: () => go(nextR) }, links,
        bind: (root) => {
          if (q.type === "num") { const el = root.querySelector("#qn"); el.oninput = () => { set(el.value.trim()); api.enable(!!el.value.trim()); }; }
          if (q.type === "one") root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { set(+b.dataset.opt); render(); });
          if (q.type === "match") bindMatch(root, q, () => P.ans[q.id] === "unsure" ? {} : P.ans[q.id], set);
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
        const pre = S().pre.score, post = S().post.score;
        const cell = (bag, f) => {
          const row = bag[f.id] || {};
          let text = (row.chips || []).join(", ");
          if (f.id === "finance") text = (when === "week8" && pre && post ? pre.total + " of 12 → " + post.total + " of 12" : (pre ? pre.total + " of 12" : "0 of 12"));
          if (row.note) text += (text ? " · " : "") + "“" + row.note + "”";
          return text || "—";
        };
        const rows = R.fiveF.map((f) => "<tr><th>" + esc(f.title) + "</th><td>" + esc(cell(day, f)) + "</td>" + (when === "week8" ? "<td>" + esc(cell(now, f)) + "</td>" : "") + "</tr>").join("");
        const scores = when === "week8" && pre && post ? R.pillars.map((p) => "<tr><th>" + esc(p.name) + "</th><td>" + (pre.lanes[p.id] || 0) + " of 2</td><td>" + (post.lanes[p.id] || 0) + " of 2</td></tr>").join("") : "";
        return { title: "You vs. You", env: "gold", kicker: when === "week8" ? "Day 1 You vs. Week 8 You" : "My You vs. You Blueprint", cardClass: "duo",
          html: face("LEXI") + "<h1>" + (when === "week8" ? "Day 1 You vs. Week 8 You" : "My You vs. You Blueprint") + "</h1>" + bookHtml({ label: "From the Book · Chapter 9", text: "Find the leak. Fix the plan. Build the legacy.", by: "Adriane Mayes" }) + "<table class=\"t\"><tr><th>F</th><th>Day 1</th>" + (when === "week8" ? "<th>Week 8</th>" : "") + "</tr>" + rows + "</table>" +
            (scores ? "<h2>Six topics</h2><table class=\"t\"><tr><th>Topic</th><th>Pre</th><th>Post</th></tr>" + scores + "</table><p><b>" + pre.total + " of 12 → " + post.total + " of 12</b></p>" : "<p>Pre-Assessment: " + (pre ? pre.total + " of 12" : "0 of 12") + "</p>") +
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
        html: face("LEXI") + "<h1>" + esc(f.title) + "</h1><p>" + esc(f.prompt) + "</p>" + (f.id === "finance" && S().pre.score ? "<p><b>Pre-Assessment: " + S().pre.score.total + " of 12</b></p>" : "") + scoreBlock +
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
      if (r.kick || (i === 0 && !r.started && !r.opened)) {
        return { title: "Week " + n + " Kickoff Video", env: "river", kicker: "Week " + n + " Kickoff Video", cardClass: "duo", html: "<h1>Week " + n + " Kickoff Video</h1><p>" + esc(lesson.title) + "</p>" + weekPlayerHtml(n) + '<p class="instr">Watch if you can. You can continue without playing it.</p>',
          main: { label: r.kick ? "Back to the week" : "Continue", fn: () => { if (r.kick) go({ v: "stop", n }); else go({ v: "lesson", n, i: 0, opened: 1 }); } },
          links: r.kick ? [] : [{ label: "Skip to Lesson", fn: () => go({ v: "lesson", n, i: 0, started: 1 }) }],
          bind: (root) => bindWeekPlayer(root, n) };
      }
      if (i === 0 && !r.started) {
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · River chapter", cardClass: "duo", html: face("LEXI") + "<h1>" + esc(lesson.title) + "</h1><p>" + esc(lesson.open) + "</p>" + bookHtml(lesson.book) + say("LEXI", "\"Design and Legacy are telling Adriane Mayes and Enyka Gaines's Grand River story. I will guide the practice.\""),
          main: { label: "Start Week " + n, fn: () => go({ v: "lesson", n, i: 0, started: 1 }) },
          links: [{ label: "Watch / Replay Week " + n + " Kickoff", fn: () => go({ v: "lesson", n, kick: 1 }) }] };
      }
      if (i >= lesson.cards.length) {
        const done = api.practiceDone && api.practiceDone(n);
        return { title: lesson.title, env: "gold", kicker: "Week " + n + " · ~60 min · River Drops", cardClass: "duo", html: "<h1>Week " + n + " lesson is done</h1><p>River Drops: " + (s.drops || 0) + "</p><p>" + (done ? "This week's Practice & Knowledge Check is already done." : "Practice & Knowledge Check comes next. A low score does not lock the next week.") + "</p>" + say("LEXI", "\"I can. I will. I am victorious.\""),
          main: { label: done ? (n === 8 ? "Start the Post-Assessment" : "Back to Home") : "Start Practice & Knowledge Check", gold: true, fn: () => {
            const w = api.weekWrite(n); w.done = true; w.i = lesson.cards.length; save();
            if (api.practiceDone && api.practiceDone(n)) { if (n === 8) go({ v: "fin", i: 0 }); else go({ v: "home" }); }
            else go({ v: "practice", n });
          } } };
      }
      const c = lesson.cards[i];
      const next = () => { const w = api.weekWrite(n); w.i = i + 1; save(); go({ v: "lesson", n, i: i + 1, started: 1 }); };
      if (c.k === "teach" || c.k === "activity") return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Teach", cardClass: "duo", html: face(c.who || "LEXI") + "<h1>" + esc(c.title) + "</h1><p>" + esc(c.body) + "</p>" + say(c.who || "LEXI", "\"" + esc(c.say) + "\""), main: { label: "Continue", fn: next } };
      if (c.k === "try") {
        const picked = T().pick, checked = T().checked;
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Try", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.q) + "</p>" + opts(c.opts, picked) + (checked ? (picked === c.ans ? '<p class="fb-ok">' + esc(c.why) + "</p>" : '<p class="fb-no">Not yet. ' + esc(c.why) + "</p>") : ""),
          main: { label: checked && picked === c.ans ? "Continue" : "Check", disabled: picked == null, fn: () => { if (T().checked && T().pick === c.ans) { drops(2); next(); } else { T().checked = 1; render(); } } },
          bind: (root) => root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { T().pick = +b.dataset.opt; T().checked = 0; render(); }) };
      }
      if (c.k === "doc") return docScreen(lesson, n, c, next);
      if (c.k === "stubread") return stubReadScreen(lesson, n, c, next);
      if (c.k === "stubquiz") return stubQuizScreen(lesson, n, c, next);
      if (c.k === "bookstub") return bookStubScreen(lesson, n, c, next);
      if (c.k === "bookquiz") return bookQuizScreen(lesson, n, c, next);
      if (c.k === "paper") return paperScreen(lesson, n, c, next);
      if (c.k === "bookcalc") return bookScreen(lesson, n, c, next);
      if (c.k === "sim") return simScreen(lesson, n, c, next);
      if (c.k === "calc") {
        const v = T().num, checked = T().checked, ok = api.toNum(v) === c.ans;
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Calculator", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.q) + '</p><label class="f" for="cn">Your answer</label><input class="txt" id="cn" inputmode="decimal" value="' + esc(v || "") + '">' + (checked ? (ok ? '<p class="fb-ok">' + esc(c.work) + "</p>" : '<p class="fb-no">Not yet. Check the math and try again.</p>') : ""),
          main: { label: checked && ok ? "Continue" : "Check", disabled: !v, fn: () => { if (T().checked && api.toNum(T().num) === c.ans) { drops(2); next(); } else { T().checked = 1; render(); } } },
          bind: (root) => { const el = root.querySelector("#cn"); el.oninput = () => { T().num = el.value; T().checked = 0; api.enable(!!el.value.trim()); }; } };
      }
      if (c.k === "sort") return sortScreen(lesson, n, c, next);
      if (c.k === "papers") return papersScreen(lesson, n, c, next);
      if (c.k === "plans") return plansScreen(lesson, n, c, next);
      if (c.k === "match") {
        const a = T().match || {};
        const miss = T().bad ? c.left.filter((p) => a[p[0]] !== c.ans[p[0]]).map((p) => p[1]) : [];
        return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Match", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.q) + "</p>" + matchHtml(c, a) + (miss.length ? '<p class="fb-no">Not a match yet: ' + esc(miss.join(", ")) + ". Undo that pair and try a different meaning.</p>" : ""),
          main: { label: "Check", disabled: !matchReady(c, a), fn: () => {
            const ok = c.left.every((p) => a[p[0]] === c.ans[p[0]]);
            if (ok) { drops(2); next(); } else { T().bad = 1; render(); }
          } },
          bind: (root) => bindMatch(root, c, () => T().match, (v) => { T().match = v; T().bad = 0; }) };
      }
      if (c.k === "check") { if (r.retry) T().ckRetry = T().ckRetry || 0; return checkScreen(lesson, n, c, i); }
      return { title: lesson.title, html: "<p>…</p>", main: { label: "Continue", fn: next } };
    };

    function docScreen(lesson, n, c, next) {
      const t = T();
      if (!t.seen) t.seen = {};
      const lines = c.lines.map((row) => '<button type="button" class="phone-line' + (t.hot === row[0] ? " hot" : "") + (t.seen[row[0]] ? " seen" : "") + '" data-line="' + row[0] + '"><span>' + esc(row[1]) + "</span><b>" + esc(row[2]) + "</b></button>").join("");
      const bands = c.bands ? '<div class="res"><b>Score bands</b><br>Poor under 580 · Fair 580–669 · Good 670–739 · Excellent 740+</div>' : "";
      const full = t.zoom ? '<div class="pay-full"><article class="phone-doc">' + c.lines.map((row) => "<p><b>" + esc(row[1]) + "</b><br>" + esc(row[2]) + "</p>").join("") + "</article></div>" : "";
      const ready = c.lines.every((row) => t.seen[row[0]]);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Simulation", cardClass: "duo",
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
    function hardStubHtml(stub, big) {
      const row = (label, detail, amt) => '<div class="hs-row"><span>' + esc(label) + (detail ? "<small>" + esc(detail) + "</small>" : "") + "</span><b>" + esc(amt) + "</b></div>";
      return '<article class="hard-stub' + (big ? " big" : "") + '"><header><b>' + esc(stub.employer) + "</b><span>Biweekly pay stub · Pretend practice</span><span>Employee: " + esc(stub.employee) + " · " + esc(stub.period) + "</span></header>" +
        "<section><h2>Earnings</h2>" + stub.earn.map((r) => row(r[0], r[1], r[2])).join("") + row("Gross Pay", "", stub.gross) + "</section>" +
        "<section><h2>Taxes and deductions</h2>" + stub.deds.map((r) => row(r[0], "", r[1])).join("") + row("Total Deductions", "", stub.dedTotal) + "</section>" +
        "<section><h2>Summary</h2>" + row("Net Pay", "", stub.net) + "</section>" +
        "<section><h2>Year to date</h2>" + stub.ytd.map((r) => row(r[0], "", r[1])).join("") + "</section></article>";
    }
    function stubReadScreen(lesson, n, c, next) {
      const t = T();
      const full = t.zoom ? '<div class="pay-full">' + hardStubHtml(c.stub, true) + "</div>" : "";
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Weekly Check · Pay Stub", cardClass: "duo",
        html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.scenario) + "</p>" + hardStubHtml(c.stub) +
          '<button type="button" class="phone-zoom" data-zoom="1">' + (t.zoom ? "Hide the full form" : "See the full form") + "</button>" + full + '<p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: "Continue", fn: next },
        bind: (root) => { const z = root.querySelector("[data-zoom]"); if (z) z.onclick = () => { t.zoom = !t.zoom; render(); }; } };
    }
    function stubPanel(html, open) {
      return '<button type="button" class="phone-zoom" data-stub="1">' + (open ? "Hide pay stub" : "View pay stub") + "</button>" + (open ? '<div class="stub-panel">' + html + "</div>" : "");
    }
    function stubQuizScreen(lesson, n, c, next) {
      const t = T();
      const k = t.sq || 0;
      const stubBlock = stubPanel(hardStubHtml(c.stub), t.stubOpen);
      if (t.sqDone) {
        const ans = t.sqAns || [];
        const right = c.items.filter((it, j) => checkItemOk(it, ans[j])).length;
        const notes = c.items.map((it, j) => '<div class="miss"><b>Question ' + (j + 1) + "</b><p>" + esc(it.q) + "</p><p>" + (checkItemOk(it, ans[j]) ? "Correct. " : "Not yet. ") + esc(it.why) + "</p></div>").join("");
        return { title: lesson.title, env: "nav", kicker: "Week " + n + " · ~60 min · Weekly Check · Pay Stub", cardClass: "duo hard-quiz",
          html: "<h1>Pay stub check submitted</h1><p>You got " + right + " of " + c.items.length + ".</p>" + notes,
          main: { label: "Continue", fn: () => { drops(3); next(); } },
          links: [{ label: "Try again", fn: () => { t.sq = 0; t.sqAns = []; t.sqDone = 0; t.ml = ""; render(); } }] };
      }
      const it = c.items[k];
      const a = (t.sqAns || [])[k];
      let body = "", ready = false;
      if (it.type === "one") { body = opts(it.opts, a); ready = a != null; }
      else { body = matchHtml(it, a); ready = matchReady(it, a); }
      const last = k === c.items.length - 1;
      return { title: lesson.title, env: "nav", kicker: "Week " + n + " · ~60 min · Weekly Check · Pay Stub · Question " + (k + 1) + " of " + c.items.length, cardClass: "duo hard-quiz",
        html: "<h1>" + esc(it.q) + "</h1>" + body + stubBlock + '<p class="instr">Answers stay hidden until you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last ? "Submit my answers" : "Next", disabled: !ready, fn: () => { if (last) { t.sqDone = 1; render(); } else { t.sq = k + 1; t.ml = ""; render(); } window.scrollTo(0, 0); } },
        bind: (root) => {
          const set = (v) => { if (!t.sqAns) t.sqAns = []; t.sqAns[k] = v; };
          if (it.type === "one") root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { set(+b.dataset.opt); render(); });
          if (it.type === "match") bindMatch(root, it, () => (t.sqAns || [])[k], set);
          const stubBtn = root.querySelector("[data-stub]");
          if (stubBtn) stubBtn.onclick = () => { t.stubOpen = !t.stubOpen; render(); };
        } };
    }
    function paperScreen(lesson, n, c, next) {
      const t = T();
      const html = R.paperHtml ? R.paperHtml(c.form, t) : "<p>Form practice.</p>";
      const form = R.grand && R.grand.PAPERS && R.grand.PAPERS[c.form];
      const ready = form && form.parts.every((p) => t.seen && t.seen[p[0]]);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · " + c.title, cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>Tap each part. LEXI explains it on this screen.</p>" + html,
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
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Activity", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.prompt) + "</p>" + rows + (t.bad ? '<p class="fb-no">Not yet. “' + esc(t.bad) + "” does not go in that group. Read it again and tap the other button.</p>" : "") + (current ? "<h2>" + esc(current[0]) + '</h2><div class="opts"><button type="button" class="opt" data-sort="helps">Helps</button><button type="button" class="opt" data-sort="hurts">Hurts</button></div>' : '<p class="fb-ok">Every item is sorted.</p>'),
        main: { label: "Continue", disabled: !!current, fn: next },
        bind: (root) => root.querySelectorAll("[data-sort]").forEach((b) => b.onclick = () => {
          if (!current) return;
          if (b.dataset.sort !== current[1]) { t.bad = current[0]; render(); return; }
          t.sort[current[0]] = b.dataset.sort; t.bad = ""; drops(1); render();
        }) };
    }
    function papersScreen(lesson, n, c, next) {
      const t = T();
      if (!t.papers) t.papers = {};
      const rows = c.items.map((name) => '<button type="button" class="opt" data-paper="' + esc(name) + '" aria-pressed="' + !!t.papers[name] + '">' + esc(name) + (t.papers[name] ? " · " + esc(t.papers[name]) : "") + "</button>").join("");
      const ready = c.items.every((name) => t.papers[name]);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Checklist", cardClass: "duo", html: face("Legacy") + "<h1>" + esc(c.title) + "</h1><p>" + esc(c.prompt) + "</p>" + (t.paperPick ? "<p><b>" + esc(t.paperPick) + '</b></p><div class="opts"><button type="button" class="opt" data-know="We know the place">We know the place</button><button type="button" class="opt" data-know="We need to ask">We need to ask</button></div>' : "") + '<div class="opts">' + rows + "</div>",
        main: { label: "Continue", disabled: !ready, fn: next },
        bind: (root) => {
          root.querySelectorAll("[data-paper]").forEach((b) => b.onclick = () => { t.paperPick = b.dataset.paper; render(); });
          root.querySelectorAll("[data-know]").forEach((b) => b.onclick = () => { if (t.paperPick) t.papers[t.paperPick] = b.dataset.know; t.paperPick = ""; render(); });
        } };
    }
    function calcState(id) {
      const t = T();
      if (!t.book || t.book.id !== id) t.book = JSON.parse(JSON.stringify(R.bookCalc.defaults[id]));
      t.book.id = id;
      return t.book;
    }
    function stepRow(label, key, value, step, min, max, prefix) {
      return '<div class="stepper"><span>' + esc(label) + '</span><button type="button" data-step="' + key + '" data-dir="-1" aria-label="Decrease ' + esc(label) + '">−</button><b>' + esc((prefix || "") + value) + '</b><button type="button" data-step="' + key + '" data-dir="1" aria-label="Increase ' + esc(label) + '">+</button><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '" data-range="' + key + '" aria-label="' + esc(label) + '"></div>';
    }
    function bookScreen(lesson, n, c, next) {
      const id = c.id, s = calcState(id), B = R.bookCalc;
      let body = "", result = "";
      if (id === "budget") {
        const r = B.budget(s);
        body = stepRow("Monthly take-home", "pay", s.pay, 50, 200, 4000, "$") +
          '<div class="chips"><button type="button" class="chip" data-split="starter" aria-pressed="' + (s.split !== "saver") + '">Starter 50/30/20</button><button type="button" class="chip" data-split="saver" aria-pressed="' + (s.split === "saver") + '">Heavy Saver 50/20/30</button></div>';
        result = '<div class="bar3" aria-hidden="true"><i style="width:' + r.needsP + '%"></i><i style="width:' + r.wantsP + '%"></i><i style="width:' + r.saveP + '%"></i></div>' +
          "<p>Needs " + r.needsP + "% · <b>" + B.money(r.needs) + "</b></p><p>Wants " + r.wantsP + "% · <b>" + B.money(r.wants) + "</b></p><p>Savings and legacy " + r.saveP + "% · <b>" + B.money(r.save) + "</b></p>";
      } else if (id === "tax") {
        const r = B.tax(s);
        body = stepRow("Hourly rate", "rate", s.rate, 1, 8, 40, "$") + stepRow("Hours this pay period", "hours", s.hours, 1, 1, 80, "") +
          '<div class="chips"><button type="button" class="chip" data-status="Single" aria-pressed="' + (s.status === "Single") + '">Single</button></div>' +
          '<div class="chips">' + [0, 10, 25].map((n) => '<button type="button" class="chip" data-extra="' + n + '" aria-pressed="' + (s.extra === n) + '">Extra withholding $' + n + "</button>").join("") + "</div>";
        result = "<p>Gross pay <b>" + B.money(r.gross) + "</b></p><p>Federal income tax estimate <b>" + B.money(r.federal) + "</b></p><p>Social Security 6.2% <b>" + B.money(r.ss) + "</b></p><p>Medicare 1.45% <b>" + B.money(r.med) + "</b></p><p>Total federal taxes <b>" + B.money(r.total) + "</b></p><p>Net take-home pay <b>" + B.money(r.net) + "</b></p><p class=\"note\">Some states also collect state income tax, which varies by where you live. Here we master the federal forms every American uses. These are practice estimates, not a tax form.</p>";
      } else if (id === "credit") {
        const r = B.credit(s);
        body = stepRow("Credit limit", "limit", s.limit, 50, 100, 2000, "$") + stepRow("Current balance", "balance", s.balance, 10, 0, 2000, "$");
        result = '<p class="badge">' + esc(r.band) + "</p><p>Utilization <b>" + B.pct(r.util) + "</b></p><p>Pay <b>" + B.money(r.to30) + "</b> to reach 30%.</p><p>Pay <b>" + B.money(r.to10) + "</b> to reach 10%.</p>";
      } else if (id === "heirs") {
        const r = B.heirs(s);
        body = stepRow("Family asset total", "total", s.total, 1000, 1000, 100000, "$") + s.rows.map((row, i) => stepRow(row.name, "pct" + i, row.pct, 5, 0, 100, "") + "%").join("");
        result = r.rows.map((row) => "<p>" + esc(row.name) + " · " + row.pct + "% · <b>" + B.money(row.dollars) + "</b></p>").join("") +
          (r.ok ? '<p class="fb-ok">Allocated 100%. The shares add up.</p>' : '<p class="fb-no">Allocated ' + r.sum + "%. The shares need to add up to 100%.</p>") +
          "<p>Keep beneficiary names updated when life changes, so the right person is named.</p>";
      } else if (id === "life") {
        const r = B.life(s);
        body = stepRow("Yearly income to replace", "income", s.income, 1000, 10000, 80000, "$") + stepRow("Years of protection", "years", s.years, 1, 1, 20, "") + stepRow("Debts and final costs", "debts", s.debts, 500, 0, 40000, "$") + stepRow("Existing savings", "savings", s.savings, 500, 0, 40000, "$");
        result = "<p>Recommended protection target <b>" + B.money(r.target) + "</b></p><p>" + B.money(s.income) + " × " + s.years + " years, plus " + B.money(s.debts) + ", minus " + B.money(s.savings) + ".</p><p class=\"note\">This is an educational estimate. It is not a sales offer.</p>";
      } else if (id === "time") {
        const r = B.time(s);
        body = stepRow("Tasks each week", "tasks", s.tasks, 1, 1, 20, "") + stepRow("Minutes without AI", "without", s.without, 5, 5, 90, "") + stepRow("Minutes with a clear prompt", "withAi", s.withAi, 5, 5, 90, "");
        result = "<p>Hours saved each week <b>" + (Math.round(r.week * 10) / 10) + "</b></p><p>Hours saved each month <b>" + (Math.round(r.month * 10) / 10) + "</b></p><p>Hours saved each year <b>" + (Math.round(r.year * 10) / 10) + "</b></p><p>You can put those hours into studying, family, or a new skill.</p>";
      } else if (id === "profit") {
        const r = B.profit(s);
        body = "<h2>Profit and loss</h2>" + stepRow("Units or jobs", "units", s.units, 1, 1, 100, "") + stepRow("Price", "price", s.price, 1, 1, 100, "$") + stepRow("Supplies and costs", "costs", s.costs, 10, 0, 2000, "$") +
          "<h2>Debt-to-income check</h2>" + stepRow("Monthly debt payments", "debt", s.debt, 10, 0, 2000, "$") + stepRow("Monthly gross income", "income", s.income, 50, 100, 5000, "$");
        result = "<p>Revenue <b>" + B.money(r.revenue) + "</b></p><p>Expenses <b>" + B.money(s.costs) + "</b></p><p>Net profit <b>" + B.money(r.net) + "</b></p><p>Profit margin <b>" + B.pct(r.margin) + "</b></p><p>Debt-to-income <b>" + B.pct(r.dti) + "</b></p><p class=\"badge\">" + esc(r.band) + "</p>";
      } else {
        const r = B.goal(s);
        body = '<div class="chips">' + [["Emergency Fund", 1000], ["First Car", 5000], ["College or Trade Fund", 3000]].map((p) => '<button type="button" class="chip" data-goal="' + p[1] + '" aria-pressed="' + (s.goal === p[1]) + '">' + p[0] + " $" + p[1].toLocaleString("en-US") + "</button>").join("") + "</div>" +
          stepRow("Goal amount", "goal", s.goal, 50, 100, 10000, "$") + stepRow("Starting savings", "start", s.start, 10, 0, 5000, "$") + stepRow("Monthly contribution", "monthly", s.monthly, 5, 5, 500, "$");
        result = "<p>Months to goal <b>" + r.months + "</b></p><p>Target month <b>" + esc(r.label) + "</b></p><p>If you save $25 more each month, the goal takes <b>" + r.faster + "</b> months.</p>";
      }
      const used = !!(T().bookUsed && T().bookUsed[id]);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · " + c.title, cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.prompt || c.why) + "</p>" + body + '<div class="res" id="bookOut">' + result + "</div><p class=\"instr\">Change one number. The result has to move before you continue.</p>",
        main: { label: "Continue", disabled: !used, fn: () => { drops(2); next(); } },
        bind: (root) => {
          const bump = (key, dir) => {
            if (key.indexOf("pct") === 0) { const i = +key.slice(3); s.rows[i].pct = Math.max(0, Math.min(100, s.rows[i].pct + dir * 5)); }
            else {
              const step = key === "pay" ? 50 : key === "limit" ? 50 : key === "balance" ? 10 : key === "total" || key === "income" && id === "life" ? 1000 : key === "goal" ? 50 : 1;
              const add = (key === "debts" || key === "savings") ? 500 : (key === "costs" || key === "debt" || key === "start") ? 10 : (key === "monthly" || key === "without" || key === "withAi") ? 5 : (key === "income" ? 50 : step);
              s[key] = Math.max(0, (Number(s[key]) || 0) + dir * add);
            }
            render();
          };
          root.querySelectorAll("[data-step]").forEach((b) => b.onclick = () => { if (!T().bookUsed) T().bookUsed = {}; T().bookUsed[id] = 1; bump(b.dataset.step, +b.dataset.dir); });
          root.querySelectorAll("[data-range]").forEach((el) => el.oninput = () => {
            const key = el.dataset.range;
            if (key.indexOf("pct") === 0) s.rows[+key.slice(3)].pct = +el.value;
            else s[key] = +el.value;
            if (!T().bookUsed) T().bookUsed = {};
            T().bookUsed[id] = 1;
            render();
          });
          const useCalc = () => { if (!T().bookUsed) T().bookUsed = {}; T().bookUsed[id] = 1; };
          root.querySelectorAll("[data-split]").forEach((b) => b.onclick = () => { s.split = b.dataset.split; useCalc(); render(); });
          root.querySelectorAll("[data-extra]").forEach((b) => b.onclick = () => { s.extra = +b.dataset.extra; useCalc(); render(); });
          root.querySelectorAll("[data-goal]").forEach((b) => b.onclick = () => { s.goal = +b.dataset.goal; useCalc(); render(); });
        } };
    }
    function plansScreen(lesson, n, c, next) {
      const t = T();
      const rows = c.plans.map((p) => {
        const year = p.months ? p.month * p.months : p.month * 12;
        const detail = p.months ? p.month + " × " + p.months + " months = $" + year : "$" + p.month + " a month · $" + year + " a year · deductible $" + p.ded;
        return '<button type="button" class="opt" data-plan="' + p.id + '" aria-pressed="' + (t.plan === p.id) + '"><b>' + esc(p.name) + "</b><br>" + esc(detail) + (p.note ? "<br>" + esc(p.note) : "") + "</button>";
      }).join("");
      const checked = t.planChecked;
      const ok = t.plan === c.ans;
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Compare", cardClass: "duo", html: "<h1>" + esc(c.title) + "</h1>" + (c.repair ? "<p>Pretend repair: $" + c.repair + ".</p>" : "") + '<div class="opts">' + rows + "</div><p>" + esc(c.ask) + "</p>" + (checked ? (ok ? '<p class="fb-ok">' + esc(c.why) + "</p>" : '<p class="fb-no">Not yet. ' + esc(c.why) + "</p>") : ""),
        main: { label: checked && ok ? "Continue" : "Check", disabled: !t.plan, fn: () => { if (t.planChecked && t.plan === c.ans) { drops(2); next(); } else { t.planChecked = 1; render(); } } },
        bind: (root) => root.querySelectorAll("[data-plan]").forEach((b) => b.onclick = () => { t.plan = b.dataset.plan; t.planChecked = 0; render(); }) };
    }
    const WEEK_SIMS = {
      1: { fields: [["checks", "Paychecks", 1, 12, 1, 4, ""], ["save", "Save each check", 0, 80, 5, 20, "$"]], line: (s) => s.checks + " paychecks × $" + s.save + " = $" + (s.checks * s.save) + " saved. Each check still has $" + Math.max(0, 876.92 - s.save).toFixed(2) + " left from the $876.92 take-home." },
      2: { fields: [["gross", "Gross pay", 120, 480, 20, 240, "$"], ["hold", "Held back", 0, 120, 6, 36, "$"]], line: (s) => { const hold = Math.min(s.hold, s.gross); return "Gross $" + s.gross + " − held back $" + hold + " = take-home $" + (s.gross - hold) + "."; } },
      3: { fields: [["bal", "Balance", 0, 500, 25, 150, "$"], ["limit", "Limit", 50, 1000, 50, 200, "$"]], line: (s) => { const pct = s.limit ? Math.round(s.bal / s.limit * 100) : 0; return "$" + s.bal + " used of $" + s.limit + " is " + pct + "% utilization."; } },
      4: { fields: [["one", "First share", 0, 100, 10, 50, "%"], ["two", "Second share", 0, 100, 10, 30, "%"]], line: (s) => { const third = 100 - s.one - s.two; const ok = third >= 0; return ok ? "First $" + (1200 * s.one / 100) + ". Second $" + (1200 * s.two / 100) + ". Third share " + third + "% = $" + (1200 * third / 100) + "." : "Those two shares add to more than 100%. Lower one share."; } },
      5: { fields: [["month", "Monthly premium", 4, 30, 2, 12, "$"], ["ded", "Deductible", 0, 400, 25, 100, "$"]], line: (s) => "A year of premiums is $" + (s.month * 12) + ". With one $400 repair, this plan costs $" + (s.month * 12 + s.ded) + " if the plan covers the rest after the deductible." },
      6: { fields: [["mins", "Minutes saved", 5, 60, 5, 15, ""], ["tasks", "Tasks", 1, 20, 1, 4, ""]], line: (s) => s.mins + " minutes × " + s.tasks + " tasks = " + (s.mins * s.tasks) + " minutes saved." },
      7: { fields: [["sold", "Prints sold", 0, 40, 1, 20, ""], ["price", "Price", 4, 16, 1, 8, "$"]], line: (s) => { const rev = s.sold * s.price; return s.sold + " prints × $" + s.price + " = revenue $" + rev + ". Costs stay $70, so profit is $" + (rev - 70) + "."; } },
      8: { fields: [["monthly", "Save each month", 20, 200, 10, 60, "$"]], line: (s) => { const left = 720; const months = Math.ceil(left / s.monthly); return "$900 goal − $180 saved = $720 still needed. $" + s.monthly + " a month takes " + months + " months."; } }
    };
    function simState(n) {
      const spec = WEEK_SIMS[n], t = T();
      if (!t.sim || t.sim.n !== n) {
        const vals = { n: n, touched: 0 };
        spec.fields.forEach((f) => { vals[f[0]] = f[5]; });
        t.sim = vals;
      }
      return t.sim;
    }
    function simHtml(n, c) {
      const spec = WEEK_SIMS[n], s = simState(n);
      const rows = spec.fields.map((f) => '<div class="stepper"><span>' + esc(f[1]) + '</span><button type="button" data-wsim="' + f[0] + '" data-step="-1" aria-label="Less ' + esc(f[1]) + '">−</button><b>' + (f[6] === "$" ? "$" : "") + s[f[0]] + (f[6] === "%" ? "%" : "") + '</b><button type="button" data-wsim="' + f[0] + '" data-step="1" aria-label="More ' + esc(f[1]) + '">+</button><input type="range" min="' + f[2] + '" max="' + f[3] + '" step="' + f[4] + '" value="' + s[f[0]] + '" data-wrange="' + f[0] + '" aria-label="' + esc(f[1]) + '"></div>').join("");
      return "<h1>" + esc(c.title) + "</h1><p>" + esc(c.why) + "</p>" + rows + '<div class="res" id="simOut">' + esc(spec.line(s)) + "</div><p class=\"instr\">Change at least one number, then continue.</p>";
    }
    function bindSim(root, n) {
      const spec = WEEK_SIMS[n];
      root.querySelectorAll("[data-wsim]").forEach((b) => b.onclick = () => {
        const s = simState(n), f = spec.fields.find((row) => row[0] === b.dataset.wsim);
        s[f[0]] = Math.max(f[2], Math.min(f[3], s[f[0]] + (+b.dataset.step) * f[4]));
        s.touched = 1;
        render();
      });
      root.querySelectorAll("[data-wrange]").forEach((el) => el.oninput = () => {
        const s = simState(n);
        s[el.dataset.wrange] = +el.value;
        s.touched = 1;
        render();
      });
    }
    function simScreen(lesson, n, c, next) {
      const s = simState(n);
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Simulation", cardClass: "duo", html: simHtml(n, c),
        main: { label: "Continue", disabled: !s.touched, fn: () => { drops(2); next(); } },
        bind: (root) => bindSim(root, n) };
    }
    SCREENS.sim = (r) => {
      const n = r && r.n;
      if (!n) {
        const rows = [1, 2, 3, 4, 5, 6, 7, 8].map((w) => {
          const open = api.weekOpen(w);
          const card = R.lessons[w].cards.find((c) => c.k === "sim");
          return '<button type="button" class="learn" data-simweek="' + w + '"' + (open ? "" : " disabled") + "><b>Week " + w + " Simulation</b><span>" + esc(card ? card.title : "Simulation") + (open ? "" : " · Locked") + "</span></button>";
        }).join("");
        return { title: "Simulator", env: "river", kicker: "Toolkit", html: "<h1>Week simulations</h1><p>Each week has its own simulation inside the lesson. Replay one here.</p>" + rows,
          main: { label: "Back to Toolkit", fn: () => go({ v: "toolkit" }) },
          bind: (root) => root.querySelectorAll("[data-simweek]").forEach((b) => b.onclick = () => { if (!b.disabled) go({ v: "sim", n: +b.dataset.simweek }); }) };
      }
      if (!api.weekOpen(n)) return { title: "Simulation", env: "river", kicker: "Locked", html: "<h1>This simulation is still locked</h1><p>Finish the week before it, including that week's Practice & Knowledge Check.</p>", main: { label: "Back to Toolkit", fn: () => go({ v: "sim" }) } };
      const card = R.lessons[n].cards.find((c) => c.k === "sim") || { title: "Week " + n + " Simulation", why: "Change one number and watch the result." };
      simState(n).touched = 1;
      return { title: "Week " + n + " Simulation", env: "river", kicker: "Week " + n + " · ~60 min · Simulation", cardClass: "duo", html: simHtml(n, card),
        main: { label: "Back to simulations", fn: () => go({ v: "sim" }) },
        bind: (root) => bindSim(root, n) };
    };
    function bookStubHtml(stub, big, hideRate) {
      const earn = stub.earn.map((r) => {
        const detail = hideRate && r[0] === "Overtime" ? "4 hrs" : r[1];
        return '<div class="bs-row"><span>' + esc(r[0]) + "<small>" + esc(detail) + "</small></span><b>" + esc(r[2]) + "</b></div>";
      }).join("");
      const deds = stub.deds.map((r) => '<div class="bs-row"><span>' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></div>").join("");
      const ytd = stub.ytd.map((r) => '<div class="bs-row"><span>' + esc(r[0]) + "</span><b>" + esc(r[1]) + "</b></div>").join("");
      return '<article class="book-stub' + (big ? " big" : "") + '"><header><b>' + esc(stub.employer) + '</b><span>Sample for learning · Weekly pay</span><span>' + esc(stub.employee) + " · " + esc(stub.period) + '</span></header><div class="bs-grid"><section><h2>This week</h2>' + earn + '<div class="bs-row total"><span>Gross pay</span><b>' + esc(stub.gross) + "</b></div></section><section><h2>Taken out</h2>" + deds + '<div class="bs-row total"><span>Total deductions</span><b>' + esc(stub.dedTotal) + '</b></div><div class="bs-row total"><span>Net pay</span><b>' + esc(stub.net) + "</b></div></section></div><section><h2>Year to date</h2>" + ytd + "</section></article>";
    }
    function bookStubScreen(lesson, n, c, next) {
      const t = T();
      const hide = !S().riverfrontDone;
      const full = t.zoom ? '<div class="pay-full">' + bookStubHtml(c.stub, true, hide) + "</div>" : "";
      return { title: lesson.title, env: "river", kicker: "Week " + n + " · ~60 min · Sample stub", cardClass: "duo",
        html: "<h1>" + esc(c.title) + "</h1><p>" + esc(c.scenario) + "</p>" + bookStubHtml(c.stub, false, hide) +
          '<button type="button" class="phone-zoom" data-zoom="1">' + (t.zoom ? "Hide the full form" : "See the full form") + "</button>" + full,
        main: { label: "Continue", fn: next },
        bind: (root) => { const z = root.querySelector("[data-zoom]"); if (z) z.onclick = () => { t.zoom = !t.zoom; render(); }; } };
    }
    function fillHtml(it, a) {
      if (it.type === "bank") { const order = stableOrder("bank:" + it.q, it.bank.length); return '<div class="opts">' + order.map((i) => { const w = it.bank[i]; return '<button type="button" class="opt" data-bank="' + esc(w) + '" aria-pressed="' + (a === w) + '">' + esc(w) + "</button>"; }).join("") + "</div>"; }
      return '<label class="f" for="filln">Your answer</label><input class="txt" id="filln" inputmode="decimal" value="' + esc(a || "") + '">';
    }
    function itemReady(it, a) {
      if (it.type === "one" || it.type === "bank") return a != null && a !== "";
      if (it.type === "fill" || it.type === "num") return !!String(a || "").trim();
      if (it.type === "match") return matchReady(it, a);
      return false;
    }
    function itemBody(it, a) {
      if (it.type === "one") return opts(it.opts, a);
      if (it.type === "fill" || it.type === "bank" || it.type === "num") return fillHtml(it, a);
      return matchHtml(it, a);
    }
    function bindItem(root, it, set) {
      if (it.type === "one") root.querySelectorAll("[data-opt]").forEach((b) => b.onclick = () => { set(+b.dataset.opt); render(); });
      if (it.type === "bank") root.querySelectorAll("[data-bank]").forEach((b) => b.onclick = () => { set(b.dataset.bank); render(); });
      if (it.type === "fill" || it.type === "num") { const el = root.querySelector("#filln"); if (el) el.oninput = () => { set(el.value.trim()); api.enable(!!el.value.trim()); }; }
      if (it.type === "match") bindMatch(root, it, () => (T().hold), (v) => set(v));
    }
    function bookQuizScreen(lesson, n, c, next) {
      const t = T();
      const k = t.bq || 0;
      const hide = c.hideRate && !t.bqDone && !S().riverfrontDone;
      const stubBlock = stubPanel(bookStubHtml(c.stub, false, hide), t.stubOpen);
      if (t.bqDone) {
        const ans = t.bqAns || [];
        const right = c.items.filter((it, j) => checkItemOk(it, ans[j])).length;
        const notes = c.items.map((it, j) => '<div class="miss"><b>Question ' + (j + 1) + "</b><p>" + esc(it.q) + "</p><p>" + (checkItemOk(it, ans[j]) ? "Correct. " : "Not yet. ") + esc(it.why) + "</p></div>").join("");
        return { title: lesson.title, env: "nav", kicker: "Week " + n + " · ~60 min · Weekly Check · Sample stub", cardClass: "duo hard-quiz",
          html: "<h1>Sample stub questions submitted</h1><p>You got " + right + " of " + c.items.length + ".</p>" + bookStubHtml(c.stub, false, false) + notes,
          main: { label: "Continue", fn: () => { S().riverfrontDone = true; save(); drops(3); next(); } },
          links: [{ label: "Review missed questions", fn: () => { t.bqReview = 1; render(); } }, { label: "Try again", fn: () => { t.bq = 0; t.bqAns = []; t.bqDone = 0; t.bqReview = 0; t.ml = ""; render(); } }] };
      }
      const it = c.items[k];
      const a = (t.bqAns || [])[k];
      t.hold = a;
      const last = k === c.items.length - 1;
      return { title: lesson.title, env: "nav", kicker: "Week " + n + " · ~60 min · Weekly Check · Sample stub · Question " + (k + 1) + " of " + c.items.length, cardClass: "duo hard-quiz",
        html: "<h1>" + esc(it.q) + "</h1>" + itemBody(it, a) + stubBlock + '<p class="instr">Answers stay hidden until you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last ? "Submit my answers" : "Next", disabled: !itemReady(it, a), fn: () => { if (last) { t.bqDone = 1; S().riverfrontDone = true; save(); render(); } else { t.bq = k + 1; t.ml = ""; render(); } window.scrollTo(0, 0); } },
        bind: (root) => {
          bindItem(root, it, (v) => { if (!t.bqAns) t.bqAns = []; t.bqAns[k] = v; t.hold = v; });
          const stubBtn = root.querySelector("[data-stub]");
          if (stubBtn) stubBtn.onclick = () => { t.stubOpen = !t.stubOpen; render(); };
        } };
    }
    function practiceItems(n) {
      const pack = R.practice[n];
      return pack.practice.concat(pack.check);
    }
    function practiceScreen(r) {
      const n = r.n || 1;
      if (!api.weekOpen(n) && !(S().unlockAll)) return { title: "Practice", env: "river", kicker: "Locked", html: "<h1>This week is still locked</h1><p>Finish the week before it.</p>", main: { label: "Back to Home", fn: () => go({ v: "home" }) } };
      if (!api.weekWrite(n).done && !S().unlockAll) return { title: "Practice", env: "river", kicker: "Week " + n, html: "<h1>Finish the lesson first</h1><p>The Practice & Knowledge Check opens after the calculator.</p>", main: { label: "Open the lesson", fn: () => go({ v: "lesson", n, i: api.weekWrite(n).i || 0, started: 1 }) } };
      const items = practiceItems(n);
      const t = T();
      const sig = items.map((it) => it.q).join("|");
      const saved = S().practice[n] && S().practice[n].progress;
      if (!t.practiceReady) {
        t.practiceReady = 1;
        if (saved && saved.sig === sig && !S().practice[n].done) {
          t.pq = saved.pq || 0; t.kAns = saved.kAns || []; t.pPick = saved.pPick; t.pChecked = saved.pChecked || 0;
        } else if (saved && saved.sig !== sig) {
          S().practice[n].progress = null; save();
        }
      }
      const keep = () => {
        if (!S().practice[n]) S().practice[n] = {};
        if (!S().practice[n].done) S().practice[n].progress = { sig, pq: t.pq || 0, kAns: t.kAns || [], pPick: t.pPick, pChecked: t.pChecked || 0 };
        save();
      };
      const finish = () => {
        const ans = t.kAns || [];
        const right = items.slice(5).filter((it, j) => checkItemOk(it, ans[j])).length;
        S().practice[n] = { done: true, right, total: 5, date: api.today() };
        const dates = new Set((S().streak && S().streak.dates) || []);
        dates.add(api.today());
        S().streak = { n: dates.size, asOf: api.today(), dates: Array.from(dates) };
        save();
      };
      if (t.pDone) {
        const ans = t.kAns || [];
        const checks = items.slice(5);
        const right = checks.filter((it, j) => checkItemOk(it, ans[j])).length;
        const missed = checks.map((it, j) => checkItemOk(it, ans[j]) ? "" : '<div class="miss"><b>Question ' + (j + 6) + "</b><p>" + esc(it.q) + "</p><p>" + esc(it.why) + "</p></div>").join("");
        return { title: "Practice & Knowledge Check", env: "nav", kicker: "Week " + n + " · Knowledge Check", cardClass: "duo",
          html: "<h1>Knowledge Check submitted</h1><p>You got " + right + " of 5. A low score does not lock the next week.</p>" + (t.pReview ? missed || "<p>No missed questions.</p>" : "<p>Review missed questions to see the explanations.</p>"),
          main: { label: n === 8 ? "Start the Post-Assessment" : "Continue", fn: () => { finish(); drops(4); if (n === 8) go({ v: "fin", i: 0 }); else go({ v: "home" }); } },
          links: [{ label: "Review missed questions", fn: () => { t.pReview = 1; render(); } }] };
      }
      const k = t.pq || 0;
      const it = items[k];
      const practice = k < 5;
      if (practice) {
        const a = t.pPick;
        const checked = t.pChecked;
        const ok = checkItemOk(it, a);
        return { title: "Practice & Knowledge Check", env: "river", kicker: "Week " + n + " · Practice · Question " + (k + 1) + " of 5", cardClass: "duo",
          html: "<h1>" + esc(it.q) + "</h1>" + itemBody(it, a) + (checked ? (ok ? '<p class="fb-ok">Right. ' + esc(it.why) + "</p>" : '<p class="fb-no">Not yet. ' + esc(it.why) + "</p>") : ""),
          main: { label: checked && ok ? "Continue" : "Check", disabled: !itemReady(it, a), fn: () => {
            if (t.pChecked && checkItemOk(it, t.pPick)) { t.pq = k + 1; t.pPick = null; t.pChecked = 0; t.ml = ""; keep(); render(); window.scrollTo(0, 0); }
            else { t.pChecked = 1; keep(); render(); }
          } },
          bind: (root) => { t.hold = t.pPick; bindItem(root, it, (v) => { t.pPick = v; t.pChecked = 0; t.hold = v; keep(); }); } };
      }
      const ck = k - 5;
      const a = (t.kAns || [])[ck];
      t.hold = a;
      const last = ck === 4;
      return { title: "Practice & Knowledge Check", env: "nav", kicker: "Week " + n + " · Knowledge Check · Question " + (ck + 1) + " of 5", cardClass: "duo",
        html: "<h1>" + esc(it.q) + "</h1>" + itemBody(it, a) + '<p class="instr">Answers stay hidden until you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last ? "Submit my answers" : "Next", disabled: !itemReady(it, a), fn: () => { if (last) { t.pDone = 1; keep(); render(); } else { t.pq = k + 1; t.ml = ""; keep(); render(); } window.scrollTo(0, 0); } },
        bind: (root) => bindItem(root, it, (v) => { if (!t.kAns) t.kAns = []; t.kAns[ck] = v; t.hold = v; keep(); }) };
    }
    SCREENS.practice = practiceScreen;
    function checkItemOk(it, a) {
      if (it.type === "num" || it.type === "fill") return api.toNum(a) === it.ans;
      if (it.type === "one" || it.type === "bank") return a === it.ans;
      if (it.type === "match") return it.left.every((p) => a && a[p[0]] === it.ans[p[0]]);
      return false;
    }
    function checkIndex(n) { return lessonOf(n).cards.findIndex((card) => card.k === "check"); }
    function keepBestCheck(n, pct, right, total) {
      const key = "lesson" + n;
      const prev = S().kcheck[key];
      const bestPct = prev && typeof prev.pct === "number" ? Math.max(prev.pct, pct) : pct;
      const bestRight = prev && prev.pct > pct ? prev.right : right;
      S().kcheck[key] = { pct: bestPct, met: bestPct >= 80, right: bestRight == null ? right : bestRight, total, last: pct, submitted: true };
      save();
      return S().kcheck[key];
    }
    function checkScreen(lesson, n, c, i) {
      const t = T();
      const k = t.ck || 0;
      const saved = S().kcheck["lesson" + n];
      const weekDone = !!(api.weekWrite(n) && api.weekWrite(n).done);
      if (!t.ckDone && !t.ckRetry && saved && typeof saved.pct === "number" && !weekDone && (api.weekWrite(n).i || 0) === i) {
        t.ckDone = 1;
        t.ckRight = saved.right;
        t.ckPct = saved.pct;
      }
      if (t.ckDone) {
        const ans = t.ckAns || [];
        const right = t.ckRight != null ? t.ckRight : c.items.filter((it, j) => checkItemOk(it, ans[j])).length;
        const pct = t.ckPct != null ? t.ckPct : Math.round(right / c.items.length * 100);
        const best = keepBestCheck(n, pct, right, c.items.length);
        const low = best.pct < 80;
        const note = low
          ? "You can keep going. Come back later to raise this score for the certificate."
          : "This score is saved. You can keep going.";
        return { title: lesson.title, env: "nav", kicker: "Week " + n + " · ~60 min · Weekly Check", cardClass: "duo",
          html: "<h1>Check submitted</h1><p>You got " + right + " of " + c.items.length + ".</p><p>Best score: " + best.pct + "%.</p><p>" + note + "</p><p class=\"note\">Answers stay hidden.</p>",
          main: { label: "Continue", fn: () => {
            drops(5);
            t.ck = 0; t.ckAns = []; t.ckDone = 0; t.ckRetry = 0; t.ckRight = null; t.ckPct = null;
            if (weekDone || (S().route && S().route.retry)) { save(); go({ v: "stop", n }); return; }
            const w = api.weekWrite(n); w.i = i + 1; save(); go({ v: "lesson", n, i: i + 1, started: 1 });
          } },
          links: [{ label: "Try again", fn: () => { t.ck = 0; t.ckAns = []; t.ckDone = 0; t.ckRetry = 1; t.ckRight = null; t.ckPct = null; render(); } }] };
      }
      const it = c.items[k];
      const a = (t.ckAns || [])[k];
      let body = "", ready = false;
      if (it.type === "one") { body = opts(it.opts, a); ready = a != null; }
      else if (it.type === "num") { body = '<label class="f" for="ckn">Your answer</label><input class="txt" id="ckn" inputmode="decimal" value="' + esc(a || "") + '">'; ready = !!a; }
      else { body = matchHtml(it, a); ready = matchReady(it, a); }
      const last = k === c.items.length - 1;
      return { title: lesson.title, env: "nav", kicker: "Week " + n + " · ~60 min · Weekly Check · Question " + (k + 1) + " of " + c.items.length, cardClass: "duo",
        html: "<h1>" + esc(it.q) + "</h1>" + body + '<p class="instr">Answers stay hidden until you submit.</p><p class="note">' + esc(R.lexi.quiet) + "</p>",
        main: { label: last ? "Submit my answers" : "Next", disabled: !ready, fn: () => {
          if (last) {
            const ans = t.ckAns || [];
            const right = c.items.filter((it, j) => checkItemOk(it, ans[j])).length;
            const pct = Math.round(right / c.items.length * 100);
            t.ckRight = right; t.ckPct = pct; t.ckDone = 1;
            keepBestCheck(n, pct, right, c.items.length);
            render();
          } else { t.ck = k + 1; render(); }
        } },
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
