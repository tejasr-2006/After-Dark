const assert = require("node:assert/strict");
const test = require("node:test");
const { loadGame } = require("./helpers/load-game");

test("menu contains only reshuffle deck and reset progress", () => {
  const { get } = loadGame();
  get("#menuBtn").onclick();

  assert.deepEqual(
    get("#body").children.map(item => item.textContent),
    ["Reshuffle deck", "Reset progress"]
  );
});

test("menu actions reshuffle and open reset confirmation with a menu return", () => {
  const { get } = loadGame();
  get("#menuBtn").onclick();
  get("#body").children[0].onclick();
  assert.equal(get("#sheet").open, false);
  assert.equal(get("#status").textContent, "Deck reshuffled.");

  get("#menuBtn").onclick();
  get("#body").children[1].onclick();
  assert.equal(get("#title").textContent, "Reset progress?");
  const cancel = get("#body").children.find(item => item.textContent === "Cancel");
  cancel.onclick();
  assert.equal(get("#title").textContent, "Menu");
  assert.deepEqual(
    get("#body").children.map(item => item.textContent),
    ["Reshuffle deck", "Reset progress"]
  );
});
