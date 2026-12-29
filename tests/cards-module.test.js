const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { loadGame } = require("./helpers/load-game");

test("page loads the updated deck before the classic game script", () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const script = fs.readFileSync(path.join(root, "script.js"), "utf8");

  assert.match(html, /<script src="cards\.js"><\/script>\s*<script src="script\.js"><\/script>/);
  assert.doesNotMatch(html, /<script type="module"/);
  assert.doesNotMatch(script, /^\s*import\s/m);

  const { cards } = loadGame();
  assert.equal(cards.CARDS.length, 170);
  assert.deepEqual(Array.from(cards.CATS), ["Truth", "Dare", "Fantasy", "Surprise"]);
  assert.ok(cards.CARDS.every(card =>
    Number.isInteger(card.l) && card.l >= 1 && card.l <= 5 &&
    cards.CATS.includes(card.c) && typeof card.t === "string" && card.t.trim()
  ));
});

test("classic-script deck is available to gameplay", async () => {
  const { get } = await loadGame();
  get("#n1").value = "Player One";
  get("#n2").value = "Player Two";
  get("#consent").checked = true;
  get("#gate").dispatch("submit");

  assert.equal(get("#draw").disabled, false);
  get("#draw").onclick();
  assert.notEqual(get("#text").textContent, "Draw when you’re both ready");
  assert.notEqual(get("#status").textContent, "No cards found. Keep your cards.js beside index.html.");
});
