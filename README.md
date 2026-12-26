# Interactive Calculator

เครื่องคิดเลข HTML5, CSS3 และ JavaScript ES6+ สำหรับเรียน 12 ขั้น รองรับ + − × ÷, AC, DEL, ±, จุดทศนิยม และคีย์บอร์ด

## เปิดใช้งาน

1. เปิดโฟลเดอร์นี้ใน VS Code ด้วย File > Open Folder
2. เปิด `index.html` ใน Chrome หรือ Edge โดยดับเบิลคลิกไฟล์จาก File Explorer
3. เมื่อแก้โค้ด ให้บันทึกแล้วรีเฟรชหน้าเว็บ

ไม่ต้องติดตั้งแพ็กเกจเพื่อใช้เครื่องคิดเลข หากมี Node.js สามารถทดสอบอัตโนมัติจาก Terminal ในโฟลเดอร์นี้ด้วย `node tests/calculator.test.js` และ `node tests/app.test.js`

คีย์บอร์ดใช้ 0–9, จุด, + - * /, Enter หรือ =, Backspace เพื่อลบ และ Escape เพื่อล้าง ใช้ x แทน * ได้ ปุ่ม ± ใช้เปลี่ยนเครื่องหมายผ่านหน้าจอ

## Step 1 — JavaScript ใน Browser

Browser อ่าน HTML เพื่อสร้างหน้า โหลด CSS เพื่อจัดรูปแบบ และรัน JavaScript เพื่อรับเหตุการณ์ ลองเปิด F12 > Console แล้วพิมพ์ `console.log(10 + 5)` จะเห็น 15

## Step 2 — Variables และ Data Types

`const operators = ["+", "-", "*", "/"]` เก็บการอ้างอิงอาร์เรย์ที่ไม่กำหนดใหม่ ส่วน `let result` เปลี่ยนค่าได้ระหว่างคำนวณ

ใน `state` ค่า `entry` เป็น string เพื่อเก็บจุดท้ายเลข เช่น "12." ส่วน `stored` เป็น number หรือ null ใช้ `Number(state.entry)` เพื่อแปลงก่อนคำนวณ และ `fresh` เป็น boolean

## Step 3 — Operators

`+` บวก, `-` ลบ, `*` คูณ, `/` หาร ใน JavaScript การบวก string อาจต่อข้อความ เช่น `"2" + "3"` ได้ "23" จึงแปลงเป็น number ก่อน

## Step 4 — Conditional Statements

เปิด `js/calculator.js` ดู `switch (operator)` แต่ละ case เลือกการคำนวณ และ `break` ออกจาก switch ส่วน `if (b === 0)` ตรวจตัวหารก่อนหาร

## Step 5 — Functions

`calculate(a, b, operator)` รับข้อมูลสามค่าและคืนผลด้วย `return` ฟังก์ชันนี้ไม่แก้หน้าจอ จึงทดสอบแยกได้ ใน app.js ฟังก์ชัน `render()` อัปเดตหน้าจอจาก state

## Step 6 — Arrays และ Objects

`operators.includes(key)` ตรวจว่าปุ่มเป็นเครื่องหมายหรือไม่ ส่วน `state` เป็น object ที่รวมค่าปัจจุบัน `stored` เก็บตัวแรก และ `operator` เก็บเครื่องหมายที่เลือก

## Step 7 — Folder Structure

```text
calculator/
  index.html
  css/style.css
  js/calculator.js
  js/app.js
  tests/calculator.test.js
  tests/app.test.js
  README.md
```

ลองสร้างโฟลเดอร์ด้วย Terminal ใน VS Code โดยใช้ `mkdir css, js, tests` ใน PowerShell เมื่อเริ่มจากโฟลเดอร์ว่าง และสร้างไฟล์ด้วย `New-Item index.html -ItemType File` แล้วสร้างไฟล์อื่นตามผัง

## Step 8 — HTML

ใน index.html `output` แสดงผล ปุ่มแต่ละปุ่มมี `data-key` เพื่อส่งค่าที่ JavaScript ใช้ `defer` ทำให้สคริปต์ทำงานหลังอ่าน HTML และเรียง calculator.js ก่อน app.js

## Step 9 — CSS และ Responsive Design

ใน style.css ใช้ Grid สี่คอลัมน์กับ `.keys` ค่า `width: min(100%, 360px)` จำกัดความกว้างและย่อให้พอดีจอ ส่วน `focus-visible` ช่วยให้เห็นปุ่มที่เลือกด้วยคีย์บอร์ด

## Step 10 — DOM และ Event Listeners

`document.querySelector` เลือก element จากหน้า `addEventListener("click", ...)` รับการคลิก แล้วอ่าน `button.dataset.key` จากปุ่ม ส่วน `keydown` แปลงชื่อปุ่ม เช่น Backspace เป็น delete และเรียก `handleKey`

## Step 11 — การคำนวณและ Error Handling

อ่าน app.js ตามลำดับ `handleKey` → `enterDigit` หรือ `chooseOperator` → `equals` → `render`

- `enterDigit` ป้องกันจุดซ้ำและจำกัดตัวเลขที่ป้อนไว้ 15 หลัก
- `chooseOperator` เก็บตัวแรกและเครื่องหมาย ถ้ามีการคำนวณค้างอยู่จะคำนวณต่อจากซ้ายไปขวา
- `equals` คำนวณเมื่อมีตัวที่สองแล้ว ส่วน `clearAll` รีเซ็ตทั้งหมด
- `try/catch` รับข้อผิดพลาดจาก calculate แล้วแสดงข้อความ กดตัวเลขเพื่อเริ่มใหม่ได้
- `formatResult` ปัดการแสดงผลเป็น 12 เลขนัยสำคัญเพื่อให้อ่านง่าย ตัวเลขทศนิยมแบบ floating point อาจคลาดเคลื่อนได้

## Step 12 — ทดสอบและ Debug

ลองกดตามตาราง

| ปุ่ม | ผลที่คาดหวัง |
|---|---|
| 20 − 8 = | 12 |
| 3 ± × 2 = | -6 |
| 2.5 ÷ 0.5 = | 5 |
| 1 ÷ 0 = | หารด้วยศูนย์ไม่ได้ |
| 1 . . 2 | 1.2 |
| 1 2 3 DEL | 12 |
| 9 AC | 0 |

เปิด F12 > Sources เลือก js/app.js แล้วคลิกเลขบรรทัดใน `handleKey` เพื่อหยุดโค้ด จากนั้นกดปุ่มบนหน้าเว็บ ดูค่า state ใน Scope และใช้ Step over เดินทีละบรรทัด กด Resume เพื่อทำงานต่อ

ลองเปิด Console ดูข้อความผิดพลาด และใช้ Toggle device toolbar ใน DevTools เพื่อลองหน้าจอแคบ ทดสอบทั้งปุ่มและคีย์บอร์ด

ชุดทดสอบ Node ตรวจฟังก์ชันและลำดับการกดปุ่มจำลอง การตรวจหน้าตาจริงและ DevTools ให้ทดลองใน Browser ตามขั้นตอนข้างต้น

## Assessment — ลงมือเอง

ปิดไฟล์ calculator.js แล้วสร้างฟังก์ชันใหม่ชื่อ `calculateWithRemainder(a, b, operation)` ให้รองรับบวก ลบ คูณ หาร และหาเศษจากการหาร ตรวจตัวหารเป็นศูนย์และเครื่องหมายที่ไม่รู้จัก เขียนกรณีทดสอบอย่างน้อย 5 กรณี รวมเลขติดลบและทศนิยม แล้วอธิบายว่าแต่ละเงื่อนไขทำงานอย่างไร
