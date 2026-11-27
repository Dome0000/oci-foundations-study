/* Oracle SQL Explorer (SQL-EXPLORER) — Quiz Bank (120 ข้อ เขียนขึ้นใหม่ทั้งหมดเพื่อการเรียนรู้ ไม่ใช่ข้อสอบจริง)
   โครงสร้าง: {id, domain, objective, type, difficulty, question, options, answer, explanation, wrongWhy, refLink}
   สัดส่วน: D1=18, D2=30, D3=24, D4=24, D5=24 (รวม 120 ข้อ; single=100, multiple=20) */
window.QUIZ_DATA = [

  /* ================= DOMAIN 1 — SQL & RDBMS Intro (18: 1.1=9, 1.2=9) ================= */

  { id: "SQL-001", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "ในระบบจัดการฐานข้อมูลเชิงสัมพันธ์ (RDBMS) ข้อใดอธิบายความหมายของ Primary Key ได้ถูกต้องที่สุด?",
    options: [
      "คอลัมน์หรือชุดคอลัมน์ที่ระบุแต่ละแถวในตารางได้อย่างไม่ซ้ำกันและห้ามเป็น NULL",
      "คอลัมน์ที่อนุญาตให้มีค่า NULL ได้หลายแถวแต่ห้ามซ้ำกัน",
      "คอลัมน์ที่ใช้อ้างอิงไปยังตารางอื่นเสมอและต้องมีค่าซ้ำกันได้",
      "คอลัมน์ตัวเลขที่ระบบสร้างอัตโนมัติและแก้ไขค่าไม่ได้ทุกกรณี"
    ],
    answer: [0],
    explanation: "Primary Key (PK) เป็นตัวระบุแถวอย่างเฉพาะเจาะจงในตาราง ตามกฎ Entity Integrity จึงต้องมีค่าไม่ซ้ำกัน (Unique) และห้ามเป็น NULL (NOT NULL)",
    wrongWhy: [
      "ถูกต้อง — เป็นนิยามของ Primary Key",
      "นี่คือลักษณะของ UNIQUE Constraint ใน Oracle ไม่ใช่ Primary Key",
      "นี่คือลักษณะของ Foreign Key ไม่ใช่ Primary Key",
      "Primary Key ไม่จำเป็นต้องเป็นตัวเลขสร้างอัตโนมัติ สามารถเป็น VARCHAR2 หรือ Composite Key ได้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html" },

  { id: "SQL-002", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "กฎ Referential Integrity ของ Foreign Key (FK) ในฐานข้อมูล Oracle กำหนดพฤติกรรมของค่าในคอลัมน์ FK ไว้อย่างไร?",
    options: [
      "ค่าใน FK ต้องตรงกับค่า Primary/Unique Key ในตารางแม่ หรือเป็นค่า NULL เท่านั้น",
      "ค่าใน FK ห้ามเป็น NULL เด็ดขาดและห้ามซ้ำกันในตารางลูก",
      "ค่าใน FK ต้องเป็นตัวเลขจำนวนเต็มบวกเท่านั้น",
      "ตารางลูกสามารถลบแถวในตารางแม่ได้อัตโนมัติแม้ไม่ตั้ง ON DELETE CASCADE"
    ],
    answer: [0],
    explanation: "Referential Integrity ป้องกันข้อมูลกำพร้า (Orphan Rows) โดยบังคับว่าค่าที่ไม่ใช่ NULL ใน Foreign Key ต้องมีอยู่จริงใน Primary Key หรือ Unique Key ของตารางแม่",
    wrongWhy: [
      "ถูกต้อง — FK ยอมให้เป็น NULL ได้ (หากไม่ใส่ NOT NULL) และซ้ำกันได้ในตารางลูก",
      "FK สามารถซ้ำกันได้ (ความสัมพันธ์ 1:N) และเป็น NULL ได้หากไม่ได้บังคับ NOT NULL",
      "FK ต้องมีชนิดข้อมูลตรงกับคอลัมน์แม่ ไม่จำเป็นต้องเป็นจำนวนเต็มบวก",
      "Oracle จะบล็อกการลบแถวแม่ที่มีลูกอ้างอิงอยู่ (ORA-02292) เว้นแต่กำหนด ON DELETE CASCADE หรือ SET NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html" },

  { id: "SQL-003", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "คำสั่ง SQL ใดจัดอยู่ในกลุ่ม TCL (Transaction Control Language)?",
    options: [
      "COMMIT, ROLLBACK, SAVEPOINT",
      "INSERT, UPDATE, DELETE",
      "CREATE, ALTER, DROP",
      "GRANT, REVOKE"
    ],
    answer: [0],
    explanation: "TCL ใช้ควบคุมขอบเขตของ Transaction ได้แก่ COMMIT (ยืนยันถาวร), ROLLBACK (ย้อนกลับ) และ SAVEPOINT (สร้างจุดย้อนกลับย่อย)",
    wrongWhy: [
      "ถูกต้อง — ทั้ง 3 คำสั่งเป็น TCL",
      "INSERT, UPDATE, DELETE เป็น DML (Data Manipulation Language)",
      "CREATE, ALTER, DROP เป็น DDL (Data Definition Language)",
      "GRANT, REVOKE เป็น DCL (Data Control Language)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html" },

  { id: "SQL-004", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "เหตุใดคำสั่ง TRUNCATE TABLE จึงถูกจัดอยู่ในกลุ่ม DDL แทนที่จะเป็น DML เหมือน DELETE?",
    options: [
      "เพราะ TRUNCATE รีเซ็ตการจัดเก็บของตารางและทำ Implicit COMMIT ทันที จึง ROLLBACK ไม่ได้",
      "เพราะ TRUNCATE สามารถใส่เงื่อนไข WHERE เพื่อเลือกลบบางแถวได้",
      "เพราะ TRUNCATE ใช้สำหรับลบสิทธิ์ผู้ใช้ในการเข้าถึงตาราง",
      "เพราะ TRUNCATE ลบทั้งโครงสร้างตารางและคอลัมน์ออกจาก Data Dictionary"
    ],
    answer: [0],
    explanation: "TRUNCATE TABLE เป็นคำสั่ง DDL ที่ปลดปล่อยพื้นที่และรีเซ็ต High Water Mark พร้อมทำ Implicit COMMIT ทั้งก่อนและหลังคำสั่ง จึงไม่สามารถใช้ ROLLBACK กู้คืนข้อมูลได้",
    wrongWhy: [
      "ถูกต้อง — TRUNCATE ทำ Implicit COMMIT และกู้คืนด้วย ROLLBACK ไม่ได้",
      "TRUNCATE ไม่รองรับ WHERE (DELETE เท่านั้นที่ใช้ WHERE ได้)",
      "การจัดการสิทธิ์เป็นหน้าที่ของ DCL (GRANT/REVOKE)",
      "คำสั่งที่ลบทั้งโครงสร้างตารางคือ DROP TABLE ไม่ใช่ TRUNCATE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/TRUNCATE-TABLE.html" },

  { id: "SQL-005", domain: "1", objective: "1.1", type: "multiple", difficulty: "recall",
    question: "คำสั่งใดบ้างที่จัดอยู่ในกลุ่ม DML (Data Manipulation Language)? (เลือก 2 ข้อ)",
    options: [
      "UPDATE",
      "MERGE",
      "ALTER",
      "GRANT"
    ],
    answer: [0, 1],
    explanation: "กลุ่ม DML ใน Oracle SQL ได้แก่ SELECT (บางตำราแยกเป็น DQL), INSERT, UPDATE, DELETE และ MERGE สำหรับจัดการแถวข้อมูลในตาราง",
    wrongWhy: [
      "ถูกต้อง — UPDATE เป็น DML",
      "ถูกต้อง — MERGE (Upsert) เป็น DML",
      "ALTER เป็น DDL ใช้แก้ไขโครงสร้างออบเจกต์",
      "GRANT เป็น DCL ใช้กำหนดสิทธิ์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html" },

  { id: "SQL-006", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ใน Oracle Database ข้อใดคือความแตกต่างที่ถูกต้องระหว่าง PRIMARY KEY กับ UNIQUE Constraint?",
    options: [
      "ตารางหนึ่งมี PRIMARY KEY ได้เพียง 1 ชุดและห้ามเป็น NULL ส่วน UNIQUE มีได้หลายชุดและยอมให้มี NULL ได้",
      "PRIMARY KEY ยอมให้มี NULL ได้ 1 แถว ส่วน UNIQUE ห้ามมี NULL เด็ดขาด",
      "UNIQUE Constraint สร้างได้เฉพาะคอลัมน์เดียว ไม่สามารถสร้างแบบหลายคอลัมน์ได้",
      "PRIMARY KEY ไม่สร้าง Index ให้อัตโนมัติ แต่ UNIQUE สร้างให้เสมอ"
    ],
    answer: [0],
    explanation: "ใน Oracle 1 ตารางมีได้ 1 PRIMARY KEY (ซึ่งบังคับ NOT NULL) แต่มี UNIQUE Constraint ได้หลายชุด และ Oracle ยอมให้คอลัมน์ UNIQUE มีค่า NULL ได้หลายแถว",
    wrongWhy: [
      "ถูกต้อง — ตรงตามคุณสมบัติของ Oracle Database",
      "สลับกัน: PRIMARY KEY ห้ามเป็น NULL เด็ดขาด",
      "UNIQUE Constraint สามารถสร้างแบบ Composite (หลายคอลัมน์) ได้",
      "ทั้ง PRIMARY KEY และ UNIQUE ต่างสร้าง Unique Index ให้อัตโนมัติ (หากยังไม่มี Index รองรับ)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html" },

  { id: "SQL-007", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "นักพัฒนาสั่ง INSERT แถวใหม่ 2 แถว จากนั้นรันคำสั่ง CREATE TABLE temp_log (id NUMBER); แล้วสั่ง ROLLBACK; ผลลัพธ์จะเป็นอย่างไร?",
    options: [
      "ทั้ง 2 แถวที่ INSERT ไว้ยังคงอยู่ในตาราง เพราะคำสั่ง CREATE TABLE (DDL) ได้ทำ Implicit COMMIT ไปแล้ว",
      "ทั้ง 2 แถวที่ INSERT ไว้และตาราง temp_log จะถูกยกเลิกทั้งหมด",
      "ตาราง temp_log ถูกลบ แต่แถวที่ INSERT ไว้ยังคงอยู่",
      "เกิดข้อผิดพลาดเพราะห้ามรัน DDL ระหว่าง Transaction ที่ยังไม่ COMMIT"
    ],
    answer: [0],
    explanation: "คำสั่ง DDL ทุกตัวใน Oracle (รวมถึง CREATE TABLE) จะทำ Implicit COMMIT ก่อนเริ่มทำงาน ดังนั้น DML ที่ค้างอยู่ก่อนหน้านั้นจึงถูกบันทึกถาวรทันทีและ ROLLBACK ไม่ได้",
    wrongWhy: [
      "ถูกต้อง — DDL ทำ Implicit COMMIT ให้ Transaction ก่อนหน้า",
      "ROLLBACK ไม่สามารถย้อนคำสั่งที่ถูก COMMIT ไปแล้วหรือย้อน DDL ได้",
      "DDL ไม่ถูกย้อนกลับด้วย ROLLBACK",
      "Oracle อนุญาตให้รัน DDL ได้ แต่จะทำ Implicit COMMIT ให้อัตโนมัติ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/transactions.html" },

  { id: "SQL-008", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ข้อจำกัด CHECK (salary > 0) ในตาราง EMPLOYEES จะยอมรับแถวที่ระบุค่า salary เป็น NULL หรือไม่?",
    options: [
      "ยอมรับได้ เพราะ CHECK Constraint ปฏิเสธเฉพาะกรณีที่เงื่อนไขเป็น FALSE (NULL ให้ผล UNKNOWN)",
      "ไม่ยอมรับ เพราะ NULL ไม่ได้มากกว่า 0 จึงถือว่าไม่ผ่านเงื่อนไข",
      "ยอมรับได้เฉพาะเมื่อเป็นคำสั่ง UPDATE เท่านั้น",
      "เกิด Syntax Error เพราะห้ามใช้เครื่องหมาย > ใน CHECK Constraint"
    ],
    answer: [0],
    explanation: "ใน SQL CHECK Constraint จะล้มเหลวเฉพาะเมื่อเงื่อนไขประเมินได้ FALSE เท่านั้น หาก salary เป็น NULL เงื่อนไข salary > 0 จะได้ UNKNOWN ซึ่งถือว่าผ่าน (ต้องใส่ NOT NULL เพิ่มหากห้ามว่าง)",
    wrongWhy: [
      "ถูกต้อง — CHECK ยอมรับทั้ง TRUE และ UNKNOWN",
      "นี่คือกับดักที่พบบ่อย: CHECK ไม่ออก Error กับค่า NULL เว้นแต่จะมี NOT NULL",
      "พฤติกรรมเหมือนกันทั้ง INSERT และ UPDATE",
      "เครื่องหมาย > ใช้ใน CHECK Constraint ได้ตามปกติ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/constraint.html" },

  { id: "SQL-009", domain: "1", objective: "1.1", type: "multiple", difficulty: "recall",
    question: "คำสั่งใดต่อไปนี้จัดอยู่ในกลุ่ม DDL (Data Definition Language)? (เลือก 2 ข้อ)",
    options: [
      "CREATE TABLE",
      "DROP TABLE",
      "DELETE",
      "SAVEPOINT"
    ],
    answer: [0, 1],
    explanation: "CREATE TABLE และ DROP TABLE เป็นคำสั่ง DDL สำหรับสร้างและลบโครงสร้างตาราง",
    wrongWhy: [
      "ถูกต้อง — CREATE TABLE เป็น DDL",
      "ถูกต้อง — DROP TABLE เป็น DDL",
      "DELETE เป็น DML สำหรับลบแถวข้อมูล",
      "SAVEPOINT เป็น TCL สำหรับจัดการ Transaction"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html" },

  { id: "SQL-010", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "ใน Oracle HR Schema ตารางใดที่ใช้เก็บ Composite Primary Key (EMPLOYEE_ID, START_DATE)?",
    options: [
      "JOB_HISTORY",
      "EMPLOYEES",
      "DEPARTMENTS",
      "JOBS"
    ],
    answer: [0],
    explanation: "ตาราง JOB_HISTORY เก็บประวัติการเปลี่ยนตำแหน่งของพนักงาน โดยพนักงาน 1 คนมีประวัติได้หลายครั้ง จึงใช้ (EMPLOYEE_ID, START_DATE) เป็น Composite Primary Key",
    wrongWhy: [
      "ถูกต้อง — JOB_HISTORY ใช้ (EMPLOYEE_ID, START_DATE) เป็น Composite PK",
      "EMPLOYEES ใช้ EMPLOYEE_ID เพียงคอลัมน์เดียวเป็น PK",
      "DEPARTMENTS ใช้ DEPARTMENT_ID เป็น PK",
      "JOBS ใช้ JOB_ID เป็น PK"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/comsc/HR-sample-schema-table-descriptions.html" },

  { id: "SQL-011", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ใน Oracle HR Schema ตาราง EMPLOYEES เชื่อมโยงความสัมพันธ์แบบ Self-Referencing ผ่านคู่คอลัมน์ใด?",
    options: [
      "MANAGER_ID อ้างอิงไปยัง EMPLOYEE_ID ในตาราง EMPLOYEES เดียวกัน",
      "DEPARTMENT_ID อ้างอิงไปยัง JOB_ID ในตาราง EMPLOYEES",
      "EMAIL อ้างอิงไปยัง LAST_NAME ในตาราง EMPLOYEES",
      "EMPLOYEE_ID อ้างอิงไปยัง LOCATION_ID ในตาราง DEPARTMENTS"
    ],
    answer: [0],
    explanation: "ผู้จัดการของพนักงานก็คือพนักงานคนหนึ่งในบริษัทเช่นกัน ดังนั้น EMPLOYEES.MANAGER_ID จึงเป็น Foreign Key ที่อ้างอิงกลับมายัง EMPLOYEES.EMPLOYEE_ID",
    wrongWhy: [
      "ถูกต้อง — MANAGER_ID → EMPLOYEE_ID เป็น Self-Referencing FK",
      "DEPARTMENT_ID อ้างอิงตาราง DEPARTMENTS และ JOB_ID อ้างอิงตาราง JOBS",
      "EMAIL และ LAST_NAME ไม่ได้เป็น Foreign Key",
      "EMPLOYEES ไม่มีคอลัมน์ LOCATION_ID โดยตรง (ต้องผ่าน DEPARTMENTS)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/comsc/HR-sample-schema-table-descriptions.html" },

  { id: "SQL-012", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "ข้อใดเรียงลำดับความสัมพันธ์ของตารางที่ตั้งใน HR Schema จากตารางแม่ระดับบนสุดลงไปหาตารางลูกได้ถูกต้อง?",
    options: [
      "REGIONS → COUNTRIES → LOCATIONS → DEPARTMENTS",
      "COUNTRIES → REGIONS → DEPARTMENTS → LOCATIONS",
      "LOCATIONS → COUNTRIES → REGIONS → DEPARTMENTS",
      "DEPARTMENTS → LOCATIONS → COUNTRIES → REGIONS"
    ],
    answer: [0],
    explanation: "ใน HR Schema: 1 Region มีหลาย Countries → 1 Country มีหลาย Locations → 1 Location มีหลาย Departments → 1 Department มีหลาย Employees",
    wrongWhy: [
      "ถูกต้อง — REGIONS → COUNTRIES → LOCATIONS → DEPARTMENTS",
      "REGIONS เป็นระดับใหญ่กว่า COUNTRIES",
      "LOCATIONS อยู่ใน COUNTRIES และ COUNTRIES อยู่ใน REGIONS",
      "ลำดับกลับด้านจากลูกไปแม่"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/comsc/HR-sample-schema-table-descriptions.html" },

  { id: "SQL-013", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ความแตกต่างด้านการจัดเก็บข้อมูลระหว่าง VARCHAR2(10) และ CHAR(10) เมื่อบันทึกคำว่า 'IT' คือข้อใด?",
    options: [
      "VARCHAR2(10) เก็บ 2 ตัวอักษรตามจริง ส่วน CHAR(10) เติมช่องว่างต่อท้ายอีก 8 ช่องให้ครบ 10 ตัวอักษร",
      "VARCHAR2(10) เติมช่องว่างด้านหน้า ส่วน CHAR(10) ตัดเหลือ 2 ตัวอักษร",
      "ทั้งสองชนิดใช้พื้นที่จัดเก็บเท่ากันเสมอคือ 10 ไบต์",
      "CHAR(10) เก็บได้เฉพาะตัวเลขและสัญลักษณ์ ไม่รองรับตัวอักษรภาษาอังกฤษ"
    ],
    answer: [0],
    explanation: "VARCHAR2 เป็น Variable-Length เก็บตามขนาดจริง (2 ตัวอักษร) ส่วน CHAR เป็น Fixed-Length จะเติม Space (Blank-padded) จนครบความยาวที่กำหนด",
    wrongWhy: [
      "ถูกต้อง — VARCHAR2 ยืดหยุ่นตามจริง ส่วน CHAR เติมช่องว่างให้ครบขนาด",
      "สลับคุณสมบัติกัน",
      "VARCHAR2 ใช้พื้นที่ตามข้อมูลจริง (2 ตัวอักษร) น้อยกว่า CHAR(10)",
      "CHAR เก็บตัวอักษรและข้อความได้เช่นเดียวกับ VARCHAR2"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html" },

  { id: "SQL-014", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "คอลัมน์ถูกนิยามเป็น NUMBER(6, 2) หากพยายาม INSERT ค่า 12345.67 ลงในคอลัมน์นี้ จะเกิดผลลัพธ์ใด?",
    options: [
      "เกิดข้อผิดพลาด (ORA-01438) เพราะจำนวนหลักหน้าทศนิยมเกิน 4 หลักที่รองรับได้",
      "บันทึกค่าได้สำเร็จเป็น 12345.67",
      "ระบบปัดเศษอัตโนมัติเป็น 12346",
      "ระบบตัดเลข 1 หน้าสุดออกเหลือ 2345.67"
    ],
    answer: [0],
    explanation: "NUMBER(6, 2) หมายถึงความแม่นยำรวม 6 หลัก และเป็นทศนิยม 2 หลัก จึงมีพื้นที่หน้าจุดทศนิยมได้สูงสุด 6 - 2 = 4 หลัก (สูงสุด 9999.99) ค่า 12345.67 มี 5 หลักหน้าจุดจึงเกินและ Error",
    wrongWhy: [
      "ถูกต้อง — เกิด ORA-01438: value larger than specified precision allowed",
      "12345.67 มีตัวเลขรวม 7 หลัก เกิน 6 หลัก",
      "Oracle จะไม่ปัดส่วนจำนวนเต็มให้เล็กลงเพื่อยัดเข้า Precision ที่ไม่พอ",
      "Oracle ไม่ตัดเลขหลักหน้าทิ้งโดยพลการ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html" },

  { id: "SQL-015", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "ชนิดข้อมูล DATE ใน Oracle Database เก็บองค์ประกอบใดบ้าง?",
    options: [
      "ศตวรรษ ปี เดือน วัน ชั่วโมง นาที และวินาที",
      "เฉพาะปี เดือน และวันเท่านั้น (ไม่เก็บเวลา)",
      "ปี เดือน วัน ชั่วโมง นาที วินาที และ Time Zone Offset",
      "ปี เดือน วัน และเศษส่วนวินาทีระดับนาโนวินาที"
    ],
    answer: [0],
    explanation: "ชนิดข้อมูล DATE ของ Oracle เก็บครบทั้งวันที่และเวลาละเอียดถึงวินาที (7 ไบต์) แต่ไม่เก็บเศษส่วนวินาทีและ Time Zone (ซึ่งเป็นของ TIMESTAMP)",
    wrongWhy: [
      "ถูกต้อง — DATE เก็บถึงระดับวินาที",
      "ใน Oracle DATE เก็บเวลาด้วยเสมอ (ค่าเริ่มต้นคือ 00:00:00 หากไม่ระบุ)",
      "Time Zone อยู่ในชนิด TIMESTAMP WITH TIME ZONE",
      "เศษส่วนวินาทีระดับนาโนวินาทีอยู่ในชนิด TIMESTAMP"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html" },

  { id: "SQL-016", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "หากต้องการเก็บข้อความเอกสารขนาดยาวเกิน 100,000 ตัวอักษรในตาราง Oracle ควรเลือกใช้ชนิดข้อมูลใด?",
    options: [
      "CLOB",
      "CHAR(2000)",
      "VARCHAR2(4000)",
      "NUMBER"
    ],
    answer: [0],
    explanation: "CLOB (Character Large Object) ออกแบบมาสำหรับเก็บข้อความขนาดใหญ่มาก (ระดับกิกะไบต์ถึงเทราไบต์)",
    wrongWhy: [
      "ถูกต้อง — CLOB รองรับข้อความขนาดใหญ่เกินขีดจำกัดของ VARCHAR2",
      "CHAR(2000) เก็บได้สูงสุด 2,000 ไบต์",
      "VARCHAR2(4000) เก็บได้สูงสุด 4,000 ไบต์ (หรือ 32KB เมื่อเปิด Extended)",
      "NUMBER ใช้เก็บตัวเลขเท่านั้น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html" },

  { id: "SQL-017", domain: "1", objective: "1.2", type: "multiple", difficulty: "understand",
    question: "คอลัมน์ใดบ้างที่อยู่ในตาราง EMPLOYEES ของ Oracle HR Schema? (เลือก 2 ข้อ)",
    options: [
      "COMMISSION_PCT",
      "HIRE_DATE",
      "DEPARTMENT_NAME",
      "JOB_TITLE"
    ],
    answer: [0, 1],
    explanation: "EMPLOYEES เก็บ COMMISSION_PCT และ HIRE_DATE ส่วน DEPARTMENT_NAME อยู่ใน DEPARTMENTS และ JOB_TITLE อยู่ใน JOBS",
    wrongWhy: [
      "ถูกต้อง — COMMISSION_PCT อยู่ใน EMPLOYEES",
      "ถูกต้อง — HIRE_DATE อยู่ใน EMPLOYEES",
      "DEPARTMENT_NAME อยู่ในตาราง DEPARTMENTS",
      "JOB_TITLE อยู่ในตาราง JOBS"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/comsc/HR-sample-schema-table-descriptions.html" },

  { id: "SQL-018", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ข้อใดคือความแตกต่างระหว่าง TIMESTAMP กับ DATE ใน Oracle SQL?",
    options: [
      "TIMESTAMP สามารถเก็บเศษส่วนวินาที (Fractional Seconds) ได้สูงสุด 9 หลัก ส่วน DATE เก็บละเอียดสุดที่วินาที",
      "DATE เก็บ Time Zone ได้อัตโนมัติ ส่วน TIMESTAMP เก็บไม่ได้",
      "TIMESTAMP ไม่สามารถใช้ในคำสั่ง ORDER BY ได้",
      "DATE ใช้เก็บเฉพาะวันที่ในอดีต ส่วน TIMESTAMP ใช้เก็บวันที่ในอนาคต"
    ],
    answer: [0],
    explanation: "TIMESTAMP เป็นส่วนขยายของ DATE ที่เพิ่มการเก็บเศษส่วนวินาที (0–9 หลัก) และรองรับ WITH TIME ZONE",
    wrongWhy: [
      "ถูกต้อง — TIMESTAMP รองรับ Fractional Seconds",
      "กลับกัน: TIMESTAMP WITH TIME ZONE ต่างหากที่เก็บ Time Zone",
      "TIMESTAMP ใช้ใน ORDER BY, WHERE และฟังก์ชันวันที่ได้ตามปกติ",
      "ทั้งสองชนิดเก็บวันที่ได้ทั้งอดีตและอนาคต"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html" },

  /* ================= DOMAIN 2 — Basic SELECT & Expressions (30: 2.1=8, 2.2=11, 2.3=11) ================= */

  { id: "SQL-019", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "คำสั่ง SELECT ขั้นต่ำที่ถูกต้องตามไวยากรณ์ของ Oracle Database คือข้อใด?",
    options: [
      "SELECT 'Hello SQL' FROM dual;",
      "SELECT 'Hello SQL';",
      "DISPLAY 'Hello SQL';",
      "GET 'Hello SQL' FROM dual;"
    ],
    answer: [0],
    explanation: "Oracle Database บังคับให้คำสั่ง SELECT ต้องมีทั้ง SELECT Clause และ FROM Clause เสมอ (หากไม่ดึงจากตารางจริงให้ใช้ FROM dual)",
    wrongWhy: [
      "ถูกต้อง — มีทั้ง SELECT และ FROM dual",
      "ใน Oracle ถ้าขาด FROM Clause จะเกิด ORA-00923: FROM keyword not found where expected",
      "DISPLAY ไม่ใช่คำสั่ง SQL มาตรฐาน",
      "GET ไม่ใช่คำสั่ง SQL ดึงข้อมูล"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-020", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ความสามารถของ SELECT ในการเลือกแสดงเฉพาะคอลัมน์ first_name, salary จากตาราง EMPLOYEES เรียกว่าอะไร?",
    options: [
      "Projection",
      "Selection",
      "Joining",
      "Aggregation"
    ],
    answer: [0],
    explanation: "Projection คือการเลือกเฉพาะคอลัมน์ที่ต้องการแสดงผล ส่วน Selection คือการคัดกรองเฉพาะแถวที่ตรงเงื่อนไข (WHERE)",
    wrongWhy: [
      "ถูกต้อง — Projection = เลือกคอลัมน์",
      "Selection = การกรองแถวด้วย WHERE",
      "Joining = การเชื่อมข้อมูลจากหลายตาราง",
      "Aggregation = การคำนวณสรุปผลรวมระดับกลุ่ม"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-021", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "คำสั่งใดใน SQL*Plus / SQLcl ที่ใช้ดูรายชื่อคอลัมน์ ชนิดข้อมูล และสถานะ NOT NULL ของตาราง DEPARTMENTS?",
    options: [
      "DESCRIBE departments",
      "EXPLAIN departments",
      "SHOW COLUMNS departments",
      "SELECT STRUCTURE FROM departments"
    ],
    answer: [0],
    explanation: "DESCRIBE (ย่อเป็น DESC) แสดงโครงสร้างตารางประกอบด้วย Name, Null? และ Type",
    wrongWhy: [
      "ถูกต้อง — DESCRIBE หรือ DESC ใช้ดูโครงสร้างตาราง",
      "EXPLAIN PLAN ใช้ดู Execution Plan ของ Query",
      "SHOW COLUMNS เป็นคำสั่งของ MySQL ไม่ใช่ Oracle",
      "ไม่มีไวยากรณ์ SELECT STRUCTURE ใน Oracle SQL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqpug/DESCRIBE.html" },

  { id: "SQL-022", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับกฎการเขียนไวยากรณ์ (SQL Syntax Rules) ใน Oracle?",
    options: [
      "SQL Keywords ไม่ไวต่อตัวพิมพ์เล็ก-ใหญ่ แต่ค่าข้อความภายใน Single Quotes ('...') มีความไวต่อตัวพิมพ์เล็ก-ใหญ่",
      "SQL Keywords ต้องเขียนด้วยตัวพิมพ์ใหญ่ทั้งหมดเท่านั้น มิฉะนั้นจะเกิด Error",
      "คำสั่ง SELECT 1 คำสั่งห้ามขึ้นบรรทัดใหม่ ต้องเขียนจบในบรรทัดเดียว",
      "การเว้นวรรคเกิน 1 ช่องระหว่าง SELECT กับชื่อคอลัมน์ทำให้เกิด Syntax Error"
    ],
    answer: [0],
    explanation: "คีย์เวิร์ด (SELECT, FROM) และชื่อคอลัมน์/ตารางไม่ไวต่อตัวพิมพ์เล็ก-ใหญ่ แต่ข้อความ Literal เช่น 'IT_PROG' ต้องตรงตัวพิมพ์ทุกตัว",
    wrongWhy: [
      "ถูกต้อง — Keywords ไม่ Case-Sensitive แต่ String Literals เป็น Case-Sensitive",
      "เขียน select หรือ Select ก็ทำงานได้ (แต่ตัวพิมพ์ใหญ่เป็นแนวทางปฏิบัติที่ดี)",
      "สามารถแบ่งเขียนหลายบรรทัดเพื่อให้อ่านง่ายได้",
      "ช่องว่าง Tab หรือบรรทัดใหม่หลายตัวไม่มีผลต่อไวยากรณ์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Basic-Elements-of-Oracle-SQL.html" },

  { id: "SQL-023", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "พิจารณาคำสั่ง:\nSELECT employee_id, last_name\nFROM employees\nคำสั่งนี้มีความสามารถใดบ้าง?",
    options: [
      "Projection เท่านั้น",
      "Selection เท่านั้น",
      "ทั้ง Projection และ Selection",
      "ทั้ง Selection และ Joining"
    ],
    answer: [0],
    explanation: "คำสั่งนี้เลือกเฉพาะ 2 คอลัมน์ (Projection) แต่ไม่มี WHERE Clause จึงไม่ได้ทำการ Selection (คืนทุกแถวในตาราง)",
    wrongWhy: [
      "ถูกต้อง — มีเฉพาะ Projection",
      "ไม่มี WHERE จึงไม่มี Selection",
      "ไม่มี WHERE จึงไม่เกิด Selection",
      "มีตารางเดียวและไม่มี WHERE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-024", domain: "2", objective: "2.1", type: "multiple", difficulty: "understand",
    question: "ข้อใดเป็นจริงเกี่ยวกับการใช้ SELECT * FROM employees;? (เลือก 2 ข้อ)",
    options: [
      "แสดงทุกคอลัมน์ของตาราง EMPLOYEES ตามลำดับที่นิยามไว้ในฐานข้อมูล",
      "อาจทำให้แอปพลิเคชันเสียหายหรือช้าลงใน Production หากมีการเพิ่มคอลัมน์ใหม่หรือมีคอลัมน์ขนาดใหญ่",
      "ไม่แสดงแถวที่มีค่า NULL ในคอลัมน์ commission_pct",
      "เรียงลำดับผลลัพธ์ตาม employee_id จากน้อยไปมากให้โดยอัตโนมัติเสมอ"
    ],
    answer: [0, 1],
    explanation: "SELECT * ดึงทุกคอลัมน์ตามลำดับใน Data Dictionary แต่ไม่ควรใช้ใน Production เพราะกระทบ Bandwidth และโครงสร้างที่อาจเปลี่ยนได้",
    wrongWhy: [
      "ถูกต้อง — ดึงทุกคอลัมน์ตามลำดับนิยาม",
      "ถูกต้อง — เป็นเหตุผลที่ไม่แนะนำให้ใช้ SELECT * ใน Production",
      "SELECT * ดึงทุกแถวรวมแถวที่มี NULL ด้วย",
      "SQL ไม่รับประกันลำดับแถวหากไม่ระบุ ORDER BY"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-025", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "ในคำสั่ง SELECT ตารางระบบ DUAL มีโครงสร้างอย่างไร?",
    options: [
      "มี 1 แถว 1 คอลัมน์ชื่อ DUMMY เก็บค่า 'X'",
      "มี 2 แถว 2 คอลัมน์สำหรับเก็บค่า TRUE และ FALSE",
      "เป็นตารางว่างที่ไม่มีแถวเลย ใช้สำหรับสร้างตารางใหม่",
      "เป็นตารางเก็บรายชื่อพนักงานทั้งหมดใน HR Schema"
    ],
    answer: [0],
    explanation: "DUAL เป็นตารางพิเศษของระบบที่มี 1 แถว 1 คอลัมน์ (DUMMY VARCHAR2(1) = 'X') เพื่อให้ SELECT นิพจน์หรือฟังก์ชันได้ผลลัพธ์ 1 แถวพอดี",
    wrongWhy: [
      "ถูกต้อง — 1 แถว 1 คอลัมน์ (DUMMY = 'X')",
      "DUAL ไม่ได้มี 2 แถว 2 คอลัมน์",
      "ถ้าตารางไม่มีแถว SELECT จะคืน 0 แถว",
      "ตารางพนักงานคือ EMPLOYEES"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Selecting-from-the-DUAL-Table.html" },

  { id: "SQL-026", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ในคำสั่ง SELECT ใน SQL*Plus หรือ SQLcl หากไม่ระบุการจัดรูปแบบเพิ่มเติม คอลัมน์ชนิด DATE และ NUMBER จะจัดชิดด้านใด?",
    options: [
      "ทั้ง NUMBER และ DATE จัดชิดขวา ส่วน VARCHAR2 จัดชิดซ้าย",
      "NUMBER จัดชิดขวา ส่วน DATE และ VARCHAR2 จัดชิดซ้าย",
      "ทุกชนิดข้อมูลจัดชิดซ้ายทั้งหมด",
      "DATE จัดกึ่งกลาง ส่วน NUMBER จัดชิดขวา"
    ],
    answer: [0],
    explanation: "ในเครื่องมือ Oracle CLI (SQL*Plus/SQLcl) ค่าเริ่มต้นของคอลัมน์ NUMBER และ DATE จะจัดชิดขวา (Right-aligned) ส่วนตัวอักษรจัดชิดซ้าย",
    wrongWhy: [
      "ถูกต้อง — NUMBER และ DATE ชิดขวา, ตัวอักษรชิดซ้าย",
      "DATE จัดชิดขวาเช่นเดียวกับ NUMBER",
      "NUMBER และ DATE ไม่ได้ชิดซ้าย",
      "ไม่มีการจัดกึ่งกลางเป็นค่าเริ่มต้น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqpug/formatting-SQLPlus-reports.html" },

  { id: "SQL-027", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของคำสั่ง SELECT 10 + 5 * 2 - 4 / 2 FROM dual; คือข้อใด?",
    options: [
      "18",
      "13",
      "28",
      "15"
    ],
    answer: [0],
    explanation: "คูณและหารทำก่อนจากซ้ายไปขวา: 5 * 2 = 10 และ 4 / 2 = 2 จากนั้นทำบวกลบจากซ้ายไปขวา: 10 + 10 - 2 = 18",
    wrongWhy: [
      "ถูกต้อง — 10 + (5*2) - (4/2) = 10 + 10 - 2 = 18",
      "13 เกิดจากการคำนวณจากซ้ายไปขวาโดยไม่สนลำดับ * และ /",
      "28 เกิดจากการคำนวณผิดลำดับ",
      "15 ไม่ตรงกับลำดับตัวดำเนินการ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Operators.html" },

  { id: "SQL-028", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "พนักงานคนหนึ่งมี salary = 8000 และ commission_pct = NULL คำสั่งใดจะคืนค่า NULL สำหรับพนักงานคนนี้?",
    options: [
      "SELECT 12 * salary + (12 * salary * commission_pct) FROM employees;",
      "SELECT 12 * salary FROM employees;",
      "SELECT last_name || commission_pct FROM employees;",
      "SELECT 12 * salary + NVL(commission_pct, 0) FROM employees;"
    ],
    answer: [0],
    explanation: "นิพจน์คณิตศาสตร์ที่มี NULL ร่วมคำนวณ (12 * salary * NULL) จะได้ NULL และเมื่อนำไปบวกกับ 12 * salary ผลลัพธ์ทั้งหมดจึงกลายเป็น NULL (NULL Propagation)",
    wrongWhy: [
      "ถูกต้อง — เกิด NULL Propagation ในสูตรคณิตศาสตร์",
      "12 * 8000 = 96000 ไม่เป็น NULL",
      "ตัวดำเนินการ || ใน Oracle ถือว่า NULL เป็นสตริงว่าง จึงคืน last_name",
      "NVL(NULL, 0) แปลง NULL เป็น 0 จึงคำนวณได้ 96000"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html" },

  { id: "SQL-029", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "ข้อใดอธิบายความหมายของค่า NULL ใน Oracle SQL ได้ถูกต้อง?",
    options: [
      "ค่าที่ไม่มีอยู่ ไม่ทราบ หรือไม่สามารถระบุได้ — ไม่เท่ากับ 0 และไม่เท่ากับช่องว่าง (' ')",
      "ค่าตัวเลขศูนย์ (0) สำหรับคอลัมน์ชนิด NUMBER",
      "อักขระช่องว่าง 1 ตัว (' ') สำหรับคอลัมน์ชนิด VARCHAR2",
      "ค่า Boolean ที่เทียบเท่ากับ FALSE เสมอ"
    ],
    answer: [0],
    explanation: "NULL หมายถึงค่าที่ไม่มีอยู่หรือไม่ทราบค่า มีสถานะแตกต่างจากเลข 0 และแตกต่างจากอักขระช่องว่าง ' ' (แม้ใน Oracle สตริงว่าง '' จะถูกมองเป็น NULL ก็ตาม)",
    wrongWhy: [
      "ถูกต้อง — NULL ไม่ใช่ 0 และไม่ใช่ ' '",
      "0 เป็นค่าตัวเลขที่มีอยู่จริง ไม่ใช่ NULL",
      "' ' มีความยาว 1 ตัวอักษร ไม่ใช่ NULL",
      "NULL ในตรรกะให้ผล UNKNOWN ไม่ใช่ FALSE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html" },

  { id: "SQL-030", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "ต้องการคำนวณเงินเดือนทั้งปีบวกโบนัส 500 ต่อเดือน (คือเอา salary บวก 500 ก่อน แล้วคูณ 12 เดือน) ข้อใดเขียนสูตรถูกต้อง?",
    options: [
      "SELECT (salary + 500) * 12 FROM employees;",
      "SELECT salary + 500 * 12 FROM employees;",
      "SELECT salary * 12 + 500 FROM employees;",
      "SELECT 12 * salary + 500 FROM employees;"
    ],
    answer: [0],
    explanation: "ต้องใช้วงเล็บ (salary + 500) เพื่อบังคับให้บวก 500 ก่อนคูณ 12 มิฉะนั้นเครื่องหมาย * จะถูกทำก่อน +",
    wrongWhy: [
      "ถูกต้อง — วงเล็บมีความสำคัญสูงสุด",
      "คูณ 500 * 12 = 6000 ก่อนแล้วค่อยบวก salary (ได้ผลน้อยกว่า)",
      "บวก 500 แค่ครั้งเดียว ไม่ใช่ต่อเดือน",
      "บวก 500 แค่ครั้งเดียวเช่นกัน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Operators.html" },

  { id: "SQL-031", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "ใน Oracle SQL ผลลัพธ์ของนิพจน์ hire_date + 14 คืออะไร?",
    options: [
      "วันที่ที่ถัดจาก hire_date ไปอีก 14 วัน",
      "วันที่ที่ถัดจาก hire_date ไปอีก 14 เดือน",
      "วันที่ที่ถัดจาก hire_date ไปอีก 14 ชั่วโมง",
      "เกิดข้อผิดพลาดเพราะบวกตัวเลขกับ DATE ไม่ได้"
    ],
    answer: [0],
    explanation: "ใน Oracle SQL ตัวเลขที่บวกหรือลบกับคอลัมน์ชนิด DATE จะมีหน่วยเป็น 'วัน' เสมอ (หากต้องการบวกชั่วโมงให้ใช้ + 14/24)",
    wrongWhy: [
      "ถูกต้อง — DATE + number หน่วยเป็นวัน",
      "การบวกเดือนต้องใช้ฟังก์ชัน ADD_MONTHS(hire_date, 14)",
      "การบวกชั่วโมงต้องหาร 24 เช่น hire_date + 14/24",
      "Oracle รองรับการบวกลบตัวเลขกับ DATE โดยตรง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Datetime-Arithmetic.html" },

  { id: "SQL-032", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "นิพจน์ใดต่อไปนี้จะทำให้เกิดข้อผิดพลาดเมื่อรันบนคอลัมน์ชนิด DATE?",
    options: [
      "SELECT hire_date + sysdate FROM employees;",
      "SELECT sysdate - hire_date FROM employees;",
      "SELECT hire_date - 7 FROM employees;",
      "SELECT hire_date + 1/24 FROM employees;"
    ],
    answer: [0],
    explanation: "ใน Oracle ไม่สามารถนำ DATE มาบวกกับ DATE ได้ (ORA-00975: date + date not allowed) สามารถทำได้เฉพาะ DATE - DATE หรือ DATE +/- NUMBER",
    wrongWhy: [
      "ถูกต้อง — DATE + DATE ไม่ได้รับอนุญาตและเกิด Error",
      "DATE - DATE ถูกต้องและคืนค่าจำนวนวันเป็น NUMBER",
      "DATE - NUMBER ถูกต้อง (ถอยหลัง 7 วัน)",
      "DATE + 1/24 ถูกต้อง (บวกเพิ่ม 1 ชั่วโมง)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Datetime-Arithmetic.html" },

  { id: "SQL-033", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "ใน Oracle Database เมื่อนำข้อความ 'Oracle' มาเชื่อมกับ NULL ด้วย SELECT 'Oracle' || NULL || '26' FROM dual; จะได้ผลลัพธ์ใด?",
    options: [
      "'Oracle26'",
      "NULL",
      "'OracleNULL26'",
      "เกิดข้อผิดพลาด ORA-01722"
    ],
    answer: [0],
    explanation: "ใน Oracle ตัวดำเนินการเชื่อมสตริง (||) ปฏิบัติต่อค่า NULL เหมือนสตริงว่าง ('') ต่างจากตัวดำเนินการคณิตศาสตร์ที่แพร่กระจาย NULL",
    wrongWhy: [
      "ถูกต้อง — คืนค่า 'Oracle26'",
      "|| ไม่ทำให้ผลลัพธ์เป็น NULL (ต่างจาก + ในคณิตศาสตร์)",
      "Oracle ไม่แปลง NULL เป็นคำว่า 'NULL'",
      "ไม่เกิด Error เพราะเป็นการต่อสตริง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Concatenation-Operator.html" },

  { id: "SQL-034", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "หากต้องการแสดงค่า NULL ในผลลัพธ์เป็นคำว่า 'N/A' หรือ 0 เพื่อไม่ให้สูตรคณิตศาสตร์พัง ควรใช้อะไรใน SELECT?",
    options: [
      "ฟังก์ชัน NVL หรือ COALESCE",
      "ตัวดำเนินการ = NULL",
      "คำสั่ง DISTINCT",
      "อัญประกาศคู่ \"NULL\""
    ],
    answer: [0],
    explanation: "NVL(col, 0) หรือ COALESCE(col, 0) จะแทนที่ค่า NULL ด้วยค่าสำรองที่กำหนด ทำให้การคำนวณคณิตศาสตร์ดำเนินต่อได้",
    wrongWhy: [
      "ถูกต้อง — NVL และ COALESCE ใช้แทนที่ค่า NULL",
      "= NULL ใช้ไม่ได้แม้ใน WHERE และไม่ช่วยแทนค่า",
      "DISTINCT ใช้ตัดแถวซ้ำ",
      "\"NULL\" เป็นเพียงชื่อ Alias หรือข้อความ ไม่ได้แปลงค่า NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL.html" },

  { id: "SQL-035", domain: "2", objective: "2.2", type: "multiple", difficulty: "understand",
    question: "ข้อใดให้ผลลัพธ์เป็นค่า NULL ใน Oracle SQL? (เลือก 2 ข้อ)",
    options: [
      "SELECT 500 / NULL FROM dual;",
      "SELECT '' FROM dual;",
      "SELECT 'SQL' || NULL FROM dual;",
      "SELECT 500 * 0 FROM dual;"
    ],
    answer: [0, 1],
    explanation: "500 / NULL ให้ผลเป็น NULL (NULL arithmetic propagation) และใน Oracle สตริงว่าง '' ถูกจัดเก็บและประเมินเป็น NULL",
    wrongWhy: [
      "ถูกต้อง — คณิตศาสตร์กับ NULL ได้ NULL",
      "ถูกต้อง — สตริงว่าง '' ใน Oracle คือ NULL",
      "'SQL' || NULL คืนค่า 'SQL'",
      "500 * 0 คืนค่า 0 ไม่ใช่ NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html" },

  { id: "SQL-036", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "ตาราง EMPLOYEES มี 107 แถว โดยมี 35 แถวที่มีค่า commission_pct ไม่เป็น NULL เมื่อรัน SELECT salary * commission_pct FROM employees; จะคืนผลลัพธ์กี่แถว?",
    options: [
      "107 แถว (โดย 72 แถวมีค่าเป็น NULL)",
      "35 แถว (ตัดแถวที่คำนวณได้ NULL ทิ้งอัตโนมัติ)",
      "72 แถว",
      "0 แถว"
    ],
    answer: [0],
    explanation: "การคำนวณนิพจน์ใน SELECT ไม่ได้กรองแถวออก แถวที่ commission_pct เป็น NULL จะยังคงแสดงผลลัพธ์เป็นค่า NULL รวมครบทั้ง 107 แถว",
    wrongWhy: [
      "ถูกต้อง — SELECT ไม่มี WHERE จึงคืนครบ 107 แถว",
      "SELECT ไม่ได้ตัดแถวที่เป็น NULL ออก",
      "ไม่ได้กรองเฉพาะแถว NULL",
      "คืนครบทั้งตาราง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html" },

  { id: "SQL-037", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "ลำดับการประมวลผลเชิงตรรกะ (Logical Execution Order) ของ SQL SELECT Clause ต่างๆ ข้อใดเรียงถูกต้อง?",
    options: [
      "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY",
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY",
      "FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY",
      "WHERE → FROM → GROUP BY → SELECT → HAVING → ORDER BY"
    ],
    answer: [0],
    explanation: "ฐานข้อมูลเริ่มจากหาแหล่งข้อมูล (FROM) → กรองแถว (WHERE) → จัดกลุ่ม (GROUP BY) → กรองกลุ่ม (HAVING) → เลือก/คำนวณคอลัมน์ (SELECT) → เรียงลำดับ (ORDER BY)",
    wrongWhy: [
      "ถูกต้อง — นี่คือลำดับ Logical Execution Order ที่แท้จริง",
      "นี่คือลำดับการเขียน (Writing Order) ไม่ใช่ลำดับการประมวลผล",
      "WHERE ต้องทำก่อน SELECT",
      "FROM ต้องมาก่อน WHERE เสมอ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-038", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "คำสั่ง SELECT salary * 12 AS Annual_Salary FROM employees; จะแสดงชื่อหัวคอลัมน์ในผลลัพธ์เป็นอย่างไร?",
    options: [
      "ANNUAL_SALARY",
      "Annual_Salary",
      "annual_salary",
      "\"Annual_Salary\""
    ],
    answer: [0],
    explanation: "ใน Oracle Column Alias ที่ไม่ได้ครอบด้วย Double Quotes (\"...\") จะถูกแปลงเป็นตัวพิมพ์ใหญ่ทั้งหมด (UPPERCASE) โดยอัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — ไม่ใส่ Double Quotes จะแสดงเป็นตัวพิมพ์ใหญ่ทั้งหมด",
      "จะได้ Annual_Salary เฉพาะเมื่อเขียน AS \"Annual_Salary\"",
      "Oracle ไม่แปลง Alias เป็นตัวพิมพ์เล็ก",
      "Double Quotes ไม่ถูกพิมพ์ออกมาในหัวคอลัมน์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-039", domain: "2", objective: "2.3", type: "multiple", difficulty: "understand",
    question: "กรณีใดบ้างที่จำเป็นต้องครอบ Column Alias ด้วยเครื่องหมาย Double Quotes (\"...\")? (เลือก 2 ข้อ)",
    options: [
      "Alias มีช่องว่างอยู่ข้างใน เช่น \"Annual Salary\"",
      "Alias ต้องการคงตัวพิมพ์เล็ก-ใหญ่ตามที่เขียน เช่น \"NetPay\"",
      "Alias ใช้คีย์เวิร์ด AS นำหน้า",
      "Alias เป็นคำภาษาอังกฤษล้วนตัวพิมพ์ใหญ่เช่น SALARY"
    ],
    answer: [0, 1],
    explanation: "Double Quotes จำเป็นเมื่อ Alias มีช่องว่าง อักขระพิเศษ ขึ้นต้นด้วยตัวเลข เป็น Reserved Word หรือต้องการรักษารูปแบบตัวพิมพ์เล็ก-ใหญ่",
    wrongWhy: [
      "ถูกต้อง — Alias ที่มีช่องว่างต้องครอบด้วย \"...\"",
      "ถูกต้อง — ต้องครอบด้วย \"...\" เพื่อไม่ให้ถูกแปลงเป็นตัวพิมพ์ใหญ่ทั้งหมด",
      "คีย์เวิร์ด AS ไม่ได้บังคับให้ใช้ Double Quotes",
      "คำภาษาอังกฤษปกติไม่ต้องครอบ Double Quotes"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Database-Object-Names-and-Qualifiers.html" },

  { id: "SQL-040", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "ข้อใดใช้ Alternative Quote Operator (q'[]') เพื่อแสดงข้อความ Employee's Salary ได้ถูกต้อง?",
    options: [
      "SELECT last_name || q'['s Salary]' FROM employees;",
      "SELECT last_name || q'[Employee''s Salary]' FROM employees;",
      "SELECT last_name || q\"[Employee's Salary]\" FROM employees;",
      "SELECT last_name || 'Employee's Salary' FROM employees;"
    ],
    answer: [0],
    explanation: "Alternative Quote Operator เขียนในรูปแบบ q'<delimiter>...<delimiter>' โดยใช้ Single Quotes ครอบทั้งหมด และข้างในไม่ต้องซ้อน ''",
    wrongWhy: [
      "ถูกต้อง — ใช้ q'[...]' และเขียน ' ข้างในได้ตรงๆ",
      "ถ้าใช้ q'[]' แล้วเขียน '' จะแสดงเครื่องหมาย ' สองตัวติดกัน",
      "ห้ามใช้ Double Quotes กับ q-quote operator",
      "Single Quote ตรงกลางทำให้สตริงปิดก่อนเวลาและเกิด Syntax Error"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Literals.html" },

  { id: "SQL-041", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "พิจารณาคำสั่ง:\nSELECT department_id, DISTINCT job_id FROM employees;\nผลลัพธ์ของการรันคำสั่งนี้คือข้อใด?",
    options: [
      "เกิด Syntax Error (ORA-00936) เพราะ DISTINCT ต้องวางไว้หลัง SELECT ทันทีเท่านั้น",
      "แสดงค่า department_id ทั้งหมดคู่กับ job_id ที่ไม่ซ้ำกัน",
      "แสดงเฉพาะ job_id ที่ไม่ซ้ำกันโดยตัด department_id ทิ้ง",
      "ทำงานได้ปกติเหมือน SELECT DISTINCT department_id, job_id"
    ],
    answer: [0],
    explanation: "คีย์เวิร์ด DISTINCT (หรือ UNIQUE) ต้องอยู่หลัง SELECT ตัวแรกสุดเท่านั้น ห้ามนำไปวางคั่นกลางระหว่างรายชื่อคอลัมน์",
    wrongWhy: [
      "ถูกต้อง — เกิด ORA-00936: missing expression",
      "SQL ไม่อนุญาตให้ทำ DISTINCT เฉพาะคอลัมน์หลัง",
      "ไม่ทำงานและแจ้ง Syntax Error",
      "ต้องย้าย DISTINCT ไปอยู่หน้า department_id"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-042", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "เมื่อรันคำสั่ง SELECT DISTINCT department_id, job_id FROM employees; ระบบจะตัดแถวที่ซ้ำกันอย่างไร?",
    options: [
      "ตัดแถวที่ค่าคู่ (department_id, job_id) เหมือนกันทั้งสองคอลัมน์ รวมถึง (NULL, NULL) ก็นับว่าซ้ำกัน",
      "ตัดซ้ำเฉพาะคอลัมน์ department_id ตัวแรกเท่านั้น",
      "ตัดแถวที่มี department_id เป็น NULL ทิ้งทั้งหมด",
      "เกิดข้อผิดพลาดเพราะ DISTINCT ใช้ได้กับคอลัมน์เดียวเท่านั้น"
    ],
    answer: [0],
    explanation: "DISTINCT ตรวจสอบความซ้ำซ้อนจากทุกคอลัมน์รวมกันเป็นชุด (Tuple) และถือว่าค่า NULL ในกลุ่มคอลัมน์เดียวกันซ้ำกัน จึงเหลือเพียง 1 แถว",
    wrongWhy: [
      "ถูกต้อง — ตรวจสอบทั้งชุดคอลัมน์ที่เลือก",
      "ไม่ตัดเฉพาะคอลัมน์แรก",
      "DISTINCT ไม่ได้ลบค่า NULL ออก (ยังเก็บไว้ 1 แถว)",
      "DISTINCT ใช้ได้กับหลายคอลัมน์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-043", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "ใน Oracle SQL คีย์เวิร์ดใดทำงานเหมือนกับ DISTINCT ทุกประการ?",
    options: [
      "UNIQUE",
      "ONLY",
      "SINGLE",
      "PRIMARY"
    ],
    answer: [0],
    explanation: "Oracle รองรับคีย์เวิร์ด UNIQUE เป็น Synonym ของ DISTINCT ในคำสั่ง SELECT เช่น SELECT UNIQUE job_id FROM employees;",
    wrongWhy: [
      "ถูกต้อง — UNIQUE ใน SELECT ทำงานเหมือน DISTINCT",
      "ONLY ใช้ใน FETCH FIRST n ROWS ONLY",
      "ไม่มีคีย์เวิร์ด SINGLE ใน SELECT",
      "PRIMARY ใช้ใน PRIMARY KEY"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-044", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "เหตุใดคำสั่งด้านล่างจึงเกิดข้อผิดพลาด ORA-00904: \"ANNUAL_SAL\": invalid identifier?\nSELECT employee_id, salary * 12 AS annual_sal\nFROM employees\nWHERE annual_sal > 100000;",
    options: [
      "เพราะ WHERE ถูกประมวลผลก่อน SELECT จึงยังไม่รู้จัก Column Alias ชื่อ annual_sal",
      "เพราะห้ามใช้เครื่องหมายคูณ (*) ร่วมกับ Alias",
      "เพราะต้องเขียน annual_sal เป็น \"annual_sal\" ใน WHERE",
      "เพราะ WHERE ใช้เปรียบเทียบกับค่าเกิน 100000 ไม่ได้"
    ],
    answer: [0],
    explanation: "ตาม Logical Execution Order นั้น FROM → WHERE → SELECT; ดังนั้นขณะประมวลผล WHERE ตัวแปร annual_sal ยังไม่ถูกสร้างขึ้น (ต้องเขียน WHERE salary * 12 > 100000 แทน)",
    wrongWhy: [
      "ถูกต้อง — WHERE ประมวลผลก่อน SELECT",
      "ใช้ * ร่วมกับ Alias ได้ตามปกติ",
      "ต่อให้ใส่ Double Quotes ก็ยัง Error ใน WHERE อยู่ดี",
      "WHERE เปรียบเทียบตัวเลขขนาดใดก็ได้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-045", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "ข้อใดแสดงผลลัพธ์ของ SELECT first_name || q'! works in !' || department_id AS info FROM employees WHERE employee_id = 100; (สมมติ first_name='Steven', department_id=90)?",
    options: [
      "Steven works in 90",
      "Steven! works in !90",
      "Stevenq'! works in !'90",
      "เกิด Syntax Error เพราะใช้ ! เป็นตัวคั่นใน q-quote ไม่ได้"
    ],
    answer: [0],
    explanation: "ใน q'!...!' เครื่องหมาย ! ทำหน้าที่เป็นตัวคั่นเปิด-ปิดสตริง (Delimiter) จึงไม่ถูกแสดงในผลลัพธ์ ได้ผลเป็น Steven works in 90",
    wrongWhy: [
      "ถูกต้อง — ! เป็นตัวคั่นของ q-quote และถูกตัดออก",
      "ตัวคั่น q-quote ไม่ปรากฏในผลลัพธ์",
      "q'!' เป็นไวยากรณ์ของ SQL ไม่ใช่ข้อความ",
      "Oracle รองรับตัวคั่นหลายตัวใน q-quote เช่น !, [], {}, (), <>"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Literals.html" },

  { id: "SQL-046", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "คำสั่งใดกำหนด Column Alias ได้ถูกต้องตามไวยากรณ์ของ Oracle SQL?",
    options: [
      "SELECT salary \"Monthly Pay\" FROM employees;",
      "SELECT salary AS 'Monthly Pay' FROM employees;",
      "SELECT salary = Monthly_Pay FROM employees;",
      "SELECT salary TO Monthly_Pay FROM employees;"
    ],
    answer: [0],
    explanation: "Column Alias ที่มีช่องว่างต้องครอบด้วย Double Quotes (\"...\") และคีย์เวิร์ด AS เป็น Optional จะใส่หรือไม่ใส่ก็ได้",
    wrongWhy: [
      "ถูกต้อง — ไม่ใส่ AS ก็ได้ และใช้ Double Quotes กับช่องว่าง",
      "ห้ามใช้ Single Quotes ('...') ตั้งชื่อ Alias (จะเกิด ORA-00923)",
      "ห้ามใช้เครื่องหมาย = ตั้งชื่อ Alias",
      "ห้ามใช้คีย์เวิร์ด TO ตั้งชื่อ Alias"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-047", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "ต้องการแสดงผลลัพธ์คอลัมน์เดียวเป็นข้อความ: King's job is AD_PRES โดยใช้คอลัมน์ last_name และ job_id ข้อใดเขียนถูกต้อง?",
    options: [
      "SELECT last_name || '''s job is ' || job_id FROM employees;",
      "SELECT last_name || ''s job is ' || job_id FROM employees;",
      "SELECT last_name || 's job is ' || job_id FROM employees;",
      "SELECT last_name + '''s job is ' + job_id FROM employees;"
    ],
    answer: [0],
    explanation: "การใส่ Single Quote 1 ตัวภายในสตริงปกติ ต้องเขียน '' (2 ตัว) บวกกับ ' ปิดหัวสตริงจึงเป็น '''s job is '",
    wrongWhy: [
      "ถูกต้อง — '' แทน ' หนึ่งตัว รวมกับ ' เปิดสตริงเป็น '''",
      "เกิด Syntax Error เพราะ ' ปิดสตริงก่อนเวลา",
      "ขาดเครื่องหมาย ' หน้าตัว s (จะได้ Kings job is AD_PRES)",
      "เครื่องหมาย + ใช้บวกเลข ไม่ใช่เชื่อมข้อความใน Oracle"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Literals.html" },

  { id: "SQL-048", domain: "2", objective: "2.3", type: "multiple", difficulty: "understand",
    question: "ข้อใดใช้ Alternative Quote Operator q'...' ได้ถูกต้องตามไวยากรณ์ Oracle? (เลือก 2 ข้อ)",
    options: [
      "q'<It's a sunny day>'",
      "q'(It's a sunny day)'",
      "q'{It's a sunny day]'",
      "q'[It's a sunny day}'"
    ],
    answer: [0, 1],
    explanation: "ตัวคั่นแบบวงเล็บคู่ (<>, (), [], {}) ต้องเปิดและปิดให้เข้าคู่กัน ได้แก่ <> คู่กัน, () คู่กัน, [] คู่กัน, {} คู่กัน",
    wrongWhy: [
      "ถูกต้อง — <...> เข้าคู่กัน",
      "ถูกต้อง — (...) เข้าคู่กัน",
      "เปิดด้วย { แต่ปิดด้วย ] ไม่เข้าคู่กัน จึง Error",
      "เปิดด้วย [ แต่ปิดด้วย } ไม่เข้าคู่กัน จึง Error"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Literals.html" },

  /* ================= DOMAIN 3 — Filtering & Sorting (24: 3.1=9, 3.2=7, 3.3=8) ================= */

  { id: "SQL-049", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของคำสั่ง:\nSELECT employee_id, last_name FROM employees WHERE commission_pct = NULL;\nจะเป็นอย่างไร?",
    options: [
      "คืน 0 แถวเสมอ แม้จะมีพนักงานที่ commission_pct เป็น NULL อยู่ถึง 72 คน",
      "คืน 72 แถวที่มี commission_pct เป็น NULL",
      "เกิด Syntax Error ORA-00936",
      "คืนทุกแถวในตาราง EMPLOYEES"
    ],
    answer: [0],
    explanation: "การเปรียบเทียบใดๆ กับ NULL ด้วย = หรือ <> จะให้ผลเป็น UNKNOWN เสมอ (ไม่ใช่ TRUE) จึงไม่มีแถวใดผ่าน WHERE (ต้องใช้ IS NULL)",
    wrongWhy: [
      "ถูกต้อง — = NULL คืน 0 แถวเสมอ",
      "จะได้ 72 แถวต่อเมื่อเปลี่ยนเป็น WHERE commission_pct IS NULL",
      "คำสั่งนี้รันผ่านโดยไม่ Error แต่คืน 0 แถว",
      "ไม่คืนทุกแถว"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Null-Conditions.html" },

  { id: "SQL-050", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "เงื่อนไข WHERE salary BETWEEN 3000 AND 5000 มีความหมายเทียบเท่ากับข้อใด?",
    options: [
      "WHERE salary >= 3000 AND salary <= 5000",
      "WHERE salary > 3000 AND salary < 5000",
      "WHERE salary >= 3000 OR salary <= 5000",
      "WHERE salary > 3000 AND salary <= 5000"
    ],
    answer: [0],
    explanation: "BETWEEN ... AND ... เป็นช่วงแบบ Inclusive คือรวมค่าขอบล่าง (3000) และค่าขอบบน (5000) ด้วย",
    wrongWhy: [
      "ถูกต้อง — รวมขอบทั้งสองฝั่ง",
      "ไม่ใช่ Exclusive (ไม่ตัด 3000 และ 5000 ออก)",
      "การใช้ OR จะทำให้ทุกค่าในโลกเป็นจริง",
      "รวมขอบล่าง 3000 ด้วย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/BETWEEN-Condition.html" },

  { id: "SQL-051", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "หากรันคำสั่ง SELECT last_name FROM employees WHERE manager_id NOT IN (100, 101, NULL); จะได้ผลลัพธ์กี่แถว?",
    options: [
      "0 แถวเสมอ",
      "ทุกแถวที่ manager_id ไม่ใช่ 100 และไม่ใช่ 101",
      "ทุกแถวที่ manager_id เป็น NULL",
      "เกิด Syntax Error เพราะใส่ NULL ใน NOT IN ไม่ได้"
    ],
    answer: [0],
    explanation: "NOT IN (100, 101, NULL) เทียบเท่า manager_id <> 100 AND manager_id <> 101 AND manager_id <> NULL ซึ่งเงื่อนไขสุดท้ายได้ UNKNOWN เสมอ ทำให้ AND ทั้งหมดไม่เป็น TRUE และคืน 0 แถว",
    wrongWhy: [
      "ถูกต้อง — กับดัก NOT IN กับ NULL จะคืน 0 แถวเสมอ",
      "ค่า NULL ในรายการทำลายเงื่อนไข AND ทั้งหมด",
      "ไม่คืนแถว NULL",
      "ไม่ Error แต่ได้ผลลัพธ์ว่างเปล่า"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/IN-Condition.html" },

  { id: "SQL-052", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "ต้องการค้นหาพนักงานที่มี job_id ขึ้นต้นด้วย 'IT_' (ต้องมีขีดล่าง _ อยู่จริง) ข้อใดเขียนเงื่อนไข LIKE ได้ถูกต้อง?",
    options: [
      "WHERE job_id LIKE 'IT\\_%' ESCAPE '\\'",
      "WHERE job_id LIKE 'IT_%'",
      "WHERE job_id LIKE 'IT*_%'",
      "WHERE job_id = 'IT_%'"
    ],
    answer: [0],
    explanation: "เนื่องจาก _ เป็น Wildcard แทนตัวอักษร 1 ตัว จึงต้องใช้ ESCAPE '\\' เพื่อบอกว่า \\_ หมายถึงอักขระ _ จริงๆ ไม่ใช่ Wildcard",
    wrongWhy: [
      "ถูกต้อง — ESCAPE ทำให้ _ เป็นตัวอักษรปกติ",
      "IT_% จะไปจับคู่ 'ITX123' ด้วยเพราะ _ แทนตัวอักษรใดก็ได้ 1 ตัว",
      "ไม่ใช้ * ใน Oracle LIKE และไม่มี ESCAPE",
      "เครื่องหมาย = จะหาข้อความตรงตัว 'IT_%' ไม่ใช่ Wildcard"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Pattern-matching-Conditions.html" },

  { id: "SQL-053", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ต้องการค้นหาพนักงานที่ first_name มีตัวอักษรตัวที่ 3 เป็นตัว 'a' เล็ก ข้อใดเขียน LIKE Pattern ได้ถูกต้อง?",
    options: [
      "WHERE first_name LIKE '__a%'",
      "WHERE first_name LIKE '%a%'",
      "WHERE first_name LIKE '_a%'",
      "WHERE first_name LIKE '??a*'"
    ],
    answer: [0],
    explanation: "ตัว _ สองตัวแรกแทนอักขระ 2 ตัวแรก (ตำแหน่ง 1 และ 2) ตามด้วย 'a' ในตำแหน่งที่ 3 และ % แทนตัวอักษรที่เหลือ",
    wrongWhy: [
      "ถูกต้อง — __a% คือตัวที่ 3 เป็น 'a'",
      "%a% หมายถึงมี 'a' อยู่ตำแหน่งใดก็ได้",
      "_a% หมายถึงตัวที่ 2 เป็น 'a'",
      "? และ * ไม่ใช่ Wildcard ของ Oracle SQL LIKE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Pattern-matching-Conditions.html" },

  { id: "SQL-054", domain: "3", objective: "3.1", type: "multiple", difficulty: "recall",
    question: "สัญลักษณ์ใดบ้างที่ใช้แทนความหมาย 'ไม่เท่ากับ' ใน Oracle SQL ได้อย่างถูกต้อง? (เลือก 2 ข้อ)",
    options: [
      "<>",
      "!=",
      "==",
      "><"
    ],
    answer: [0, 1],
    explanation: "Oracle SQL รองรับ <>, != และ ^= สำหรับการเปรียบเทียบไม่เท่ากัน (โดย <> เป็นมาตรฐาน ANSI)",
    wrongWhy: [
      "ถูกต้อง — <> เป็นมาตรฐาน ANSI",
      "ถูกต้อง — != ใช้ได้ใน Oracle SQL",
      "== เป็นของภาษาโปรแกรมมิ่ง ไม่ใช่ SQL",
      ">< ไม่มีในไวยากรณ์ SQL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comparison-Conditions.html" },

  { id: "SQL-055", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "คำสั่ง SELECT last_name FROM employees WHERE salary BETWEEN 10000 AND 5000; จะคืนผลลัพธ์อย่างไร?",
    options: [
      "คืน 0 แถว เพราะค่าต่ำสุดต้องอยู่หลัง BETWEEN และค่าสูงสุดอยู่หลัง AND",
      "คืนพนักงานที่มีเงินเดือนระหว่าง 5000 ถึง 10000 โดยอัตโนมัติ",
      "เกิด Syntax Error ORA-00907",
      "คืนพนักงานที่มีเงินเดือนน้อยกว่า 5000 หรือมากกว่า 10000"
    ],
    answer: [0],
    explanation: "Oracle แปล BETWEEN a AND b เป็น col >= a AND col <= b ดังนั้น salary >= 10000 AND salary <= 5000 จึงไม่มีวันเป็นจริงและคืน 0 แถว",
    wrongWhy: [
      "ถูกต้อง — ต้องใส่ค่าน้อยไว้หน้า ค่ามากไว้หลัง",
      "Oracle ไม่สลับขอบล่าง-ขอบบนให้อัตโนมัติ",
      "ไม่เกิด Syntax Error",
      "ไม่ได้กลับช่วงค่าให้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/BETWEEN-Condition.html" },

  { id: "SQL-056", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "เงื่อนไข WHERE department_id IN (10, 20, NULL) มีผลลัพธ์ต่างจาก NOT IN (10, 20, NULL) อย่างไร?",
    options: [
      "IN (10, 20, NULL) ยังคืนแถวที่ department_id เป็น 10 หรือ 20 ได้ เพราะใช้ตรรกะ OR",
      "IN (10, 20, NULL) คืน 0 แถวเช่นเดียวกันกับ NOT IN",
      "IN (10, 20, NULL) คืนแถวที่ department_id เป็น NULL ด้วย",
      "NOT IN (10, 20, NULL) คืนแถวที่เป็น NULL เท่านั้น"
    ],
    answer: [0],
    explanation: "IN (10, 20, NULL) แปลว่า dep=10 OR dep=20 OR dep=NULL; ในตรรกะ 3 ค่า TRUE OR UNKNOWN = TRUE จึงยังคืนแถว 10 และ 20 ได้",
    wrongWhy: [
      "ถูกต้อง — OR กับ UNKNOWN ยังเป็น TRUE ได้เมื่ออีกฝั่งเป็น TRUE",
      "ต่างกัน: IN ยังทำงานกับค่าที่ไม่ใช่ NULL ในชุดได้",
      "dep = NULL ได้ UNKNOWN จึงไม่คืนแถว NULL",
      "NOT IN ที่มี NULL คืน 0 แถว"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/IN-Condition.html" },

  { id: "SQL-057", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "ต้องการกรองพนักงานที่ได้รับค่าคอมมิชชัน (commission_pct มีค่า ไม่ว่าง) ต้องเขียน WHERE อย่างไร?",
    options: [
      "WHERE commission_pct IS NOT NULL",
      "WHERE commission_pct <> NULL",
      "WHERE commission_pct != 0",
      "WHERE NOT commission_pct = NULL"
    ],
    answer: [0],
    explanation: "การตรวจสอบว่าคอลัมน์ไม่เป็น NULL ต้องใช้ IS NOT NULL เท่านั้น",
    wrongWhy: [
      "ถูกต้อง — IS NOT NULL",
      "<> NULL ให้ผล UNKNOWN และคืน 0 แถว",
      "!= 0 จะไม่ตรงกับ NULL (ผลเป็น UNKNOWN)",
      "NOT (UNKNOWN) ก็ยังคงได้ UNKNOWN"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Null-Conditions.html" },

  { id: "SQL-058", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "ลำดับความสำคัญ (Precedence) ของตัวดำเนินการตรรกะจากสูงไปต่ำใน Oracle SQL คือข้อใด?",
    options: [
      "NOT → AND → OR",
      "AND → OR → NOT",
      "OR → AND → NOT",
      "ประเมินจากซ้ายไปขวาเท่ากันหมด"
    ],
    answer: [0],
    explanation: "ลำดับความสำคัญคือ NOT สูงสุด ตามด้วย AND และ OR ต่ำสุด (หากต้องการเปลี่ยนลำดับต้องใช้วงเล็บ)",
    wrongWhy: [
      "ถูกต้อง — NOT > AND > OR",
      "NOT สูงกว่า AND และ OR",
      "ลำดับกลับด้านทั้งหมด",
      "AND ทำก่อน OR เสมอเมื่อไม่มีวงเล็บ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-059", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "พิจารณาคำสั่ง:\nSELECT last_name, job_id, salary FROM employees\nWHERE job_id = 'SA_REP' OR job_id = 'AD_PRES' AND salary > 15000;\nพนักงานคนใดบ้างที่จะติดเข้ามาในผลลัพธ์?",
    options: [
      "พนักงาน SA_REP ทุกคน (ไม่ว่าเงินเดือนเท่าไร) และพนักงาน AD_PRES ที่เงินเดือนมากกว่า 15,000",
      "เฉพาะพนักงาน SA_REP หรือ AD_PRES ที่มีเงินเดือนมากกว่า 15,000 ทั้งคู่",
      "เฉพาะพนักงาน AD_PRES ที่มีเงินเดือนมากกว่า 15,000 เท่านั้น",
      "พนักงานทุกคนในตาราง EMPLOYEES"
    ],
    answer: [0],
    explanation: "เนื่องจาก AND มีความสำคัญสูงกว่า OR คำสั่งนี้จึงถูกตีความเป็น: job_id = 'SA_REP' OR (job_id = 'AD_PRES' AND salary > 15000)",
    wrongWhy: [
      "ถูกต้อง — AND ถูกจับคู่กับ AD_PRES ก่อน OR",
      "จะได้ผลแบบนี้ต่อเมื่อใส่วงเล็บ (job_id = 'SA_REP' OR job_id = 'AD_PRES') AND salary > 15000",
      "ลืมนับฝั่ง OR job_id = 'SA_REP'",
      "มีเงื่อนไขกรองอยู่ ไม่ได้คืนทุกคน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-060", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "ในตรรกะ 3 ค่า (3-Valued Logic) ของ SQL ผลลัพธ์ของ TRUE AND UNKNOWN และ FALSE OR UNKNOWN คืออะไรตามลำดับ?",
    options: [
      "UNKNOWN และ UNKNOWN",
      "TRUE และ FALSE",
      "FALSE และ TRUE",
      "UNKNOWN และ FALSE"
    ],
    answer: [0],
    explanation: "TRUE AND UNKNOWN = UNKNOWN (ขึ้นอยู่กับค่าที่ไม่รู้); FALSE OR UNKNOWN = UNKNOWN (ขึ้นอยู่กับค่าที่ไม่รู้เช่นกัน)",
    wrongWhy: [
      "ถูกต้อง — ทั้งคู่ให้ผล UNKNOWN",
      "FALSE OR UNKNOWN ไม่สามารถสรุปเป็น FALSE ได้",
      "TRUE AND UNKNOWN ไม่สามารถสรุปเป็น FALSE ได้",
      "FALSE OR UNKNOWN ไม่ใช่ FALSE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-061", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "ต้องการหาพนักงานในแผนก 50 หรือ 80 ที่มีเงินเดือนมากกว่า 10,000 ข้อใดเขียน WHERE ถูกต้อง?",
    options: [
      "WHERE (department_id = 50 OR department_id = 80) AND salary > 10000",
      "WHERE department_id = 50 OR department_id = 80 AND salary > 10000",
      "WHERE department_id = 50 AND department_id = 80 AND salary > 10000",
      "WHERE department_id IN (50, 80) OR salary > 10000"
    ],
    answer: [0],
    explanation: "ต้องใส่วงเล็บครอบเงื่อนไข OR เพื่อบังคับให้ตรวจแผนก 50 หรือ 80 ก่อนนำไป AND กับ salary > 10000 (หรือใช้ department_id IN (50, 80) AND salary > 10000)",
    wrongWhy: [
      "ถูกต้อง — วงเล็บป้องกันกับดัก Precedence ของ AND/OR",
      "ไม่มีวงเล็บจะทำให้พนักงานแผนก 50 เงินเดือนน้อยกว่า 10,000 ติดมาด้วย",
      "คอลัมน์เดียวเป็น 50 และ 80 พร้อมกันไม่ได้",
      "การใช้ OR จะดึงพนักงานทุกแผนกที่เงินเดือน > 10000 มาด้วย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-062", domain: "3", objective: "3.2", type: "multiple", difficulty: "understand",
    question: "เงื่อนไขใดที่ให้ผลลัพธ์เหมือนกับ WHERE NOT (salary >= 5000 AND salary <= 10000)? (เลือก 2 ข้อ)",
    options: [
      "WHERE salary NOT BETWEEN 5000 AND 10000",
      "WHERE salary < 5000 OR salary > 10000",
      "WHERE salary < 5000 AND salary > 10000",
      "WHERE salary <= 5000 OR salary >= 10000"
    ],
    answer: [0, 1],
    explanation: "NOT (salary >= 5000 AND salary <= 10000) คือนอกช่วง [5000, 10000] ซึ่งตรงกับ NOT BETWEEN 5000 AND 10000 และ salary < 5000 OR salary > 10000",
    wrongWhy: [
      "ถูกต้อง — NOT BETWEEN",
      "ถูกต้อง — ตามกฎ De Morgan",
      "ตัวเลขเดียวจะน้อยกว่า 5000 และมากกว่า 10000 พร้อมกันไม่ได้",
      "5000 และ 10000 อยู่ในช่วงที่ถูก NOT ตัดออกไปแล้ว"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-063", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "ในตรรกะของ WHERE Clause แถวข้อมูลจะถูกส่งต่อไปยังผลลัพธ์เมื่อเงื่อนไขประเมินได้ค่าใด?",
    options: [
      "TRUE เท่านั้น",
      "TRUE หรือ UNKNOWN",
      "TRUE หรือ FALSE",
      "ที่ไม่ใช่ FALSE"
    ],
    answer: [0],
    explanation: "WHERE คัดเลือกเฉพาะแถวที่เงื่อนไขเป็น TRUE เท่านั้น ทั้ง FALSE และ UNKNOWN จะถูกคัดออก",
    wrongWhy: [
      "ถูกต้อง — WHERE ผ่านเฉพาะ TRUE",
      "UNKNOWN ถูกคัดออกใน WHERE",
      "FALSE ถูกคัดออก",
      "UNKNOWN ไม่ผ่านใน WHERE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-064", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "คำสั่ง SELECT last_name FROM employees WHERE NOT department_id = 50 AND salary > 5000; ตีความการทำงานอย่างไร?",
    options: [
      "NOT ผูกกับ department_id = 50 ก่อน แล้วจึง AND กับ salary > 5000",
      "NOT ปฏิเสธทั้ง (department_id = 50 AND salary > 5000)",
      "AND ทำก่อน NOT เสมอ",
      "เกิด Syntax Error เพราะต้องเขียน department_id NOT = 50"
    ],
    answer: [0],
    explanation: "NOT มีความสำคัญสูงกว่า AND ดังนั้น NOT department_id = 50 จะถูกประเมินก่อน แล้วค่อยนำผลไป AND กับ salary > 5000",
    wrongWhy: [
      "ถูกต้อง — NOT > AND",
      "จะเป็นแบบนั้นต่อเมื่อใส่วงเล็บ NOT (department_id = 50 AND salary > 5000)",
      "NOT สูงกว่า AND",
      "ไวยากรณ์ NOT col = val ถูกต้องตามมาตรฐาน SQL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Logical-Conditions.html" },

  { id: "SQL-065", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "ใน Oracle Database เมื่อเรียงลำดับด้วย ORDER BY commission_pct DESC โดยไม่ระบุ NULLS FIRST/LAST ค่า NULL จะอยู่ตำแหน่งใด?",
    options: [
      "อยู่บนสุด (แถวแรกๆ ของผลลัพธ์)",
      "อยู่ล่างสุด (แถวท้ายๆ ของผลลัพธ์)",
      "ถูกตัดออกจากผลลัพธ์ทั้งหมด",
      "กระจายปนกับค่า 0"
    ],
    answer: [0],
    explanation: "ใน Oracle ค่า NULL ถูกจัดเรียงเสมือนมีค่าสูงสุด ดังนั้น ASC จะวาง NULL ไว้ท้ายสุด (NULLS LAST) ส่วน DESC จะวาง NULL ไว้บนสุด (NULLS FIRST)",
    wrongWhy: [
      "ถูกต้อง — DESC ใน Oracle วาง NULL ไว้บนสุดเป็นค่าเริ่มต้น",
      "อยู่ล่างสุดเมื่อเรียง ASC",
      "ORDER BY ไม่ได้ตัดแถว NULL ออก",
      "NULL ไม่ได้รวมกับ 0"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-066", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "ต้องการเรียงลำดับพนักงานตาม commission_pct จากมากไปน้อย แต่ต้องการให้พนักงานที่ไม่มีค่าคอมมิชชัน (NULL) อยู่ท้ายสุดของตาราง ต้องเขียนอย่างไร?",
    options: [
      "ORDER BY commission_pct DESC NULLS LAST",
      "ORDER BY commission_pct DESC",
      "ORDER BY commission_pct ASC NULLS LAST",
      "ORDER BY commission_pct NULLS FIRST DESC"
    ],
    answer: [0],
    explanation: "ใส่ NULLS LAST ต่อท้าย DESC เพื่อบังคับให้ค่า NULL ไปอยู่ด้านล่างสุดของผลลัพธ์",
    wrongWhy: [
      "ถูกต้อง — DESC NULLS LAST",
      "DESC เฉยๆ จะเอา NULL ขึ้นบนสุด",
      "ASC เรียงจากน้อยไปมาก ไม่ใช่มากไปน้อย",
      "ลำดับคีย์เวิร์ดผิด (ASC/DESC ต้องมาก่อน NULLS FIRST/LAST)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-067", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "พิจารณาคำสั่ง:\nSELECT employee_id, last_name, salary * 12 annsal\nFROM employees\nORDER BY 3 DESC;\nคำสั่งนี้เรียงลำดับตามคอลัมน์ใด?",
    options: [
      "เรียงตาม annsal (salary * 12) จากมากไปน้อย",
      "เรียงตาม employee_id จากมากไปน้อย",
      "เรียงตาม last_name จาก Z ไป A",
      "เกิด Syntax Error เพราะ ORDER BY ห้ามใช้ตัวเลข"
    ],
    answer: [0],
    explanation: "Positional Sorting (ORDER BY 3) หมายถึงเรียงตามคอลัมน์ลำดับที่ 3 ในรายการ SELECT ซึ่งคือ salary * 12 annsal",
    wrongWhy: [
      "ถูกต้อง — คอลัมน์ที่ 3 คือ annsal",
      "employee_id เป็นคอลัมน์ที่ 1",
      "last_name เป็นคอลัมน์ที่ 2",
      "Oracle รองรับ Positional Sorting ใน ORDER BY"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-068", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "คำสั่ง ORDER BY department_id, salary DESC จะเรียงลำดับ department_id ในทิศทางใด?",
    options: [
      "ASC (น้อยไปมาก) เพราะ DESC ผูกกับคอลัมน์ salary เท่านั้น",
      "DESC (มากไปน้อย) ทั้งสองคอลัมน์",
      "เกิด Syntax Error เพราะต้องระบุ ASC ให้ department_id ด้วย",
      "ไม่เรียง department_id จะเรียงเฉพาะ salary"
    ],
    answer: [0],
    explanation: "ตัวระบุ ASC/DESC ใน ORDER BY มีผลเฉพาะกับคอลัมน์ที่อยู่ข้างหน้ามันเท่านั้น หากไม่ระบุจะใช้ค่าเริ่มต้นคือ ASC",
    wrongWhy: [
      "ถูกต้อง — department_id ASC, salary DESC",
      "DESC ไม่ได้กระจายย้อนหลังไปคอลัมน์ก่อนหน้า",
      "ASC เป็นค่าเริ่มต้น ไม่จำเป็นต้องเขียน",
      "เรียง department_id ก่อน แล้วภายในแผนกเดียวกันจึงเรียง salary DESC"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-069", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "ข้อใดคือความแตกต่างระหว่าง FETCH FIRST 5 ROWS ONLY กับ FETCH FIRST 5 ROWS WITH TIES?",
    options: [
      "WITH TIES จะดึงแถวเพิ่มเติมหลังแถวที่ 5 มาด้วย หากแถวเหล่านั้นมีค่า ORDER BY เท่ากับแถวที่ 5",
      "WITH TIES จะสุ่ม 5 แถวโดยไม่สนใจ ORDER BY",
      "ONLY จะตัดแถวที่มีค่าซ้ำกันออกให้เหลือไม่ซ้ำเลย",
      "WITH TIES ใช้ได้เฉพาะกับคอลัมน์ที่เป็นตัวอักษรเท่านั้น"
    ],
    answer: [0],
    explanation: "FETCH FIRST 5 ROWS WITH TIES จะรวมแถวที่มีค่า Sort Key เสมอกับอันดับที่ 5 เข้ามาในผลลัพธ์ด้วย (อาจได้มากกว่า 5 แถว)",
    wrongWhy: [
      "ถูกต้อง — WITH TIES รวมแถวที่เสมอกันท้ายอันดับ",
      "WITH TIES ต้องอาศัย ORDER BY เพื่อดูว่าแถวใดเสมอกัน",
      "ONLY แค่ตัดจำนวนแถวให้ไม่เกิน n แถว ไม่ได้ทำ DISTINCT",
      "ใช้ได้กับทุกชนิดข้อมูลที่ ORDER BY ได้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-070", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "ต้องการดึงรายชื่อพนักงานที่มีเงินเดือนสูงสุดอันดับที่ 6 ถึง 10 (ข้าม 5 คนแรก) โดยใช้ Row Limiting Clause ข้อใดถูกต้อง?",
    options: [
      "ORDER BY salary DESC OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY",
      "ORDER BY salary DESC FETCH FIRST 5 ROWS OFFSET 5 ROWS",
      "ORDER BY salary DESC OFFSET 6 ROWS FETCH NEXT 10 ROWS ONLY",
      "ORDER BY salary ASC OFFSET 5 ROWS FETCH NEXT 5 ROWS ONLY"
    ],
    answer: [0],
    explanation: "ต้องเขียน OFFSET ก่อน FETCH เสมอ: OFFSET 5 ROWS ข้ามแถวที่ 1–5 แล้ว FETCH NEXT 5 ROWS ONLY ดึงแถวที่ 6–10",
    wrongWhy: [
      "ถูกต้อง — OFFSET 5 แล้ว FETCH NEXT 5",
      "ลำดับ Clause ผิด (OFFSET ต้องอยู่หน้า FETCH)",
      "OFFSET 6 FETCH 10 จะข้าม 6 แถวแล้วดึง 10 แถว (อันดับ 7–16)",
      "ASC เรียงจากน้อยไปมาก ไม่ใช่เงินเดือนสูงสุด"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-071", domain: "3", objective: "3.3", type: "multiple", difficulty: "understand",
    question: "ข้อใดสามารถนำไปใช้ระบุใน ORDER BY Clause ของ Oracle SQL ได้? (เลือก 2 ข้อ)",
    options: [
      "Column Alias ที่ตั้งไว้ใน SELECT Clause",
      "คอลัมน์ของตารางที่ไม่ได้ถูกเลือกมาแสดงใน SELECT list (กรณีไม่ใช่ DISTINCT)",
      "Wildcard * เช่น ORDER BY *",
      "Group Function โดยไม่มี GROUP BY เมื่อมีคอลัมน์เดี่ยวปนใน SELECT"
    ],
    answer: [0, 1],
    explanation: "ORDER BY ทำงานหลัง SELECT จึงใช้ Column Alias ได้ และสามารถเรียงตามคอลัมน์ในตารางที่ไม่ได้แสดงใน SELECT ได้ (ยกเว้นเมื่อใช้ DISTINCT หรือ Set Operators)",
    wrongWhy: [
      "ถูกต้อง — ORDER BY รู้จัก Column Alias",
      "ถูกต้อง — เรียงตามคอลัมน์ที่ไม่ได้เลือกแสดงได้",
      "ORDER BY * ไม่ถูกต้องตามไวยากรณ์",
      "จะเกิด ORA-00937 not a single-group group function"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-072", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "คำสั่ง FETCH FIRST 10 PERCENT ROWS ONLY ในตารางที่มี 107 แถว จะคืนผลลัพธ์กี่แถว?",
    options: [
      "11 แถว (10% ของ 107 = 10.7 ปัดขึ้นเป็น 11)",
      "10 แถว (ปัดลงเสมอ)",
      "107 แถว",
      "เกิดข้อผิดพลาดเพราะจำนวนแถวไม่ลงตัว"
    ],
    answer: [0],
    explanation: "เมื่อใช้ PERCENT กับ Row Limiting Clause หากคำนวณได้ทศนิยม Oracle จะปัดขึ้น (Ceiling) เป็นจำนวนเต็มเสมอ (10.7 → 11)",
    wrongWhy: [
      "ถูกต้อง — ปัดขึ้นเป็น 11 แถว",
      "ไม่ปัดลง",
      "ไม่ได้คืนทั้งหมด",
      "ไม่เกิด Error"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  /* ================= DOMAIN 4 — Functions & Conversion (24: 4.1=9, 4.2=9, 4.3=6) ================= */

  { id: "SQL-073", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT SUBSTR('Oracle Database', -8, 4) FROM dual; คือข้อใด?",
    options: [
      "'Data'",
      "'Orac'",
      "'base'",
      "'Datab'"
    ],
    answer: [0],
    explanation: "สตริง 'Oracle Database' ยาว 15 ตัว; ตำแหน่ง -8 นับถอยหลังจากท้ายสตริงมา 8 ตัวคือตัว 'D' แล้วตัดยาว 4 ตัวอักษรได้ 'Data'",
    wrongWhy: [
      "ถูกต้อง — 'Data'",
      "'Orac' เกิดจาก SUBSTR(..., 1, 4)",
      "'base' เกิดจาก SUBSTR(..., -4, 4)",
      "'Datab' ยาว 5 ตัวอักษร"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SUBSTR.html" },

  { id: "SQL-074", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT INSTR('Mississippi', 'i', 1, 3) FROM dual; คือข้อใด?",
    options: [
      "8",
      "5",
      "2",
      "11"
    ],
    answer: [0],
    explanation: "ค้นหา 'i' ใน 'Mississippi' เริ่มจากตำแหน่งที่ 1 เอาตัวที่พบครั้งที่ 3: ครั้งที่ 1=ตำแหน่ง 2, ครั้งที่ 2=ตำแหน่ง 5, ครั้งที่ 3=ตำแหน่ง 8",
    wrongWhy: [
      "ถูกต้อง — พบครั้งที่ 3 ที่ตำแหน่ง 8",
      "ตำแหน่ง 5 คือการพบครั้งที่ 2",
      "ตำแหน่ง 2 คือการพบครั้งที่ 1",
      "ตำแหน่ง 11 คือการพบครั้งที่ 4"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/INSTR.html" },

  { id: "SQL-075", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT ROUND(156.48, -1), TRUNC(156.48, -1) FROM dual; คือข้อใด?",
    options: [
      "160 และ 150",
      "156.5 และ 156.4",
      "200 และ 100",
      "160 และ 160"
    ],
    answer: [0],
    explanation: "อาร์กิวเมนต์ -1 หมายถึงหลักสิบ: ROUND(156.48, -1) ดูหลักหน่วย (6 >= 5) ปัดขึ้นเป็น 160; TRUNC(156.48, -1) ตัดหลักหน่วยและทศนิยมทิ้งเป็น 150",
    wrongWhy: [
      "ถูกต้อง — 160 และ 150",
      "นั่นคือกรณีใช้อาร์กิวเมนต์ +1 (ทศนิยม 1 ตำแหน่ง)",
      "นั่นคือกรณีใช้อาร์กิวเมนต์ -2 (หลักร้อย)",
      "TRUNC ไม่ปัดขึ้น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ROUND-number.html" },

  { id: "SQL-076", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT LPAD(salary, 8, '*') FROM employees WHERE salary = 9000; คือข้อใด?",
    options: [
      "'****9000'",
      "'9000****'",
      "'********9000'",
      "'9000'"
    ],
    answer: [0],
    explanation: "LPAD เติม '*' ทางด้านซ้ายจนกว่าข้อความจะมีความยาวรวม 8 ตัวอักษร ('9000' ยาว 4 จึงเติม '*' อีก 4 ตัว)",
    wrongWhy: [
      "ถูกต้อง — เติมซ้ายให้ครบ 8 ตัว",
      "เติมขวาคือฟังก์ชัน RPAD",
      "ยาวรวม 12 ตัว ไม่ใช่ 8",
      "ไม่มีการเติมตัวอักษร"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/LPAD.html" },

  { id: "SQL-077", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT ADD_MONTHS(DATE '2024-01-31', 1) FROM dual; (ปี 2024 เป็นปีอธิกสุรทิน) คือวันที่ใด?",
    options: [
      "29-FEB-2024",
      "02-MAR-2024",
      "28-FEB-2024",
      "01-MAR-2024"
    ],
    answer: [0],
    explanation: "เมื่อวันที่ตั้งต้นเป็นวันสุดท้ายของเดือน (31 ม.ค.) ADD_MONTHS จะคืนวันสุดท้ายของเดือนเป้าหมาย ซึ่งเดือน ก.พ. 2024 มี 29 วัน",
    wrongWhy: [
      "ถูกต้อง — วันสิ้นเดือน ก.พ. 2024 คือ 29",
      "ADD_MONTHS ไม่ล้นไปเดือนถัดไป",
      "ปี 2024 เป็น Leap Year เดือน ก.พ. มี 29 วัน",
      "ไม่ล้นไป 1 มี.ค."
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ADD_MONTHS.html" },

  { id: "SQL-078", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "ฟังก์ชัน TRUNC(SYSDATE) มีประโยชน์อย่างไรในการเขียนคำสั่ง WHERE?",
    options: [
      "ตัดส่วนเวลา (ชั่วโมง:นาที:วินาที) ออกจาก SYSDATE ให้เป็น 00:00:00 เพื่อเปรียบเทียบเฉพาะวันได้แม่นยำ",
      "ปัดเวลาของ SYSDATE ขึ้นเป็นเที่ยงคืนของวันพรุ่งนี้",
      "แปลง SYSDATE จากชนิด DATE เป็นข้อความ VARCHAR2",
      "คืนค่าเฉพาะเลขปี ค.ศ. เป็นชนิด NUMBER"
    ],
    answer: [0],
    explanation: "SYSDATE มีส่วนเวลาติดมาด้วยเสมอ การใช้ TRUNC(SYSDATE) จะรีเซ็ตเวลาเป็น 00:00:00 ของวันนั้น",
    wrongWhy: [
      "ถูกต้อง — TRUNC(date) ตัดเวลาเหลือ 00:00:00",
      "TRUNC ตัดทิ้ง ไม่ปัดขึ้น",
      "ยังคงคืนชนิดข้อมูล DATE",
      "ยังคงคืนชนิด DATE ที่มีทั้งวันเดือนปี"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/TRUNC-date.html" },

  { id: "SQL-079", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT MOD(29, 6), LENGTH(NULL) FROM dual; คือข้อใด?",
    options: [
      "5 และ NULL",
      "4 และ 0",
      "5 และ 0",
      "1 และ NULL"
    ],
    answer: [0],
    explanation: "29 หาร 6 ได้ 4 เศษ 5 ดังนั้น MOD(29, 6) = 5; ส่วน Single-Row Function เช่น LENGTH เมื่อรับค่า NULL จะคืนค่า NULL",
    wrongWhy: [
      "ถูกต้อง — เศษ 5 และ LENGTH(NULL) = NULL",
      "4 คือผลหาร ไม่ใช่เศษ",
      "LENGTH(NULL) ใน Oracle คืน NULL ไม่ใช่ 0",
      "เศษไม่เท่ากับ 1"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/MOD.html" },

  { id: "SQL-080", domain: "4", objective: "4.1", type: "multiple", difficulty: "recall",
    question: "ฟังก์ชันใดบ้างที่คืนค่าเป็นชนิดข้อมูล DATE? (เลือก 2 ข้อ)",
    options: [
      "LAST_DAY(hire_date)",
      "NEXT_DAY(hire_date, 'FRIDAY')",
      "MONTHS_BETWEEN(sysdate, hire_date)",
      "TO_CHAR(hire_date, 'YYYY')"
    ],
    answer: [0, 1],
    explanation: "LAST_DAY และ NEXT_DAY คืนค่าเป็น DATE ส่วน MONTHS_BETWEEN คืนเป็น NUMBER และ TO_CHAR คืนเป็น VARCHAR2",
    wrongWhy: [
      "ถูกต้อง — LAST_DAY คืน DATE",
      "ถูกต้อง — NEXT_DAY คืน DATE",
      "MONTHS_BETWEEN คืน NUMBER",
      "TO_CHAR คืน VARCHAR2"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Single-Row-Functions.html" },

  { id: "SQL-081", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT INITCAP('oracle SQL explorer') FROM dual; คือข้อใด?",
    options: [
      "'Oracle Sql Explorer'",
      "'ORACLE SQL EXPLORER'",
      "'Oracle SQL Explorer'",
      "'oracle sql explorer'"
    ],
    answer: [0],
    explanation: "INITCAP แปลงตัวอักษรตัวแรกของแต่ละคำเป็นพิมพ์ใหญ่ และตัวที่เหลือทั้งหมดในคำนั้นเป็นพิมพ์เล็ก (ดังนั้น SQL จึงกลายเป็น Sql)",
    wrongWhy: [
      "ถูกต้อง — ตัวแรกของทุกคำพิมพ์ใหญ่ ที่เหลือพิมพ์เล็ก",
      "นั่นคือผลของ UPPER",
      "INITCAP แปลง Q และ L ใน SQL ให้เป็นตัวพิมพ์เล็กด้วย",
      "นั่นคือผลของ LOWER"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/INITCAP.html" },

  { id: "SQL-082", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "ต้องการแสดงวันที่จ้างงานเป็น '17 June 2023' โดยไม่มีช่องว่างเกินหลังชื่อเดือนและไม่มีเลข 0 นำหน้าวัน ต้องใช้ Format Model ใดใน TO_CHAR?",
    options: [
      "TO_CHAR(hire_date, 'fmDD Month YYYY')",
      "TO_CHAR(hire_date, 'DD Month YYYY')",
      "TO_CHAR(hire_date, 'DD MM YYYY')",
      "TO_CHAR(hire_date, 'DD Mon YYYY')"
    ],
    answer: [0],
    explanation: "ตัวปรับ fm (Fill Mode) ช่วยตัดช่องว่างเติมท้ายชื่อเดือน (Month) และตัดเลข 0 นำหน้าวันที่ (DD) ออก",
    wrongWhy: [
      "ถูกต้อง — fm ตัดทั้งศูนย์นำหน้าและช่องว่างส่วนเกิน",
      "หากไม่มี fm คำว่า June จะมีช่องว่างต่อท้ายให้ยาวเท่าเดือนที่ยาวที่สุด (9 ตัวอักษร)",
      "MM แสดงเดือนเป็นตัวเลข (เช่น 06) ไม่ใช่ชื่อเดือน",
      "Mon แสดงชื่อเดือนย่อ 3 ตัวอักษร (Jun)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Format-Models.html" },

  { id: "SQL-083", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "รหัส Format Model ใดใน TO_CHAR ที่ใช้แสดง 'นาที' (Minutes) ได้ถูกต้อง?",
    options: [
      "MI",
      "MM",
      "MN",
      "MS"
    ],
    answer: [0],
    explanation: "ใน Oracle Format Models นั้น MM คือเดือน (01–12) ส่วน MI คือนาที (00–59)",
    wrongWhy: [
      "ถูกต้อง — MI คือนาที",
      "MM คือเดือน (จุดสับสนยอดฮิต)",
      "MN ไม่มีใน Format Model ของ Oracle",
      "MS ไม่มีใน Format Model ของ Oracle"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Format-Models.html" },

  { id: "SQL-084", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "คำสั่ง SELECT TO_CHAR(12500, '9,999') FROM dual; จะแสดงผลลัพธ์เป็นอย่างไร?",
    options: [
      "'######'",
      "'12,500'",
      "'2,500'",
      "เกิด Error ORA-01722"
    ],
    answer: [0],
    explanation: "ตัวเลข 12500 มี 5 หลัก แต่ Format Model '9,999' รองรับได้แค่ 4 หลัก เมื่อความกว้างไม่พอ Oracle จะแสดงเครื่องหมาย # เต็มความกว้าง",
    wrongWhy: [
      "ถูกต้อง — ความกว้าง Format Model ไม่พอ จึงแสดง #",
      "ต้องใช้ '99,999' จึงจะแสดง '12,500'",
      "Oracle ไม่ตัดหลักหมื่นทิ้ง",
      "TO_CHAR ไม่เกิด ORA-01722 เมื่อ Format สั้นกว่า แต่จะคืน '######'"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Format-Models.html" },

  { id: "SQL-085", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "คำสั่ง SELECT NVL(commission_pct, 'None') FROM employees; จะเกิดผลลัพธ์ใด?",
    options: [
      "เกิด Error (ORA-01722: invalid number) เพราะ 'None' ไม่สามารถแปลงเป็น NUMBER ให้ตรงกับ commission_pct ได้",
      "แสดงคำว่า 'None' สำหรับพนักงานที่ไม่มีค่าคอมมิชชัน",
      "แสดงค่า 0 แทน 'None'",
      "แสดงค่า NULL"
    ],
    answer: [0],
    explanation: "NVL(expr1, expr2) บังคับให้ expr2 มีชนิดข้อมูลตรงหรือแปลงเป็นชนิดเดียวกับ expr1 (NUMBER) ได้ จึงต้องใช้ TO_CHAR(commission_pct) ก่อน",
    wrongWhy: [
      "ถูกต้อง — ชนิดข้อมูลไม่ตรงกันและแปลง 'None' เป็น NUMBER ไม่ได้",
      "ต้องเขียน NVL(TO_CHAR(commission_pct), 'None') หรือใช้ NVL2",
      "ไม่แปลงเป็น 0 อัตโนมัติ",
      "เกิด Error ไม่ใช่คืน NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL.html" },

  { id: "SQL-086", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT NVL2(commission_pct, 'Yes', 'No') FROM employees; สำหรับพนักงานที่ commission_pct เป็น NULL คือข้อใด?",
    options: [
      "'No'",
      "'Yes'",
      "เกิด Error ORA-01722 เพราะ commission_pct เป็น NUMBER",
      "NULL"
    ],
    answer: [0],
    explanation: "NVL2(expr1, expr2, expr3) คืน expr2 เมื่อ expr1 ไม่เป็น NULL และคืน expr3 เมื่อ expr1 เป็น NULL โดยไม่บังคับให้ expr2/expr3 ต้องเป็นชนิดเดียวกับ expr1",
    wrongWhy: [
      "ถูกต้อง — เป็น NULL จึงคืนอาร์กิวเมนต์ที่ 3 ('No')",
      "จะคืน 'Yes' เมื่อไม่เป็น NULL",
      "NVL2 ยอมให้ expr2/expr3 ต่างชนิดกับ expr1 ได้",
      "คืน 'No' ไม่ใช่ NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL2.html" },

  { id: "SQL-087", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ฟังก์ชัน NULLIF(expr1, expr2) มีหลักการทำงานอย่างไร และนิยมใช้แก้ปัญหาใด?",
    options: [
      "คืน NULL หาก expr1 = expr2 มิฉะนั้นคืน expr1 — นิยมใช้ป้องกันการหารด้วยศูนย์ เช่น a / NULLIF(b, 0)",
      "คืน 0 หาก expr1 เป็น NULL มิฉะนั้นคืน expr1",
      "คืนค่าแรกที่ไม่เป็น NULL จากรายการอาร์กิวเมนต์",
      "แปลงสตริงว่างเป็นข้อความ 'NULL'"
    ],
    answer: [0],
    explanation: "NULLIF เปรียบเทียบ 2 ค่า: ถ้าเท่ากันคืน NULL (ซึ่งเมื่อนำไปเป็นตัวหาร a / NULL จะได้ NULL แทนที่จะเกิด ORA-01476 divisor is equal to zero)",
    wrongWhy: [
      "ถูกต้อง — ป้องกัน Divide-by-Zero ได้ดี",
      "นั่นคือหน้าที่ของ NVL(expr1, 0)",
      "นั่นคือหน้าที่ของ COALESCE",
      "ไม่เกี่ยวกับการแปลงเป็นคำว่า 'NULL'"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NULLIF.html" },

  { id: "SQL-088", domain: "4", objective: "4.2", type: "multiple", difficulty: "understand",
    question: "ข้อใดคือจุดเด่นของ COALESCE(e1, e2, e3) เมื่อเทียบกับ NVL(e1, e2)? (เลือก 2 ข้อ)",
    options: [
      "เป็นมาตรฐาน ANSI SQL และรับอาร์กิวเมนต์ได้มากกว่า 2 ตัว",
      "ใช้ Short-Circuit Evaluation (หยุดประเมินอาร์กิวเมนต์ถัดไปทันทีที่เจอค่าที่ไม่ใช่ NULL)",
      "ยอมให้ e1 เป็น NUMBER และ e2 เป็น VARCHAR2 ได้โดยไม่ต้องใช้ TO_CHAR",
      "คืนค่าสุดท้ายในรายการเสมอ"
    ],
    answer: [0, 1],
    explanation: "COALESCE เป็นฟังก์ชันมาตรฐาน ANSI รับได้หลายอาร์กิวเมนต์และใช้ Short-Circuit Evaluation ช่วยประหยัดการคำนวณ",
    wrongWhy: [
      "ถูกต้อง — ANSI SQL และรับได้หลายอาร์กิวเมนต์",
      "ถูกต้อง — NVL ประเมินทั้ง 2 ฝั่งเสมอ แต่ COALESCE ทำ Short-Circuit",
      "COALESCE บังคับให้อาร์กิวเมนต์ทั้งหมดต้องมีชนิดข้อมูลเข้ากันได้เช่นกัน",
      "คืนค่า 'แรก' ที่ไม่เป็น NULL ไม่ใช่ค่าสุดท้าย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/COALESCE.html" },

  { id: "SQL-089", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "ฟังก์ชันใดใช้แปลงข้อความ '2026-08-15' ให้เป็นชนิดข้อมูล DATE เพื่อนำไปคำนวณวันที่ต่อ?",
    options: [
      "TO_DATE('2026-08-15', 'YYYY-MM-DD')",
      "TO_CHAR('2026-08-15', 'YYYY-MM-DD')",
      "TO_NUMBER('2026-08-15')",
      "CAST_DATE('2026-08-15')"
    ],
    answer: [0],
    explanation: "TO_DATE(char, fmt) แปลงข้อความเป็นชนิดข้อมูล DATE ตาม Format Model ที่ระบุ",
    wrongWhy: [
      "ถูกต้อง — TO_DATE แปลง String → DATE",
      "TO_CHAR แปลง DATE/NUMBER → String",
      "TO_NUMBER แปลง String → NUMBER",
      "ไม่มีฟังก์ชันชื่อ CAST_DATE ใน Oracle"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/TO_DATE.html" },

  { id: "SQL-090", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT TO_CHAR(45.5, '$999.00') FROM dual; คือข้อใด?",
    options: [
      "'  $45.50'",
      "'$045.50'",
      "'$45.5'",
      "'$45.00'"
    ],
    answer: [0],
    explanation: "เลข 9 ซ่อนศูนย์นำหน้า (45 ไม่แสดง 045) ส่วนเลข 0 หลังจุดทศนิยม (.00) บังคับให้แสดงเลขศูนย์ต่อท้าย (.50)",
    wrongWhy: [
      "ถูกต้อง — ซ่อน 0 หน้าและบังคับ 0 ท้ายทศนิยม",
      "จะแสดง $045.50 ต่อเมื่อ Format เป็น '$099.00'",
      ".00 บังคับแสดงทศนิยม 2 ตำแหน่ง",
      "ไม่ตัดเลข 5 หลังจุดทศนิยมทิ้ง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Format-Models.html" },

  { id: "SQL-091", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "เมื่อใดที่ต้องใช้ Searched CASE (CASE WHEN condition THEN ...) แทน Simple CASE (CASE col WHEN val THEN ...)?",
    options: [
      "เมื่อต้องการตรวจสอบเงื่อนไขช่วงค่า (เช่น salary > 10000), BETWEEN หรือ IS NULL",
      "เมื่อต้องการเปรียบเทียบความเท่ากันของข้อความเพียงอย่างเดียว",
      "เมื่อต้องการใช้งานในตาราง DUAL เท่านั้น",
      "เมื่อต้องการละคำว่า END ท้ายนิพจน์"
    ],
    answer: [0],
    explanation: "Simple CASE ตรวจสอบได้เฉพาะความเท่ากัน (=) ของ Expression เดียว ส่วน Searched CASE เขียนเงื่อนไขบูลีนซับซ้อน (>, <, BETWEEN, IS NULL, AND/OR) ได้",
    wrongWhy: [
      "ถูกต้อง — Searched CASE รองรับเงื่อนไขเปรียบเทียบทุกรูปแบบ",
      "ความเท่ากันใช้ Simple CASE ได้",
      "CASE ใช้ได้กับทุกตาราง",
      "CASE ทุกแบบต้องจบด้วย END เสมอ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CASE-Expressions.html" },

  { id: "SQL-092", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "ในนิพจน์ CASE ต่อไปนี้ หากพนักงานมี job_id = 'MK_MAN' จะได้ผลลัพธ์ใด?\nCASE job_id WHEN 'IT_PROG' THEN 1.1 WHEN 'ST_CLERK' THEN 1.05 END",
    options: [
      "NULL",
      "0",
      "1.0",
      "เกิด Error ORA-06592"
    ],
    answer: [0],
    explanation: "ใน SQL CASE Expression หากไม่ระบุ ELSE และไม่มีเงื่อนไข WHEN ใดตรงเลย ระบบจะคืนค่า NULL (ต่างจาก PL/SQL CASE Statement ที่อาจ Error)",
    wrongWhy: [
      "ถูกต้อง — ไม่มี ELSE จะคืน NULL",
      "ไม่คืน 0 อัตโนมัติ",
      "ไม่คืน 1.0 อัตโนมัติ",
      "SQL CASE Expression ไม่ Error เมื่อไม่เจอ ELSE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CASE-Expressions.html" },

  { id: "SQL-093", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ข้อแตกต่างที่สำคัญเรื่อง NULL ระหว่าง DECODE(commission_pct, NULL, 0, commission_pct) กับ CASE commission_pct WHEN NULL THEN 0 ELSE commission_pct END คือข้อใด?",
    options: [
      "DECODE มองว่า NULL เท่ากับ NULL จึงคืน 0 แต่ Simple CASE จะไม่ตรงกับ NULL และไปเข้า ELSE",
      "ทั้งสองคำสั่งคืนค่า 0 เหมือนกันทุกประการ",
      "DECODE เกิด Error เมื่อใส่ NULL เป็นค่าค้นหา",
      "Simple CASE คืน 0 ส่วน DECODE คืน NULL"
    ],
    answer: [0],
    explanation: "DECODE เป็นฟังก์ชันเฉพาะของ Oracle ที่ปฏิบัติต่อ NULL เหมือนเท่ากับ NULL ได้ ส่วน Simple CASE ใช้หลักการเทียบ = จึงไม่ตรงกับ NULL (ต้องใช้ Searched CASE WHEN col IS NULL)",
    wrongWhy: [
      "ถูกต้อง — พฤติกรรมเฉพาะตัวของ DECODE กับ NULL",
      "ไม่เหมือนกันในกรณี Simple CASE",
      "DECODE รองรับ NULL เป็นค่าค้นหาได้",
      "สลับกัน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/DECODE.html" },

  { id: "SQL-094", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "พิจารณาคำสั่ง:\nSELECT CASE WHEN salary >= 10000 THEN 'High' WHEN salary >= 5000 THEN 'Mid' ELSE 'Low' END\nFROM employees WHERE salary = 12000;\nผลลัพธ์คือข้อใด?",
    options: [
      "'High' (หยุดประเมินทันทีที่เงื่อนไขแรกเป็นจริง)",
      "'Mid' (ประเมินต่อจนถึงเงื่อนไขสุดท้ายที่เป็นจริง)",
      "เกิด Error เพราะ 12000 ตรงทั้งสองเงื่อนไข",
      "'Low'"
    ],
    answer: [0],
    explanation: "CASE ประเมินเงื่อนไขจากบนลงล่างแบบ Short-Circuit และคืนผลลัพธ์ของ WHEN แรกที่เป็นจริงทันที",
    wrongWhy: [
      "ถูกต้อง — หยุดที่ WHEN แรกที่เป็นจริง",
      "ไม่ประเมินเงื่อนไขถัดไปหลังเจอ TRUE แล้ว",
      "ไม่ Error แม้เงื่อนไขจะซ้อนทับกัน",
      "ไม่ตกไป ELSE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CASE-Expressions.html" },

  { id: "SQL-095", domain: "4", objective: "4.3", type: "multiple", difficulty: "recall",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับ CASE Expression และ DECODE Function ใน Oracle SQL? (เลือก 2 ข้อ)",
    options: [
      "CASE เป็นมาตรฐาน ANSI SQL ใช้ข้ามฐานข้อมูลอื่นได้ ส่วน DECODE เป็นฟังก์ชันเฉพาะของ Oracle",
      "ทั้ง CASE และ DECODE สามารถนำไปใช้ใน SELECT, WHERE และ ORDER BY ได้",
      "DECODE รองรับตัวดำเนินการ > และ BETWEEN โดยตรง",
      "CASE ไม่สามารถซ้อน (Nest) ภายใน CASE อีกชั้นได้"
    ],
    answer: [0, 1],
    explanation: "CASE เป็นมาตรฐาน ANSI และยืดหยุ่นกว่า ส่วน DECODE เป็นเฉพาะของ Oracle แต่ทั้งคู่เป็น Expression ที่ใช้ได้ทั้งใน SELECT, WHERE และ ORDER BY",
    wrongWhy: [
      "ถูกต้อง — CASE เป็น ANSI, DECODE เป็น Oracle-specific",
      "ถูกต้อง — ใช้ได้ในหลาย Clause",
      "DECODE เทียบได้เฉพาะความเท่ากันเท่านั้น",
      "CASE สามารถ Nest ซ้อนกันได้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CASE-Expressions.html" },

  { id: "SQL-096", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "ผลลัพธ์ของ SELECT DECODE(10, 20, 'A', 30, 'B', 'C') FROM dual; คือข้อใด?",
    options: [
      "'C'",
      "'A'",
      "'B'",
      "NULL"
    ],
    answer: [0],
    explanation: "DECODE(expr, s1, r1, s2, r2, default) เปรียบเทียบ 10 กับ 20 (ไม่ตรง), 30 (ไม่ตรง) จึงคืนค่า default ตัวสุดท้ายคือ 'C'",
    wrongWhy: [
      "ถูกต้อง — คืนค่า default 'C'",
      "10 ไม่เท่ากับ 20",
      "10 ไม่เท่ากับ 30",
      "มีค่า default 'C' ระบุไว้ จึงไม่คืน NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/DECODE.html" },

  /* ================= DOMAIN 5 — Joins, Aggregation & DML (24: 5.1=10, 5.2=14) ================= */

  { id: "SQL-097", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่าง LEFT OUTER JOIN และ INNER JOIN ระหว่าง EMPLOYEES (ซ้าย) กับ DEPARTMENTS (ขวา) คือข้อใด?",
    options: [
      "LEFT OUTER JOIN จะยังคงแสดงพนักงานที่ department_id เป็น NULL (ไม่มีแผนก) โดยคอลัมน์จาก DEPARTMENTS เป็น NULL",
      "LEFT OUTER JOIN จะตัดพนักงานที่ไม่มีแผนกออก แต่เก็บแผนกที่ไม่มีพนักงานไว้",
      "INNER JOIN จะคืนจำนวนแถวมากกว่า LEFT OUTER JOIN เสมอ",
      "LEFT OUTER JOIN ไม่จำเป็นต้องมีเงื่อนไข ON"
    ],
    answer: [0],
    explanation: "LEFT OUTER JOIN ยึดตารางซ้ายเป็นหลัก จึงคืนทุกแถวของ EMPLOYEES แม้ว่าจะจับคู่กับ DEPARTMENTS ไม่ได้ก็ตาม",
    wrongWhy: [
      "ถูกต้อง — คืนพนักงานที่ไม่มีแผนกด้วย",
      "นั่นคือพฤติกรรมของ RIGHT OUTER JOIN",
      "LEFT OUTER JOIN คืนแถวมากกว่าหรือเท่ากับ INNER JOIN เสมอ",
      "LEFT OUTER JOIN ต้องมี ON หรือ USING เสมอ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-098", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "คำสั่งใดต่อไปนี้จะเกิดข้อผิดพลาด ORA-25154: column part of USING clause cannot have qualifier?",
    options: [
      "SELECT e.last_name, d.department_id FROM employees e JOIN departments d USING (department_id);",
      "SELECT e.last_name, department_id FROM employees e JOIN departments d USING (department_id);",
      "SELECT e.last_name, d.department_name FROM employees e JOIN departments d ON e.department_id = d.department_id;",
      "SELECT last_name, department_name FROM employees NATURAL JOIN departments;"
    ],
    answer: [0],
    explanation: "เมื่อใช้ JOIN ... USING (col) ห้ามใส่ Table Alias หรือชื่อตารางนำหน้าคอลัมน์ที่อยู่ใน USING (ต้องเขียน department_id เฉยๆ ห้ามเขียน d.department_id)",
    wrongWhy: [
      "ถูกต้อง — d.department_id ผิดกฎของ USING",
      "ถูกต้องตามไวยากรณ์ (ไม่ใส่ Alias หน้า department_id)",
      "การใช้ ON บังคับ/อนุญาตให้ใส่ Alias หน้าคอลัมน์ได้",
      "NATURAL JOIN ไม่มี Qualifier หน้า department_name"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-099", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "เหตุใดคำสั่ง SELECT e.last_name, d.department_name FROM employees e NATURAL JOIN departments d; จึงคืนผลลัพธ์น้อยกว่าการ JOIN ด้วย department_id เพียงอย่างเดียว?",
    options: [
      "เพราะทั้ง EMPLOYEES และ DEPARTMENTS มีคอลัมน์ชื่อเหมือนกัน 2 คอลัมน์คือ DEPARTMENT_ID และ MANAGER_ID จึงถูกนำไป JOIN พร้อมกันทั้งคู่",
      "เพราะ NATURAL JOIN ทำงานเหมือน CROSS JOIN",
      "เพราะ NATURAL JOIN ตัดแถวที่มี salary ต่ำกว่าค่าเฉลี่ยออก",
      "เพราะ NATURAL JOIN ใช้ได้เฉพาะกับตารางที่มีชื่อเหมือนกัน"
    ],
    answer: [0],
    explanation: "NATURAL JOIN จับคู่ทุกคอลัมน์ที่มีชื่อตรงกันในสองตาราง ใน HR Schema มีทั้ง DEPARTMENT_ID และ MANAGER_ID ตรงกัน จึงได้เฉพาะพนักงานที่ผู้จัดการของเขาเป็นผู้จัดการแผนกนั้นด้วย!",
    wrongWhy: [
      "ถูกต้อง — กับดักของ NATURAL JOIN ใน HR Schema",
      "NATURAL JOIN เป็น Equijoin ไม่ใช่ CROSS JOIN",
      "ไม่เกี่ยวกับเงินเดือน",
      "ใช้กับตารางชื่อต่างกันได้ แต่คอลัมน์ต้องชื่อเหมือนกัน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-100", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "ต้องการเขียน Self Join เพื่อแสดงชื่อพนักงานทุกคนคู่กับชื่อผู้จัดการของตน (รวมถึง CEO ที่ไม่มีผู้จัดการ) ข้อใดถูกต้อง?",
    options: [
      "SELECT e.last_name, m.last_name FROM employees e LEFT OUTER JOIN employees m ON e.manager_id = m.employee_id;",
      "SELECT e.last_name, m.last_name FROM employees e INNER JOIN employees m ON e.manager_id = m.employee_id;",
      "SELECT e.last_name, m.last_name FROM employees e NATURAL JOIN employees m;",
      "SELECT last_name, last_name FROM employees JOIN employees ON manager_id = employee_id;"
    ],
    answer: [0],
    explanation: "Self Join ต้องใช้ Table Alias ต่างกัน (e และ m) และใช้ LEFT OUTER JOIN เพื่อให้ CEO ที่มี manager_id เป็น NULL ยังคงแสดงในผลลัพธ์",
    wrongWhy: [
      "ถูกต้อง — Self Join + LEFT OUTER JOIN เก็บ CEO ไว้ด้วย",
      "INNER JOIN จะตัด CEO ที่ไม่มีผู้จัดการออกไป",
      "NATURAL JOIN บนตารางตัวเองจะเชื่อมทุกคอลัมน์ ไม่ใช่ manager_id = employee_id",
      "ไม่มี Table Alias ทำให้เกิด ORA-00918: column ambiguously defined"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-101", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "หากตาราง A มี 20 แถว และตาราง B มี 8 แถว คำสั่ง SELECT * FROM A CROSS JOIN B; จะคืนผลลัพธ์กี่แถว?",
    options: [
      "160 แถว",
      "28 แถว",
      "20 แถว",
      "8 แถว"
    ],
    answer: [0],
    explanation: "CROSS JOIN สร้าง Cartesian Product คือจับคู่ทุกแถวของ A กับทุกแถวของ B = 20 × 8 = 160 แถว",
    wrongWhy: [
      "ถูกต้อง — 20 × 8 = 160",
      "ไม่ใช่การบวก 20 + 8",
      "ไม่ใช่จำนวนแถวของ A",
      "ไม่ใช่จำนวนแถวของ B"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-102", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "Join ประเภทใดที่คืนแถวที่จับคู่กันได้ พร้อมกับแถวที่ไม่มีคู่จาก 'ทั้งตารางซ้ายและตารางขวา'?",
    options: [
      "FULL OUTER JOIN",
      "LEFT OUTER JOIN",
      "RIGHT OUTER JOIN",
      "CROSS JOIN"
    ],
    answer: [0],
    explanation: "FULL OUTER JOIN รวมผลลัพธ์ของทั้ง LEFT OUTER JOIN และ RIGHT OUTER JOIN เข้าด้วยกัน",
    wrongWhy: [
      "ถูกต้อง — FULL OUTER JOIN เก็บแถวไม่มีคู่ทั้งสองฝั่ง",
      "LEFT OUTER JOIN เก็บแถวไม่มีคู่เฉพาะฝั่งซ้าย",
      "RIGHT OUTER JOIN เก็บแถวไม่มีคู่เฉพาะฝั่งขวา",
      "CROSS JOIN คูณทุกแถวเข้าด้วยกัน (Cartesian Product)"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-103", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "ในการทำ LEFT OUTER JOIN ระหว่าง DEPARTMENTS d (ซ้าย) กับ EMPLOYEES e (ขวา) หากใส่เงื่อนไข e.salary > 10000 ไว้ใน WHERE แทนที่จะไว้ใน ON จะเกิดอะไรขึ้น?",
    options: [
      "แผนกที่ไม่มีพนักงานเลย (e.salary เป็น NULL) จะถูก WHERE ตัดทิ้ง จนผลลัพธ์กลายเป็นเหมือน INNER JOIN",
      "ผลลัพธ์เหมือนกันทุกประการไม่ว่าจะใส่ใน ON หรือ WHERE",
      "เกิด Syntax Error เพราะห้ามใส่เงื่อนไขตารางขวาใน WHERE",
      "แผนกที่ไม่มีพนักงานจะแสดงค่า salary เป็น 10000"
    ],
    answer: [0],
    explanation: "WHERE ทำงานหลัง OUTER JOIN เสร็จแล้ว ดังนั้นแถวที่ฝั่งขวาเป็น NULL จะไม่ผ่าน e.salary > 10000 และถูกตัดออก (ต้องใส่ใน ON หากต้องการเก็บแผนกที่ไม่มีพนักงานเงินเดือน > 10000 ไว้ด้วย)",
    wrongWhy: [
      "ถูกต้อง — กับดักการวางเงื่อนไขตารางขวาใน WHERE ของ OUTER JOIN",
      "ผลลัพธ์ต่างกันอย่างมาก",
      "ไม่เกิด Syntax Error",
      "ไม่เติมค่า 10000"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-104", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "ต้องการดึงชื่อพนักงาน (EMPLOYEES), ชื่อแผนก (DEPARTMENTS) และชื่อเมือง (LOCATIONS) ในคำสั่งเดียว (Three-Way Join) ข้อใดเขียนถูกต้อง?",
    options: [
      "FROM employees e JOIN departments d ON e.department_id = d.department_id JOIN locations l ON d.location_id = l.location_id",
      "FROM employees e JOIN locations l ON e.location_id = l.location_id JOIN departments d ON d.location_id = l.location_id",
      "FROM employees e JOIN departments d, locations l ON e.department_id = d.department_id",
      "FROM employees e JOIN departments d USING (department_id) ON d.location_id = locations.location_id"
    ],
    answer: [0],
    explanation: "ใน HR Schema ตาราง EMPLOYEES เชื่อม DEPARTMENTS ด้วย department_id จากนั้น DEPARTMENTS เชื่อม LOCATIONS ด้วย location_id",
    wrongWhy: [
      "ถูกต้อง — เชื่อมต่อกันเป็นทอดๆ ครบ 3 ตาราง",
      "ตาราง EMPLOYEES ไม่มีคอลัมน์ location_id",
      "ขาดเงื่อนไขเชื่อมตาราง locations และผสมไวยากรณ์เก่ากับ ANSI",
      "ห้ามใช้ USING ร่วมกับ ON ใน Join เดียวกัน และขาด JOIN locations"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-105", domain: "5", objective: "5.1", type: "multiple", difficulty: "understand",
    question: "ข้อใดเป็นจริงเกี่ยวกับการใช้ Table Alias ในคำสั่ง JOIN? (เลือก 2 ข้อ)",
    options: [
      "ช่วยลดความยาวของโค้ดและแยกแยะคอลัมน์ที่มีชื่อซ้ำกันระหว่างตารางได้ชัดเจน",
      "เมื่อตั้ง Table Alias ใน FROM แล้ว (เช่น employees e) ต้องอ้างด้วย Alias e ตลอดทั้งคำสั่ง ห้ามกลับไปใช้ชื่อ employees.salary",
      "Table Alias สามารถใส่ช่องว่างได้โดยไม่ต้องใช้ Double Quotes",
      "Table Alias มีอายุถาวรในฐานข้อมูลหลังรันคำสั่งเสร็จ"
    ],
    answer: [0, 1],
    explanation: "เมื่อกำหนด Table Alias ใน FROM แล้ว ชื่อตารางเดิมจะใช้ไม่ได้ในคำสั่งนั้น ต้องใช้ Alias แทนตลอดทั้ง SELECT, ON, WHERE, GROUP BY, ORDER BY",
    wrongWhy: [
      "ถูกต้อง — ประโยชน์หลักของ Table Alias",
      "ถูกต้อง — ถ้าใช้ชื่อตารางเต็มหลังตั้ง Alias จะเกิด ORA-00904",
      "Alias ที่มีช่องว่างต้องใช้ Double Quotes (แต่ไม่นิยมใน Table Alias)",
      "Table Alias มีผลเฉพาะภายในคำสั่ง SQL นั้นเท่านั้น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-106", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "ในมาตรฐาน ANSI SQL หากเขียนคำว่า JOIN เฉยๆ (เช่น FROM employees JOIN departments ON ...) ระบบจะถือว่าเป็นการ Join ชนิดใด?",
    options: [
      "INNER JOIN",
      "LEFT OUTER JOIN",
      "CROSS JOIN",
      "FULL OUTER JOIN"
    ],
    answer: [0],
    explanation: "คีย์เวิร์ด INNER เป็น Optional ดังนั้น JOIN ... ON จึงหมายถึง INNER JOIN ... ON เสมอ",
    wrongWhy: [
      "ถูกต้อง — JOIN = INNER JOIN",
      "OUTER JOIN ต้องระบุ LEFT/RIGHT/FULL",
      "CROSS JOIN ต้องระบุคำว่า CROSS",
      "FULL OUTER JOIN ต้องระบุชัดเจน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html" },

  { id: "SQL-107", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "ข้อใดคือความแตกต่างระหว่าง COUNT(*), COUNT(commission_pct) และ COUNT(DISTINCT department_id)?",
    options: [
      "COUNT(*) นับทุกแถวรวม NULL; COUNT(col) นับเฉพาะแถวที่ col ไม่เป็น NULL; COUNT(DISTINCT col) นับเฉพาะค่าไม่ซ้ำที่ไม่เป็น NULL",
      "ทั้ง 3 รูปแบบไม่นับแถวที่เป็น NULL เหมือนกันทั้งหมด",
      "COUNT(*) นับเฉพาะแถวที่มี Primary Key ไม่ซ้ำ",
      "COUNT(DISTINCT col) นับรวมค่า NULL เป็น 1 ค่าเสมอ"
    ],
    answer: [0],
    explanation: "Group Functions ทุกตัวข้ามค่า NULL ยกเว้น COUNT(*) ที่นับจำนวนแถวทั้งหมดในตารางหรือกลุ่ม",
    wrongWhy: [
      "ถูกต้อง — นิยามที่แม่นยำของ COUNT ทั้ง 3 แบบ",
      "COUNT(*) นับแถวที่เป็น NULL ด้วย",
      "COUNT(*) นับทุกแถวในผลลัพธ์",
      "COUNT(DISTINCT col) ไม่นับค่า NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/COUNT.html" },

  { id: "SQL-108", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "คำสั่งใดต่อไปนี้จะเกิดข้อผิดพลาด ORA-00979: not a GROUP BY expression?",
    options: [
      "SELECT department_id, job_id, COUNT(*) FROM employees GROUP BY department_id;",
      "SELECT department_id, COUNT(*) FROM employees GROUP BY department_id;",
      "SELECT COUNT(*) FROM employees;",
      "SELECT department_id, AVG(salary) FROM employees GROUP BY department_id HAVING AVG(salary) > 5000;"
    ],
    answer: [0],
    explanation: "คอลัมน์ทุกตัวใน SELECT ที่ไม่ได้อยู่ใน Group Function ต้องระบุอยู่ใน GROUP BY ด้วย ในตัวเลือกแรก job_id อยู่ใน SELECT แต่ไม่อยู่ใน GROUP BY จึง Error",
    wrongWhy: [
      "ถูกต้อง — ขาด job_id ใน GROUP BY",
      "ถูกต้องตามกฎ GROUP BY",
      "ไม่มีคอลัมน์เดี่ยวจึงไม่ต้องมี GROUP BY",
      "ถูกต้องตามกฎ GROUP BY และ HAVING"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-109", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "เหตุใดจึงไม่สามารถเขียน WHERE AVG(salary) > 8000 ได้ ต้องเปลี่ยนไปใช้ HAVING?",
    options: [
      "เพราะ WHERE กรองแถวเดี่ยวๆ ก่อนที่จะมีการจัดกลุ่ม (GROUP BY) จึงยังไม่สามารถคำนวณ Group Function ได้",
      "เพราะ HAVING ทำงานเร็วกว่า WHERE ในทุกกรณี",
      "เพราะ WHERE ใช้ได้กับคอลัมน์ข้อความเท่านั้น",
      "เพราะ AVG(salary) คืนค่าเป็นข้อความ"
    ],
    answer: [0],
    explanation: "WHERE กรองข้อมูลระดับแถว (Row-level) ก่อนจัดกลุ่ม ส่วน HAVING กรองผลลัพธ์ระดับกลุ่ม (Group-level) หลัง GROUP BY",
    wrongWhy: [
      "ถูกต้อง — WHERE มาก่อน GROUP BY จึงไม่รู้จัก Group Functions",
      "WHERE มักลดข้อมูลก่อนจัดกลุ่มจึงเร็วกว่าหากกรองระดับแถวได้",
      "WHERE ใช้ได้กับทุกชนิดข้อมูล",
      "AVG คืนค่าเป็น NUMBER"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-110", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "ตาราง EMPLOYEES มีพนักงาน 1 คนที่ department_id เป็น NULL และมีแผนกอื่นๆ อีก 11 แผนก เมื่อรัน SELECT department_id, COUNT(*) FROM employees GROUP BY department_id; จะได้ผลลัพธ์กี่กลุ่ม?",
    options: [
      "12 กลุ่ม (รวมกลุ่ม NULL เป็น 1 กลุ่ม)",
      "11 กลุ่ม (ตัดแถวที่ department_id เป็น NULL ทิ้ง)",
      "เกิด Error เพราะ GROUP BY คอลัมน์ที่มี NULL ไม่ได้",
      "107 กลุ่ม"
    ],
    answer: [0],
    explanation: "ใน GROUP BY ค่า NULL ทั้งหมดจะถูกจัดรวมอยู่ในกลุ่มเดียวกัน (1 กลุ่ม)",
    wrongWhy: [
      "ถูกต้อง — 11 แผนก + 1 กลุ่ม NULL = 12 กลุ่ม",
      "GROUP BY ไม่ได้ตัดแถว NULL ทิ้ง",
      "GROUP BY รองรับ NULL ได้ปกติ",
      "107 คือจำนวนแถวทั้งหมด ไม่ใช่จำนวนกลุ่ม"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html" },

  { id: "SQL-111", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "ต้องการหาค่าเฉลี่ยเงินเดือนที่สูงที่สุดในบรรดาทุกแผนก ข้อใดเขียนถูกต้อง?",
    options: [
      "SELECT MAX(AVG(salary)) FROM employees GROUP BY department_id;",
      "SELECT department_id, MAX(AVG(salary)) FROM employees GROUP BY department_id;",
      "SELECT MAX(AVG(salary)) FROM employees;",
      "SELECT AVG(MAX(salary)) FROM employees WHERE department_id IS NOT NULL;"
    ],
    answer: [0],
    explanation: "Oracle อนุญาตให้ซ้อน Group Function ได้สูงสุด 2 ชั้น (MAX(AVG(salary))) โดยต้องมี GROUP BY และห้ามใส่คอลัมน์เดี่ยวอย่าง department_id ใน SELECT",
    wrongWhy: [
      "ถูกต้อง — ซ้อน 2 ชั้นและไม่มีคอลัมน์เดี่ยวใน SELECT",
      "Error (ORA-00937) เพราะใส่ department_id ปนกับการซ้อน Group Function 2 ชั้น",
      "หากไม่มี GROUP BY จะคำนวณ AVG ทั้งตารางแล้ว MAX ไม่ได้ (Error)",
      "คำนวณผิดความหมายและขาด GROUP BY"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Aggregate-Functions.html" },

  { id: "SQL-112", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "คำสั่งใดต่อไปนี้จะเกิดข้อผิดพลาด ORA-01427: single-row subquery returns more than one row?",
    options: [
      "SELECT last_name FROM employees WHERE salary = (SELECT MIN(salary) FROM employees GROUP BY department_id);",
      "SELECT last_name FROM employees WHERE salary IN (SELECT MIN(salary) FROM employees GROUP BY department_id);",
      "SELECT last_name FROM employees WHERE salary = (SELECT MIN(salary) FROM employees);",
      "SELECT last_name FROM employees WHERE salary > ANY (SELECT salary FROM employees WHERE job_id = 'IT_PROG');"
    ],
    answer: [0],
    explanation: "Subquery ที่มี GROUP BY department_id คืนค่าหลายแถว (1 ค่าต่อ 1 แผนก) จึงไม่สามารถใช้กับตัวดำเนินการ = (Single-Row Operator) ได้",
    wrongWhy: [
      "ถูกต้อง — Multi-row Subquery ใช้กับ = ไม่ได้",
      "IN เป็น Multi-row Operator จึงทำงานได้ปกติ",
      "MIN(salary) ไม่มี GROUP BY คืนค่าเดียว ใช้กับ = ได้",
      "> ANY เป็น Multi-row Operator จึงทำงานได้ปกติ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Using-Subqueries.html" },

  { id: "SQL-113", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "เงื่อนไข salary < ALL (SELECT salary FROM employees WHERE job_id = 'IT_PROG') มีความหมายตรงกับข้อใด?",
    options: [
      "เงินเดือนน้อยกว่าค่าต่ำสุด (MIN) ของพนักงาน IT_PROG",
      "เงินเดือนน้อยกว่าค่าสูงสุด (MAX) ของพนักงาน IT_PROG",
      "เงินเดือนเท่ากับค่าเฉลี่ยของพนักงาน IT_PROG",
      "เงินเดือนน้อยกว่าพนักงาน IT_PROG อย่างน้อย 1 คน"
    ],
    answer: [0],
    explanation: "การจะน้อยกว่า 'ทุกคน' (< ALL) ในชุดข้อมูล จะต้องน้อยกว่าค่าที่ต่ำที่สุด (MIN) ในชุดนั้น",
    wrongWhy: [
      "ถูกต้อง — < ALL เทียบเท่า < MIN",
      "< MAX คือความหมายของ < ANY",
      "ไม่เกี่ยวกับค่าเฉลี่ย",
      "อย่างน้อย 1 คนคือความหมายของ < ANY"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comparison-Conditions.html" },

  { id: "SQL-114", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "คำสั่ง DML ใดจะแก้ไขเงินเดือนพนักงานทุกคนในตาราง EMPLOYEES (107 แถว) โดยไม่ได้ตั้งใจ?",
    options: [
      "UPDATE employees SET salary = salary * 1.1;",
      "UPDATE employees SET salary = salary * 1.1 WHERE department_id = 50;",
      "INSERT INTO employees (employee_id, last_name) VALUES (999, 'Test');",
      "DELETE FROM employees WHERE employee_id = 999;"
    ],
    answer: [0],
    explanation: "คำสั่ง UPDATE ที่ไม่ระบุ WHERE Clause จะทำการปรับปรุงข้อมูลทุกแถวในตารางทันที",
    wrongWhy: [
      "ถูกต้อง — ลืม WHERE ทำให้แก้ทุกแถว",
      "มี WHERE กรองเฉพาะแผนก 50",
      "INSERT เพิ่มเพียง 1 แถว",
      "DELETE มี WHERE กรองเฉพาะรหัส 999"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/UPDATE.html" },

  { id: "SQL-115", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "พิจารณาลำดับคำสั่งใน 1 Transaction:\n1. INSERT INTO dept_copy VALUES (300, 'AI');\n2. SAVEPOINT sp1;\n3. DELETE FROM dept_copy WHERE department_id = 10;\n4. ROLLBACK TO sp1;\n5. COMMIT;\nข้อใดคือผลลัพธ์สุดท้ายหลังจบข้อ 5?",
    options: [
      "แผนก 300 ถูกบันทึกถาวร และแผนก 10 ยังคงอยู่ (ไม่ถูกลบ)",
      "ทั้งแผนก 300 และแผนก 10 ถูกลบ/ยกเลิกทั้งหมด",
      "แผนก 300 ถูกยกเลิก และแผนก 10 ถูกลบถาวร",
      "เกิด Error เพราะห้าม COMMIT หลัง ROLLBACK TO"
    ],
    answer: [0],
    explanation: "ROLLBACK TO sp1 ยกเลิกเฉพาะคำสั่ง DELETE (ข้อ 3) ที่เกิดหลัง sp1 แต่ยังคงการ INSERT แผนก 300 (ข้อ 1) ไว้ จากนั้น COMMIT จึงบันทึกแผนก 300 ถาวร",
    wrongWhy: [
      "ถูกต้อง — ย้อนเฉพาะหลัง SAVEPOINT แล้ว COMMIT สิ่งที่เหลือก่อนหน้านั้น",
      "ROLLBACK TO sp1 ไม่ได้ย้อนคำสั่งก่อน sp1",
      "สลับผลลัพธ์กัน",
      "สามารถ COMMIT ต่อหลัง ROLLBACK TO savepoint ได้ตามปกติ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SAVEPOINT.html" },

  { id: "SQL-116", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "ระหว่างที่ Session A ทำการ UPDATE เงินเดือนของ employee_id = 100 แต่ยังไม่ได้สั่ง COMMIT หาก Session B รัน SELECT salary FROM employees WHERE employee_id = 100; จะเห็นค่าใด?",
    options: [
      "เห็นเงินเดือนเดิมก่อนที่ Session A จะแก้ไข (Read Consistency)",
      "เห็นเงินเดือนใหม่ที่ Session A เพิ่งแก้ไขทันที",
      "Session B จะเกิด Error ทันที",
      "เห็นค่า NULL จนกว่า Session A จะ COMMIT"
    ],
    answer: [0],
    explanation: "Oracle มีกลไก Read Consistency: การเปลี่ยนแปลงที่ยังไม่ COMMIT จะมองเห็นได้เฉพาะใน Session ที่ทำเท่านั้น Session อื่นจะอ่านภาพข้อมูลเดิมที่ COMMIT ล่าสุด",
    wrongWhy: [
      "ถูกต้อง — Read Consistency ป้องกัน Dirty Read",
      "Dirty Read ไม่เกิดขึ้นใน Oracle Database",
      "การ SELECT ไม่อ่าน Lock และไม่ Error",
      "ไม่คืนค่า NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html" },

  { id: "SQL-117", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "คำสั่ง CREATE TABLE emp_dept50 AS SELECT * FROM employees WHERE department_id = 50; จะคัดลอกสิ่งใดมาจากตาราง EMPLOYEES บ้าง?",
    options: [
      "โครงสร้างคอลัมน์ ข้อมูลที่ตรงเงื่อนไข และ NOT NULL Constraints (แต่ไม่คัดลอก PK, FK หรือ Indexes)",
      "คัดลอกทุกอย่างรวมทั้ง Primary Key, Foreign Key และ Triggers",
      "คัดลอกเฉพาะโครงสร้างคอลัมน์ว่างๆ ไม่นำข้อมูลมาด้วย",
      "สร้างเป็น View ชื่อ emp_dept50 ไม่ใช่ตารางจริง"
    ],
    answer: [0],
    explanation: "CTAS (CREATE TABLE ... AS SELECT) คัดลอกชื่อคอลัมน์ ชนิดข้อมูล แถวข้อมูล และ NOT NULL Constraints ที่กำหนดไว้ที่คอลัมน์ แต่ไม่ได้คัดลอก PK, FK, CHECK หรือ Indexes",
    wrongWhy: [
      "ถูกต้อง — ข้อจำกัดมาตรฐานของ CTAS",
      "CTAS ไม่คัดลอก PK, FK และ Triggers",
      "จะคัดลอกเฉพาะโครงสร้างเมื่อใส่ WHERE 1=0",
      "CREATE TABLE สร้าง Table จริง ไม่ใช่ View"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-TABLE.html" },

  { id: "SQL-118", domain: "5", objective: "5.2", type: "multiple", difficulty: "understand",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับคำสั่ง INSERT? (เลือก 2 ข้อ)",
    options: [
      "สามารถเพิ่มหลายแถวพร้อมกันได้ด้วย INSERT INTO target_tbl SELECT ... FROM source_tbl;",
      "หากไม่ระบุรายชื่อคอลัมน์หลังชื่อตาราง ต้องส่งค่าใน VALUES ให้ครบทุกคอลัมน์ตามลำดับในตาราง",
      "คำสั่ง INSERT ทำ Auto-Commit ทันทีทุกครั้งโดยไม่ต้องสั่ง COMMIT",
      "หากละคอลัมน์ที่มี NOT NULL Constraint โดยไม่มี DEFAULT Value จะใส่ค่าว่างให้อัตโนมัติ"
    ],
    answer: [0, 1],
    explanation: "INSERT ... SELECT เพิ่มหลายแถวจาก Query ได้ และ INSERT แบบไม่ระบุคอลัมน์ต้องส่งค่าครบตามลำดับคอลัมน์ในตาราง",
    wrongWhy: [
      "ถูกต้อง — INSERT AS SELECT",
      "ถูกต้อง — Positional VALUES",
      "INSERT เป็น DML ต้องสั่ง COMMIT เอง (ยกเว้นตั้ง Autocommit ใน Client)",
      "การละคอลัมน์ NOT NULL ที่ไม่มี Default จะเกิด ORA-01400 cannot insert NULL"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/INSERT.html" },

  { id: "SQL-119", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "หากต้องการลบข้อมูลทั้งหมดในตาราง TEMP_SALES โดยยังคงโครงสร้างตารางไว้ และต้องการความมั่นใจว่าสามารถ ROLLBACK กลับมาได้หากลบผิด ควรใช้คำสั่งใด?",
    options: [
      "DELETE FROM temp_sales;",
      "TRUNCATE TABLE temp_sales;",
      "DROP TABLE temp_sales;",
      "ALTER TABLE temp_sales DROP ALL;"
    ],
    answer: [0],
    explanation: "DELETE เป็น DML ที่สามารถ ROLLBACK ได้ก่อนสั่ง COMMIT ส่วน TRUNCATE และ DROP เป็น DDL ที่ทำ Implicit COMMIT ทันที",
    wrongWhy: [
      "ถูกต้อง — DELETE สามารถ ROLLBACK ได้",
      "TRUNCATE เป็น DDL ไม่สามารถ ROLLBACK ได้",
      "DROP ลบโครงสร้างตารางทิ้งด้วยและ ROLLBACK ไม่ได้",
      "ไวยากรณ์ไม่ถูกต้อง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/DELETE.html" },

  { id: "SQL-120", domain: "5", objective: "5.2", type: "multiple", difficulty: "recall",
    question: "Group Function ใดบ้างที่สามารถใช้งานได้กับคอลัมน์ชนิด VARCHAR2 และ DATE (ไม่ใช่แค่ NUMBER)? (เลือก 2 ข้อ)",
    options: [
      "MIN",
      "MAX",
      "SUM",
      "AVG"
    ],
    answer: [0, 1],
    explanation: "MIN, MAX และ COUNT ใช้ได้กับทุกชนิดข้อมูล (NUMBER, VARCHAR2, DATE) ส่วน SUM และ AVG ใช้ได้เฉพาะกับข้อมูลตัวเลข (NUMBER) เท่านั้น",
    wrongWhy: [
      "ถูกต้อง — MIN ใช้ได้กับทุกชนิดข้อมูล",
      "ถูกต้อง — MAX ใช้ได้กับทุกชนิดข้อมูล",
      "SUM ใช้ได้เฉพาะตัวเลข",
      "AVG ใช้ได้เฉพาะตัวเลข"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Aggregate-Functions.html" }
];
