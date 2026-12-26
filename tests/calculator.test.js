const assert = require("node:assert/strict");
const { calculate } = require("../js/calculator.js");

assert.equal(calculate(10, 5, "+"), 15);
assert.equal(calculate(20, 8, "-"), 12);
assert.equal(calculate(-3, 2, "*"), -6);
assert.equal(calculate(2.5, 0.5, "/"), 5);
assert.ok(Math.abs(calculate(0.1, 0.2, "+") - 0.3) < 1e-12);
assert.throws(() => calculate(1, 0, "/"), /ศูนย์/);
assert.throws(() => calculate(1, 2, "?"), /เครื่องหมาย/);
assert.throws(() => calculate(NaN, 2, "+"), /ตัวเลข/);
assert.throws(() => calculate(Number.MAX_VALUE, 2, "*"), /ขอบเขต/);
console.log("ผ่านการทดสอบ 9 กรณี");
