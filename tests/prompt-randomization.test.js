const assert = require("node:assert/strict");
const test = require("node:test");
const { loadGame } = require("./helpers/load-game");

test("card prompt keeps the original category and card text without adding player names", () => {
  const { get, cards } = loadGame();
  get("#n1").value = "Avery";
  get("#n2").value = "Jordan";
  get("#consent").checked = true;
  get("#gate").dispatch("submit");

  get("#draw").onclick();
  assert.match(get("#tag").textContent, /, level \d+$/);
  assert.doesNotMatch(get("#tag").textContent, /Avery|Jordan/);
  assert.ok(cards.CARDS.some(card => card.t === get("#text").textContent));

  get("#draw").onclick();
  assert.match(get("#tag").textContent, /, level \d+$/);
  assert.doesNotMatch(get("#tag").textContent, /Avery|Jordan/);
  assert.ok(cards.CARDS.some(card => card.t === get("#text").textContent));
});

test("a new game clears previous seen cards and random draws do not repeat", () => {
  const { get, storage, cards } = loadGame(undefined, {
    seen: cardsForPreviouslySeen()
  });
  get("#mode").value = "Surprise + Escalation";
  get("#mode").dispatch("change");
  get("#n1").value = "Avery";
  get("#n2").value = "Jordan";
  get("#consent").checked = true;
  get("#gate").dispatch("submit");

  assert.deepEqual(JSON.parse(storage.afterdark).seen, []);
  const drawn = new Set();
  for (let i = 0; i < 12; i++) {
    get("#draw").onclick();
    const text = get("#text").textContent;
    assert.ok(cards.CARDS.some(card => card.t === text));
    assert.equal(drawn.has(text), false, `Repeated card: ${text}`);
    drawn.add(text);
  }
});

function cardsForPreviouslySeen() {
  return ["a card drawn during a previous game"];
}
