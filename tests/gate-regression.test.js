const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { loadGame } = require("./helpers/load-game");

test("start cannot advance on click/Enter submission without two trimmed names and shared consent", async () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /<form id="gate">/);
  assert.match(html, /id="n1"[^>]*required[^>]*pattern="\.\*\\S\.\*"/);
  assert.match(html, /id="n2"[^>]*required[^>]*pattern="\.\*\\S\.\*"/);
  assert.match(html, /id="consent" required/);
  assert.doesNotMatch(html, /<form[^>]*novalidate/i);

  const { get, storage } = await loadGame();
  const gate = get("#gate");
  assert.equal(get("#start").disabled, true);

  const blankSubmit = gate.dispatch("submit");
  assert.equal(blankSubmit.defaultPrevented, true);
  assert.equal(gate.hidden, false);
  assert.equal(get("#game").hidden, true);

  get("#n1").value = "Ada";
  get("#n1").dispatch("input");
  get("#n2").value = "   ";
  get("#n2").dispatch("input");
  get("#consent").checked = true;
  get("#consent").dispatch("change");
  assert.equal(get("#start").disabled, true);
  gate.dispatch("submit");
  assert.equal(gate.hidden, false);

  get("#n2").value = " Grace ";
  get("#n2").dispatch("input");
  get("#consent").checked = false;
  get("#consent").dispatch("change");
  assert.equal(get("#start").disabled, true);
  gate.dispatch("submit");
  assert.equal(gate.hidden, false);

  get("#consent").checked = true;
  get("#consent").dispatch("change");
  assert.equal(get("#start").disabled, false);
  gate.dispatch("submit");
  assert.equal(get("#game").hidden, false);
  assert.deepEqual(JSON.parse(storage.afterdark).session.names, ["Ada", "Grace"]);
});

test("resume handler is guarded by the same names and consent gate", async () => {
  const { get, storage } = await loadGame({
    names: ["Saved One", "Saved Two"],
    level: 2,
    next: 0,
    holder: 0,
    round: 0,
    drawn: 0,
    skipped: 0,
    cur: null
  });
  get("#resume").onclick();
  assert.equal(get("#gate").hidden, false);
  assert.equal(get("#game").hidden, true);

  get("#n1").value = "One";
  get("#n2").value = "Two";
  get("#consent").checked = true;
  get("#resume").onclick();
  assert.equal(get("#game").hidden, false);
  assert.deepEqual(JSON.parse(storage.afterdark).session.names, ["One", "Two"]);
  assert.equal(JSON.parse(storage.afterdark).session.level, 2);
});
