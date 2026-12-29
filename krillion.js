// krillion.js — the Krillion page: a door to the game on its own site, and a
// place to put your score in when you come back.
//
// Krillion (krillion.io) is seven prompts a day, each scored by how rare the
// answer is, so a day runs from 0 to 700 points; the game counts every point
// as ten metres down. The score is typed in by hand: the game is on another
// site and this page can't see it.
//
// What is kept, in localStorage under daily.krillion.v1:
//   { scores: { "2026-12-29": 420, ... } }   one score per day, local time

(function () {
  "use strict";

  const KEY = "daily.krillion.v1";
  const MAX = 700;
  const $ = (id) => document.getElementById(id);
  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const metres = (pts) => `${(pts * 10).toLocaleString()} m`;

  // Today is worked out each time it is needed, not once at load, so a page
  // left open past midnight moves on to the new day.
  const today = () => { const now = new Date(); return { now, key: keyOf(now) }; };
  let shownKey = null;

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && saved.scores && typeof saved.scores === "object") return saved;
    } catch (e) { /* ignore */ }
    return { scores: {} };
  }
  function store(rec) {
    try { localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) { /* ignore */ }
  }

  let rec = load();

  const form = $("scoreForm"), input = $("scoreInput"), note = $("scoreNote");
  const todayLine = $("today"), clear = $("clearToday"), week = $("week");


  // A plain number, or the score in whatever was pasted: the number before
  // "pts" or "points" if there is one, else the first number that isn't the
  // puzzle's own (#167).
  function parse(text) {
    const t = String(text).replace(/,/g, "").replace(/#\s*\d+/g, " ");
    const m = t.match(/(\d+)\s*(?:pts?|points?)\b/i) || t.match(/(\d+)/);
    if (!m) return null;
    const n = parseInt(m[1], 10);
    return n >= 0 && n <= MAX ? n : null;
  }

  function render() {
    const { now, key } = today();
    const scores = rec.scores;
    const mine = scores[key];

    if (key !== shownKey) {
      // a new day (or the first render): the date, and an empty box
      if (shownKey !== null) {
        if (document.activeElement !== input) input.value = "";
        note.classList.remove("is-wrong");
        note.textContent = "A new day. Points out of 700, every point ten metres down.";
      }
      shownKey = key;
      $("when").textContent = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
    }

    if (mine != null) {
      todayLine.hidden = false;
      todayLine.textContent = `Today: ${mine} points, ${metres(mine)} down.`;
      clear.hidden = false;
      $("scoreSave").textContent = "Update";
      if (document.activeElement !== input) input.value = String(mine);
    } else {
      todayLine.hidden = true;
      clear.hidden = true;
      $("scoreSave").textContent = "Save";
    }

    const all = Object.values(scores).filter((n) => Number.isFinite(n));
    $("days").textContent = String(all.length);
    $("best").textContent = all.length ? `${Math.max(...all)} pts` : "—";
    $("avg").textContent = all.length ? `${Math.round(all.reduce((a, b) => a + b, 0) / all.length)} pts` : "—";

    // the last seven days, today last
    week.textContent = "";
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const k = keyOf(d);
      const n = scores[k];
      const li = document.createElement("li");
      li.className = "day" + (i === 0 ? " is-today" : "") + (n != null ? " has" : "");
      const name = document.createElement("span");
      name.className = "day-name";
      name.textContent = d.toLocaleDateString(undefined, { weekday: "short" });
      const bar = document.createElement("span");
      bar.className = "day-bar";
      bar.setAttribute("aria-hidden", "true");
      bar.style.setProperty("--fill", n != null ? String(n / MAX) : "0");
      const val = document.createElement("span");
      val.className = "day-val";
      val.textContent = n != null ? String(n) : "—";
      li.setAttribute("aria-label", `${d.toLocaleDateString(undefined, { weekday: "long" })}: ${n != null ? `${n} points` : "no score"}`);
      li.append(name, bar, val);
      week.append(li);
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = parse(input.value);
    if (n == null) {
      note.textContent = `That doesn't look like a score. Put in a number from 0 to ${MAX}.`;
      note.classList.add("is-wrong");
      input.focus();
      return;
    }
    note.classList.remove("is-wrong");
    rec.scores[today().key] = n;
    store(rec);
    note.textContent = n === MAX ? "A perfect dive. That's the trench." : "Saved on this device.";
    input.blur();
    render();
  });

  clear.addEventListener("click", () => {
    delete rec.scores[today().key];
    store(rec);
    input.value = "";
    note.classList.remove("is-wrong");
    note.textContent = "Today's score is cleared.";
    render();
    input.focus();
  });

  // another tab may have saved one
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) { rec = load(); render(); }
  });

  // catch the turn of the day on a page left open
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
  setInterval(() => { if (today().key !== shownKey) render(); }, 60 * 1000);

  render();
})();
