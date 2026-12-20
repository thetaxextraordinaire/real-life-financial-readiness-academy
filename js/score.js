/* RLRA tryout: answer checking and scoring. Pure functions (node-testable). Never used to show answers before submission. */
(function () {
"use strict";
const R = window.RLRA;

/** Strict number parser for typed answers: "$1,000.50" and "25%" are fine; "180abc", "1.2.3" and "" are not numbers. */
function toNum(s) {
  if (s == null) return null;
  const t = String(s).replace(/[$,\s]/g, "").replace(/%$/, "").replace(/^−/, "-");
  return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? parseFloat(t) : null;
}
/** @param {{type?:string, ans:*}} it @param {*} a */
const isCorrect = (it, a) => it.type === "num" ? toNum(a) === it.ans : a === it.ans;

/** Grade a list of items. @returns {{oks:boolean[], c:number, total:number, pct:number, rub:boolean, pts:?number, reqOk:boolean}} */
function grade(items, ans) {
  const oks = items.map((it, j) => isCorrect(it, ans[j]));
  const c = oks.filter(Boolean).length, total = items.length, rub = items.some((it) => it.pts);
  let pts = 0, reqOk = true;
  items.forEach((it, j) => { if (oks[j]) pts += it.pts || 0; if (it.req && !oks[j]) reqOk = false; });
  return { oks, c, total, pct: total ? Math.round(c / total * 100) : 0, rub, pts: rub ? pts : null, reqOk };
}
/** Knowledge Check: pass at the mastery target (default 80%). */
const quizMet = (g, target) => g.pct >= (target || R.config.masteryTarget);
/** Captain's Challenge: rubric challenges need the pass points AND every required skill; others need the mastery target. */
const challengeMet = (g, sc) => g.rub ? g.pts >= (sc.pass || R.config.masteryTarget) && g.reqOk : g.pct >= R.config.masteryTarget;

/** The 12-question assessment (pre and post). Never shows right or wrong per question. */
function scoreOf(ans) {
  const K = R.key; let total = 0; const lanes = {}; R.lanes.forEach((l) => lanes[l.id] = 0);
  R.questions.forEach((q) => {
    const a = ans[q.id], k = K[q.id]; let ok = false;
    if (a === "unsure" || a == null) ok = false;
    else if (q.type === "num") ok = toNum(a) === k;
    else if (q.type === "one") ok = a === k;
    else if (q.type === "many") ok = Array.isArray(a) && a.length === k.length && k.every((x) => a.includes(x));
    else if (q.type === "order") ok = Array.isArray(a) && a.length === k.length && k.every((x, j) => a[j] === x);
    else if (q.type === "match") ok = a && typeof a === "object" && Object.keys(k).every((id) => a[id] === k[id]);
    if (ok) { total++; lanes[q.lane]++; }
  });
  const band = (R.bands.find((b) => total >= b[0] && total <= b[1]) || R.bands[0])[2];
  return { total, lanes, band };
}
/** Questions per lane, from the question set (2 today). */
const perLane = (id) => R.questions.filter((q) => q.lane === id).length || 1;

R.score = { toNum, isCorrect, grade, quizMet, challengeMet, scoreOf, perLane };
})();
