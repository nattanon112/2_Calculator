// Pure calculation logic. Inputs must be finite numbers.
function calculate(a, b, operator) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("ตัวเลขไม่ถูกต้อง");
  }
  let result;
  switch (operator) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/":
      if (b === 0) throw new Error("หารด้วยศูนย์ไม่ได้");
      result = a / b;
      break;
    default: throw new Error("เครื่องหมายไม่ถูกต้อง");
  }
  if (!Number.isFinite(result)) throw new Error("ผลลัพธ์เกินขอบเขต");
  return result;
}

// Also allow the same function to be tested with Node.js.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculate };
}
