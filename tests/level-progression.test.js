const assert = require("node:assert/strict");
const test = require("node:test");
const { loadGame } = require("./helpers/load-game");

test("random mode draws 12 to 15 cards before asking to unlock the next level", () => {
  const { get, storage } = loadGame();
  get("#mode").value = "Surprise + Escalation";
  get("#mode").dispatch("change");
  get("#n1").value = "Player One";
  get("#n2").value = "Player Two";
  get("#consent").checked = true;
  get("#gate").dispatch("submit");

  const target = JSON.parse(storage.afterdark).session.roundTarget;
  assert.ok(target >= 12 && target <= 15);
  for (let drawn = 0; drawn < target; drawn++) {
    get("#draw").onclick();
    assert.equal(get("#sheet").open, false);
  }
  assert.equal(JSON.parse(storage.afterdark).session.round, target);

  get("#draw").onclick();
  assert.equal(get("#title").textContent, "Unlock level 2, Flirty?");
  assert.equal(JSON.parse(storage.afterdark).session.round, target);

  get("#body").children.find(item => item.textContent === "Not now").onclick();
  get("#draw").onclick();
  get("#body").children.find(item => item.textContent === "Both agree — continue").onclick();
  const nextLevel = JSON.parse(storage.afterdark).session;
  assert.equal(nextLevel.level, 2);
  assert.equal(nextLevel.round, 0);
  assert.ok(nextLevel.roundTarget >= 12 && nextLevel.roundTarget <= 15);
});
