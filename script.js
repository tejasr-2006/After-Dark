(() => {
"use strict";
const $ = s => document.querySelector(s);
const KEY = "afterdark";
const LEVELS = ["Sweet", "Flirty", "Hot", "Wild", "Extreme", "Inferno"];
const MODES = ["Classic", "Roulette", "Escalation", "Surprise", "Fantasy", "Endless", "Custom"];
const LISTS = ["favs", "hist", "seen", "blocked", "off"];
const S = { custom: [], favs: [], hist: [], seen: [], blocked: [], off: [], session: null,
  settings: { timer: false, seconds: 60, mode: "Classic" } };
let G = null, tick = null, left = 0, spinner = null, paused = false;

const valid = c => !!c && Number.isInteger(Number(c.l)) && c.l >= 1 && c.l <= 6 &&
  typeof c.c === "string" && typeof c.t === "string" && !!c.t.trim();
// Supports cards.js declaring either window.CARDS or const CARDS.
const rawCards = typeof CARDS !== "undefined" ? CARDS : window.CARDS;
const rawCats = typeof CATS !== "undefined" ? CATS : window.CATS;
const deck = Array.isArray(rawCards) ? rawCards.filter(valid) : [];
const allCards = () => [...deck, ...S.custom];
const categories = () => [...new Set([...(Array.isArray(rawCats) ? rawCats : []), ...S.custom.map(c => c.c)]
  .filter(c => typeof c === "string" && c.trim()))];
const status = m => { $("#status").textContent = m; };

function load() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
    const d = JSON.parse(raw || "{}");
    for (const k of LISTS) if (Array.isArray(d[k])) S[k] = d[k].filter(x => typeof x === "string");
    if (Array.isArray(d.custom)) S.custom = d.custom.filter(valid).map(c => ({ l: Number(c.l), c: c.c, t: c.t.trim() }));
    Object.assign(S.settings, d.settings);
    const g = d.session;
    if (g && Array.isArray(g.names) && g.level >= 1 && g.level <= 6) S.session = g;
  } catch {
    try { if (raw) localStorage.setItem(KEY + "_backup", raw); } catch {}
    status("Saved data couldn’t be read, so a fresh game was set up.");
  }
}
function save() {
  if (G) S.session = G;
  try { localStorage.setItem(KEY, JSON.stringify(S)); }
  catch { status("Couldn’t save. Browser storage is full or blocked."); }
}

function show(tag, text) {
  const card = $("#card");
  card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
  $("#tag").textContent = tag; $("#text").textContent = text;
}
function stopTimer() { clearInterval(tick); tick = null; }
function resetTimer() { stopTimer(); left = Number(S.settings.seconds) || 60; }
function render() {
  const cur = G.cur, i = cur ? G.holder : G.next;
  $("#turn").textContent = `${G.names[i]}’s turn`;
  $("#draw").textContent = paused ? "Resume" : cur ? `Draw for ${G.names[G.next]}` : "Draw a card";
  $("#draw").disabled = !!spinner || (!deck.length && !S.custom.length);
  $("#skip").disabled = !cur || paused || !!spinner;
  $("#fav").hidden = !cur || paused;
  const saved = !!cur && S.favs.includes(cur.t);
  $("#fav").textContent = saved ? "♥" : "♡";
  $("#fav").setAttribute("aria-pressed", saved);
  $("#timer").hidden = !S.settings.timer || !cur || paused;
  $("#timer").textContent = tick ? `${left}s, tap to stop` : left > 0 ? `Start ${left}s timer` : "Time’s up";
}
function showCurrent() {
  if (G.cur) show(`${G.cur.c}, level ${G.cur.l}`, G.cur.t);
  else show("", "Draw when you’re both ready");
}

function draw() {
  if (paused) { paused = false; showCurrent(); return render(); }
  const mode = S.settings.mode, known = categories();
  let cats = known.filter(c => !S.off.includes(c));
  let levels = [G.level];
  // Classic and Fantasy narrow the categories only if the deck has them.
  if (mode === "Classic" && known.some(c => c === "Truth" || c === "Dare")) cats = cats.filter(c => c === "Truth" || c === "Dare");
  if (mode === "Fantasy") cats = cats.filter(c => c === "Fantasy");
  if (mode === "Endless" || mode === "Custom") levels = LEVELS.map((_, i) => i + 1).filter(l => l <= G.level);
  if (mode === "Escalation" && G.round >= 5 && G.level < 6) { G.round = 0; return askUnlock(); }
  let pool = allCards().filter(c => levels.includes(Number(c.l)) && cats.includes(c.c) && !S.blocked.includes(c.t));
  if (!pool.length) { status("No cards match. Check the level and categories in the menu."); return; }
  status("");
  if ((G.drawn + 1) % 7 === 0 && pool.some(c => c.c === "Surprise")) pool = pool.filter(c => c.c === "Surprise");
  else if (mode === "Roulette" || mode === "Surprise") {
    const names = [...new Set(pool.map(c => c.c))], pick = names[Math.floor(Math.random() * names.length)];
    pool = pool.filter(c => c.c === pick);
  }
  let fresh = pool.filter(c => !S.seen.includes(c.t));
  if (!fresh.length) {
    const texts = new Set(pool.map(c => c.t));
    S.seen = S.seen.filter(t => !texts.has(t));
    fresh = pool.length > 1 ? pool.filter(c => c.t !== S.hist[0]) : pool;
    status("You’ve seen all of these, so they’ve been reshuffled.");
  }
  const card = fresh[Math.floor(Math.random() * fresh.length)];
  const reveal = () => {
    spinner = null; resetTimer();
    G.cur = card; G.holder = G.next; G.next = 1 - G.next; G.round++; G.drawn++;
    S.seen.push(card.t); S.hist = [card.t, ...S.hist.filter(t => t !== card.t)].slice(0, 100);
    save(); showCurrent(); render();
  };
  if (mode === "Roulette" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const names = categories(); let n = 0;
    const spin = () => {
      show("Spinning", names[n % names.length]);
      spinner = setTimeout(++n < 8 ? spin : reveal, 80 + n * 15);
    };
    spin(); render();
  } else reveal();
}
function skip() {
  if (!G.cur) return;
  G.cur = null; G.skipped++; resetTimer(); save();
  show("", "Skipped. No penalty."); render();
}

/* Menu sheet */
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids); return node;
}
const btn = (label, onclick, props = {}) => el("button", { type: "button", textContent: label, onclick, ...props });
function select(label, options, value, onchange) {
  const s = el("select", { onchange: () => onchange(s.value) },
    ...options.map(([v, t]) => el("option", { value: v, textContent: t })));
  s.value = value; return el("label", {}, label, s);
}
function check(label, checked, onchange) {
  const box = el("input", { type: "checkbox", checked, onchange: () => onchange(box.checked) });
  return el("label", {}, box, label);
}
function sheet(title, ...nodes) {
  $("#title").textContent = title; $("#body").replaceChildren(...nodes);
  $("#back").hidden = title === "Menu";
  if (!$("#sheet").open) $("#sheet").showModal();
}
const close = () => $("#sheet").close();
const commit = () => { save(); if (G) render(); };

function askUnlock() {
  const next = G.level + 1, ok = [false, false];
  const buttons = G.names.map((name, i) => btn(`${name} agrees`, e => {
    ok[i] = true; e.target.disabled = true;
    if (ok[0] && ok[1]) { G.level = next; G.round = 0; commit(); close(); status(`Level ${next} unlocked.`); }
  }));
  sheet(`Unlock level ${next}, ${LEVELS[next - 1]}?`,
    el("p", { textContent: "You both need to agree." + (next >= 5 ? " This level may be explicit. Agree your boundaries and a stop word first." : "") }),
    ...buttons, btn("Not now", close));
}

const pages = {
  Menu() {
    const items = G ? [
      btn(paused ? "Resume" : "Pause", () => {
        paused = !paused; stopTimer(); clearTimeout(spinner); spinner = null; close();
        if (paused) show("", "Paused. Check in with each other."); else showCurrent();
        render();
      }),
      ...(G.cur ? [btn("Never show this card again", () => { S.blocked.push(G.cur.t); close(); skip(); })] : [])
    ] : [];
    items.push(...["Saved cards", "History", "Custom cards", "Settings"].map(p => btn(p, () => pages[p]())));
    if (G) items.push(btn("Stop game", stop));
    sheet("Menu", ...items);
  },
  "Saved cards"() { list("Saved cards", S.favs, t => [btn("Remove", () => { S.favs = S.favs.filter(x => x !== t); commit(); pages["Saved cards"](); })]); },
  History() {
    list("History", S.hist, t => [btn(S.favs.includes(t) ? "Saved" : "Save", () => { S.favs.unshift(t); commit(); pages.History(); }, { disabled: S.favs.includes(t) })]);
  },
  "Custom cards"(editing) {
    const cats = categories(), level = G ? G.level : 1;
    const area = el("textarea", { rows: 3, maxLength: 500, value: editing ? editing.t : "", placeholder: "Write a question or challenge" });
    area.setAttribute("aria-label", "Card text");
    let cat = editing ? editing.c : cats[0] || "Custom";
    let lvl = editing ? editing.l : level;
    sheet("Custom cards", area,
      select("Category", (cats.length ? cats : ["Custom"]).map(c => [c, c]), cat, v => cat = v),
      select("Level", LEVELS.map((n, i) => [i + 1, `${i + 1}, ${n}`]), lvl, v => lvl = Number(v)),
      btn(editing ? "Save changes" : "Add card", () => {
        const t = area.value.trim();
        if (!t) return area.focus();
        const card = { l: lvl, c: cat, t };
        if (editing) S.custom[S.custom.indexOf(editing)] = card; else S.custom.push(card);
        commit(); pages["Custom cards"]();
      }, { className: "primary" }),
      ...S.custom.map(c => el("div", { className: "row" }, el("span", { textContent: c.t }),
        btn("Edit", () => pages["Custom cards"](c)),
        btn("Delete", () => { S.custom.splice(S.custom.indexOf(c), 1); commit(); pages["Custom cards"](); }))));
  },
  Settings() {
    const set = (k, v) => { S.settings[k] = v; if (G) resetTimer(); commit(); };
    const nodes = [select("Game mode", MODES.map(m => [m, m]), S.settings.mode, v => set("mode", v))];
    if (G) nodes.push(select("Level", LEVELS.map((n, i) => [i + 1, `${i + 1}, ${n}${i + 1 > G.level ? " (locked)" : ""}`]), G.level, v => {
      if (Number(v) > G.level) return askUnlock();
      G.level = Number(v); G.round = 0; commit();
    }));
    nodes.push(check("Card timer", S.settings.timer, v => set("timer", v)),
      select("Timer length", [30, 60, 90, 120].map(n => [n, `${n} seconds`]), S.settings.seconds, v => set("seconds", Number(v))),
      el("p", { textContent: "Categories. Unticked ones never appear." }),
      ...categories().map(c => check(c, !S.off.includes(c), on => { S.off = on ? S.off.filter(x => x !== c) : [...S.off, c]; commit(); })));
    if (G) nodes.push(el("p", { textContent: `This game: ${G.drawn} drawn, ${G.skipped} skipped.` }));
    nodes.push(btn(`Restore hidden cards (${S.blocked.length})`, () => { S.blocked = []; commit(); pages.Settings(); }, { disabled: !S.blocked.length }),
      btn("Reshuffle deck", () => { S.seen = []; commit(); close(); status("Deck reshuffled."); }),
      btn("Reset progress", () => confirmReset()));
    sheet("Settings", ...nodes);
  }
};
function list(title, items, actions) {
  sheet(title, ...(items.length ? items.map(t => el("div", { className: "row" }, el("span", { textContent: t }), ...actions(t)))
    : [el("p", { textContent: "Nothing here yet. Cards appear here as you play and save them." })]));
}
function confirmReset() {
  sheet("Reset progress?", el("p", { textContent: "Clears saved cards, history and levels. Custom and hidden cards stay." }),
    btn("Reset", () => { S.favs = []; S.hist = []; S.seen = []; if (G) stop(); S.session = null; save(); close(); gate(); }),
    btn("Cancel", () => pages.Settings()));
}

/* Game flow */
function gate() {
  $("#game").hidden = true; $("#gate").hidden = false;
  document.querySelectorAll(".ok").forEach(x => x.checked = false);
  const g = S.session;
  $("#resume").hidden = !g;
  if (g) { $("#resume").textContent = `Resume game at level ${g.level}`; $("#n1").value = g.names[0]; $("#n2").value = g.names[1]; }
  $("#start").disabled = $("#resume").disabled = true;
}
function begin(session) {
  G = session; paused = false; resetTimer();
  $("#gate").hidden = true; $("#game").hidden = false;
  status(deck.length ? "" : "No cards found. Keep your cards.js beside index.html.");
  save(); showCurrent(); render();
}
// Stopping keeps the game resumable; both players must confirm again.
function stop() {
  stopTimer(); clearTimeout(spinner); spinner = null; save(); G = null; paused = false;
  close(); gate(); status("Game stopped.");
}

document.querySelectorAll(".ok").forEach(box => box.addEventListener("change", () => {
  const ready = [...document.querySelectorAll(".ok")].every(x => x.checked);
  $("#start").disabled = $("#resume").disabled = !ready;
}));
$("#start").onclick = () => begin({ names: [$("#n1").value.trim() || "Player 1", $("#n2").value.trim() || "Player 2"],
  level: 1, next: 0, holder: 0, round: 0, drawn: 0, skipped: 0, cur: null });
$("#resume").onclick = () => begin(S.session);
$("#draw").onclick = draw;
$("#skip").onclick = skip;
$("#fav").onclick = () => {
  const t = G.cur.t;
  S.favs = S.favs.includes(t) ? S.favs.filter(x => x !== t) : [t, ...S.favs];
  commit();
};
$("#timer").onclick = () => {
  if (tick) stopTimer();
  else {
    if (left <= 0) resetTimer();
    tick = setInterval(() => { if (--left <= 0) { stopTimer(); status("Time’s up."); } render(); }, 1000);
  }
  render();
};
$("#menuBtn").onclick = () => pages.Menu();
$("#back").onclick = () => pages.Menu();
$("#close").onclick = close;

load(); gate();
if (!deck.length) status("No cards found. Keep your cards.js beside index.html.");
if ("serviceWorker" in navigator && location.protocol.startsWith("http"))
  addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => status("Offline mode isn’t available here.")));
})();
