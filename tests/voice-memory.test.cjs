const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

// Execute the real browser script in an isolated environment. Speech and
// localStorage are mocked so tests do not require a microphone or account.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function makeApp({ synthesis = true } = {}) {
  const storage = new Map();
  const elements = new Map();
  const spoken = [];
  let activeRecognition;

  function element() {
    return {
      value: '', textContent: '', style: {}, children: [], handlers: {},
      classList: { add() {}, remove() {}, toggle() {} },
      append(...nodes) { this.children.push(...nodes); },
      prepend(...nodes) { this.children.unshift(...nodes); },
      addEventListener(name, handler) { this.handlers[name] = handler; },
      querySelector() { return element(); },
      set innerHTML(value) { this.children = []; },
    };
  }
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element());
      return elements.get(id);
    },
    querySelectorAll() { return []; },
    createElement: element,
  };
  class SpeechRecognition {
    constructor() { activeRecognition = this; }
    start() { this.onstart(); }
    stop() { this.onend(); }
  }
  class SpeechSynthesisUtterance {
    constructor(text) { this.text = text; }
  }
  const speechSynthesis = { speak(utterance) { spoken.push(utterance.text); } };
  const context = vm.createContext({
    document,
    window: { SpeechRecognition, ...(synthesis ? { speechSynthesis } : {}) },
    SpeechSynthesisUtterance, speechSynthesis,
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key),
    },
    setTimeout() {}, clearTimeout() {},
  });
  vm.runInContext(script, context);
  return {
    type(text) {
      document.getElementById('chatInput').value = text;
      document.getElementById('chatForm').handlers.submit({ preventDefault() {} });
    },
    speak(text) {
      context.startVoice();
      activeRecognition.onresult({ results: [[{ transcript: text }]] });
      activeRecognition.onend();
    },
    memories: () => JSON.parse(storage.get('sanu_memories') ?? '[]'),
    messages: document.getElementById('messages').children,
    spoken,
  };
}

const command = 'Remember to test the sensor';

test('one voice command writes one note and speaks the displayed reply once', () => {
  const app = makeApp();
  app.speak(command);
  assert.deepEqual(app.memories().map(note => note.text), ['to test the sensor']);
  assert.equal(app.messages.length, 2);
  assert.deepEqual(app.spoken, [app.messages[1].textContent]);
});

test('two intentional voice commands save two notes, not four', () => {
  const app = makeApp();
  app.speak(command);
  app.speak(command);
  assert.equal(app.memories().length, 2);
  assert.equal(app.spoken.length, 2);
});

test('typed commands still save exactly one note', () => {
  const app = makeApp();
  app.type(command);
  assert.equal(app.memories().length, 1);
  assert.equal(app.spoken.length, 0);
});

test('voice without speech synthesis still stores one note', () => {
  const app = makeApp({ synthesis: false });
  app.speak(command);
  assert.equal(app.memories().length, 1);
  assert.equal(app.spoken.length, 0);
});

test('blank voice input produces no write, message or speech', () => {
  const app = makeApp();
  app.speak('  ');
  assert.equal(app.memories().length, 0);
  assert.equal(app.messages.length, 0);
  assert.equal(app.spoken.length, 0);
});
