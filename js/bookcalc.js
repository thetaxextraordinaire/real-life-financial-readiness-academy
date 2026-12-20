/* Named book calculators. Deterministic practice math only. No prices. */
(function () {
  "use strict";
  const R = window.RLRA;
  const money = (n) => "$" + (Math.round(n * 100) / 100).toFixed(2);
  const pct = (n) => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, "") + "%";

  function budget(s) {
    const pay = s.pay;
    const needsP = s.split === "saver" ? 50 : 50;
    const wantsP = s.split === "saver" ? 20 : 30;
    const saveP = s.split === "saver" ? 30 : 20;
    return { needs: pay * needsP / 100, wants: pay * wantsP / 100, save: pay * saveP / 100, needsP, wantsP, saveP };
  }
  function tax(s) {
    const gross = s.rate * s.hours;
    const federal = Math.round(gross * 0.10 * 100) / 100 + s.extra;
    const ss = Math.round(gross * 0.062 * 100) / 100;
    const med = Math.round(gross * 0.0145 * 100) / 100;
    const state = Math.round(gross * 0.0425 * 100) / 100;
    const total = Math.round((federal + ss + med + state) * 100) / 100;
    return { gross, federal, ss, med, state, total, net: Math.round((gross - total) * 100) / 100 };
  }
  function credit(s) {
    const util = s.limit ? (s.balance / s.limit) * 100 : 0;
    const band = util < 10 ? "Under 10% — Gold Standard" : util <= 30 ? "10–30% — Healthy" : "Over 30% — Watch Out / Hurts Score";
    return { util, band, to30: Math.max(0, s.balance - s.limit * 0.30), to10: Math.max(0, s.balance - s.limit * 0.10) };
  }
  function heirs(s) {
    const rows = s.rows.map((r) => ({ name: r.name, pct: r.pct, dollars: s.total * r.pct / 100 }));
    const sum = s.rows.reduce((a, r) => a + r.pct, 0);
    return { rows, sum, ok: sum === 100 };
  }
  function life(s) {
    const target = s.income * s.years + s.debts - s.savings;
    return { target: Math.max(0, target) };
  }
  function time(s) {
    const savedMin = s.tasks * Math.max(0, s.without - s.withAi);
    const week = savedMin / 60;
    return { week, month: week * 4, year: week * 52 };
  }
  function profit(s) {
    const revenue = s.units * s.price;
    const net = revenue - s.costs;
    const margin = revenue ? (net / revenue) * 100 : 0;
    const dti = s.income ? (s.debt / s.income) * 100 : 0;
    const band = dti < 36 ? "Under 36% — Healthy" : dti <= 43 ? "36–43% — Tight" : "Over 43% — High Risk";
    return { revenue, net, margin, dti, band };
  }
  function goal(s) {
    const left = Math.max(0, s.goal - s.start);
    const months = s.monthly > 0 ? Math.ceil(left / s.monthly) : 0;
    const faster = (s.monthly + 25) > 0 ? Math.ceil(left / (s.monthly + 25)) : 0;
    const d = new Date();
    d.setMonth(d.getMonth() + months);
    const label = d.toLocaleString("en-US", { month: "long", year: "numeric" });
    return { months, faster, label, left };
  }

  const defaults = {
    budget: { pay: 1200, split: "starter" },
    tax: { rate: 15, hours: 40, status: "Single", extra: 0 },
    credit: { limit: 500, balance: 120 },
    heirs: { total: 50000, rows: [{ name: "Person A", pct: 40 }, { name: "Person B", pct: 40 }, { name: "Family Fund", pct: 20 }] },
    life: { income: 45000, years: 10, debts: 15000, savings: 5000 },
    time: { tasks: 5, without: 30, withAi: 10 },
    profit: { units: 20, price: 25, costs: 150, debt: 250, income: 1500 },
    goal: { goal: 1000, start: 150, monthly: 100, pick: "Emergency Fund" }
  };

  R.bookCalc = { money, pct, budget, tax, credit, heirs, life, time, profit, goal, defaults };
})();
