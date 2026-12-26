const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const display = { textContent: "" };
const listeners = {};
class Button {}
const keys = {
  addEventListener: (name, callback) => { listeners[name] = callback; },
  contains: () => true
};
const document = {
  querySelector: (selector) => selector === "#display" ? display : keys,
  addEventListener: (name, callback) => { listeners[name] = callback; }
};
const context = vm.createContext({ document, HTMLButtonElement: Button });
for (const file of ["calculator.js", "app.js"]) {
  const source = fs.readFileSync(path.join(__dirname, "../js", file), "utf8");
  vm.runInContext(source, context, { filename: file });
}

function click(key) {
  listeners.click({ target: { closest: () => ({ dataset: { key } }) } });
}
function press(key) {
  listeners.keydown({ key, target: null, preventDefault() {} });
}
function sequence(keysToPress, expected) {
  click("clear");
  keysToPress.forEach(click);
  assert.equal(display.textContent, expected);
}
sequence(["2", "0", "-", "8", "="], "12");
sequence(["3", "negate", "*", "2", "="], "-6");
sequence(["2", ".", "5", "/", "0", ".", "5", "="], "5");
sequence(["1", "/", "0", "="], "หารด้วยศูนย์ไม่ได้");
click("7");
assert.equal(display.textContent, "7");
sequence(["1", ".", ".", "2"], "1.2");
sequence(["1", "2", "3", "delete"], "12");
sequence(["2", "+", "3", "*", "4", "="], "20");
sequence(["5", "+", "negate", "2", "="], "3");
click("clear");
["1", "0", "+", "5", "Enter"].forEach(press);
assert.equal(display.textContent, "15");
press("Escape");
assert.equal(display.textContent, "0");
console.log("ผ่านการทดสอบการกดปุ่มจำลอง");
