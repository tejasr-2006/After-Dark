const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { loadGame } = require("./helpers/load-game");

test("page loads the deck through the game ES module", async () => {
  const root = path.join(__dirname, "..");
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const script = fs.readFileSync(path.join(root, "script.js"), "utf8");

  assert.match(html, /<script type="module" src="script\.js"><\/script>/);
  assert.doesNotMatch(html, /<script src="cards\.js"><\/script>/);
  assert.match(script, /import\s+\{\s*CARDS,\s*CATS\s*\}\s+from\s+["']\.\/cards\.js["']/);

  const { cards } = await loadGame();
  assert.equal(cards.CARDS.length, cards.CATS.length * cards.LEVELS.length * 10);
  assert.equal(cards.CATS.length, 6);
  assert.ok(cards.CARDS.every(card =>
    Number.isInteger(card.l) && card.l >= 1 && card.l <= cards.LEVELS.length &&
    cards.CATS.includes(card.c) && typeof card.t === "string" && card.t.trim()
  ));
});

test("module-loaded deck is available to gameplay", async () => {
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
