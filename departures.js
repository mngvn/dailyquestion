// departures.js — the Departures board (departures.html).
//
// Five facts a day, all about vehicles, put up as a station board: two by
// air, two by rail, one by sea or road (vehicles.js deals them). Each row
// opens into a ticket with the fact on it, to read or copy; once read, a row
// shows as boarded. The Arrivals board is the last six days' departures, all
// in now, for catching up.

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ----- The day: local, as on the home page (app.js) -----
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const today = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dateOf = (dn) => { const d = new Date(dn * 86400000); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
  const longDate = (d) => `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
  $("when").textContent = longDate(now);

  // ----- What has been read today -----
  const READ_KEY = "daily.transit.read";
  let read = [];
  try {
    const saved = JSON.parse(localStorage.getItem(READ_KEY) || "null");
    if (saved && saved.day === dayKey && Array.isArray(saved.read)) read = saved.read;
  } catch (e) { /* ignore */ }
  function markRead(id) {
    if (read.includes(id)) return;
    read.push(id);
    try { localStorage.setItem(READ_KEY, JSON.stringify({ day: dayKey, read })); } catch (e) { /* ignore */ }
  }

  // ----- The little pictures -----
  const ICONS = {
    Air: '<path d="M21 15.5v-2l-8-5V3.6a1.6 1.6 0 0 0-3.2 0V8.5l-8 5v2l8-2.5v5.2L7.6 19.8V21.5l3.8-1.1 3.8 1.1v-1.7L13 18.2V13z" />',
    Rail: '<rect x="5" y="2.5" width="14" height="15" rx="3" /><path d="M5 11h14M9 21.5l1.6-3.6M15 21.5l-1.6-3.6M8.6 6h6.8" /><circle cx="8.8" cy="14.2" r="1" class="solid" /><circle cx="15.2" cy="14.2" r="1" class="solid" />',
    Sea: '<path d="M4 14h16l-2.6 4.4H6.6z" /><path d="M8 14V9h8v5M12 9V5.5" /><path d="M2 21q2.5-1.6 5 0t5 0 5 0 5 0" />',
    Road: '<path d="M3.5 16.5v-3.6l1.8-4.2Q6 7.2 7.6 7.2h8.8q1.6 0 2.3 1.5l1.8 4.2v3.6z" /><path d="M4.2 12.4h15.6" /><circle cx="7.6" cy="16.8" r="1.9" /><circle cx="16.4" cy="16.8" r="1.9" />'
  };
  const icon = (mode) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[mode]}</svg>`;
  const WHERE_LONG = { Gate: "Gate", Plat: "Platform", Pier: "Pier", Bay: "Bay" };

  // ----- The board -----
  const rows = $("rows"), boardEl = $("board"), say = $("say");
  let view = "out";             // "out": today's departures; "in": an earlier day's, arrived
  let back = 1;                 // for arrivals: how many days ago
  let list = [];                // what is up on the board
  let openId = null;

  function render() {
    const dn = view === "out" ? today : today - back;
    list = Transit.board(dn);
    openId = null;
    $("tabOut").setAttribute("aria-selected", String(view === "out"));
    $("tabIn").setAttribute("aria-selected", String(view === "in"));
    boardEl.setAttribute("aria-labelledby", view === "out" ? "tabOut" : "tabIn");
    boardEl.dataset.view = view;
    $("boardDays").hidden = view === "out";
    if (view === "in") {
      $("dayName").textContent = back === 1 ? "Yesterday" : longDate(dateOf(dn));
      $("dayBack").disabled = back >= 6;
      $("dayOn").disabled = back <= 1;
    }
    sayBoard();

    rows.replaceChildren(...list.map((r, i) => {
      const li = document.createElement("li");
      li.className = "row";
      li.dataset.mode = r.mode;
      li.style.setProperty("--i", i);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "row-btn";
      btn.id = `row-${i}`;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", `ticket-${i}`);
      btn.innerHTML =
        `<span class="r-time">${r.time}</span>` +
        `<span class="r-dest"><span class="flaps" data-text="${r.title.toUpperCase()}"></span><span class="sr-only">: ${r.mode === "Road" ? "by road" : r.mode === "Sea" ? "by sea" : r.mode === "Air" ? "by air" : "by rail"}, ${WHERE_LONG[r.where]} ${r.gate}.</span></span>` +
        `<span class="r-mode" title="${r.mode}">${icon(r.mode)}</span>` +
        `<span class="r-gate">${r.where} ${r.gate}</span>` +
        `<span class="r-status"></span>`;
      btn.addEventListener("click", () => toggle(r.id));

      const t = document.createElement("div");
      t.className = "ticket";
      t.id = `ticket-${i}`;
      t.setAttribute("role", "region");
      t.setAttribute("aria-labelledby", `row-${i}`);
      t.hidden = true;
      t.innerHTML =
        `<div class="ticket-stub">${icon(r.mode)}<span>${r.where}</span><b>${r.gate}</b></div>` +
        `<div class="ticket-body">` +
          `<p class="ticket-kicker">${r.mode === "Road" ? "By road" : r.mode === "Sea" ? "By sea" : r.mode === "Air" ? "By air" : "By rail"} · ${r.year}</p>` +
          `<h2 class="ticket-title">${r.title}</h2>` +
          `<p class="ticket-text"></p>` +
          `<div class="ticket-row"><button class="pill" type="button" data-do="copy">Copy fact</button><button class="pill pill-quiet" type="button" data-do="next">Next departure</button></div>` +
        `</div>`;
      t.querySelector(".ticket-text").textContent = r.text;
      t.querySelector('[data-do="copy"]').addEventListener("click", (e) => copyText(r.text, e.currentTarget));
      t.querySelector('[data-do="next"]').addEventListener("click", () => next(r.id));
      if (view === "in") t.querySelector('[data-do="next"]').textContent = "Next arrival";

      li.append(btn, t);
      return li;
    }));
    statuses();
    rows.querySelectorAll(".flaps").forEach((el, i) => flap(el, i));
  }

  function sayBoard() {
    if (view === "in") { $("boardSay").textContent = "In from the last six days' boards."; return; }
    const left = list.filter((r) => !read.includes(r.id)).length;
    $("boardSay").textContent = left === 0 ? "All five boarded. A new board goes up at midnight." :
      left === list.length ? "Five departures today. Pick one to board it." :
      `${left} still to board today.`;
  }

  function statuses() {
    list.forEach((r, i) => {
      const li = rows.children[i];
      if (!li) return;
      const st = li.querySelector(".r-status");
      let s;
      if (view === "in") s = "Arrived";
      else if (openId === r.id) s = "Boarding";
      else if (read.includes(r.id)) s = "Boarded";
      else s = "On time";
      st.textContent = s;
      li.dataset.status = s.toLowerCase().replace(" ", "-");
    });
  }

  function toggle(id) {
    const i = list.findIndex((r) => r.id === id);
    const was = openId;
    // close what's open
    rows.querySelectorAll(".row-btn[aria-expanded='true']").forEach((b) => b.setAttribute("aria-expanded", "false"));
    rows.querySelectorAll(".ticket").forEach((t) => { t.hidden = true; });
    openId = null;
    if (was !== id && i >= 0) {
      openId = id;
      rows.children[i].querySelector(".row-btn").setAttribute("aria-expanded", "true");
      rows.children[i].querySelector(".ticket").hidden = false;
      if (view === "out") markRead(id);
      const t = rows.children[i];
      if (t.getBoundingClientRect().bottom > window.innerHeight) t.scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
    }
    statuses();
    sayBoard();
  }

  // the next one along: the next not yet boarded, or simply the next
  function next(id) {
    const i = list.findIndex((r) => r.id === id);
    let j = -1;
    if (view === "out") {
      for (let k = 1; k <= list.length; k++) {
        const r = list[(i + k) % list.length];
        if (!read.includes(r.id)) { j = (i + k) % list.length; break; }
      }
    }
    if (j < 0) j = (i + 1) % list.length;
    toggle(list[j].id);
    const btn = rows.children[j].querySelector(".row-btn");
    btn.focus({ preventScroll: true });
    say.textContent = `${list[j].title}, ${list[j].year}.`;
  }

  // ----- The flaps: each letter clatters round before it settles -----
  const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-·";
  function flap(el, row) {
    // a word's letters are kept together, so a long name wraps between words
    const cells = [];
    el.replaceChildren(...el.dataset.text.split(" ").map((word) => {
      const w = document.createElement("span");
      w.className = "w";
      for (const ch of word) {
        const c = document.createElement("span");
        c.className = "f";
        c.textContent = ch;
        cells.push([c, ch]);
        w.append(c);
      }
      return w;
    }));
    if (still) return;
    cells.forEach(([c, ch], k) => {
      let turns = 4 + row * 2 + Math.floor(Math.random() * 6) + Math.floor(k / 3);
      c.textContent = FLAP[Math.floor(Math.random() * FLAP.length)];
      c.classList.add("turning");
      const tick = () => {
        if (--turns <= 0) { c.textContent = ch; c.classList.remove("turning"); return; }
        c.textContent = FLAP[Math.floor(Math.random() * FLAP.length)];
        setTimeout(tick, 55);
      };
      setTimeout(tick, 55);
    });
  }

  // ----- Copying -----
  function legacyCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text, btn) {
    const idle = btn.dataset.idle || btn.textContent;
    btn.dataset.idle = idle;
    const flash = (msg) => {
      btn.textContent = msg;
      btn.classList.add("copied");
      say.textContent = msg === "Copied!" ? "Fact copied." : "Couldn't copy the fact.";
      setTimeout(() => { btn.textContent = idle; btn.classList.remove("copied"); }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => flash("Copied!"))
        .catch(() => flash(legacyCopy(text) ? "Copied!" : "Copy failed"));
    } else {
      flash(legacyCopy(text) ? "Copied!" : "Copy failed");
    }
  }

  // ----- The tabs, and the days on the arrivals board -----
  function show(v) {
    if (view === v) return;
    view = v;
    render();
  }
  $("tabOut").addEventListener("click", () => show("out"));
  $("tabIn").addEventListener("click", () => show("in"));
  document.querySelector(".tabs").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const to = view === "out" ? "in" : "out";
    show(to);
    $(to === "out" ? "tabOut" : "tabIn").focus();
  });
  $("dayBack").addEventListener("click", () => { if (back < 6) { back++; render(); } });
  $("dayOn").addEventListener("click", () => { if (back > 1) { back--; render(); } });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && openId !== null) {
      const i = list.findIndex((r) => r.id === openId);
      toggle(openId);
      rows.children[i]?.querySelector(".row-btn").focus();
    }
  });

  // ----- The clock over the board -----
  const clock = $("clock");
  function tickClock() {
    const d = new Date();
    clock.innerHTML = `${pad(d.getHours())}<i>:</i>${pad(d.getMinutes())}`;
    // a new day: a new board
    const dn = Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000);
    if (dn !== today) location.reload();
  }
  tickClock();
  setInterval(tickClock, 1000);

  // ----- The viaduct along the bottom, and its train -----
  function viaduct() {
    // one wall, with the arches cut out of it
    let wall = "M0 0H1600V120H0Z";
    for (let x = 0; x < 1600; x += 100) wall += `M${x + 14} 120V64Q${x + 14} 30 ${x + 50} 30Q${x + 86} 30 ${x + 86} 64V120Z`;
    const windows = Array.from({ length: 4 }, (_, car) =>
      Array.from({ length: 6 }, (_, w) => `<rect class="tw" x="${car * 92 + 10 + w * 13}" y="9" width="8" height="9" rx="1" />`).join("")
    ).join("");
    const cars = Array.from({ length: 4 }, (_, car) => `<rect class="tc" x="${car * 92}" y="2" width="88" height="26" rx="${car === 0 ? 10 : 3}" />`).join("");
    $("viaduct").innerHTML =
      `<svg class="train" viewBox="0 0 364 34" preserveAspectRatio="xMinYMax meet">${cars}${windows}</svg>` +
      `<svg class="arches" viewBox="0 0 1600 120" preserveAspectRatio="xMidYMax slice">` +
        `<path class="wall" fill-rule="evenodd" d="${wall}" />` +
        `<rect class="deck" x="0" y="0" width="1600" height="9" />` +
      `</svg>`;
  }
  viaduct();

  render();

  // for looking at it from outside: tests, and the curious
  window.Departures = { get list() { return list; }, get read() { return read.slice(); }, today, toggle };
})();
