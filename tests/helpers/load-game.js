const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

class Element {
  constructor(tagName = "") {
    this.tagName = tagName.toUpperCase();
    this.listeners = {};
    this.classList = { add() {}, remove() {} };
    this.children = [];
    this.value = "";
    this.checked = false;
    this.open = false;
    this.hidden = false;
    this.disabled = false;
    this.textContent = "";
  }

  addEventListener(name, callback) {
    this.listeners[name] = callback;
  }

  dispatch(name) {
    const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
    if (this.listeners[name]) this.listeners[name](event);
    return event;
  }

  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this.children = nodes; }
  setAttribute() {}
  showModal() { this.open = true; }
  close() { this.open = false; }
}

function loadGame(savedSession, savedData = {}) {
  const root = path.join(__dirname, "..", "..");
  const elements = new Map();
  const storage = savedSession || Object.keys(savedData).length ? {
    afterdark: JSON.stringify({
      ...savedData,
      ...(savedSession ? { session: savedSession } : {})
    })
  } : {};
  const get = selector => {
    if (!elements.has(selector)) elements.set(selector, new Element());
    return elements.get(selector);
  };
  const document = {
    querySelector: get,
    querySelectorAll: () => [],
    createElement: tagName => new Element(tagName)
  };
  const context = vm.createContext({
    document,
    window: {},
    localStorage: {
      getItem: key => storage[key] || null,
      setItem: (key, value) => { storage[key] = value; }
    },
    location: { protocol: "file:" },
    navigator: {},
    setInterval,
    clearInterval,
    setTimeout,
    clearTimeout,
    Math,
    JSON,
    Set,
    Array,
    Number,
    Object,
    String,
    confirm: () => true
  });
  vm.runInContext(fs.readFileSync(path.join(root, "cards.js"), "utf8"), context);
  vm.runInContext(fs.readFileSync(path.join(root, "script.js"), "utf8"), context);

  return { get, storage, cards: { CARDS: context.window.CARDS, CATS: context.window.CATS } };
}

module.exports = { loadGame };
