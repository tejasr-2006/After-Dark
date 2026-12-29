const fs = require("node:fs");
const path = require("node:path");
let gameLoadId = 0;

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

async function loadGame(savedSession) {
  const root = path.join(__dirname, "..", "..");
  const elements = new Map();
  const storage = savedSession ? {
    afterdark: JSON.stringify({ session: savedSession })
  } : {};
  const get = selector => {
    if (!elements.has(selector)) elements.set(selector, new Element());
    return elements.get(selector);
  };
  const cardsPath = path.join(root, "cards.js");
  const cardsSource = fs.readFileSync(cardsPath, "utf8");
  const cardsUrl = `data:text/javascript;base64,${Buffer.from(cardsSource).toString("base64")}`;
  const cards = await import(cardsUrl);
  const document = {
    querySelector: get,
    querySelectorAll: () => [],
    createElement: tagName => new Element(tagName)
  };
  Object.defineProperties(globalThis, {
    document: { configurable: true, value: document },
    window: { configurable: true, value: {} },
    localStorage: {
      configurable: true,
      value: {
        getItem: key => storage[key] || null,
        setItem: (key, value) => { storage[key] = value; }
      }
    },
    location: { configurable: true, value: { protocol: "file:" } },
    navigator: { configurable: true, value: {} }
  });
  globalThis.confirm = () => true;

  const scriptPath = path.join(root, "script.js");
  const scriptSource = fs.readFileSync(scriptPath, "utf8");
  const moduleSource = scriptSource.replace('from "./cards.js";', `from "${cardsUrl}";`);
  if (moduleSource === scriptSource) throw new Error("script.js must import the deck module");
  const scriptUrl = `data:text/javascript;base64,${Buffer.from(moduleSource).toString("base64")}#${gameLoadId++}`;
  await import(scriptUrl);

  return { get, storage, cards };
}

module.exports = { loadGame };
