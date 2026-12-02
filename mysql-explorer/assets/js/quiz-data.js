/* MySQL Explorer (MYSQL-EXPLORER) — Quiz Bank (120 ข้อ เขียนขึ้นใหม่ทั้งหมดเพื่อการเรียนรู้ ไม่ใช่ข้อสอบจริง)
   โครงสร้าง: {id, domain, objective, type, difficulty, question, options, answer, explanation, wrongWhy, refLink}
   สัดส่วน: D1=24, D2=24, D3=24, D4=30, D5=18 (รวม 120 ข้อ; single=102, multiple=18) */
window.QUIZ_DATA = [

  /* ================= DOMAIN 1 — Overview & Client/Server Model (24: 1.1=12, 1.2=12) ================= */

  { id: "MYSQL-001", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "ข้อใดอธิบายระบบ MySQL และโมเดลการจัดเก็บข้อมูลได้ถูกต้องที่สุด?",
    options: [
      "เป็นระบบจัดการฐานข้อมูลเชิงสัมพันธ์ (RDBMS) แบบ Open Source ที่จัดเก็บข้อมูลในรูปแบบตาราง (Tables) ที่มีแถวและคอลัมน์",
      "เป็นฐานข้อมูลแบบ NoSQL Document Store ที่ไม่รองรับ SQL และไม่รองรับความสัมพันธ์ระหว่างตาราง",
      "เป็นซอฟต์แวร์ระบบปฏิบัติการสำหรับจัดการไฟล์ระบบของ Linux",
      "เป็นบริการคลาวด์ที่ใช้งานได้เฉพาะบนฮาร์ดแวร์ของ Oracle Exadata เท่านั้น"
    ],
    answer: [0],
    explanation: "MySQL เป็น Open-Source RDBMS ยอดนิยมระดับโลก พัฒนาและดูแลโดย Oracle Corporation จัดเก็บข้อมูลเชิงสัมพันธ์ในรูปตารางที่ประกอบด้วยแถวและคอลัมน์ พร้อมรองรับ SQL มาตรฐาน",
    wrongWhy: [
      "ถูกต้อง — MySQL เป็น Open-Source RDBMS ที่ใช้โมเดลตารางและความสัมพันธ์",
      "MySQL เป็น RDBMS ที่รองรับ SQL เป็นหลัก (แม้มี Document Store เสริมผ่าน X Plugin)",
      "MySQL เป็นซอฟต์แวร์ฐานข้อมูล ไม่ใช่ระบบปฏิบัติการ",
      "MySQL ติดตั้งได้ทั้ง On-Premises (Linux/Windows/macOS), Docker และคลาวด์ทั่วไป"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/what-is-mysql.html" },

  { id: "MYSQL-002", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "แนวคิด Dual Licensing ของ MySQL หมายถึงข้อใด?",
    options: [
      "มีทั้งลิขสิทธิ์แบบ Open Source (GPLv2) สำหรับ Community และ Commercial License สำหรับองค์กรที่ต้องการฝังหรือจำหน่ายซอฟต์แวร์ปิดโค้ด",
      "อนุญาตให้ติดตั้ง MySQL Server ได้พร้อมกันเพียง 2 เครื่องต่อหนึ่งองค์กร",
      "บังคับให้ผู้ใช้ต้องซื้อใบอนุญาตทั้ง Oracle Database และ MySQL คู่กันเสมอ",
      "สามารถเชื่อมต่อได้พร้อมกันสูงสุด 2 Client ต่อ 1 Server Daemon"
    ],
    answer: [0],
    explanation: "MySQL ใช้ Dual Licensing: ผู้ใช้ทั่วไปหรือโครงการ Open Source สามารถใช้ Community Edition ภายใต้ GPLv2 ได้ฟรี ส่วนผู้ผลิตซอฟต์แวร์เชิงพาณิชย์ที่ไม่ต้องการเปิดซอร์สโค้ดหรือองค์กรที่ต้องการ Enterprise Features จะซื้อ Commercial License",
    wrongWhy: [
      "ถูกต้อง — เป็นคำอธิบาย Dual Licensing ของ MySQL",
      "ไม่มีข้อจำกัดจำนวนเครื่อง 2 เครื่องใน GPL",
      "MySQL แยกผลิตภัณฑ์และลิขสิทธิ์จาก Oracle Database",
      "MySQL รองรับการเชื่อมต่อพร้อมกันได้หลักร้อยถึงหลักพันตาม max_connections"
    ],
    refLink: "https://www.mysql.com/about/legal/licensing/oem/" },

  { id: "MYSQL-003", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "MySQL รุ่นใดที่มาพร้อมฟีเจอร์เสริม เช่น MySQL Enterprise Firewall, Enterprise Audit, TDE (Transparent Data Encryption) และการสนับสนุนทางเทคนิค 24/7?",
    options: [
      "MySQL Enterprise Edition",
      "MySQL Community Edition",
      "MySQL Connector/J",
      "MySQL Router Standalone"
    ],
    answer: [0],
    explanation: "MySQL Enterprise Edition เป็นรุ่นเชิงพาณิชย์สำหรับองค์กรที่เพิ่มปลั๊กอินความปลอดภัยระดับสูง (Audit, Firewall, TDE, Data Masking), MySQL Enterprise Backup และ Oracle Support 24/7",
    wrongWhy: [
      "ถูกต้อง — Enterprise Edition รวมฟีเจอร์ความปลอดภัยและเครื่องมือระดับองค์กร",
      "Community Edition เป็นรุ่นฟรี GPL ไม่มีปลั๊กอินเชิงพาณิชย์เหล่านี้",
      "Connector/J เป็นเพียง JDBC Driver สำหรับเชื่อมต่อจาก Java",
      "MySQL Router เป็นตัวทำ Lightweight Proxy / Load Balancing"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/editions.html" },

  { id: "MYSQL-004", domain: "1", objective: "1.1", type: "multiple", difficulty: "recall",
    question: "ข้อใดเป็นจุดเด่นของบริการ MySQL HeatWave บนระบบคลาวด์? (เลือก 2 ข้อ)",
    options: [
      "เป็น Managed MySQL Service ที่มี In-Memory Query Accelerator สำหรับงาน Analytics (OLAP) โดยไม่ต้องทำ ETL แยก",
      "รองรับฟีเจอร์ AutoML, Lakehouse และการค้นหา Vector Store / GenAI ในบริการเดียว",
      "บังคับให้ใช้ Storage Engine MyISAM เป็นค่าเริ่มต้นแทน InnoDB",
      "ทำงานได้เฉพาะเมื่อรันบน Windows Desktop เท่านั้น"
    ],
    answer: [0, 1],
    explanation: "MySQL HeatWave เป็นบริการ Managed Cloud Database (บน OCI, AWS, Azure) ที่รวม OLTP, OLAP (HeatWave Cluster), Lakehouse, AutoML และ GenAI/Vector Store ไว้ด้วยกันแบบ Zero-ETL",
    wrongWhy: [
      "ถูกต้อง — HeatWave เร่งคิวรีวิเคราะห์บนข้อมูล OLTP ได้โดยไม่ต้องทำ ETL",
      "ถูกต้อง — HeatWave รวมความสามารถ AutoML, Lakehouse และ Vector Store",
      "MySQL HeatWave ใช้ InnoDB เป็น Storage Engine หลัก",
      "MySQL HeatWave เป็นบริการ Managed Cloud บน OCI, AWS และ Azure"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-overview.html" },

  { id: "MYSQL-005", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "ฐานข้อมูลตัวอย่างมาตรฐาน `world` ของ MySQL ประกอบด้วยตารางใดบ้าง?",
    options: [
      "city, country และ countrylanguage",
      "employees, departments และ jobs",
      "film, actor และ rental",
      "orders, customers และ invoices"
    ],
    answer: [0],
    explanation: "ฐานข้อมูลตัวอย่าง `world` ของ MySQL ประกอบด้วย 3 ตารางหลักคือ `city` (ข้อมูลเมือง), `country` (ข้อมูลประเทศ) และ `countrylanguage` (ภาษาที่ใช้ในแต่ละประเทศ)",
    wrongWhy: [
      "ถูกต้อง — ทั้ง 3 ตารางอยู่ใน world sample database",
      "employees, departments, jobs เป็นตารางของ Oracle HR Schema",
      "film, actor, rental เป็นตารางของ sakila sample database",
      "orders, customers, invoices ไม่ใช่ชุดตารางของ world"
    ],
    refLink: "https://dev.mysql.com/doc/world-setup/en/" },

  { id: "MYSQL-006", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "หากต้องการฝึกเขียน SQL แบบ Join หลายตาราง (เช่น ร้านเช่าภาพยนตร์ที่มีลูกค้า สาขา สต็อก และประวัติการจ่ายเงิน) ฐานข้อมูลตัวอย่างใดของ MySQL เหมาะสมที่สุด?",
    options: [
      "sakila",
      "world",
      "information_schema",
      "sys"
    ],
    answer: [0],
    explanation: "`sakila` เป็นฐานข้อมูลตัวอย่างที่จำลองร้านเช่าภาพยนตร์ (DVD Rental) ประกอบด้วยตารางที่มีความสัมพันธ์ซับซ้อน เช่น `film`, `actor`, `inventory`, `rental`, `payment`, `customer` และ `store`",
    wrongWhy: [
      "ถูกต้อง — sakila ออกแบบมาเพื่อฝึกสคีมาธุรกิจที่มีหลายความสัมพันธ์และ Views",
      "world มีเพียง 3 ตารางเชิงภูมิศาสตร์ ไม่ซับซ้อนเท่า sakila",
      "information_schema เป็นตารางเมตาดาตาของระบบ ไม่ใช่ข้อมูลฝึกธุรกิจ",
      "sys เป็นสคีมารวม Views สำหรับวิเคราะห์ประสิทธิภาพเซิร์ฟเวอร์"
    ],
    refLink: "https://dev.mysql.com/doc/sakila/en/" },

  { id: "MYSQL-007", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ใน MySQL คำสั่ง `CREATE DATABASE shop;` กับ `CREATE SCHEMA shop;` ให้ผลลัพธ์ต่างกันอย่างไร?",
    options: [
      "เหมือนกันทุกประการ เพราะใน MySQL คำว่า DATABASE และ SCHEMA เป็น Synonym กัน",
      "CREATE SCHEMA ใช้สร้างบัญชีผู้ใช้ใหม่ ส่วน CREATE DATABASE ใช้สร้างไฟล์",
      "CREATE DATABASE ใช้ได้เฉพาะ MyISAM ส่วน CREATE SCHEMA ใช้ได้เฉพาะ InnoDB",
      "CREATE SCHEMA ใช้ไม่ได้ใน MySQL 8.x และจะเกิด Syntax Error"
    ],
    answer: [0],
    explanation: "ใน MySQL คำว่า `SCHEMA` เป็นคำพ้องความหมาย (Synonym) ของ `DATABASE` ดังนั้น `CREATE SCHEMA` และ `CREATE DATABASE` ทำงานเหมือนกันทุกประการ (ต่างจาก Oracle Database ที่ Schema ผูกกับ User)",
    wrongWhy: [
      "ถูกต้อง — ใน MySQL DATABASE กับ SCHEMA ใช้แทนกันได้",
      "การสร้างผู้ใช้ใน MySQL ใช้คำสั่ง CREATE USER",
      "ทั้งสองคำสั่งสร้าง Database Namespace ซึ่งไม่ผูกกับ Storage Engine ใดตัวหนึ่ง",
      "CREATE SCHEMA รองรับเป็นไวยากรณ์มาตรฐานใน MySQL 8.x"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/create-database.html" },

  { id: "MYSQL-008", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "ทีมพัฒนาต้องการสร้างระบบอีคอมเมิร์ซบน Kubernetes โดยต้องการใช้ MySQL แบบฟรีไม่มีค่าไลเซนส์ และสามารถ Deploy บนคอนเทนเนอร์ได้อย่างคล่องตัว ควรเลือกรุ่นใด?",
    options: [
      "MySQL Community Edition",
      "MySQL Enterprise Edition",
      "Oracle Database Enterprise Edition",
      "MySQL Classic Embedded (Commercial-only)"
    ],
    answer: [0],
    explanation: "MySQL Community Edition เป็นรุ่น Open Source ฟรีภายใต้ GPLv2 มี Official Docker/Container Images และรองรับ InnoDB, Replication และเครื่องมือมาตรฐานครบถ้วน",
    wrongWhy: [
      "ถูกต้อง — Community Edition ฟรีและเหมาะกับคอนเทนเนอร์/โอเพนซอร์ส",
      "Enterprise Edition เป็นรุ่นเชิงพาณิชย์ที่ต้องมีค่าไลเซนส์ Subscription",
      "Oracle Database EE เป็นคนละผลิตภัณฑ์และมีค่าไลเซนส์",
      "รุ่น Commercial-only ไม่ใช่ตัวเลือกฟรีสำหรับงานทั่วไป"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/linux-installation-docker.html" },

  { id: "MYSQL-009", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "สคีมาระบบใดใน MySQL ที่เก็บข้อมูลเมตาดาตาแบบอ่านอย่างเดียวตามมาตรฐาน ANSI SQL เช่น รายชื่อตาราง (`TABLES`), คอลัมน์ (`COLUMNS`) และสิทธิ์ (`USER_PRIVILEGES`)?",
    options: [
      "information_schema",
      "world",
      "sakila",
      "tmp_schema"
    ],
    answer: [0],
    explanation: "`information_schema` เป็น Virtual Database มาตรฐานสำหรับสืบค้นเมตาดาตาของโครงสร้างฐานข้อมูล เช่น ตาราง คอลัมน์ ดัชนี และข้อจำกัด",
    wrongWhy: [
      "ถูกต้อง — information_schema เก็บเมตาดาตาของระบบฐานข้อมูล",
      "world เป็นฐานข้อมูลตัวอย่างภูมิศาสตร์",
      "sakila เป็นฐานข้อมูลตัวอย่างร้านเช่าภาพยนตร์",
      "tmp_schema ไม่ใช่สคีมาหลักของ MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/information-schema.html" },

  { id: "MYSQL-010", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ในระบบนิเวศของ MySQL ข้อใดคือบทบาทของ MySQL Connector (เช่น Connector/Python, Connector/J, Connector/NET)?",
    options: [
      "เป็นไดรเวอร์และไลบรารีฝั่งไคลเอนต์เพื่อให้แอปพลิเคชันภาษาต่างๆ เชื่อมต่อและส่งคำสั่ง SQL ไปยัง MySQL Server",
      "เป็นไฟล์ Storage Engine สำหรับเก็บบันทึก Binary Log บนดิสก์",
      "เป็นตัวจัดการ Backup อัตโนมัติแทน mysqldump",
      "เป็นเครื่องมือวาด EER Diagram บนเดสก์ท็อป"
    ],
    answer: [0],
    explanation: "MySQL Connectors คือไดรเวอร์อย่างเป็นทางการสำหรับภาษาโปรแกรมต่างๆ (เช่น Java, Python, C++, .NET, Node.js) เพื่อเชื่อมต่อไปยัง MySQL Protocol หรือ X Protocol",
    wrongWhy: [
      "ถูกต้อง — Connector ทำหน้าที่เชื่อมต่อระหว่างโค้ดแอปพลิเคชันกับ mysqld",
      "การเก็บ Binary Log เป็นหน้าที่ของ MySQL Server เอง",
      "การสำรองข้อมูลใช้ mysqldump, mysqlsh หรือ Enterprise Backup",
      "การวาด EER Diagram เป็นฟีเจอร์ของ MySQL Workbench"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/connectors-apis.html" },

  { id: "MYSQL-011", domain: "1", objective: "1.1", type: "multiple", difficulty: "understand",
    question: "เหตุใด MySQL จึงได้รับความนิยมสูงในเว็บแอปพลิเคชันสมัยใหม่ (เช่น Stack LAMP / Microservices)? (เลือก 2 ข้อ)",
    options: [
      "ใช้งานง่าย ติดตั้งและปรับแต่งเร็ว พร้อม License แบบ Open Source ที่เข้าถึงได้ทันที",
      "รองรับหลายแพลตฟอร์มทั้ง Linux, Windows, macOS และมีไดรเวอร์รองรับเกือบทุกภาษา",
      "ไม่จำเป็นต้องออกแบบ Schema หรือกำหนดชนิดข้อมูลใดๆ เหมือนไฟล์ข้อความธรรมดา",
      "รันได้เฉพาะบนเครื่อง Mainframe ของ IBM เท่านั้น"
    ],
    answer: [0, 1],
    explanation: "MySQL โดดเด่นเรื่องความเรียบง่ายในการติดตั้ง ความเร็วในการทำงานกับเว็บแอป การเป็น Open Source และการรองรับข้ามแพลตฟอร์มและภาษาโปรแกรมหลากหลาย",
    wrongWhy: [
      "ถูกต้อง — ความง่ายและลิขสิทธิ์ Open Source เป็นจุดแข็งหลัก",
      "ถูกต้อง — รองรับหลาย OS และมี Connector ครบทุกภาษายอดนิยม",
      "MySQL เป็น RDBMS ที่ตารางต้องนิยามคอลัมน์และชนิดข้อมูลชัดเจน",
      "MySQL ทำงานได้บน x86/ARM บน Linux, Windows, macOS และ Cloud"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/what-is-mysql.html" },

  { id: "MYSQL-012", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "ข้อใดคือชื่อองค์กรที่ดูแลและพัฒนา MySQL อย่างเป็นทางการในปัจจุบัน?",
    options: [
      "Oracle Corporation",
      "Microsoft Corporation",
      "PostgreSQL Global Development Group",
      "Apache Software Foundation"
    ],
    answer: [0],
    explanation: "MySQL เริ่มพัฒนาโดย MySQL AB (ปี 1995) ต่อมาถูกซื้อกิจการโดย Sun Microsystems (ปี 2008) และปัจจุบันอยู่ภายใต้การพัฒนาและดูแลของ Oracle Corporation (ตั้งแต่ปี 2010)",
    wrongWhy: [
      "ถูกต้อง — Oracle Corporation เป็นผู้พัฒนาและดูแล MySQL อย่างเป็นทางการ",
      "Microsoft พัฒนา SQL Server (แม้มีบริการ Azure Database for MySQL)",
      "กลุ่มนี้ดูแล PostgreSQL ไม่ใช่ MySQL",
      "Apache Foundation ไม่ใช่เจ้าของโครงการ MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/history.html" },

  { id: "MYSQL-013", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "โปรเซสหลักฝั่งเซิร์ฟเวอร์ของ MySQL (MySQL Server Daemon) ที่คอยรับคำสั่ง SQL จากไคลเอนต์มีชื่อว่าอะไร?",
    options: [
      "mysqld",
      "mysql",
      "mysqlsh",
      "mysqldump"
    ],
    answer: [0],
    explanation: "`mysqld` คือโปรแกรม Server Daemon ของ MySQL ส่วน `mysql` เป็น Command-line Client, `mysqlsh` เป็น MySQL Shell Client และ `mysqldump` เป็นเครื่องมือ Backup",
    wrongWhy: [
      "ถูกต้อง — mysqld (ตัว d มาจาก daemon) คือโปรเซสเซิร์ฟเวอร์",
      "mysql คือโปรแกรมไคลเอนต์สำหรับส่งคำสั่งไปยังเซิร์ฟเวอร์",
      "mysqlsh คือ MySQL Shell รุ่นใหม่ฝั่งไคลเอนต์",
      "mysqldump เป็นยูทิลิตี้ฝั่งไคลเอนต์สำหรับ Export ข้อมูล"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysqld.html" },

  { id: "MYSQL-014", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "พอร์ต TCP มาตรฐานของโปรโตคอล MySQL ดั้งเดิม และพอร์ตของ X Protocol คือพอร์ตใดตามลำดับ?",
    options: [
      "3306 และ 33060",
      "1521 และ 5432",
      "3306 และ 8080",
      "1433 และ 33060"
    ],
    answer: [0],
    explanation: "MySQL Protocol ใช้พอร์ตเริ่มต้น TCP 3306 ส่วน X Protocol (รองรับ X DevAPI, Document Store และ MySQL Shell) ใช้พอร์ตเริ่มต้น TCP 33060",
    wrongWhy: [
      "ถูกต้อง — 3306 (MySQL Protocol) และ 33060 (X Protocol)",
      "1521 เป็นพอร์ตของ Oracle Database และ 5432 เป็นของ PostgreSQL",
      "8080 เป็นพอร์ตเว็บทั่วไป ไม่ใช่ X Protocol",
      "1433 เป็นพอร์ตของ Microsoft SQL Server"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-ports.html" },

  { id: "MYSQL-015", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ในสถาปัตยกรรมแบบแบ่งชั้นของ MySQL Server ชั้นใดรับผิดชอบการตรวจสอบ Syntax ของ SQL, การเช็กสิทธิ์บนออบเจกต์ และการเลือกแผนคิวรี (Optimizer)?",
    options: [
      "SQL Layer (Server Core)",
      "Connection Layer",
      "Pluggable Storage Engine Layer",
      "Client Driver Layer"
    ],
    answer: [0],
    explanation: "SQL Layer เป็นแกนกลางของ MySQL ประกอบด้วย Parser (ตรวจ Syntax), Preprocessor (ตรวจตาราง/สิทธิ์), Optimizer (คำนวณต้นทุนเลือก Index/Join Plan) และ Execution Engine",
    wrongWhy: [
      "ถูกต้อง — Parser และ Optimizer อยู่ใน SQL Layer",
      "Connection Layer จัดการแค่การเชื่อมต่อ, Authentication และ Thread",
      "Storage Engine Layer จัดการการอ่าน/เขียนข้อมูลจริงและ Locking เท่านั้น ไม่ได้ Parse SQL",
      "Client Driver อยู่ฝั่งแอปพลิเคชัน ไม่ใช่ภายใน MySQL Server"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/pluggable-storage-overview.html" },

  { id: "MYSQL-016", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "Storage Engine ค่าเริ่มต้นของ MySQL ตั้งแต่เวอร์ชัน 5.5 เป็นต้นมาจนถึง MySQL 8.x คือตัวใด?",
    options: [
      "InnoDB",
      "MyISAM",
      "MEMORY",
      "ARCHIVE"
    ],
    answer: [0],
    explanation: "InnoDB เป็น Default Storage Engine ของ MySQL ตั้งแต่เวอร์ชัน 5.5 (แทนที่ MyISAM) เพราะรองรับ ACID Transactions, Row-level Locking, Foreign Keys และ Crash Recovery",
    wrongWhy: [
      "ถูกต้อง — InnoDB เป็นค่าเริ่มต้นของ MySQL ยุคปัจจุบัน",
      "MyISAM เคยเป็นค่าเริ่มต้นก่อนเวอร์ชัน 5.5 แต่ไม่รองรับ Transactions",
      "MEMORY เก็บข้อมูลใน RAM สำหรับงานชั่วคราว ไม่ใช่ค่าเริ่มต้น",
      "ARCHIVE ใช้เฉพาะงานเก็บ Log แบบบีบอัด"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/innodb-storage-engine.html" },

  { id: "MYSQL-017", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ข้อใดกล่าวถึงความแตกต่างระหว่าง `InnoDB` และ `MyISAM` ได้ถูกต้องที่สุด?",
    options: [
      "InnoDB รองรับ ACID Transactions, Row-level Locking และ Foreign Keys ส่วน MyISAM ใช้ Table-level Locking และไม่รองรับ Transactions",
      "MyISAM รองรับ Foreign Key และ Crash Recovery ส่วน InnoDB ไม่รองรับ",
      "InnoDB เก็บข้อมูลใน RAM เท่านั้น ส่วน MyISAM เก็บบนดิสก์",
      "ทั้ง InnoDB และ MyISAM ไม่สามารถสร้าง Index แบบ B-Tree ได้"
    ],
    answer: [0],
    explanation: "InnoDB รองรับ ACID เต็มรูปแบบ ใช้ Row-level Locking ลดการรอคิวเมื่อเขียนพร้อมกัน และบังคับ Foreign Key ส่วน MyISAM ล็อกทั้งตารางเมื่อเขียน ไม่รองรับ Transaction และละเว้น Foreign Key",
    wrongWhy: [
      "ถูกต้อง — นี่คือข้อแตกต่างสำคัญที่สุดระหว่าง InnoDB กับ MyISAM",
      "กลับกัน — InnoDB เป็นตัวที่รองรับ Foreign Key และ Crash Recovery",
      "Storage Engine ที่เก็บข้อมูลใน RAM เท่านั้นคือ MEMORY ไม่ใช่ InnoDB",
      "ทั้ง InnoDB และ MyISAM รองรับดัชนี B-Tree"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/storage-engines.html" },

  { id: "MYSQL-018", domain: "1", objective: "1.2", type: "multiple", difficulty: "understand",
    question: "คุณสมบัติใดบ้างที่เป็นจุดเด่นของ Storage Engine `InnoDB`? (เลือก 2 ข้อ)",
    options: [
      "รองรับ MVCC (Multi-Version Concurrency Control) ทำให้การอ่านปกติไม่บล็อกการเขียน",
      "มี Redo Log และ Buffer Pool สำหรับการกู้คืนหลังระบบล่ม (Crash Recovery) และแคชหน้าข้อมูล",
      "ล็อกทั้งตาราง (Table-level Lock) ทุกครั้งที่มีคำสั่ง INSERT เพียง 1 แถว",
      "ลบข้อมูลทั้งหมดในตารางอัตโนมัติทุกครั้งที่รีสตาร์ทเซิร์ฟเวอร์"
    ],
    answer: [0, 1],
    explanation: "InnoDB ใช้ MVCC เพื่อลดการบล็อกระหว่างผู้เขียนและผู้อ่าน มี Buffer Pool แคชข้อมูลใน RAM และมี Redo Log ทำ Crash Recovery อัตโนมัติหลังไฟดับหรือระบบล่ม",
    wrongWhy: [
      "ถูกต้อง — MVCC เป็นหัวใจการทำงานของ InnoDB",
      "ถูกต้อง — Redo Log และ Buffer Pool เป็นองค์ประกอบหลักของ InnoDB",
      "Table-level Lock ทุกการเขียนเป็นพฤติกรรมของ MyISAM ไม่ใช่ InnoDB",
      "ข้อมูลหายเมื่อรีสตาร์ทเป็นพฤติกรรมของ MEMORY Engine ไม่ใช่ InnoDB"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/innodb-architecture.html" },

  { id: "MYSQL-019", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "นักพัฒนารัน `CREATE TABLE order_items (... FOREIGN KEY (order_id) REFERENCES orders(id)) ENGINE=MyISAM;` แล้วพบว่าสามารถ INSERT `order_id` ที่ไม่มีใน `orders` ได้โดยไม่ Error เกิดจากสาเหตุใด?",
    options: [
      "MyISAM Parse ไวยากรณ์ Foreign Key ผ่านโดยไม่ Error แต่ไม่บังคับใช้กฎ Referential Integrity จริง",
      "MySQL ไม่รองรับ Foreign Key ในทุก Storage Engine",
      "ต้องใส่คำสั่ง COMMIT ก่อน Foreign Key จึงจะทำงาน",
      "พอร์ต 33060 ปิดอยู่จึงไม่ตรวจสอบ Foreign Key"
    ],
    answer: [0],
    explanation: "เฉพาะ InnoDB เท่านั้นที่บังคับกฎ Foreign Key จริง ส่วน MyISAM ยอมรับไวยากรณ์ `FOREIGN KEY` เพื่อความเข้ากันได้ของสคริปต์แต่จะไม่ตรวจสอบและไม่บังคับความสัมพันธ์",
    wrongWhy: [
      "ถูกต้อง — MyISAM ละเว้นการบังคับ Foreign Key (ต้องใช้ ENGINE=InnoDB)",
      "InnoDB รองรับและบังคับ Foreign Key เต็มรูปแบบ",
      "Foreign Key ตรวจสอบทันทีตอน INSERT/UPDATE ไม่ใช่รอ COMMIT",
      "พอร์ต 33060 เกี่ยวกับการเชื่อมต่อ X Protocol ไม่เกี่ยวกับ Foreign Key"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/myisam-storage-engine.html" },

  { id: "MYSQL-020", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "Storage Engine `MEMORY` มีพฤติกรรมอย่างไรเมื่อเซิร์ฟเวอร์ MySQL ถูก Restart?",
    options: [
      "โครงสร้างตาราง (Definition) ยังคงอยู่ แต่แถวข้อมูลทั้งหมดในตารางจะหายไป",
      "ทั้งโครงสร้างตารางและข้อมูลจะถูกบันทึกลง Redo Log และกู้คืนครบถ้วน",
      "โครงสร้างตารางและข้อมูลจะถูกลบหายไปทั้งหมดจาก Data Dictionary",
      "ตารางจะถูกแปลงเป็น InnoDB อัตโนมัติเมื่อ Restart"
    ],
    answer: [0],
    explanation: "ตารางชนิด `MEMORY` เก็บคำนิยามโครงสร้างตารางไว้ใน Data Dictionary (จึงยังเห็นชื่อตารางหลังรีสตาร์ท) แต่แถวข้อมูลทั้งหมดอยู่ใน RAM จึงสูญหายเมื่อปิดหรือรีสตาร์ท `mysqld`",
    wrongWhy: [
      "ถูกต้อง — โครงสร้างอยู่ครบแต่ข้อมูลใน RAM ว่างเปล่าหลัง Restart",
      "MEMORY ไม่ใช้ Redo Log จึงไม่คงข้อมูลข้าม Restart",
      "โครงสร้างตารางไม่หาย ตรวจสอบได้ด้วย SHOW TABLES",
      "Storage Engine ของตารางไม่เปลี่ยนเองโดยไม่รัน ALTER TABLE"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/memory-storage-engine.html" },

  { id: "MYSQL-021", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "ตัวแปรระบบใดของ MySQL ที่มีผลต่อประสิทธิภาพของ InnoDB มากที่สุด โดยกำหนดขนาดหน่วยความจำสำหรับแคช Data Pages และ Index Pages?",
    options: [
      "innodb_buffer_pool_size",
      "query_cache_size",
      "max_allowed_packet",
      "sort_buffer_size"
    ],
    answer: [0],
    explanation: "`innodb_buffer_pool_size` กำหนดขนาด Buffer Pool ใน RAM สำหรับเก็บ Data/Index Pages ของ InnoDB (บน Dedicated DB Server มักตั้งไว้ประมาณ 50–80% ของ RAM)",
    wrongWhy: [
      "ถูกต้อง — Buffer Pool คือหัวใจประสิทธิภาพของ InnoDB",
      "query_cache_size ถูกถอดออกตั้งแต่ MySQL 8.0",
      "max_allowed_packet ใช้กำหนดขนาด Packet/ข้อความสูงสุดต่อคำสั่ง",
      "sort_buffer_size เป็นหน่วยความจำชั่วคราวระดับ Thread สำหรับ Sort เท่านั้น"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/innodb-buffer-pool.html" },

  { id: "MYSQL-022", domain: "1", objective: "1.2", type: "multiple", difficulty: "understand",
    question: "ในสถาปัตยกรรม Pluggable Storage Engine ของ MySQL ข้อใดกล่าวถูกต้อง? (เลือก 2 ข้อ)",
    options: [
      "สามารถกำหนด Storage Engine ต่างกันให้กับแต่ละตารางภายในฐานข้อมูลเดียวกันได้",
      "ใช้คำสั่ง `SHOW ENGINES;` เพื่อดูรายการ Storage Engine ที่เซิร์ฟเวอร์รองรับและตัวที่เป็น DEFAULT",
      "ทุกตารางในหนึ่ง Server ต้องใช้ Storage Engine ชนิดเดียวกันทั้งหมด",
      "Query Cache ยังเปิดใช้งานเป็นค่าเริ่มต้นใน MySQL 8.0 เพื่อแคชผลลัพธ์ SELECT"
    ],
    answer: [0, 1],
    explanation: "จุดเด่นของ Pluggable Storage Engine คือเลือก Engine รายตารางได้ผ่าน `ENGINE=...` และดูรายการ/สถานะ Engine ได้ด้วย `SHOW ENGINES;`",
    wrongWhy: [
      "ถูกต้อง — ตารางใน DB เดียวกันใช้คนละ Engine ได้",
      "ถูกต้อง — SHOW ENGINES แสดง Engine ทั้งหมดและตัว Default",
      "ไม่จำเป็นต้องใช้ Engine เดียวกันทั้งเซิร์ฟเวอร์",
      "Query Cache ถูกถอดออกทั้งหมดตั้งแต่ MySQL 8.0"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/show-engines.html" },

  { id: "MYSQL-023", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ใน Linux เมื่อใช้ `mysql -u root -p` (ไม่ระบุ `-h` หรือระบุ `-h localhost`) โดยค่าเริ่มต้นไคลเอนต์จะเชื่อมต่อผ่านช่องทางใด?",
    options: [
      "Unix Domain Socket (Local Socket File เช่น /var/run/mysqld/mysqld.sock)",
      "HTTP REST API บนพอร์ต 80",
      "X Protocol บนพอร์ต 33060 เสมอ",
      "SSH Tunnel บนพอร์ต 22"
    ],
    answer: [0],
    explanation: "ในระบบ Unix/Linux หากระบุ `-h localhost` หรือไม่ระบุ `-h` โปรแกรม `mysql` จะเชื่อมต่อผ่าน Unix Socket ซึ่งเร็วกว่าและไม่ผ่าน TCP/IP Network Stack (หากต้องการบังคับ TCP/IP ให้ใช้ `-h 127.0.0.1` หรือ `--protocol=TCP`)",
    wrongWhy: [
      "ถูกต้อง — localhost บน Linux ใช้ Unix Socket โดยปริยาย",
      "MySQL CLI ไม่ได้คุยผ่าน HTTP พอร์ต 80",
      "mysql CLI ใช้ MySQL Protocol ไม่ใช่ X Protocol (พอร์ต 33060 ใช้กับ mysqlsh)",
      "SSH Tunnel ต้องตั้งค่าแยกต่างหาก ไม่ใช่ค่าเริ่มต้นของ mysql CLI"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/connecting.html" },

  { id: "MYSQL-024", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "องค์ประกอบใดใน InnoDB ที่ทำหน้าที่จัดเก็บข้อมูลก่อนหน้าการแก้ไขเพื่อใช้ทำ `ROLLBACK` และสร้าง Snapshot ให้กับ MVCC?",
    options: [
      "Undo Log",
      "Slow Query Log",
      "Error Log",
      "General Query Log"
    ],
    answer: [0],
    explanation: "`Undo Log` เก็บข้อมูลเวอร์ชันก่อนแก้ไขของแถว ทำให้สามารถย้อนกลับเมื่อสั่ง `ROLLBACK` และช่วยให้ Transaction อื่นที่อ่านแบบ Consistent Read (MVCC) เห็นภาพข้อมูลที่ถูกต้อง",
    wrongWhy: [
      "ถูกต้อง — Undo Log รับผิดชอบ ROLLBACK และ MVCC Snapshots",
      "Slow Query Log ใช้เก็บคิวรีที่รันช้าเพื่อการ Tuning",
      "Error Log เก็บข้อความเริ่มต้น/หยุด/ข้อผิดพลาดของ mysqld",
      "General Query Log เก็บบันทึกทุกคำสั่งที่ส่งเข้ามา"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/innodb-undo-logs.html" },

  /* ================= DOMAIN 2 — MySQL CLI & Workbench (24: 2.1=9, 2.2=7, 2.3=8) ================= */

  { id: "MYSQL-025", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "คำสั่งเชื่อมต่อ `mysql` CLI จาก Terminal ไปยังโฮสต์ `db.example.local` พอร์ต `3307` ผู้ใช้ `dev` ฐานข้อมูล `sakila` และให้ถามรหัสผ่านอย่างปลอดภัยคือข้อใด?",
    options: [
      "mysql -h db.example.local -P 3307 -u dev -p -D sakila",
      "mysql -h db.example.local -p 3307 -u dev -P -D sakila",
      "mysql --host db.example.local --port 3307 -u dev -p sakila --no-pass",
      "mysql -s db.example.local -P 3307 -u dev -p sakila"
    ],
    answer: [0],
    explanation: "ใน `mysql` CLI แฟล็ก `-P` (ตัวพิมพ์ใหญ่) ใช้ระบุ Port ส่วน `-p` (ตัวพิมพ์เล็ก) ใช้ระบุให้ถาม Password แบบ Interactive และ `-D` (หรือใส่ชื่อ DB ท้ายคำสั่ง) ใช้เลือก Database",
    wrongWhy: [
      "ถูกต้อง — -h host, -P port, -u user, -p prompt password, -D database",
      "สลับ -p และ -P ผิดความหมาย (-p ตัวเล็กคือ password ไม่ใช่ port)",
      "--no-pass ไม่มีใน mysql CLI (หากไม่ใช้รหัสผ่านไม่ต้องใส่ -p)",
      "-s เป็นโหมด silent ของ mysql CLI ไม่ใช่ host"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-command-options.html" },

  { id: "MYSQL-026", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "ใน `mysql` CLI หากผลลัพธ์ของคำสั่ง `SELECT * FROM film LIMIT 1;` กว้างเกินหน้าจอจนอ่านยาก ควรเปลี่ยนตัวจบคำสั่งเป็นสัญลักษณ์ใดเพื่อแสดงผลเป็นแนวตั้ง (Vertical)?",
    options: [
      "\\G",
      "\\c",
      "\\s",
      "\\q"
    ],
    answer: [0],
    explanation: "การปิดท้ายคำสั่งด้วย `\\G` (G ตัวใหญ่) แทน `;` จะสั่งให้ `mysql` CLI แสดงผลลัพธ์แบบแนวตั้ง (1 คอลัมน์ต่อ 1 บรรทัด) ทำให้อ่านตารางที่มีคอลัมน์จำนวนมากได้ชัดเจน",
    wrongWhy: [
      "ถูกต้อง — \\G แสดงผลลัพธ์แนวตั้ง (Vertical Format)",
      "\\c ใช้ล้าง (Clear) คำสั่งที่กำลังพิมพ์ค้างอยู่ในบัฟเฟอร์",
      "\\s ใช้แสดงสถานะ (Status) ของเซสชันและเซิร์ฟเวอร์",
      "\\q ใช้ exit ออกจากโปรแกรม mysql CLI"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-commands.html" },

  { id: "MYSQL-027", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ขณะพิมพ์คำสั่ง SQL หลายบรรทัดใน `mysql` CLI แล้วลืมปิดเครื่องหมาย `'` ทำให้ขึ้น Prompt `'>` และต้องการยกเลิกคำสั่งที่พิมพ์ค้างอยู่โดยไม่รัน ควรกดหรือพิมพ์คำสั่งใด?",
    options: [
      "ปิด `'` แล้วพิมพ์ `\\c` (หรือกด Ctrl+C ใน MySQL 8+)",
      "พิมพ์ `;` แล้วกด Enter เพื่อให้รันแล้วลบเอง",
      "พิมพ์ `ROLLBACK;` เพื่อล้างบัฟเฟอร์ข้อความ",
      "พิมพ์ `TRUNCATE;` เพื่อล้างหน้าจอ"
    ],
    answer: [0],
    explanation: "Prompt `'>` หมายความว่า `mysql` กำลังรอเครื่องหมาย `'` ปิดท้ายสตริง หากพิมพ์ `\\c` ภายในสตริงที่ยังไม่ปิดระบบจะมองเป็นข้อความ จึงต้องปิด `'` ก่อนแล้วตามด้วย `\\c` เพื่อล้างคำสั่ง (หรือ Ctrl+C เพื่อยกเลิกในรุ่นใหม่)",
    wrongWhy: [
      "ถูกต้อง — ปิด Quote แล้ว \\c จะล้างบัฟเฟอร์คำสั่งทันทีโดยไม่ส่งไปรัน",
      "ถ้ายังไม่ปิด Quote ตัว ; จะถูกนับเป็นข้อความในสตริงและยังไม่จบคำสั่ง",
      "ROLLBACK ใช้ย้อนกลับ Transaction บนเซิร์ฟเวอร์ ไม่ใช่ล้าง CLI buffer",
      "TRUNCATE เป็นคำสั่ง SQL ลบข้อมูลตาราง ไม่ใช่คำสั่ง CLI"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/entering-queries.html" },

  { id: "MYSQL-028", domain: "2", objective: "2.1", type: "multiple", difficulty: "recall",
    question: "คำสั่งใดใน `mysql` CLI ที่ใช้รันไฟล์สคริปต์ SQL ชื่อ `init.sql` จากภายในเซสชัน Interactive? (เลือก 2 ข้อ)",
    options: [
      "source init.sql",
      "\\. init.sql",
      "\\G init.sql",
      "EXEC init.sql;"
    ],
    answer: [0, 1],
    explanation: "ภายใน `mysql` CLI สามารถรันสคริปต์ SQL ภายนอกได้ด้วยคำสั่ง `source filename.sql` หรือรูปแบบย่อ `\\. filename.sql`",
    wrongWhy: [
      "ถูกต้อง — source เป็นคำสั่งมาตรฐานใน mysql CLI",
      "ถูกต้อง — \\. เป็นคำสั่งย่อของ source",
      "\\G ใช้แสดงผลลัพธ์แนวตั้ง ไม่ใช่รันไฟล์",
      "EXEC ไม่ใช่คำสั่งรันสคริปต์ของ mysql CLI"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-batch-commands.html" },

  { id: "MYSQL-029", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "คำสั่ง `\\s` (หรือ `status`) ใน `mysql` CLI แสดงข้อมูลใดให้ผู้ดูแลระบบตรวจสอบ?",
    options: [
      "เวอร์ชันเซิร์ฟเวอร์, Connection ID, Database ปัจจุบัน, User ปัจจุบัน, Character Sets และ Uptime",
      "รายชื่อตารางทั้งหมดพร้อมจำนวนแถวในทุกฐานข้อมูล",
      "รายการสิทธิ์ GRANT ทั้งหมดของผู้ใช้ทุกคนในระบบ",
      "แผนผัง Visual Explain ของคิวรีล่าสุด"
    ],
    answer: [0],
    explanation: "คำสั่ง `\\s` (`status`) สรุปสถานะการเชื่อมต่อปัจจุบัน ได้แก่ Server version, Current database, Current user, SSL cipher, Server/Client character sets และ Uptime",
    wrongWhy: [
      "ถูกต้อง — เป็นข้อมูลที่ \\s แสดงผล",
      "การดูรายชื่อตารางใช้ SHOW TABLES;",
      "การดูสิทธิ์ใช้ SHOW GRANTS;",
      "Visual Explain เป็นฟีเจอร์ใน MySQL Workbench"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-commands.html" },

  { id: "MYSQL-030", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "คำสั่งใดต่อไปนี้สามารถใช้ดูรายชื่อคอลัมน์ ชนิดข้อมูล สถานะ NULL และ Key ของตาราง `city` ได้? (เลือกข้อที่ถูกต้องที่สุด)",
    options: [
      "DESCRIBE city; หรือ SHOW COLUMNS FROM city;",
      "SHOW DATABASES city;",
      "LIST COLUMNS city;",
      "SELECT STRUCTURE FROM city;"
    ],
    answer: [0],
    explanation: "`DESCRIBE table_name;` (ย่อเป็น `DESC table_name;`) และ `SHOW COLUMNS FROM table_name;` แสดงโครงสร้างคอลัมน์ทั้งหมดของตาราง (Field, Type, Null, Key, Default, Extra)",
    wrongWhy: [
      "ถูกต้อง — ทั้ง DESCRIBE และ SHOW COLUMNS แสดงโครงสร้างตาราง",
      "SHOW DATABASES ใช้ดูรายชื่อฐานข้อมูล ไม่รับชื่อตาราง",
      "LIST COLUMNS ไม่มีในไวยากรณ์ MySQL",
      "SELECT STRUCTURE ไม่ใช่คำสั่งที่ถูกต้องใน MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/show-columns.html" },

  { id: "MYSQL-031", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ใน MySQL Shell (`mysqlsh`) โหมดการทำงานเริ่มต้นเมื่อเปิดขึ้นมาคือโหมดใด และต้องพิมพ์คำสั่งใดเพื่อสลับมาเขียนคำสั่ง SQL?",
    options: [
      "เริ่มต้นที่ JavaScript (JS) และสลับด้วยคำสั่ง `\\sql`",
      "เริ่มต้นที่ Bash และสลับด้วยคำสั่ง `USE SQL`",
      "เริ่มต้นที่ Python เสมอ และสลับด้วย `SET MODE=SQL`",
      "mysqlsh รองรับเฉพาะ JavaScript ไม่สามารถรัน SQL ได้"
    ],
    answer: [0],
    explanation: "MySQL Shell (`mysqlsh`) รองรับ 3 โหมดคือ JavaScript (`\\js`), Python (`\\py`) และ SQL (`\\sql`) โดยค่าเริ่มต้นคือ JS สามารถสลับโหมดได้ตลอดเวลาด้วย `\\sql` หรือระบุ `--sql` ตอนเปิดโปรแกรม",
    wrongWhy: [
      "ถูกต้อง — ค่าเริ่มต้นคือ JS และสลับเป็นโหมด SQL ด้วย \\sql",
      "mysqlsh ไม่มีโหมด Bash และไม่ใช้ USE SQL",
      "ค่าเริ่มต้นคือ JS (ไม่ใช่ Python) และคำสั่งสลับโหมดคือ \\sql",
      "mysqlsh รองรับ SQL เต็มรูปแบบผ่าน \\sql"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-shell/8.4/en/mysql-shell-features.html" },

  { id: "MYSQL-032", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "ผู้ดูแลระบบต้องการตรวจสอบคำสั่ง `CREATE TABLE` ฉบับเต็มของตาราง `rental` รวมถึง Foreign Keys, Engine และ Character Set เพื่อส่งให้ทีมพัฒนา ควรใช้คำสั่งใด?",
    options: [
      "SHOW CREATE TABLE rental\\G",
      "SHOW TABLES LIKE 'rental';",
      "DESCRIBE rental;",
      "SHOW DATABASES;"
    ],
    answer: [0],
    explanation: "`SHOW CREATE TABLE rental\\G` แสดงคำสั่ง DDL ฉบับเต็มที่ใช้สร้างตาราง `rental` ทั้งคอลัมน์, Constraints, Indexes, ENGINE และ DEFAULT CHARSET โดยใช้ `\\G` เพื่อให้อ่านจัดบรรทัดสวยงาม",
    wrongWhy: [
      "ถูกต้อง — SHOW CREATE TABLE คืน DDL เต็มของตาราง",
      "SHOW TABLES LIKE 'rental' แสดงเพียงชื่อตารางว่ามีอยู่หรือไม่",
      "DESCRIBE แสดงสรุปคอลัมน์ ไม่แสดงชื่อ Foreign Key Constraint หรือ Engine/Charset",
      "SHOW DATABASES แสดงเฉพาะรายชื่อฐานข้อมูล"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/show-create-table.html" },

  { id: "MYSQL-033", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "หากต้องการรันไฟล์สคริปต์ `seed.sql` ลงในฐานข้อมูล `appdb` แบบ Non-interactive (Batch Mode) จาก Shell Command Line ควรใช้คำสั่งใด?",
    options: [
      "mysql -u root -p appdb < seed.sql",
      "mysql -u root -p appdb > seed.sql",
      "mysqld -u root -p appdb < seed.sql",
      "mysqlsh --dump appdb seed.sql"
    ],
    answer: [0],
    explanation: "การใช้ Input Redirection `< seed.sql` กับไคลเอนต์ `mysql` จะส่งคำสั่ง SQL ในไฟล์ไปรันในฐานข้อมูล `appdb` แล้วจบโปรแกรมอัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — < ส่งไฟล์เข้า stdin ของ mysql client",
      "> เป็น Output Redirection ซึ่งจะเขียนทับไฟล์ seed.sql ให้ว่างเปล่า!",
      "mysqld เป็นโปรเซสเซิร์ฟเวอร์ ไม่ใช่ไคลเอนต์สำหรับป้อนสคริปต์",
      "--dump ไม่ใช่แฟล็กมาตรฐานของ mysqlsh สำหรับโหลดสคริปต์ SQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-batch-commands.html" },

  { id: "MYSQL-034", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "MySQL Workbench คือเครื่องมือประเภทใด?",
    options: [
      "เครื่องมือ GUI อย่างเป็นทางการจาก Oracle สำหรับจัดการฐานข้อมูล MySQL, เขียน SQL, ออกแบบ EER Diagram และตรวจสอบประสิทธิภาพ",
      "Storage Engine ความเร็วสูงที่ใช้แทน InnoDB บน Linux",
      "เว็บเซิร์ฟเวอร์สำหรับโฮสต์แอปพลิเคชัน PHP",
      "ปลั๊กอินยืนยันตัวตนของ MySQL 8.0"
    ],
    answer: [0],
    explanation: "MySQL Workbench เป็น Unified Visual Tool อย่างเป็นทางการ (รองรับ Windows, macOS, Linux) รวม SQL Editor, Data Modeling (EER), Administration และ Performance Visual Explain ไว้ในโปรแกรมเดียว",
    wrongWhy: [
      "ถูกต้อง — Workbench เป็น Official GUI Tool สำหรับ MySQL",
      "Workbench เป็นแอปพลิเคชัน GUI ไม่ใช่ Storage Engine",
      "ไม่ใช่เว็บเซิร์ฟเวอร์ (เช่น Apache/Nginx)",
      "ปลั๊กอินยืนยันตัวตนคือ caching_sha2_password"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/wb-intro.html" },

  { id: "MYSQL-035", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "ใน MySQL Workbench เมื่อต้องการเชื่อมต่อกับ MySQL Server ที่อยู่บน Private Network โดยผ่าน Bastion/Jump Host อย่างปลอดภัย ควรเลือก Connection Method ใดใน Connection Manager?",
    options: [
      "Standard TCP/IP over SSH",
      "Local Socket/Pipe",
      "Standard (TCP/IP) โดยไม่เข้ารหัส",
      "Anonymous Pipe Only"
    ],
    answer: [0],
    explanation: "Connection Method แบบ `Standard TCP/IP over SSH` ใน MySQL Workbench จะสร้าง SSH Tunnel ผ่าน Bastion Host แล้วส่งต่อทราฟฟิกไปยังพอร์ต 3306 ของ MySQL Server ภายในเครือข่ายส่วนตัว",
    wrongWhy: [
      "ถูกต้อง — TCP/IP over SSH ใช้เชื่อมต่อผ่าน Jump/Bastion Host",
      "Local Socket ใช้ได้เฉพาะเมื่อ Workbench รันอยู่บนเครื่องเดียวกับ mysqld",
      "TCP/IP ธรรมดาเข้าถึง Private IP จากภายนอกตรงๆ ไม่ได้",
      "Anonymous/Named Pipe ใช้ภายในเครื่อง Windows เท่านั้น"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/wb-mysql-connections-methods-ssh.html" },

  { id: "MYSQL-036", domain: "2", objective: "2.2", type: "multiple", difficulty: "recall",
    question: "ความสามารถใดบ้างที่มีอยู่ในหน้าจอออกแบบ EER Model ของ MySQL Workbench? (เลือก 2 ข้อ)",
    options: [
      "วาด EER Diagram สร้างตารางและลากเส้นความสัมพันธ์ 1:N หรือ M:N ได้แบบภาพ",
      "ทำ Forward Engineering (สร้าง SQL/ตารางจริงจาก Diagram) และ Reverse Engineering (สร้าง Diagram จาก DB ที่มีอยู่)",
      "ทำหน้าที่เป็น Load Balancer กระจายทราฟฟิกระหว่าง Primary กับ Replica อัตโนมัติ",
      "รันคำสั่ง Python ของ Linux Kernel ได้โดยตรงจากกล่องตาราง"
    ],
    answer: [0, 1],
    explanation: "EER Modeling ใน MySQL Workbench รองรับการออกแบบ Entity-Relationship Diagram แบบภาพ พร้อม Forward Engineer (Model → SQL/Database) และ Reverse Engineer (Database → Model)",
    wrongWhy: [
      "ถูกต้อง — EER Diagram ใช้ออกแบบตารางและความสัมพันธ์แบบ Visual",
      "ถูกต้อง — รองรับทั้ง Forward และ Reverse Engineering",
      "ตัวทำ Load Balancing คือ MySQL Router ไม่ใช่ Workbench",
      "EER Diagram ไม่ใช่ตัวรันคำสั่งระดับ Kernel"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/wb-data-modeling.html" },

  { id: "MYSQL-037", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "ฟีเจอร์ `Visual Explain` ใน SQL Editor ของ MySQL Workbench มีประโยชน์อย่างไร?",
    options: [
      "แสดงแผนการทำงานของคิวรีในรูปแบบผังสีและกล่องต้นทุน ช่วยให้เห็น Full Table Scan หรือจุดคอขวดได้ทันที",
      "แปลงผลลัพธ์ SELECT เป็นกราฟแท่งสำหรับรายงานการขาย",
      "แปลข้อความ Error ภาษาอังกฤษเป็นภาษาไทยอัตโนมัติ",
      "เข้ารหัสไฟล์ Backup ด้วยรหัสผ่าน AES-256"
    ],
    answer: [0],
    explanation: "Visual Explain อ่าน Execution Plan (`EXPLAIN FORMAT=JSON`) แล้ววาดเป็นผังกราฟิกใช้รหัสสี (เช่น สีแดงสำหรับ Full Table Scan, สีเขียวสำหรับ Single Row Lookup) ทำให้ง่ายต่อการจูนคิวรี",
    wrongWhy: [
      "ถูกต้อง — Visual Explain แสดง Query Execution Plan แบบกราฟิก",
      "Workbench ไม่ได้สร้างกราฟรายงาน BI จากข้อมูลตาราง",
      "ไม่ได้แปลภาษาของข้อความ Error",
      "การเข้ารหัส Backup ไม่ใช่หน้าที่ของ Visual Explain"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/wb-performance-explain.html" },

  { id: "MYSQL-038", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "นักพัฒนาสั่ง `UPDATE customers SET active = 0 WHERE email LIKE '%@old.com';` ใน MySQL Workbench แล้วได้ Error 1175 (You are using safe update mode) เกิดจากอะไรและแก้อย่างไร?",
    options: [
      "โหมด Safe Updates เปิดอยู่เพื่อป้องกัน UPDATE/DELETE ที่ไม่ได้อ้างอิง Key Column ใน WHERE — แก้ได้โดยอ้างอิง Key, เพิ่ม LIMIT หรือรัน `SET SQL_SAFE_UPDATES = 0;`",
      "ตาราง customers ใช้ Storage Engine InnoDB จึงห้าม UPDATE",
      "ผู้ใช้ไม่มีสิทธิ์ SELECT บนตาราง customers",
      "MySQL Workbench ไม่รองรับคำสั่ง UPDATE ทุกกรณี"
    ],
    answer: [0],
    explanation: "MySQL Workbench เปิด `SQL_SAFE_UPDATES = 1` โดยค่าเริ่มต้นเพื่อกันอุบัติเหตุแก้/ลบข้อมูลทั้งตาราง เมื่อ WHERE ไม่ใช้คอลัมน์ที่เป็น Index/Key หรือไม่มี LIMIT จะติด Error 1175",
    wrongWhy: [
      "ถูกต้อง — Error 1175 เกิดจาก Safe Update Mode ใน Workbench",
      "InnoDB รองรับ UPDATE เต็มรูปแบบ",
      "สิทธิ์ที่ขาดไม่ได้ทำให้เกิด Error 1175 (สิทธิ์ขาดจะเป็น Error 1142)",
      "Workbench รองรับ UPDATE ตามปกติเมื่อเงื่อนไขผ่าน Safe Mode หรือปิด Safe Updates"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysql-tips.html#safe-updates" },

  { id: "MYSQL-039", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "เครื่องมือใดใน MySQL Workbench ใช้ดูรายละเอียดขนาดข้อมูล/ดัชนี (Data/Index Length), คอลัมน์, Triggers และ Foreign Keys ของสคีมาในหน้าต่างเดียว?",
    options: [
      "Schema Inspector",
      "Migration Wizard",
      "EER Canvas Grid",
      "Query Snippets"
    ],
    answer: [0],
    explanation: "`Schema Inspector` (คลิกขวาที่ชื่อ Schema แล้วเลือก Schema Inspector) แสดงข้อมูลสรุปและแท็บ Tables, Columns, Indexes, Triggers, Views, Stored Procedures และ Grants ครบในที่เดียว",
    wrongWhy: [
      "ถูกต้อง — Schema Inspector แสดงเมตาดาตาและขนาดของออบเจกต์ในสคีมา",
      "Migration Wizard ใช้ย้ายฐานข้อมูลจาก DBMS อื่นมาที่ MySQL",
      "EER Canvas ใช้จัดวาง Diagram",
      "Snippets ใช้บันทึกโค้ด SQL ที่ใช้บ่อย"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/wb-schema-inspector.html" },

  { id: "MYSQL-040", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "ในแท็บ Administration ของ MySQL Workbench หน้าจอใดใช้ดูสถานะเซิร์ฟเวอร์แบบเรียลไทม์, จำนวน Connection, Buffer Pool Usage และ Server Logs?",
    options: [
      "Server Status และ Client Connections / Server Logs",
      "SQL Additions",
      "Data Export Only",
      "Object Browser Filter"
    ],
    answer: [0],
    explanation: "หมวด Administration ใน MySQL Workbench มีหน้า `Server Status`, `Client Connections`, `Users and Privileges` และ `Server Logs` สำหรับงานดูแลระบบแบบเรียลไทม์",
    wrongWhy: [
      "ถูกต้อง — หน้าเหล่านี้ในหมวด Administration ใช้มอนิเตอร์เซิร์ฟเวอร์และ Log",
      "SQL Additions เป็นแผง Help/Snippets ใน SQL Editor",
      "Data Export ใช้สำหรับ Export ข้อมูล (mysqldump wrapper)",
      "Object Browser Filter ใช้กรองชื่อตารางใน Sidebar"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/wb-admin-server-status.html" },

  { id: "MYSQL-041", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "Authentication Plugin ค่าเริ่มต้นของ MySQL 8.0 ขึ้นไปเมื่อสร้างบัญชีผู้ใช้ใหม่คือตัวใด?",
    options: [
      "caching_sha2_password",
      "mysql_native_password",
      "sha256_legacy_auth",
      "plaintext_password"
    ],
    answer: [0],
    explanation: "ตั้งแต่ MySQL 8.0 เป็นต้นมา `caching_sha2_password` เป็นปลั๊กอินยืนยันตัวตนค่าเริ่มต้น เพราะใช้แฮช SHA-256 ที่ปลอดภัยกว่าและมีการแคชในฝั่งเซิร์ฟเวอร์เพื่อลดภาระ CPU",
    wrongWhy: [
      "ถูกต้อง — caching_sha2_password เป็นค่าเริ่มต้นของ MySQL 8.0+",
      "mysql_native_password เป็นค่าเริ่มต้นใน MySQL 5.7 และถูก Deprecated/Removed ใน 8.4/9",
      "sha256_legacy_auth ไม่มีชื่อปลั๊กอินนี้ใน MySQL",
      "plaintext_password ไม่ใช่ปลั๊กอินมาตรฐานของ MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/caching-sha2-pluggable-authentication.html" },

  { id: "MYSQL-042", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "เกี่ยวกับการระบุบัญชีผู้ใช้ในรูปแบบ `'user'@'host'` ของ MySQL ข้อใดกล่าวถูกต้อง?",
    options: [
      "'app'@'localhost' และ 'app'@'10.0.1.%' ถือเป็นคนละบัญชีกัน สามารถมีรหัสผ่านและสิทธิ์ต่างกันได้",
      "MySQL ใช้เฉพาะชื่อ username ในการยืนยันตัวตน โดยไม่สนใจส่วน host",
      "การใช้ `'app'@'%'` หมายถึงห้ามเชื่อมต่อจากทุกโฮสต์",
      "ชื่อ host ต้องเป็น IPv4 เสมอ ห้ามใช้ Hostname หรือ Wildcard %"
    ],
    answer: [0],
    explanation: "บัญชีใน MySQL ถูกระบุด้วยคู่ `('user', 'host')` ดังนั้น `'app'@'localhost'` กับ `'app'@'10.0.1.%'` เป็นคนละ Account สามารถกำหนด Password และ Privileges แยกกันได้",
    wrongWhy: [
      "ถูกต้อง — ทั้ง username และ host ร่วมกันนิยามความเป็นบัญชีเดียว",
      "MySQL ตรวจสอบทั้ง user และ host ต้นทางเสมอ",
      "% เป็น Wildcard ที่จับคู่โฮสต์ใดๆ (ผ่าน TCP/IP)",
      "ส่วน host รองรับทั้ง IP, Hostname และ Wildcard เช่น % และ _"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/account-names.html" },

  { id: "MYSQL-043", domain: "2", objective: "2.3", type: "multiple", difficulty: "understand",
    question: "หลังรันคำสั่ง `CREATE USER 'analyst'@'10.0.%' IDENTIFIED BY 'Pass#2026!';` ข้อใดเป็นจริงเกี่ยวกับบัญชีนี้? (เลือก 2 ข้อ)",
    options: [
      "บัญชียังไม่มีสิทธิ์อ่านหรือเขียนตารางใดๆ (มีเพียงสิทธิ์ USAGE สำหรับล็อกอินเท่านั้น)",
      "บัญชีนี้เชื่อมต่อได้จากเครื่องที่มี IP ขึ้นต้นด้วย 10.0. เช่น 10.0.5.12",
      "บัญชีจะได้รับสิทธิ์ ALL PRIVILEGES บนทุกฐานข้อมูลโดยอัตโนมัติ",
      "บัญชีนี้สามารถสร้างผู้ใช้คนอื่นได้ทันทีโดยไม่ต้อง GRANT"
    ],
    answer: [0, 1],
    explanation: "`CREATE USER` สร้างบัญชีโดยให้เพียงสิทธิ์ `USAGE` (คือล็อกอินได้แต่เข้าถึงข้อมูลไม่ได้) จนกว่าผู้ดูแลจะใช้ `GRANT` และ `'10.0.%'` จะอนุญาตเครื่องในวง 10.0.x.x",
    wrongWhy: [
      "ถูกต้อง — ผู้ใช้ใหม่ไม่มีสิทธิ์เข้าถึงตารางใดๆ จนกว่าจะ GRANT",
      "ถูกต้อง — % จับคู่อักขระ 0 ตัวขึ้นไปใน Host Specifier",
      "ไม่เป็นความจริง — MySQL ยึดหลัก Least Privilege",
      "การสร้างผู้ใช้ต้องมีสิทธิ์ CREATE USER ซึ่งเป็นคนละสิทธิ์กัน"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/create-user.html" },

  { id: "MYSQL-044", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "คำสั่งใดถูกต้องสำหรับการมอบสิทธิ์ `SELECT` และ `UPDATE` บนทุกตารางในฐานข้อมูล `world` ให้แก่ `'editor'@'localhost'`?",
    options: [
      "GRANT SELECT, UPDATE ON world.* TO 'editor'@'localhost';",
      "ALLOW SELECT, UPDATE ON world.* FOR 'editor'@'localhost';",
      "GRANT SELECT, UPDATE TO 'editor'@'localhost' ON world;",
      "CREATE PRIVILEGE SELECT, UPDATE ON world.* TO 'editor'@'localhost';"
    ],
    answer: [0],
    explanation: "ไวยากรณ์มาตรฐานของ `GRANT` คือ `GRANT priv_type ON db.tbl TO 'user'@'host';` โดย `world.*` หมายถึงทุกตารางภายในฐานข้อมูล `world`",
    wrongWhy: [
      "ถูกต้อง — ไวยากรณ์ GRANT ใน MySQL ครบถ้วนสมบูรณ์",
      "ไม่มีคำสั่ง ALLOW ใน MySQL",
      "ลำดับ ON ... TO ... สลับกัน และขาด .* หลัง world",
      "ไม่มีคำสั่ง CREATE PRIVILEGE"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/grant.html" },

  { id: "MYSQL-045", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "คำสั่งใดใช้ตรวจสอบว่าบัญชี `'editor'@'localhost'` มีสิทธิ์อะไรบ้างในระบบ?",
    options: [
      "SHOW GRANTS FOR 'editor'@'localhost';",
      "DESCRIBE USER 'editor'@'localhost';",
      "SELECT GRANTS FROM 'editor'@'localhost';",
      "LIST PRIVILEGES 'editor'@'localhost';"
    ],
    answer: [0],
    explanation: "`SHOW GRANTS FOR 'user'@'host';` แสดงคำสั่ง GRANT ทั้งหมดที่บัญชีนั้นถืออยู่ (หากดูของตนเองให้พิมพ์เพียง `SHOW GRANTS;`)",
    wrongWhy: [
      "ถูกต้อง — SHOW GRANTS FOR ... ใช้ตรวจสอบสิทธิ์ของผู้ใช้",
      "DESCRIBE ใช้ดูโครงสร้างตาราง ไม่ใช่ดูสิทธิ์ผู้ใช้",
      "ไม่ใช่ไวยากรณ์ที่ถูกต้องของ MySQL",
      "ไม่มีคำสั่ง LIST PRIVILEGES"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/show-grants.html" },

  { id: "MYSQL-046", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "หากต้องการถอนสิทธิ์ `DELETE` บนตาราง `sakila.payment` ออกจาก `'staff'@'%'` โดยไม่ลบบัญชีผู้ใช้ ควรใช้คำสั่งใด?",
    options: [
      "REVOKE DELETE ON sakila.payment FROM 'staff'@'%';",
      "DROP PRIVILEGE DELETE ON sakila.payment FROM 'staff'@'%';",
      "REMOVE DELETE ON sakila.payment TO 'staff'@'%';",
      "DELETE GRANT ON sakila.payment FOR 'staff'@'%';"
    ],
    answer: [0],
    explanation: "`REVOKE` เป็นคำสั่ง DCL สำหรับเพิกถอนสิทธิ์ที่เคยมอบไว้ โดยระบุ `REVOKE priv ON obj FROM 'user'@'host';`",
    wrongWhy: [
      "ถูกต้อง — REVOKE ... FROM ... ใช้เพิกถอนสิทธิ์",
      "ไม่มีคำสั่ง DROP PRIVILEGE",
      "ไม่มีคำสั่ง REMOVE สำหรับสิทธิ์",
      "ไม่มีคำสั่ง DELETE GRANT"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/revoke.html" },

  { id: "MYSQL-047", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "ใน MySQL 8.0+ ผู้ดูแลระบบต้องการสร้างผู้ใช้ใหม่และให้สิทธิ์ครบในคำสั่งเดียวโดยใช้ `GRANT ALL ON db.* TO 'newuser'@'%' IDENTIFIED BY 'pw';` ผลลัพธ์จะเป็นอย่างไร?",
    options: [
      "เกิด Syntax Error เพราะตั้งแต่ MySQL 8.0 ไม่สามารถสร้างผู้ใช้ใหม่ด้วย GRANT ... IDENTIFIED BY ได้ ต้องใช้ CREATE USER ก่อนแล้วค่อย GRANT",
      "สร้างผู้ใช้และให้สิทธิ์สำเร็จทันทีเหมือน MySQL 5.7",
      "สร้างผู้ใช้สำเร็จแต่ไม่ให้สิทธิ์ใดๆ",
      "ทำให้เซิร์ฟเวอร์รีสตาร์ทอัตโนมัติ"
    ],
    answer: [0],
    explanation: "ตั้งแต่ MySQL 8.0 เป็นต้นไป MySQL ยกเลิกการสร้าง User อัตโนมัติผ่านคำสั่ง `GRANT ... IDENTIFIED BY` ต้องแยกทำ 2 ขั้นคือ `CREATE USER` แล้วตามด้วย `GRANT`",
    wrongWhy: [
      "ถูกต้อง — MySQL 8.0+ บังคับแยก CREATE USER กับ GRANT",
      "พฤติกรรมนั้นถูกถอดออกตั้งแต่ MySQL 8.0 (หลัง deprecated ใน 5.7)",
      "คำสั่งจะล้มเหลวด้วย Syntax Error ไม่มีการสร้าง User",
      "คำสั่ง SQL Syntax Error ไม่ทำให้เซิร์ฟเวอร์รีสตาร์ท"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/grant.html" },

  { id: "MYSQL-048", domain: "2", objective: "2.3", type: "multiple", difficulty: "understand",
    question: "ข้อใดเป็นการปฏิบัติที่ดี (Best Practices) ด้านความปลอดภัยของบัญชีผู้ใช้ใน MySQL? (เลือก 2 ข้อ)",
    options: [
      "ยึดหลัก Least Privilege โดยให้สิทธิ์เฉพาะฐานข้อมูล/ตารางและคำสั่งที่จำเป็นต่อแอปพลิเคชัน",
      "จำกัด Host Specifier (เช่น 'app'@'10.20.1.%') แทนการใช้ '%' เมื่อไม่จำเป็น และใช้ caching_sha2_password",
      "ให้แอปพลิเคชันทุกตัวใช้บัญชี 'root'@'%' ร่วมกันเพื่อลดความยุ่งยาก",
      "ใส่รหัสผ่านหลัง -p ติดกันในไฟล์ Shell Script สาธารณะเพื่อให้ตรวจทานง่าย"
    ],
    answer: [0, 1],
    explanation: "หลักความปลอดภัยที่ดีคือการจำกัดสิทธิ์ให้น้อยที่สุดที่ทำงานได้ (Least Privilege), จำกัด Host ต้นทางที่เชื่อมได้ และใช้ปลั๊กอินเข้ารหัสที่ทันสมัยอย่าง `caching_sha2_password`",
    wrongWhy: [
      "ถูกต้อง — Least Privilege ลดความเสียหายหาก Credentials รั่วไหล",
      "ถูกต้อง — จำกัด Host Specifier ช่วยป้องกันการเข้าถึงจาก IP ที่ไม่รู้จัก",
      "การใช้ root ร่วมกันในแอปพลิเคชันเป็นความเสี่ยงร้ายแรง",
      "การฝังรหัสผ่านแบบ Plaintext ในคำสั่งหรือสคริปต์ทำให้รหัสผ่านรั่วไหลได้ง่าย"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/security-guidelines.html" },

  /* ================= DOMAIN 3 — Basic Queries in MySQL (24: 3.1=8, 3.2=8, 3.3=8) ================= */

  { id: "MYSQL-049", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "ในการออกแบบตารางเก็บราคาสินค้าและยอดชำระเงินของระบบอีคอมเมิร์ซใน MySQL ควรเลือกใช้ชนิดข้อมูลใดเพื่อหลีกเลี่ยงปัญหาเศษทศนิยมคลาดเคลื่อน?",
    options: [
      "DECIMAL(12, 2)",
      "FLOAT",
      "DOUBLE",
      "VARCHAR(20)"
    ],
    answer: [0],
    explanation: "`DECIMAL(M, D)` เป็นชนิดข้อมูล Exact Numeric ที่เก็บเลขฐานสิบอย่างแม่นยำตามหลักที่กำหนด เหมาะกับงานการเงินและบัญชี ส่วน `FLOAT`/`DOUBLE` เป็นเลขทศนิยมฐานสองแบบประมาณค่าซึ่งอาจปัดเศษคลาดเคลื่อน",
    wrongWhy: [
      "ถูกต้อง — DECIMAL เก็บค่าทศนิยมได้แม่นยำไม่มีความคลาดเคลื่อนแบบ Binary Float",
      "FLOAT ใช้ Floating-point ฐานสอง อาจเกิดค่าเช่น 19.9999998",
      "DOUBLE มีความละเอียดสูงกว่า FLOAT แต่ยังเป็น Approximate Floating-point",
      "VARCHAR เป็นข้อความ ไม่สามารถนำมาคำนวณหรือจัดเรียงเชิงตัวเลขได้ถูกต้อง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/precision-math-decimal-characteristics.html" },

  { id: "MYSQL-050", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "ข้อใดอธิบายความแตกต่างระหว่าง `DATETIME` และ `TIMESTAMP` ใน MySQL ได้ถูกต้องที่สุด?",
    options: [
      "TIMESTAMP แปลงค่าเป็น UTC ตอนเก็บและแปลงกลับตาม time_zone ของเซสชัน (ช่วงปี 1970–2038) ส่วน DATETIME เก็บค่าตรงๆ ไม่ผูกกับ Time Zone (ช่วงปี 1000–9999)",
      "DATETIME แปลงตาม Time Zone อัตโนมัติ ส่วน TIMESTAMP ไม่สนใจ Time Zone",
      "TIMESTAMP เก็บเฉพาะวันที่โดยไม่มีเวลา ส่วน DATETIME เก็บเฉพาะเวลา",
      "DATETIME ใช้พื้นที่ 1 ไบต์ ส่วน TIMESTAMP ใช้ 16 ไบต์"
    ],
    answer: [0],
    explanation: "`TIMESTAMP` (4 ไบต์) เก็บช่วง 1970-01-01 ถึง 2038-01-19 UTC และแปลงค่าตาม `time_zone` ของเซสชันอัตโนมัติ ส่วน `DATETIME` (5–8 ไบต์) รองรับช่วงปี 1000–9999 และเก็บค่าตามตัวอักษรเวลาโดยไม่เปลี่ยนตาม Time Zone",
    wrongWhy: [
      "ถูกต้อง — TIMESTAMP ผูกกับ UTC/Time Zone ส่วน DATETIME ไม่ผูกกับ Time Zone",
      "สลับความสามารถของสองชนิดข้อมูลนี้",
      "ทั้ง TIMESTAMP และ DATETIME เก็บทั้งวันที่และเวลา (ต่างจาก DATE และ TIME)",
      "TIMESTAMP ใช้ 4 ไบต์ ส่วน DATETIME ใช้ 5 ไบต์ (ไม่รวม Fractional Seconds)"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/datetime.html" },

  { id: "MYSQL-051", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ข้อใดคือความสามารถของชนิดข้อมูล `ENUM('draft','published','archived')` ใน MySQL?",
    options: [
      "อนุญาตให้เก็บเฉพาะค่าที่ระบุไว้ในรายการ โดยภายในเก็บเป็น Index ตัวเลข จึงประหยัดพื้นที่",
      "อนุญาตให้เลือกเก็บได้หลายค่าพร้อมกันในคอลัมน์เดียวโดยคั่นด้วยคอมมา",
      "แปลงข้อความเป็น JSON Document อัตโนมัติ",
      "บังคับให้ข้อความมีความยาว 255 ตัวอักษรเสมอ"
    ],
    answer: [0],
    explanation: "`ENUM` เก็บค่าได้ 1 ค่าจากรายการสตริงที่นิยามไว้ โดยภายในฐานข้อมูลบันทึกเป็นดัชนีตัวเลข (1–65,535) ทำให้ประหยัดพื้นที่มากกว่า `VARCHAR` (หมายเหตุ: ชนิดที่เก็บได้หลายค่าพร้อมกันคือ `SET`)",
    wrongWhy: [
      "ถูกต้อง — ENUM เลือกได้หนึ่งค่าจากลิสต์ที่กำหนดและเก็บเป็น Index ภายใน",
      "การเลือกหลายค่าในลิสต์เดียวกันเป็นความสามารถของ SET ไม่ใช่ ENUM",
      "ENUM ไม่เกี่ยวข้องกับ JSON Document",
      "ENUM ไม่ได้เติมช่องว่างให้ยาว 255 ตัวอักษร"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/enum.html" },

  { id: "MYSQL-052", domain: "3", objective: "3.1", type: "multiple", difficulty: "understand",
    question: "ข้อใดเป็นข้อดีของการใช้ชนิดข้อมูล `JSON` ใน MySQL แทนการเก็บสตริง JSON ไว้ในคอลัมน์ `TEXT`? (เลือก 2 ข้อ)",
    options: [
      "MySQL ตรวจสอบความถูกต้องของโครงสร้าง JSON (Validation) อัตโนมัติเมื่อ INSERT/UPDATE",
      "เก็บข้อมูลในรูป Binary ภายใน ทำให้ฟังก์ชันเช่น JSON_EXTRACT (->>) เข้าถึงคีย์ที่ต้องการได้เร็วขึ้นโดยไม่ต้อง Parse ข้อความทั้งหมดใหม่",
      "ไม่จำเป็นต้องใช้พื้นที่จัดเก็บบนดิสก์เลย",
      "บังคับให้ทุกแถวในตารางต้องมีคีย์ JSON เหมือนกันทุกประการเหมือนคอลัมน์ปกติ"
    ],
    answer: [0, 1],
    explanation: "ชนิดข้อมูล `JSON` ใน MySQL ตรวจสอบ JSON Syntax ให้อัตโนมัติ (ปฏิเสธ JSON ที่ผิดรูปแบบ) และจัดเก็บแบบ Binary Optimized format ช่วยให้สืบค้นคีย์ย่อยได้เร็ว",
    wrongWhy: [
      "ถูกต้อง — Validation อัตโนมัติป้องกันข้อมูล JSON เสีย",
      "ถูกต้อง — Binary internal format ช่วยให้ JSON_EXTRACT / ->> เข้าถึงคีย์ได้เร็ว",
      "คอลัมน์ JSON ยังใช้พื้นที่จัดเก็บบนดิสก์ตามปกติ",
      "JSON ในแต่ละแถวมีความยืดหยุ่น มีโครงสร้างหรือคีย์ต่างกันได้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/json.html" },

  { id: "MYSQL-053", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "ใน MySQL ผลลัพธ์ของคำสั่ง `SELECT '' IS NULL, NULL IS NULL;` คือข้อใด?",
    options: [
      "0 และ 1 (ใน MySQL สตริงว่าง '' ไม่ใช่ NULL)",
      "1 และ 1 (ใน MySQL สตริงว่าง '' ถือเป็น NULL เหมือน Oracle)",
      "NULL และ NULL",
      "เกิด Syntax Error เพราะต้องใส่ FROM DUAL"
    ],
    answer: [0],
    explanation: "ต่างจาก Oracle Database — ใน MySQL สตริงว่าง `''` มีค่าเป็นสตริงความยาว 0 (ไม่ใช่ `NULL`) ดังนั้น `'' IS NULL` จึงได้ `0` (FALSE) และ `NULL IS NULL` ได้ `1` (TRUE) และใน MySQL ไม่บังคับ `FROM DUAL` สำหรับนิพจน์คงที่",
    wrongWhy: [
      "ถูกต้อง — ใน MySQL '' (Empty String) ต่างจาก NULL",
      "การถือว่า '' เป็น NULL เป็นพฤติกรรมของ Oracle VARCHAR2 ไม่ใช่ MySQL",
      "ตัวดำเนินการ IS NULL คืน 0 หรือ 1 เสมอ ไม่คืน NULL",
      "MySQL อนุญาต SELECT โดยไม่มี FROM ได้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/problems-with-null.html" },

  { id: "MYSQL-054", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "หากต้องการตั้งชื่อคอลัมน์หรือใช้คำสงวน (Reserved Word) เช่น `order` หรือ `select` เป็นชื่อตาราง/คอลัมน์ใน MySQL ต้องครอบด้วยเครื่องหมายใดตามค่าเริ่มต้น?",
    options: [
      "Backticks (`...`)",
      "Single Quotes ('...')",
      "Square Brackets ([...])",
      "Percent Signs (%...%)"
    ],
    answer: [0],
    explanation: "MySQL ใช้ Backticks (`` ` ``) เป็น Identifier Quote Character มาตรฐาน เช่น ``SELECT `order` FROM `group`;`` (ส่วน `'...'` ใช้สำหรับ String Literals)",
    wrongWhy: [
      "ถูกต้อง — Backticks ใช้ครอบ Identifier ใน MySQL",
      "Single Quotes ใช้ครอบค่าข้อความ (String Literal)",
      "Square Brackets เป็นรูปแบบของ Microsoft SQL Server (T-SQL)",
      "% ใช้เป็น Wildcard ใน LIKE หรือ Modulo ไม่ใช่ตัวครอบ Identifier"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/identifiers.html" },

  { id: "MYSQL-055", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "คำสั่ง `SELECT DISTINCT continent, region FROM country;` ทำงานอย่างไร?",
    options: [
      "คืนค่าเฉพาะคู่ (continent, region) ที่ไม่ซ้ำกัน",
      "ตัดซ้ำเฉพาะคอลัมน์ continent โดยเลือกแถวแรกของแต่ละทวีป",
      "เรียงลำดับผลลัพธ์จากมากไปน้อยโดยอัตโนมัติใน MySQL 8+",
      "ลบแถวที่ซ้ำกันออกจากตาราง country ถาวร"
    ],
    answer: [0],
    explanation: "`DISTINCT` ประเมินความซ้ำจากชุดคอลัมน์ทั้งหมดที่ระบุในรายการ `SELECT` ดังนั้นจะเก็บคู่ค่า `(continent, region)` ที่ไม่ซ้ำกันไว้ (และตั้งแต่ MySQL 8.0 ไม่รับประกันลำดับ Sort ของ DISTINCT หากไม่ใส่ ORDER BY)",
    wrongWhy: [
      "ถูกต้อง — DISTINCT พิจารณาทุกคอลัมน์หลัง SELECT ร่วมกัน",
      "DISTINCT ไม่ได้ตัดซ้ำเฉพาะคอลัมน์แรก",
      "ตั้งแต่ MySQL 8.0 เป็นต้นมา GROUP BY/DISTINCT ไม่ได้บังคับเรียงลำดับให้ถ้าไม่มี ORDER BY",
      "SELECT เป็นการอ่านข้อมูล ไม่ได้ลบข้อมูลในตาราง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/distinct-optimization.html" },

  { id: "MYSQL-056", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ชนิดข้อมูลจำนวนเต็ม `INT` และ `BIGINT` ใน MySQL ใช้พื้นที่จัดเก็บกี่ไบต์ตามลำดับ?",
    options: [
      "4 ไบต์ และ 8 ไบต์",
      "1 ไบต์ และ 2 ไบต์",
      "2 ไบต์ และ 4 ไบต์",
      "8 ไบต์ และ 16 ไบต์"
    ],
    answer: [0],
    explanation: "ใน MySQL: `TINYINT` = 1 ไบต์, `SMALLINT` = 2 ไบต์, `MEDIUMINT` = 3 ไบต์, `INT` = 4 ไบต์ และ `BIGINT` = 8 ไบต์",
    wrongWhy: [
      "ถูกต้อง — INT = 4 ไบต์ และ BIGINT = 8 ไบต์",
      "1 ไบต์คือ TINYINT และ 2 ไบต์คือ SMALLINT",
      "2 ไบต์คือ SMALLINT และ 4 ไบต์คือ INT",
      "MySQL ไม่มีจำนวนเต็มขนาด 16 ไบต์ในกลุ่มมาตรฐานนี้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/integer-types.html" },

  { id: "MYSQL-057", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "ผลลัพธ์ของคำสั่ง `SELECT 10 = NULL, 10 <> NULL, NULL <=> NULL, 10 <=> NULL;` ใน MySQL คือข้อใด?",
    options: [
      "NULL, NULL, 1, 0",
      "0, 1, 1, 0",
      "NULL, NULL, NULL, NULL",
      "0, 0, 1, 1"
    ],
    answer: [0],
    explanation: "ตัวดำเนินการ `=` และ `<>` เมื่อเทียบกับ `NULL` จะได้ `NULL` เสมอ ส่วนตัวดำเนินการ `<=>` (NULL-safe equal) คืนค่า `1` เมื่อทั้งสองฝั่งเป็น `NULL` และคืนค่า `0` เมื่อฝั่งหนึ่งเป็น `NULL` อีกฝั่งไม่เป็น `NULL`",
    wrongWhy: [
      "ถูกต้อง — = และ <> คืน NULL แต่ <=> คืน 1 หรือ 0 เสมอ",
      "10 = NULL และ 10 <> NULL ไม่ได้คืน 0 หรือ 1 แต่คืน NULL",
      "<=> ถูกออกแบบมาให้ไม่คืน NULL จึงคืน 1 และ 0",
      "10 <=> NULL ต้องได้ 0 (ไม่เท่ากัน)"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/comparison-operators.html#operator_equal-to" },

  { id: "MYSQL-058", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "ตาราง `country` มีประเทศที่ `IndepYear` เป็น `NULL` อยู่ 47 ประเทศ หากต้องการดึงชื่อประเทศเหล่านั้น ควรเขียน `WHERE` อย่างไร?",
    options: [
      "WHERE IndepYear IS NULL",
      "WHERE IndepYear = NULL",
      "WHERE IndepYear = ''",
      "WHERE IndepYear <> 0"
    ],
    answer: [0],
    explanation: "การตรวจสอบค่าว่าง `NULL` ใน `WHERE` ต้องใช้ `IS NULL` (หรือ `IndepYear <=> NULL`) การใช้ `= NULL` จะได้ผล UNKNOWN ทุกแถวจึงไม่คืนแถวใดเลย",
    wrongWhy: [
      "ถูกต้อง — IS NULL เป็นไวยากรณ์มาตรฐานสำหรับเช็กค่า NULL",
      "IndepYear = NULL คืนค่า UNKNOWN เสมอ ไม่คืนแถวใดๆ",
      "'' เป็นสตริงว่าง ไม่ใช่ NULL (และ IndepYear เป็นคอลัมน์ตัวเลข)",
      "<> 0 ก็ไม่จับคู่กับ NULL เช่นกัน"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/working-with-null.html" },

  { id: "MYSQL-059", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "พิจารณาเงื่อนไข `WHERE Continent = 'Asia' OR Continent = 'Europe' AND Population > 50000000` MySQL จะประเมินผลเงื่อนไขอย่างไร?",
    options: [
      "ประเมิน `AND` ก่อน `OR` จึงเลือกทุกประเทศใน Asia (ไม่ว่าประชากรเท่าใด) หรือประเทศใน Europe ที่มีประชากร > 50 ล้าน",
      "ประเมินจากซ้ายไปขวาเสมอ จึงเลือกประเทศใน Asia หรือ Europe ที่มีประชากร > 50 ล้านเท่านั้น",
      "ประเมิน `OR` ก่อน `AND` เสมอ",
      "เกิด Syntax Error เพราะต้องใส่วงเล็บทุกครั้งที่มี AND และ OR"
    ],
    answer: [0],
    explanation: "ลำดับความสำคัญใน SQL คือ `NOT` → `AND` → `OR` ดังนั้น `AND` ถูกจับคู่ก่อน `OR` ทำให้เงื่อนไขนี้เท่ากับ `Continent = 'Asia' OR (Continent = 'Europe' AND Population > 50000000)` หากต้องการกรองประชากรทั้งสองทวีปต้องใส่วงเล็บครอบ `OR`",
    wrongWhy: [
      "ถูกต้อง — AND มี Precedence สูงกว่า OR",
      "SQL ไม่ได้ประเมิน OR/AND จากซ้ายไปขวาโดยไม่สน Precedence",
      "OR มี Precedence ต่ำกว่า AND",
      "SQL ไม่ Error แต่ได้ตรรกะคนละแบบกับที่ผู้เขียนอาจคาดหวัง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/operator-precedence.html" },

  { id: "MYSQL-060", domain: "3", objective: "3.2", type: "multiple", difficulty: "recall",
    question: "ข้อใดอธิบายตัวดำเนินการ `LIKE` และ `REGEXP` ใน MySQL ได้ถูกต้อง? (เลือก 2 ข้อ)",
    options: [
      "ใน LIKE สัญลักษณ์ `%` แทนอักขระ 0 ตัวขึ้นไป และ `_` แทนอักขระ 1 ตัวพอดี",
      "`REGEXP` (หรือ `RLIKE`) ใช้จับคู่รูปแบบ Regular Expression เช่น `name REGEXP '^B.*a$'`",
      "ใน LIKE สัญลักษณ์ `*` แทนอักขระ 0 ตัวขึ้นไป และ `?` แทน 1 ตัว",
      "LIKE ใน MySQL บังคับ Case-Sensitive เสมอทุก Collation"
    ],
    answer: [0, 1],
    explanation: "`LIKE` ใช้ `%` และ `_` เป็น Wildcard และหากต้องการจับคู่ Pattern ซับซ้อนใช้ `REGEXP`/`RLIKE` ส่วน Case Sensitivity ของ LIKE ขึ้นอยู่กับ Collation (ค่าเริ่มต้น `utf8mb4_0900_ai_ci` เป็น Case-Insensitive)",
    wrongWhy: [
      "ถูกต้อง — % (0+ chars) และ _ (1 char) เป็น Wildcard ของ LIKE",
      "ถูกต้อง — REGEXP/RLIKE ใช้จับคู่ Regular Expression",
      "* และ ? เป็นรูปแบบ Glob ของ Shell ไม่ใช่ SQL LIKE",
      "Collation ค่าเริ่มต้นลงท้าย _ci จึงไม่แยกตัวพิมพ์เล็ก-ใหญ่"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/pattern-matching.html" },

  { id: "MYSQL-061", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "คำสั่ง `SELECT title FROM film WHERE rental_rate BETWEEN 2.99 AND 4.99;` ครอบคลุมค่าใดบ้าง?",
    options: [
      "ค่าที่ >= 2.99 และ <= 4.99 (รวมค่าขอบทั้ง 2.99 และ 4.99)",
      "ค่าที่ > 2.99 และ < 4.99 (ไม่รวมค่าขอบทั้งสอง)",
      "ค่าที่ >= 2.99 และ < 4.99",
      "เฉพาะค่า 2.99 และ 4.99 เท่านั้น"
    ],
    answer: [0],
    explanation: "`BETWEEN min AND max` เป็นช่วงแบบ Inclusive ทั้งสองฝั่ง เทียบเท่ากับ `col >= min AND col <= max`",
    wrongWhy: [
      "ถูกต้อง — BETWEEN รวมขอบล่างและขอบบน",
      "BETWEEN เป็น Inclusive ไม่ใช่ Exclusive",
      "รวมค่าขอบบน 4.99 ด้วย",
      "รูปแบบที่ตรวจเฉพาะ 2 ค่าคือ IN (2.99, 4.99)"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/comparison-operators.html#operator_between" },

  { id: "MYSQL-062", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "คิวรี `SELECT name FROM city WHERE CountryCode NOT IN ('THA', 'JPN', NULL);` จะคืนผลลัพธ์กี่แถว?",
    options: [
      "0 แถว เพราะมีค่า NULL อยู่ในรายการ NOT IN",
      "คืนทุกเมืองยกเว้นเมืองใน THA และ JPN",
      "คืนเฉพาะเมืองที่ CountryCode เป็น NULL",
      "เกิด Runtime Error 1048"
    ],
    answer: [0],
    explanation: "`x NOT IN ('THA', 'JPN', NULL)` เทียบเท่า `x <> 'THA' AND x <> 'JPN' AND x <> NULL` ซึ่งพจน์สุดท้ายคืน `UNKNOWN` เสมอ ทำให้ผลลัพธ์รวมของ AND ไม่มีทางเป็น TRUE จึงไม่ได้แถวใดเลย",
    wrongWhy: [
      "ถูกต้อง — กับดักคลาสสิกของ NOT IN ที่มี NULL",
      "ถ้าไม่มี NULL ถึงจะได้เมืองอื่นๆ แต่เมื่อมี NULL จะคืน 0 แถว",
      "NULL <> NULL ก็คืน UNKNOWN เช่นกัน",
      "ไม่เกิด Error แต่ได้ผลลัพธ์ว่างเปล่าอย่างเงียบๆ"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/any-in-some-subqueries.html" },

  { id: "MYSQL-063", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "ตาราง `logs` มีข้อความที่มีเครื่องหมาย `_` อยู่จริง เช่น `'ERR_100'`, `'ERR_200'` และ `'ERROR100'` หากต้องการค้นหาเฉพาะแถวที่ขึ้นต้นด้วย `'ERR_'` ด้วย `LIKE` ควรเขียนอย่างไร?",
    options: [
      "WHERE msg LIKE 'ERR\\_%%'",
      "WHERE msg LIKE 'ERR_%'",
      "WHERE msg LIKE 'ERR_%%' (ไม่ escape)",
      "WHERE msg = 'ERR_%'"
    ],
    answer: [0],
    explanation: "ใน MySQL ตัวอักษร Escape เริ่มต้นใน `LIKE` คือ Backslash (`\\`) ดังนั้น `\\_` (หรือกำหนด `ESCAPE '!'` เป็น `'ERR!_%' ESCAPE '!'`) จะจับคู่ตัว `_` จริงๆ ไม่ใช่ Wildcard 1 ตัวอักษร",
    wrongWhy: [
      "ถูกต้อง — \\_ ทำให้ _ กลายเป็นตัวอักษรปกติ ไม่ใช่ Wildcard",
      "'ERR_%' จะจับคู่ 'ERROR100' ติดมาด้วยเพราะ _ แทนตัว O",
      "ถ้าไม่ Escape ตัว _ ก็ยังเป็น Wildcard อยู่ดี",
      "= ไม่ตีความ % เป็น Wildcard"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/string-comparison-functions.html#operator_like" },

  { id: "MYSQL-064", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "ข้อใดเรียงลำดับความสำคัญ (Precedence) ของตัวดำเนินการตรรกะใน MySQL จากสูงไปต่ำได้ถูกต้อง?",
    options: [
      "NOT → AND → OR",
      "OR → AND → NOT",
      "AND → OR → NOT",
      "AND → NOT → OR"
    ],
    answer: [0],
    explanation: "ในมาตรฐาน SQL และ MySQL ลำดับความสำคัญจากสูงไปต่ำคือ `NOT` (สูงสุด) → `AND` → `OR` (ต่ำสุด)",
    wrongWhy: [
      "ถูกต้อง — NOT > AND > OR",
      "เรียงกลับด้าน",
      "NOT สำคัญกว่า AND และ OR",
      "NOT สำคัญกว่า AND"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/operator-precedence.html" },

  { id: "MYSQL-065", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "คำสั่ง `SELECT Name, Population FROM city ORDER BY Population DESC LIMIT 10, 5;` ใน MySQL จะคืนผลลัพธ์อย่างไร?",
    options: [
      "ข้าม 10 เมืองแรก แล้วแสดง 5 เมืองถัดมา (อันดับ 11–15)",
      "ข้าม 5 เมืองแรก แล้วแสดง 10 เมืองถัดมา (อันดับ 6–15)",
      "แสดง 10 เมืองแรกเท่านั้น",
      "เกิด Syntax Error เพราะต้องใช้ OFFSET เท่านั้น"
    ],
    answer: [0],
    explanation: "ไวยากรณ์แบบ 2 ตัวเลขคั่นคอมมาของ MySQL คือ `LIMIT offset, row_count` ดังนั้น `LIMIT 10, 5` หมายถึงข้าม 10 แถวแรกแล้วดึงมา 5 แถว (เขียนแบบอ่านง่ายกว่าได้ว่า `LIMIT 5 OFFSET 10`)",
    wrongWhy: [
      "ถูกต้อง — ตัวเลขแรกใน LIMIT a, b คือ offset (10) และตัวที่สองคือ count (5)",
      "จำสลับกับ LIMIT 10 OFFSET 5",
      "ถ้าต้องการ 10 เมืองแรกต้องเขียน LIMIT 10",
      "MySQL รองรับทั้ง LIMIT offset, count และ LIMIT count OFFSET offset"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/limit-optimization.html" },

  { id: "MYSQL-066", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "เมื่อรัน `SELECT Name, IndepYear FROM country ORDER BY IndepYear ASC;` ใน MySQL แถวที่ `IndepYear` เป็น `NULL` จะปรากฏที่ใด?",
    options: [
      "ปรากฏอยู่บนสุด (แถวแรกๆ ก่อนค่าตัวเลขน้อยที่สุด)",
      "ปรากฏอยู่ล่างสุด (หลังค่าตัวเลขมากที่สุด)",
      "ถูกตัดออกจากผลลัพธ์อัตโนมัติ",
      "ทำให้เกิด Error 1292"
    ],
    answer: [0],
    explanation: "ใน MySQL ค่า `NULL` ถือว่ามีค่าน้อยกว่าค่าใดๆ ดังนั้นเมื่อ `ORDER BY col ASC` ค่า `NULL` จะอยู่บนสุด (NULLS FIRST) และเมื่อ `ORDER BY col DESC` ค่า `NULL` จะอยู่ล่างสุด (ตรงข้ามกับ Oracle Database)",
    wrongWhy: [
      "ถูกต้อง — ใน MySQL ORDER BY ASC จัด NULL ไว้ด้านบนสุด",
      "NULL อยู่ล่างสุดเป็นค่าเริ่มต้นของ Oracle ไม่ใช่ MySQL (สำหรับ ASC)",
      "ORDER BY ไม่เคยตัดแถวที่เป็น NULL ออก",
      "การเรียง NULL ไม่ทำให้เกิด Error"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/working-with-null.html" },

  { id: "MYSQL-067", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "คำสั่ง DML ใดใช้สำหรับเพิ่มข้อมูล 3 แถวพร้อมกันลงในตาราง `tags(id, label)` ด้วยคำสั่งเดียวใน MySQL?",
    options: [
      "INSERT INTO tags (id, label) VALUES (1,'sql'), (2,'mysql'), (3,'db');",
      "INSERT INTO tags (id, label) VALUES (1,'sql'); (2,'mysql'); (3,'db');",
      "INSERT ALL INTO tags VALUES (1,'sql') INTO tags VALUES (2,'mysql') SELECT 1;",
      "ADD ROWS TO tags (1,'sql'), (2,'mysql'), (3,'db');"
    ],
    answer: [0],
    explanation: "MySQL รองรับ Multi-row `INSERT` โดยคั่นแต่ละชุดวงเล็บหลัง `VALUES` ด้วยเครื่องหมายจุลภาค `,` ซึ่งทำงานเร็วกว่าการยิง `INSERT` แยก 3 ครั้ง",
    wrongWhy: [
      "ถูกต้อง — Multi-row INSERT คั่นด้วยจุลภาค",
      "การคั่นด้วย ; เป็นการแยกคำสั่ง ไม่ใช่ Multi-row INSERT และจะติด Syntax Error",
      "INSERT ALL ... SELECT 1 FROM DUAL เป็นไวยากรณ์เฉพาะของ Oracle ไม่ใช่ MySQL",
      "ไม่มีคำสั่ง ADD ROWS TO ใน MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/insert.html" },

  { id: "MYSQL-068", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "ผู้ดูแลระบบเชื่อมต่อ `mysql` CLI (ค่าเริ่มต้น `autocommit = 1`) แล้วรันคำสั่ง `DELETE FROM orders WHERE id = 500;` โดยไม่ได้รัน `START TRANSACTION` ก่อน หากพิมพ์ `ROLLBACK;` ทันทีหลังคำสั่งนั้น ผลจะเป็นอย่างไร?",
    options: [
      "ข้อมูลไม่กลับมา เพราะคำสั่ง DELETE ถูก Auto-commit ลงฐานข้อมูลถาวรไปแล้ว",
      "แถว id = 500 ถูกกู้คืนกลับมาสมบูรณ์",
      "MySQL ถามยืนยัน Y/N ก่อน Rollback",
      "ข้อมูลทั้งตาราง orders ถูกลบ"
    ],
    answer: [0],
    explanation: "ใน MySQL ค่าเริ่มต้น `autocommit` เปิดอยู่ (`ON`/`1`) ทำให้คำสั่ง DML ที่ไม่ได้อยู่ภายใต้ `START TRANSACTION` (หรือ `SET autocommit = 0`) ถูก `COMMIT` ถาวรทันทีหลังจบคำสั่ง",
    wrongWhy: [
      "ถูกต้อง — autocommit=1 ทำให้อีกคำสั่งที่รันเดี่ยวๆ ถูก Commit ทันที",
      "ไม่สามารถ ROLLBACK คำสั่งที่ Commit ไปแล้วได้",
      "MySQL CLI ไม่มีการถาม Y/N ก่อน Rollback",
      "ROLLBACK ไม่ได้ลบข้อมูลทั้งตาราง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/commit.html" },

  { id: "MYSQL-069", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "ใน Transaction ที่เริ่มด้วย `START TRANSACTION;` บนตาราง InnoDB ข้อใดทำให้ Transaction ปัจจุบันถูก `COMMIT` โดยอัตโนมัติ (Implicit Commit) ทั้งที่ยังไม่ได้พิมพ์ `COMMIT;`?",
    options: [
      "รันคำสั่ง DDL เช่น `CREATE TABLE temp_log (id INT);` หรือ `ALTER TABLE ...`",
      "รันคำสั่ง `SELECT * FROM accounts;`",
      "รันคำสั่ง `UPDATE accounts SET balance = balance - 100 WHERE id = 1;`",
      "รันคำสั่ง `SAVEPOINT sp1;`"
    ],
    answer: [0],
    explanation: "คำสั่ง DDL (เช่น `CREATE`, `ALTER`, `DROP`, `TRUNCATE`) และคำสั่งจัดการบัญชี (`CREATE USER`, `GRANT`) จะบังคับ Implicit Commit ให้ Transaction ที่เปิดค้างอยู่ทันที",
    wrongWhy: [
      "ถูกต้อง — คำสั่ง DDL ทำ Implicit Commit เสมอ",
      "SELECT ไม่ออกนอกขอบเขต Transaction และไม่ Commit",
      "UPDATE เป็น DML ยังอยู่ใน Transaction จนกว่าจะ COMMIT หรือ ROLLBACK",
      "SAVEPOINT เป็นเพียงจุดมาร์กภายใน Transaction ไม่ได้ Commit"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html" },

  { id: "MYSQL-070", domain: "3", objective: "3.3", type: "multiple", difficulty: "understand",
    question: "พิจารณาชุดคำสั่งต่อไปนี้บนตาราง InnoDB:\n```sql\nSTART TRANSACTION;\nINSERT INTO t VALUES (1);\nSAVEPOINT s1;\nINSERT INTO t VALUES (2);\nROLLBACK TO s1;\nCOMMIT;\n```\nหลังจบคำสั่ง ข้อใดเป็นจริง? (เลือก 2 ข้อ)",
    options: [
      "มีแถวค่า 1 ถูกบันทึกถาวรในตาราง t",
      "แถวค่า 2 ถูกยกเลิกและไม่ปรากฏในตาราง t",
      "ทั้งแถว 1 และแถว 2 ถูกลบทั้งหมดเพราะมีคำสั่ง ROLLBACK",
      "เกิด Error เพราะ MySQL ไม่รองรับ SAVEPOINT"
    ],
    answer: [0, 1],
    explanation: "`ROLLBACK TO s1;` ย้อนกลับเฉพาะคำสั่งที่ทำหลังจากจุด `SAVEPOINT s1` (คือยกเลิก `INSERT INTO t VALUES (2)`) แต่ยังคง `INSERT INTO t VALUES (1)` ไว้ แล้ว `COMMIT;` ยืนยันแถว 1 ถาวร",
    wrongWhy: [
      "ถูกต้อง — แถว 1 อยู่ก่อน SAVEPOINT s1 จึงไม่ถูก Rollback และถูก Commit",
      "ถูกต้อง — แถว 2 อยู่หลัง SAVEPOINT s1 จึงถูกย้อนกลับ",
      "ROLLBACK TO <savepoint> ไม่ได้ยกเลิกคำสั่งก่อนหน้า Savepoint",
      "InnoDB รองรับ SAVEPOINT และ ROLLBACK TO SAVEPOINT เต็มรูปแบบ"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/savepoint.html" },

  { id: "MYSQL-071", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "ไวยากรณ์คำสั่ง `UPDATE` ที่ถูกต้องเพื่อปรับขึ้นราคา 10% และเปลี่ยนสถานะเป็น `'updated'` เฉพาะสินค้าหมวด `'books'` คือข้อใด?",
    options: [
      "UPDATE products SET price = price * 1.10, status = 'updated' WHERE category = 'books';",
      "UPDATE products SET price = price * 1.10 AND status = 'updated' WHERE category = 'books';",
      "MODIFY products SET price = price * 1.10, status = 'updated' WHERE category = 'books';",
      "UPDATE products WHERE category = 'books' SET price = price * 1.10, status = 'updated';"
    ],
    answer: [0],
    explanation: "ในคำสั่ง `UPDATE` ต้องคั่นการกำหนดค่าแต่ละคอลัมน์หลัง `SET` ด้วยเครื่องหมายจุลภาค `,` และวาง `WHERE` ไว้ท้ายคำสั่ง",
    wrongWhy: [
      "ถูกต้อง — คั่น SET ด้วยคอมมาและวาง WHERE ท้ายสุด",
      "การใช้ AND ใน SET เป็นข้อผิดพลาดตรรกะ/ไวยากรณ์ (เป็นการคำนวณบูลีน assign ให้ price)",
      "ไม่มีคำสั่ง MODIFY สำหรับแก้ไขแถวข้อมูล",
      "ลำดับผิด ต้องเขียน SET ก่อน WHERE"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/update.html" },

  { id: "MYSQL-072", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "ใน MySQL การกำหนด `LIMIT 5 OFFSET 20` ใช้ร่วมกับ Clause ใดเพื่อให้การแบ่งหน้า (Pagination) ถูกต้องและสม่ำเสมอไม่ซ้ำแถวข้ามหน้า?",
    options: [
      "ORDER BY (โดยควรมีคอลัมน์ Unique เช่น Primary Key ต่อท้ายเพื่อกันค่าซ้ำ)",
      "GROUP BY เท่านั้น",
      "HAVING เท่านั้น",
      "DESCRIBE"
    ],
    answer: [0],
    explanation: "หากใช้ `LIMIT/OFFSET` โดยไม่มี `ORDER BY` ที่แน่นอน (Deterministic) MySQL อาจคืนลำดับแถวต่างกันในแต่ละหน้า ทำให้ข้อมูลซ้ำหรือตกหล่นระหว่างเปลี่ยนหน้า",
    wrongWhy: [
      "ถูกต้อง — ORDER BY (ที่มี tie-breaker เช่น id) รับประกันลำดับหน้าคงที่",
      "GROUP BY ไม่ได้รับประกันลำดับแถวใน MySQL 8+",
      "HAVING ใช้กรองกลุ่ม ไม่ได้จัดลำดับแถว",
      "DESCRIBE เป็นคำสั่งดูโครงสร้างตาราง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/limit-optimization.html" },

  /* ================= DOMAIN 4 — Complex Queries in MySQL (30: 4.1=10, 4.2=10, 4.3=10) ================= */

  { id: "MYSQL-073", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "ผลลัพธ์ของ `SELECT CONCAT('Mr. ', NULL, 'Somchai'), CONCAT_WS(' ', 'Mr.', NULL, 'Somchai');` ใน MySQL คือข้อใด?",
    options: [
      "NULL และ 'Mr. Somchai'",
      "'Mr. Somchai' และ 'Mr. Somchai'",
      "NULL และ NULL",
      "'Mr.  Somchai' และ 'Mr.  Somchai'"
    ],
    answer: [0],
    explanation: "`CONCAT()` จะคืน `NULL` ทันทีหากมีอาร์กิวเมนต์ตัวใดตัวหนึ่งเป็น `NULL` ส่วน `CONCAT_WS(separator, ...)` จะข้ามค่า `NULL` ไปโดยไม่ใส่ตัวคั่นเกินและไม่คืน `NULL`",
    wrongWhy: [
      "ถูกต้อง — CONCAT คืน NULL เมื่อเจอ NULL แต่ CONCAT_WS ข้าม NULL",
      "CONCAT ไม่ข้าม NULL (ต่างจาก || ใน Oracle)",
      "CONCAT_WS ถูกออกแบบมาให้ข้าม NULL จึงไม่คืน NULL",
      "CONCAT_WS ข้าม NULL ทั้งค่าและตัวคั่น จึงไม่มีช่องว่างซ้อนสองตัว"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/string-functions.html#function_concat-ws" },

  { id: "MYSQL-074", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "ในฐานข้อมูลที่ตั้ง Charset `utf8mb4` คำสั่ง `SELECT CHAR_LENGTH('สวัสดี'), LENGTH('สวัสดี');` จะคืนค่าใด?",
    options: [
      "6 และ 18",
      "6 และ 6",
      "18 และ 6",
      "12 และ 18"
    ],
    answer: [0],
    explanation: "คำว่า `'สวัสดี'` มี 6 ตัวอักษรภาษาไทย (รวมสระ/วรรณยุกต์) และใน UTF-8 (`utf8mb4`) อักษรไทย 1 ตัวใช้ 3 ไบต์ ดังนั้น `CHAR_LENGTH()` คืน `6` (ตัวอักษร) และ `LENGTH()` คืน `18` (ไบต์)",
    wrongWhy: [
      "ถูกต้อง — CHAR_LENGTH นับตัวอักษร (6) ส่วน LENGTH นับไบต์ (6×3=18)",
      "LENGTH ใน MySQL นับเป็นไบต์ ไม่ใช่นับตัวอักษร",
      "สลับตำแหน่งระหว่าง CHAR_LENGTH กับ LENGTH",
      "อักษรไทย 1 ตัวใน UTF-8 ใช้ 3 ไบต์ ไม่ใช่ 2 ไบต์"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/string-functions.html#function_char-length" },

  { id: "MYSQL-075", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "คำสั่ง `SELECT SUBSTRING('MYSQL-EXPLORER', 7, 4), REPLACE('a-b-c', '-', '/');` คืนค่าอะไร?",
    options: [
      "'EXPL' และ 'a/b/c'",
      "'XPLO' และ 'a/b-c'",
      "'EXPL' และ 'a/b-c'",
      "'MYSQL' และ 'a/b/c'"
    ],
    answer: [0],
    explanation: "`SUBSTRING()` นับตำแหน่งเริ่มต้นที่ 1 ดังนั้นตำแหน่งที่ 7 ของ `'MYSQL-EXPLORER'` คือ `'E'` และตัดมา 4 ตัวได้ `'EXPL'` ส่วน `REPLACE()` แทนที่ทุกตำแหน่งที่พบได้ `'a/b/c'`",
    wrongWhy: [
      "ถูกต้อง — 1-based index และ REPLACE แทนทุกตำแหน่ง",
      "XPLO เป็นการเริ่มนับจาก 0 ซึ่งไม่ถูกต้องใน SQL และ REPLACE ไม่ได้แทนแค่จุดแรก",
      "REPLACE แทนทุกตัวที่พบ ไม่ใช่แค่ตัวแรก",
      "ตำแหน่งที่ 7 ไม่ใช่ตัว M"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/string-functions.html#function_substring" },

  { id: "MYSQL-076", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "ผลลัพธ์ของ `SELECT ROUND(45.678, 1), CEIL(45.12), FLOOR(45.98), MOD(23, 5);` คือข้อใด?",
    options: [
      "45.7, 46, 45, 3",
      "45.6, 45, 45, 4",
      "46.0, 46, 46, 3",
      "45.7, 45, 46, 3"
    ],
    answer: [0],
    explanation: "`ROUND(45.678, 1)` ปัดทศนิยม 1 ตำแหน่งได้ `45.7`; `CEIL(45.12)` ปัดขึ้นเป็นจำนวนเต็ม `46`; `FLOOR(45.98)` ปัดลงเป็น `45`; `MOD(23, 5)` เศษของการหาร 23 ด้วย 5 คือ `3`",
    wrongWhy: [
      "ถูกต้อง — คำนวณครบทั้ง 4 ฟังก์ชันตัวเลขถูกต้อง",
      "ROUND ปัดขึ้นเป็น 45.7, CEIL ปัดขึ้นเป็น 46 และเศษ 23/5 คือ 3 ไม่ใช่ 4",
      "ROUND(..., 1) เหลือทศนิยม 1 ตำแหน่ง และ FLOOR ปัดลง",
      "สลับ CEIL กับ FLOOR"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mathematical-functions.html" },

  { id: "MYSQL-077", domain: "4", objective: "4.1", type: "multiple", difficulty: "understand",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับฟังก์ชันวันและเวลาใน MySQL? (เลือก 2 ข้อ)",
    options: [
      "`NOW()` คืนทั้งวันที่และเวลาปัจจุบัน (DATETIME) ส่วน `CURDATE()` คืนเฉพาะวันที่ปัจจุบัน (DATE)",
      "`DATE_FORMAT('2026-08-15 14:30:00', '%Y/%m/%d %H:%i')` คืนสตริง `'2026/08/15 14:30'`",
      "`DATEDIFF('2026-08-10', '2026-08-15')` คืนค่า `5`",
      "`DATE_ADD('2026-08-01', INTERVAL 10 DAY)` คืนค่า Error เพราะต้องใช้สัญลักษณ์ `+ 10`"
    ],
    answer: [0, 1],
    explanation: "`NOW()` คืนวันและเวลา ขณะที่ `CURDATE()` คืนเฉพาะวันที่; `DATE_FORMAT()` ใช้ `%Y`, `%m`, `%d`, `%H`, `%i` สำหรับปี เดือน วัน ชั่วโมง นาที; ส่วน `DATEDIFF(d1, d2)` คำนวณ `d1 - d2` ดังนั้นกรณีนี้ได้ `-5`",
    wrongWhy: [
      "ถูกต้อง — NOW() รวมเวลา ส่วน CURDATE() มีเฉพาะวันที่",
      "ถูกต้อง — %Y/%m/%d %H:%i แปลงเป็น 2026/08/15 14:30",
      "DATEDIFF('2026-08-10', '2026-08-15') ได้ -5 ไม่ใช่ +5",
      "DATE_ADD(..., INTERVAL 10 DAY) เป็นไวยากรณ์ที่ถูกต้องของ MySQL (ห้ามใช้ date + 10 แบบ Oracle เพราะ MySQL จะแปลง date เป็นตัวเลข YYYYMMDD แล้วบวก 10!)"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/date-and-time-functions.html" },

  { id: "MYSQL-078", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ต้องการแสดงรายชื่อพนักงานพร้อมค่าโบนัส โดยถ้า `bonus` เป็น `NULL` ให้แสดงคำว่า `0` แทน และจัดหมวดหมู่เงินเดือน (`>= 50000` เป็น `'Senior'`, อื่นๆ `'Staff'`) ควรใช้ฟังก์ชันใด?",
    options: [
      "`IFNULL(bonus, 0)` (หรือ `COALESCE(bonus, 0)`) และ `IF(salary >= 50000, 'Senior', 'Staff')` (หรือ `CASE`)",
      "`NVL(bonus, 0)` และ `DECODE(salary, ...)`",
      "`ISNULL(bonus, 0)` และ `IIF(...)`",
      "`TRIM(bonus)` และ `SUBSTRING(salary)`"
    ],
    answer: [0],
    explanation: "ใน MySQL ฟังก์ชันแทนค่า NULL คือ `IFNULL(a, b)` หรือ `COALESCE(a, b, ...)` และฟังก์ชันเงื่อนไขคือ `IF(cond, t, f)` หรือ `CASE WHEN ... THEN ... ELSE ... END`",
    wrongWhy: [
      "ถูกต้อง — IFNULL/COALESCE และ IF/CASE เป็นฟังก์ชันมาตรฐานใน MySQL",
      "NVL และ DECODE เป็นฟังก์ชันเฉพาะของ Oracle Database ไม่ใช่ MySQL",
      "ISNULL(x) ใน MySQL รับได้ 1 อาร์กิวเมนต์คืน 0/1 (แบบ 2 อาร์กิวเมนต์เป็น T-SQL) และ MySQL ไม่มี IIF",
      "TRIM และ SUBSTRING เป็นฟังก์ชันจัดการข้อความ ไม่ใช่ Control Flow"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/flow-control-functions.html" },

  { id: "MYSQL-079", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่าง `IFNULL(a, b)` กับ `COALESCE(a, b, c)` ใน MySQL คือข้อใด?",
    options: [
      "IFNULL รับได้เฉพาะ 2 อาร์กิวเมนต์และเป็นฟังก์ชันเฉพาะ MySQL ส่วน COALESCE รับได้หลายอาร์กิวเมนต์และเป็นมาตรฐาน ANSI SQL",
      "COALESCE รับได้แค่ 2 อาร์กิวเมนต์ ส่วน IFNULL รับได้ไม่จำกัด",
      "IFNULL คืนค่าตัวเลขเท่านั้น ส่วน COALESCE คืนข้อความเท่านั้น",
      "COALESCE ทำงานได้เฉพาะใน HAVING Clause เท่านั้น"
    ],
    answer: [0],
    explanation: "`IFNULL(expr1, expr2)` เป็นฟังก์ชันเฉพาะ MySQL (2 พารามิเตอร์) ส่วน `COALESCE(val1, val2, ...)` เป็นมาตรฐาน ANSI SQL ที่รับอาร์กิวเมนต์ได้ไม่จำกัดและคืนค่าแรกที่ไม่เป็น NULL",
    wrongWhy: [
      "ถูกต้อง — IFNULL รับ 2 ค่า (MySQL-specific) ขณะที่ COALESCE รับได้หลายค่าและเป็นมาตรฐาน ANSI",
      "สลับคุณสมบัติกัน",
      "ทั้งคู่คืนค่าได้ทุกชนิดข้อมูลตามอาร์กิวเมนต์ที่ส่งเข้าไป",
      "COALESCE ใช้ได้ใน SELECT, WHERE, GROUP BY, HAVING, ORDER BY และ DML"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/comparison-operators.html#function_coalesce" },

  { id: "MYSQL-080", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "ฟังก์ชัน `TRIM(LEADING '0' FROM '000420')` ใน MySQL คืนค่าใด?",
    options: [
      "'420'",
      "'42'",
      "'000420'",
      "'00042'"
    ],
    answer: [0],
    explanation: "`TRIM(LEADING '0' FROM ...)` ตัดอักขระ `'0'` เฉพาะด้านซ้าย (Leading) จนกว่าจะเจอตัวที่ไม่ใช่ `'0'` จึงเหลือ `'420'` โดยไม่ตัดเลข `0` ที่อยู่ด้านขวา",
    wrongWhy: [
      "ถูกต้อง — ตัด '0' เฉพาะด้านหน้า (LEADING)",
      "0 ตัวท้ายไม่ถูกตัดเพราะระบุ LEADING (ไม่ใช่ BOTH หรือ TRAILING)",
      "ฟังก์ชันจะตัดเลข 0 ด้านหน้าออก",
      "ผิดทั้งด้านหน้าและด้านหลัง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/string-functions.html#function_trim" },

  { id: "MYSQL-081", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "ใน MySQL หากต้องการหาวันครบกำหนดในอีก 30 วันข้างหน้าจากคอลัมน์ `order_date` (ชนิด `DATE`) ควรเขียนอย่างไรให้ถูกต้อง?",
    options: [
      "DATE_ADD(order_date, INTERVAL 30 DAY)",
      "order_date + 30",
      "ADD_MONTHS(order_date, 1)",
      "DATEDIFF(order_date, 30)"
    ],
    answer: [0],
    explanation: "ใน MySQL การบวก `order_date + 30` จะถูกแปลงเป็นตัวเลข `YYYYMMDD + 30` (เช่น `20260120 + 30 = 20260150` ซึ่งเป็นวันที่ผิด!) จึงต้องใช้ `DATE_ADD(order_date, INTERVAL 30 DAY)` เสมอ",
    wrongWhy: [
      "ถูกต้อง — MySQL ต้องใช้ DATE_ADD / INTERVAL ในการบวกลบวันที่",
      "กับดัก! ใน MySQL date + 30 เป็นการบวกเลขฐานสิบบนรูป YYYYMMDD ไม่ได้บวกวัน",
      "ADD_MONTHS เป็นฟังก์ชันของ Oracle Database ไม่ใช่ MySQL",
      "DATEDIFF ใช้หาผลต่างระหว่าง 2 วันที่ ไม่ใช่บวกวัน"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/date-and-time-functions.html#function_date-add" },

  { id: "MYSQL-082", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "ฟังก์ชัน `NULLIF(total_sales, 0)` มักถูกนำมาใช้แก้ปัญหาใดในนิพจน์คำนวณ?",
    options: [
      "ป้องกันข้อผิดพลาดหารด้วยศูนย์ (เช่น `revenue / NULLIF(orders_cnt, 0)`) โดยเปลี่ยน 0 ให้เป็น NULL เพื่อให้นิพจน์คืน NULL แทน Error",
      "เปลี่ยนค่า NULL ทั้งหมดให้กลายเป็นเลข 0",
      "นับจำนวนแถวที่มีค่าเป็น NULL",
      "แปลงชนิดข้อมูลข้อความให้เป็นตัวเลข"
    ],
    answer: [0],
    explanation: "`NULLIF(a, b)` คืน `NULL` เมื่อ `a = b` และคืน `a` เมื่อไม่เท่ากัน ดังนั้นเมื่อนำไปใส่เป็นตัวหาร `x / NULLIF(y, 0)` หาก `y = 0` จะกลายเป็น `x / NULL` ซึ่งได้ `NULL` อย่างปลอดภัย (ในโหมด `ERROR_FOR_DIVISION_BY_ZERO`)",
    wrongWhy: [
      "ถูกต้อง — NULLIF นิยมใช้ครอบตัวหารเพื่อกัน Division by Zero",
      "การเปลี่ยน NULL เป็น 0 ใช้ IFNULL(x, 0) หรือ COALESCE(x, 0)",
      "การนับแถวใช้ COUNT(*)",
      "การแปลงชนิดข้อมูลใช้ CAST() หรือ CONVERT()"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/flow-control-functions.html#function_nullif" },

  { id: "MYSQL-083", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "เมื่อเชื่อมตาราง `customers c` (ซ้าย) กับ `orders o` (ขวา) ด้วย `LEFT OUTER JOIN` แล้วต้องการหาลูกค้าที่ **ไม่เคยสั่งซื้อสินค้าเลยแม้แต่ครั้งเดียว** ควรเขียนอย่างไร?",
    options: [
      "SELECT c.* FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;",
      "SELECT c.* FROM customers c INNER JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;",
      "SELECT c.* FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.status = 'NONE';",
      "SELECT c.* FROM customers c CROSS JOIN orders o WHERE o.id IS NULL;"
    ],
    answer: [0],
    explanation: "`LEFT JOIN` จะเก็บลูกค้าทุกแถวไว้ และแถวที่ไม่มีคำสั่งซื้อใน `orders` จะมีคอลัมน์จาก `orders` (เช่น `o.id`) เป็น `NULL` จากนั้นกรองด้วย `WHERE o.id IS NULL` จะได้เฉพาะลูกค้าที่ไม่มีออเดอร์ (Anti-Join)",
    wrongWhy: [
      "ถูกต้อง — LEFT JOIN + WHERE right_key IS NULL เป็นแพตเทิร์น Anti-Join มาตรฐาน",
      "INNER JOIN ตัดแถวที่ไม่มีคู่ออกตั้งแต่ต้น จึงไม่เหลือแถวที่ o.id IS NULL",
      "หากไม่เคยมีออเดอร์ o.status จะเป็น NULL ไม่ใช่ 'NONE'",
      "CROSS JOIN สร้างผลคูณคาร์ทีเซียน ไม่ใช่การหาแถวที่ไม่จับคู่"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },

  { id: "MYSQL-084", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "นักพัฒนาเขียน:\n```sql\nSELECT c.name, o.total\nFROM customers c\nLEFT JOIN orders o ON c.id = o.customer_id\nWHERE o.status = 'PAID';\n```\nพบว่าลูกค้าที่ไม่มีออเดอร์หายไปจากผลลัพธ์ทั้งหมด เกิดจากสาเหตุใดและควรแก้อย่างไร?",
    options: [
      "เงื่อนไข `o.status = 'PAID'` ใน `WHERE` ตัดแถวที่ฝั่งขวาเป็น `NULL` ทิ้ง ทำให้กลายเป็น `INNER JOIN` โดยอ้อม — ควรย้าย `AND o.status = 'PAID'` เข้าไปไว้ใน `ON`",
      "ต้องเปลี่ยนเป็น `RIGHT JOIN` แทน",
      "MySQL ไม่รองรับ `LEFT JOIN` เมื่อมีคอลัมน์ชื่อ `status`",
      "ต้องใส่ `GROUP BY c.name` จึงจะแสดงลูกค้าที่ไม่มีออเดอร์"
    ],
    answer: [0],
    explanation: "เนื่องจาก `WHERE` ทำงานหลัง `JOIN` แถวลูกค้าที่ไม่มีออเดอร์จะมี `o.status = NULL` ซึ่งไม่ผ่าน `o.status = 'PAID'` หากต้องการเก็บลูกค้าทุกคนไว้และดึงเฉพาะยอดของออเดอร์ `'PAID'` ต้องย้ายเงื่อนไขฝั่งขวาไปไว้ใน `ON`",
    wrongWhy: [
      "ถูกต้อง — ย้ายตัวกรองตารางขวาเข้าไปใน ON ของ LEFT JOIN",
      "RIGHT JOIN จะเก็บออเดอร์ฝั่งขวาแทน ไม่ใช่เก็บลูกค้าที่ไม่มีออเดอร์",
      "ชื่อคอลัมน์ status ไม่มีผลต่อการรองรับ LEFT JOIN",
      "GROUP BY ไม่ได้กู้แถวที่ถูก WHERE ตัดทิ้งไปแล้วกลับมา"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/outer-join-optimization.html" },

  { id: "MYSQL-085", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "หากต้องการทำ `FULL OUTER JOIN` ระหว่างตาราง `A` และ `B` ใน MySQL 8.x ควรใช้วิธีใด?",
    options: [
      "ใช้ `LEFT JOIN` ร่วมกับ `UNION` และ `RIGHT JOIN` (เนื่องจาก MySQL ไม่รองรับคีย์เวิร์ด `FULL OUTER JOIN` โดยตรง)",
      "เขียน `SELECT * FROM A FULL OUTER JOIN B ON A.id = B.id;` ได้เลยเหมือน PostgreSQL",
      "ใช้ `CROSS JOIN` แทนเพราะให้ผลลัพธ์เหมือนกัน",
      "ใช้ `NATURAL JOIN` เพราะทำ Full Outer Join ให้อัตโนมัติ"
    ],
    answer: [0],
    explanation: "MySQL ไม่รองรับไวยากรณ์ `FULL OUTER JOIN` โดยตรง วิธีมาตรฐานคือ `SELECT ... FROM A LEFT JOIN B ON ... UNION SELECT ... FROM A RIGHT JOIN B ON ...` (หรือ `UNION ALL` ร่วมกับ `WHERE A.id IS NULL` ในฝั่งขวา)",
    wrongWhy: [
      "ถูกต้อง — MySQL จำลอง FULL OUTER JOIN ด้วย LEFT JOIN UNION RIGHT JOIN",
      "MySQL จะแจ้ง Syntax Error 1064 หากพิมพ์ FULL OUTER JOIN",
      "CROSS JOIN เป็นผลคูณคาร์ทีเซียน ไม่ใช่ Full Outer Join",
      "NATURAL JOIN คือ Inner Join บนทุกคอลัมน์ที่ชื่อซ้ำกัน"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },

  { id: "MYSQL-086", domain: "4", objective: "4.2", type: "multiple", difficulty: "understand",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับการเชื่อมตารางด้วย `JOIN ... USING (dept_id)` ใน MySQL? (เลือก 2 ข้อ)",
    options: [
      "ใช้ได้เมื่อทั้งสองตารางมีคอลัมน์ชื่อ `dept_id` เหมือนกัน",
      "ผลลัพธ์จาก `SELECT *` จะแสดงคอลัมน์ `dept_id` เพียงคอลัมน์เดียว ไม่ซ้ำสองคอลัมน์เหมือน `ON a.dept_id = b.dept_id`",
      "ใช้ได้แม้คอลัมน์ซ้ายชื่อ `dept_id` และคอลัมน์ขวาชื่อ `department_code`",
      "ห้ามใช้ `USING` ร่วมกับ `LEFT JOIN` เด็ดขาด"
    ],
    answer: [0, 1],
    explanation: "`USING (col)` เป็นรูปแบบย่อเมื่อคอลัมน์เชื่อมมีชื่อเหมือนกันทั้งสองตาราง และจะ Coalesce คอลัมน์นั้นในผลลัพธ์ให้เหลือเพียง 1 คอลัมน์ ใช้ได้ทั้ง `INNER JOIN` และ `OUTER JOIN`",
    wrongWhy: [
      "ถูกต้อง — USING ต้องใช้ชื่อคอลัมน์ที่ตรงกันในสองตาราง",
      "ถูกต้อง — คอลัมน์เชื่อมถูกยุบเหลือคอลัมน์เดียวในผลลัพธ์",
      "ถ้าชื่อคอลัมน์ไม่ตรงกัน ต้องใช้ ON แทน USING",
      "USING ใช้ได้กับทั้ง INNER JOIN, LEFT JOIN และ RIGHT JOIN"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },

  { id: "MYSQL-087", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ตาราง `employees(emp_id, name, manager_id)` เก็บข้อมูลหัวหน้าไว้ในตารางเดียวกัน ต้องการแสดงชื่อพนักงานคู่กับชื่อหัวหน้า ต้องใช้เทคนิค Join แบบใด?",
    options: [
      "SELF JOIN โดยอ้างตาราง `employees` สองครั้งพร้อมตั้ง Alias ต่างกัน เช่น `e` และ `m`",
      "CROSS JOIN โดยไม่ใส่เงื่อนไข ON",
      "UNION ALL ระหว่าง employees กับ employees",
      "NATURAL JOIN employees"
    ],
    answer: [0],
    explanation: "การเชื่อมตารางเข้ากับตัวเองเรียกว่า `SELF JOIN` เช่น `SELECT e.name, m.name AS manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id;` โดยจำเป็นต้องตั้ง Alias ต่างกัน",
    wrongWhy: [
      "ถูกต้อง — SELF JOIN ใช้ Table Alias แยกบทบาทพนักงานกับหัวหน้า",
      "CROSS JOIN จะจับคู่พนักงานทุกคนกับทุกคน ไม่ตรงตาม manager_id",
      "UNION ALL ต่อแถวแนวตั้ง ไม่ได้จับคู่ชื่อพนักงานกับหัวหน้าในแถวเดียวกัน",
      "NATURAL JOIN บนตารางตัวเองจะจับคู่ emp_id = emp_id ซึ่งผิดความหมาย"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },

  { id: "MYSQL-088", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "ถ้าตาราง `sizes` มี 4 แถว และตาราง `colors` มี 6 แถว คำสั่ง `SELECT * FROM sizes CROSS JOIN colors;` จะคืนผลลัพธ์กี่แถว?",
    options: [
      "24 แถว",
      "10 แถว",
      "6 แถว",
      "4 แถว"
    ],
    answer: [0],
    explanation: "`CROSS JOIN` สร้างผลคูณคาร์ทีเซียน (Cartesian Product) จับคู่ทุกแถวของตารางแรกร่วมกับทุกแถวของตารางที่สอง จึงได้ `4 × 6 = 24` แถว",
    wrongWhy: [
      "ถูกต้อง — 4 × 6 = 24 แถว",
      "4 + 6 = 10 เป็นจำนวนแถวของ UNION ALL ไม่ใช่ CROSS JOIN",
      "ไม่ใช่จำนวนแถวสูงสุดของตารางเดียว",
      "ไม่ใช่จำนวนแถวต่ำสุดของตารางเดียว"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },

  { id: "MYSQL-089", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ข้อใดอธิบายความแตกต่างระหว่าง `UNION` และ `UNION ALL` ในด้านผลลัพธ์และประสิทธิภาพได้ถูกต้อง?",
    options: [
      "`UNION` ตัดแถวที่ซ้ำออก (ต้องทำ Sort/Deduplicate เพิ่ม) ส่วน `UNION ALL` รวมทุกแถวโดยไม่ตัดซ้ำ จึงทำงานเร็วกว่า",
      "`UNION ALL` ตัดแถวซ้ำออก ส่วน `UNION` เก็บแถวซ้ำทั้งหมด",
      "`UNION` รวมคอลัมน์แนวนอนเหมือน JOIN ส่วน `UNION ALL` รวมแนวตั้ง",
      "`UNION ALL` ใช้ได้เฉพาะเมื่อทั้งสองตารางมี Primary Key เดียวกัน"
    ],
    answer: [0],
    explanation: "`UNION` (เทียบเท่า `UNION DISTINCT`) เสียเวลาตรวจสอบและตัดแถวซ้ำออก ส่วน `UNION ALL` นำผลลัพธ์มาต่อกันทันทีโดยไม่ตรวจซ้ำ จึงใช้ CPU/Memory น้อยกว่าและเร็วกว่ามาก",
    wrongWhy: [
      "ถูกต้อง — UNION ตัดซ้ำ (ช้ากว่า), UNION ALL ไม่ตัดซ้ำ (เร็วกว่า)",
      "สลับพฤติกรรมระหว่าง UNION กับ UNION ALL",
      "ทั้ง UNION และ UNION ALL เป็นการรวมชุดข้อมูลแนวตั้ง (เพิ่มแถว)",
      "ไม่จำเป็นต้องมี Primary Key เดียวกัน ขอแค่จำนวนคอลัมน์และชนิดข้อมูลเข้ากันได้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/union.html" },

  { id: "MYSQL-090", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "ในคำสั่ง `SELECT id, name FROM archive_users UNION SELECT id, name, email FROM active_users;` จะเกิดอะไรขึ้น?",
    options: [
      "เกิด Error 1222 (The used SELECT statements have a different number of columns) เพราะจำนวนคอลัมน์ไม่เท่ากัน",
      "รันสำเร็จโดยเติม NULL ในคอลัมน์ email ของชุดแรกให้อัตโนมัติ",
      "ตัดคอลัมน์ email ของชุดที่สองทิ้งให้อัตโนมัติ",
      "รันสำเร็จและสร้างคอลัมน์ email เพิ่มในตาราง archive_users"
    ],
    answer: [0],
    explanation: "กฎของ `UNION` และ `UNION ALL` คือทุก `SELECT` ต้องมีจำนวนคอลัมน์เท่ากันทุกประการ ชุดแรกมี 2 คอลัมน์ แต่ชุดที่สองมี 3 คอลัมน์ จึงเกิด Error 1222",
    wrongWhy: [
      "ถูกต้อง — Error 1222 เกิดจากจำนวนคอลัมน์ใน UNION ไม่เท่ากัน",
      "MySQL ไม่เติม NULL อัตโนมัติ ต้องเขียน `SELECT id, name, NULL AS email` เอง",
      "MySQL ไม่ตัดคอลัมน์ส่วนเกินทิ้งให้อัตโนมัติ",
      "SELECT/UNION ไม่ได้แก้ไขโครงสร้างตาราง"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/union.html" },

  { id: "MYSQL-091", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ในคำสั่งที่มี `UNION` หากต้องการจัดเรียงผลลัพธ์รวมทั้งหมดจาก `ORDER BY` ควรวาง `ORDER BY` ไว้ตำแหน่งใด?",
    options: [
      "วางไว้ท้ายสุดหลัง `SELECT` ตัวสุดท้าย (โดยอ้างชื่อคอลัมน์จาก `SELECT` ตัวแรก)",
      "วางไว้หลัง `SELECT` ตัวแรกก่อนคำสั่ง `UNION` เท่านั้น",
      "ห้ามใช้ `ORDER BY` กับ `UNION` เด็ดขาด",
      "วางไว้ใน `ON` Clause"
    ],
    answer: [0],
    explanation: "`ORDER BY` และ `LIMIT` ที่ใช้กับผลลัพธ์รวมของ `UNION` ต้องวางหลัง `SELECT` สุดท้าย (หากต้องการเรียงเฉพาะส่วนย่อยก่อนรวมต้องครอบ `SELECT` ย่อยนั้นด้วยวงเล็บ `(...)`)",
    wrongWhy: [
      "ถูกต้อง — ORDER BY หลัง SELECT สุดท้ายใช้จัดเรียงผลลัพธ์รวมของ UNION",
      "การใส่ ORDER BY หลัง SELECT ตัวแรกโดยไม่ใส่วงเล็บจะเกิด Syntax Error",
      "สามารถใช้ ORDER BY กับผลลัพธ์ของ UNION ได้",
      "UNION ไม่มี ON Clause"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/union.html" },

  { id: "MYSQL-092", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "ใน MySQL คำว่า `JOIN` (เขียนเดี่ยวๆ ไม่ระบุคำนำหน้า) มีความหมายตรงกับข้อใด?",
    options: [
      "INNER JOIN",
      "LEFT OUTER JOIN",
      "RIGHT OUTER JOIN",
      "CROSS JOIN (เมื่อมี ON) แต่ต่างจากมาตรฐานอื่นเล็กน้อย"
    ],
    answer: [0],
    explanation: "ในมาตรฐาน SQL และ MySQL คำว่า `JOIN` เทียบเท่ากับ `INNER JOIN` (หมายเหตุ: ใน MySQL เมื่อไม่มี `ON`/`USING` คำว่า `JOIN` ยังใช้แทน `CROSS JOIN` ได้ด้วย)",
    wrongWhy: [
      "ถูกต้อง — JOIN โดยทั่วไปหมายถึง INNER JOIN",
      "LEFT OUTER JOIN ต้องเขียนคีย์เวิร์ด LEFT กำกับเสมอ",
      "RIGHT OUTER JOIN ต้องเขียนคีย์เวิร์ด RIGHT กำกับเสมอ",
      "เมื่อมีเงื่อนไข ON คำว่า JOIN คือ INNER JOIN"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },

  { id: "MYSQL-093", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ตาราง `scores` มี 4 แถว โดยมีค่า `val` เป็น `10, 20, NULL, 30` ผลลัพธ์ของ `SELECT COUNT(*), COUNT(val), AVG(val) FROM scores;` คือข้อใด?",
    options: [
      "4, 3, 20.0000",
      "4, 4, 15.0000",
      "3, 3, 20.0000",
      "4, 3, NULL"
    ],
    answer: [0],
    explanation: "`COUNT(*)` นับทุกแถวรวม `NULL` ได้ `4`; `COUNT(val)` นับเฉพาะที่ไม่ใช่ `NULL` ได้ `3`; และ `AVG(val)` คำนวณ `(10 + 20 + 30) / 3 = 20` โดยข้าม `NULL` (ไม่นำมาหารเป็น 4 และไม่ทำให้ผลเป็น NULL)",
    wrongWhy: [
      "ถูกต้อง — COUNT(*)=4, COUNT(val)=3, AVG(val)=20",
      "COUNT(val) และ AVG(val) ไม่นับรวมแถวที่เป็น NULL",
      "COUNT(*) นับแถวที่คอลัมน์ val เป็น NULL ด้วย จึงได้ 4",
      "Aggregate Functions ข้าม NULL แทนการคืนค่า NULL (ยกเว้นกรณีทุกแถวเป็น NULL)"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html" },

  { id: "MYSQL-094", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "เมื่อรัน `SELECT Continent, Name, MAX(Population) FROM country GROUP BY Continent;` บน MySQL 8.0 (ค่าเริ่มต้น) เกิด Error 1055 (`Expression #2 of SELECT list is not in GROUP BY clause...`) เกิดจากอะไร?",
    options: [
      "โหมด `ONLY_FULL_GROUP_BY` เปิดอยู่เป็นค่าเริ่มต้น และคอลัมน์ `Name` ไม่ได้อยู่ใน `GROUP BY` และไม่ได้อยู่ใน Aggregate Function",
      "ตาราง country ไม่มี Primary Key",
      "MAX() ใช้กับคอลัมน์ตัวเลขไม่ได้",
      "คำสั่ง GROUP BY ห้ามใช้ใน MySQL 8.0"
    ],
    answer: [0],
    explanation: "ตั้งแต่ MySQL 5.7.5 และ 8.0+ เปิดโหมด `ONLY_FULL_GROUP_BY` เป็นค่าเริ่มต้น เพื่อป้องกันผลลัพธ์แบบกำกวม (ไม่รู้จะหยิบ `Name` ของประเทศไหนในทวีปนั้นมาแสดง) จึงต้องนำคอลัมน์ใน `SELECT` เข้า `GROUP BY` หรือครอบด้วย Aggregate Function",
    wrongWhy: [
      "ถูกต้อง — ONLY_FULL_GROUP_BY บังคับความชัดเจนของคอลัมน์ที่ไม่ได้ Group",
      "ตาราง country มี Code เป็น Primary Key อยู่แล้ว",
      "MAX() ใช้ได้กับทั้งตัวเลข ข้อความ และวันที่",
      "GROUP BY เป็นคำสั่งมาตรฐานที่ใช้ได้ตามปกติ"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html" },

  { id: "MYSQL-095", domain: "4", objective: "4.3", type: "multiple", difficulty: "understand",
    question: "หากต้องการแสดงรายชื่อพนักงานทั้งหมดในแต่ละแผนกให้อยู่ในบรรทัดเดียวคั่นด้วย `' | '` เรียงตามตัวอักษรและไม่ซ้ำชื่อ ควรใช้ฟังก์ชันและไวยากรณ์ใดใน MySQL? (เลือก 2 ข้อ)",
    options: [
      "GROUP_CONCAT(DISTINCT emp_name ORDER BY emp_name SEPARATOR ' | ')",
      "ต้องใช้ร่วมกับ `GROUP BY dept_id` เพื่อรวมรายชื่อแยกตามแต่ละแผนก",
      "LISTAGG(emp_name, ' | ') WITHIN GROUP (ORDER BY emp_name)",
      "STRING_JOIN(emp_name, ' | ')"
    ],
    answer: [0, 1],
    explanation: "MySQL ใช้ฟังก์ชัน `GROUP_CONCAT([DISTINCT] expr [ORDER BY ...] [SEPARATOR str])` ร่วมกับ `GROUP BY` เพื่อรวมข้อความหลายแถวในกลุ่มเป็นสตริงเดียว",
    wrongWhy: [
      "ถูกต้อง — GROUP_CONCAT รองรับ DISTINCT, ORDER BY และ SEPARATOR ในตัว",
      "ถูกต้อง — GROUP BY แบ่งกลุ่มตามแผนกก่อนรวมสตริง",
      "LISTAGG ... WITHIN GROUP เป็นไวยากรณ์ของ Oracle / PostgreSQL ไม่ใช่ MySQL",
      "MySQL ไม่มีฟังก์ชัน STRING_JOIN"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/aggregate-functions.html#function_group-concat" },

  { id: "MYSQL-096", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ต้องการหายอดขายรวมต่อหมวดสินค้า เฉพาะออเดอร์ที่มีสถานะ `'PAID'` และแสดงเฉพาะหมวดที่มียอดขายรวมเกิน `100,000` ควรวางเงื่อนไขทั้งสองไว้ที่ใด?",
    options: [
      "`status = 'PAID'` ไว้ใน `WHERE` และ `SUM(amount) > 100000` ไว้ใน `HAVING`",
      "ไว้ใน `WHERE` ทั้งคู่",
      "ไว้ใน `HAVING` ทั้งคู่โดยไม่ต้องมี `GROUP BY`",
      "`SUM(amount) > 100000` ไว้ใน `WHERE` และ `status = 'PAID'` ไว้ใน `HAVING`"
    ],
    answer: [0],
    explanation: "`WHERE` กรองแถวเดี่ยวก่อนจัดกลุ่ม (ช่วยลดจำนวนแถวที่ต้องนำไปรวม) ส่วน `HAVING` ใช้กรองกลุ่มหลังคำนวณ `GROUP BY` และ `SUM(amount)` เสร็จแล้ว",
    wrongWhy: [
      "ถูกต้อง — กรองระดับแถวด้วย WHERE และกรองผลรวมระดับกลุ่มด้วย HAVING",
      "ห้ามใช้ Aggregate Function (SUM) ใน WHERE",
      "ต้องมี GROUP BY category และไม่ควรผลักตัวกรองแถวไปไว้ที่ HAVING หากไม่จำเป็น",
      "สลับหน้าที่ของ WHERE และ HAVING"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/select.html" },

  { id: "MYSQL-097", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "นักพัฒนาเขียน Derived Table ใน MySQL ดังนี้:\n```sql\nSELECT avg_pop FROM (SELECT Continent, AVG(Population) AS avg_pop FROM country GROUP BY Continent);\n```\nเหตุใด MySQL จึงแจ้ง Error 1248 (`Every derived table must have its own alias`)?",
    options: [
      "Subquery ที่อยู่ใน `FROM (...)` (Derived Table) ใน MySQL บังคับต้องตั้งชื่อ Table Alias ต่อท้ายวงเล็บปิด เช่น `) AS t;`",
      "Derived Table ห้ามมี GROUP BY อยู่ข้างใน",
      "ห้ามตั้ง Alias คอลัมน์ว่า avg_pop",
      "MySQL ไม่รองรับ Subquery ใน FROM Clause"
    ],
    answer: [0],
    explanation: "ใน MySQL ทุก Derived Table (Subquery ใน `FROM`) ต้องมี Alias ประจำตาราง เช่น `FROM (...) AS continent_stats;` มิฉะนั้นจะเกิด Error 1248",
    wrongWhy: [
      "ถูกต้อง — Derived Table ต้องมี Table Alias เสมอใน MySQL",
      "Derived Table สามารถใช้ GROUP BY ภายในได้ตามปกติ",
      "ชื่อ Column Alias avg_pop ใช้ได้ปกติ",
      "MySQL รองรับ Subquery ใน FROM Clause มานานแล้ว"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/derived-tables.html" },

  { id: "MYSQL-098", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ข้อใดคือประโยชน์หลักของ CTE (`WITH cte_name AS (...)`) ที่เพิ่มเข้ามาใน MySQL 8.0?",
    options: [
      "ทำให้คิวรีซับซ้อนอ่านง่ายขึ้น อ้างอิงซ้ำได้หลายครั้งในคิวรีเดียวกัน และรองรับ `WITH RECURSIVE` สำหรับข้อมูลลำดับชั้น",
      "บันทึกตารางถาวรลงดิสก์ให้คนอื่นใช้งานได้ตลอดไปเหมือน CREATE TABLE",
      "ใช้แทนที่คำสั่ง INSERT และ UPDATE ได้",
      "ปิดการทำงานของ Optimizer เพื่อให้คิวรีรันเร็วขึ้น"
    ],
    answer: [0],
    explanation: "Common Table Expression (`WITH ... AS (...)`) ใน MySQL 8.0+ เป็นชุดผลลัพธ์ชั่วคราวระดับคำสั่งเดียว ช่วยให้อ่านโค้ดเป็นลำดับขั้นตอน แทนที่ Derived Table ซ้อนหลายชั้น และทำ Recursive Query (เช่น ผังองค์กร/Tree) ได้",
    wrongWhy: [
      "ถูกต้อง — CTE ช่วยให้อ่านง่าย ใช้ซ้ำในคิวรีได้ และทำ Recursive ได้",
      "CTE มีอายุแค่ในคำสั่ง SQL เดียวนั้น ไม่ได้สร้างตารางถาวร",
      "CTE ไม่ได้แทนที่ DML",
      "CTE ยังคงผ่าน Optimizer ตามปกติ"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/with.html" },

  { id: "MYSQL-099", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ตัวดำเนินการ `EXISTS` ใน Subquery ทำงานอย่างไรเมื่อเทียบกับ `IN`?",
    options: [
      "`EXISTS` คืนค่า TRUE ทันทีที่ Subquery พบแถวที่ตรงเงื่อนไขเพียง 1 แถว (Short-circuit) และไม่พังเมื่อเจอค่า NULL เหมือน `NOT IN`",
      "`EXISTS` ต้องดึงข้อมูลทุกแถวของ Subquery มาสร้างเป็นลิสต์ก่อนเสมอ",
      "`EXISTS` คืนค่าเป็นจำนวนแถวทั้งหมดที่พบใน Subquery",
      "`NOT EXISTS` คืนผลว่างเปล่าเสมอหาก Subquery มีค่า NULL"
    ],
    answer: [0],
    explanation: "`EXISTS` ตรวจสอบเพียงการมีอยู่ของแถวอย่างน้อย 1 แถว (Short-circuit evaluation) และ `NOT EXISTS` ปลอดภัยจากกับดัก `NULL` ต่างจาก `NOT IN`",
    wrongWhy: [
      "ถูกต้อง — EXISTS หยุดทันทีที่พบแถวแรกและ NOT EXISTS ปลอดภัยกับ NULL",
      "EXISTS ไม่จำเป็นต้องสแกนทุกแถวเมื่อเจอแถวแรกแล้ว",
      "EXISTS คืนค่าบูลีน (1 หรือ 0) ไม่ใช่จำนวนแถว",
      "นั่นคือกับดักของ NOT IN ไม่ใช่ NOT EXISTS"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/exists-and-not-exists-subqueries.html" },

  { id: "MYSQL-100", domain: "4", objective: "4.3", type: "single", difficulty: "recall",
    question: "ลำดับการประมวลผลเชิงตรรกะ (Logical Query Processing Order) ของคำสั่ง `SELECT` ใน MySQL ข้อใดถูกต้อง?",
    options: [
      "FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT",
      "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT",
      "FROM → SELECT → WHERE → GROUP BY → ORDER BY → HAVING → LIMIT",
      "WHERE → FROM → GROUP BY → SELECT → HAVING → LIMIT → ORDER BY"
    ],
    answer: [0],
    explanation: "ลำดับการประมวลผลจริงเริ่มจากระบุแหล่งข้อมูล (`FROM`/`JOIN`) → กรองแถว (`WHERE`) → จัดกลุ่ม (`GROUP BY`) → กรองกลุ่ม (`HAVING`) → คำนวณคอลัมน์ (`SELECT`) → ตัดซ้ำ (`DISTINCT`) → จัดเรียง (`ORDER BY`) → ตัดจำนวนแถว (`LIMIT`)",
    wrongWhy: [
      "ถูกต้อง — เป็นลำดับการทำงานเชิงตรรกะของ SQL Engine",
      "ลำดับการเขียนไม่ใช่ลำดับการประมวลผล (FROM ทำงานก่อน SELECT)",
      "WHERE ทำงานก่อน SELECT และ HAVING ทำงานก่อน ORDER BY",
      "FROM ทำงานก่อน WHERE และ HAVING ทำงานก่อน LIMIT"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/select.html" },

  { id: "MYSQL-101", domain: "4", objective: "4.3", type: "multiple", difficulty: "understand",
    question: "ใน MySQL การอ้างอิง Column Alias ที่ตั้งไว้ใน `SELECT` (เช่น `SELECT YEAR(order_date) AS yr, COUNT(*) AS cnt FROM orders ...`) สามารถนำไปใช้ใน Clause ใดได้บ้าง? (เลือก 2 ข้อ)",
    options: [
      "ORDER BY yr",
      "GROUP BY yr (เป็นส่วนขยายที่ MySQL รองรับ)",
      "WHERE yr = 2026",
      "ON yr = t.yr"
    ],
    answer: [0, 1],
    explanation: "ตามมาตรฐาน SQL ใช้ Alias ได้ใน `ORDER BY` และ MySQL ยังอนุญาตให้ใช้ Column Alias ใน `GROUP BY` และ `HAVING` ได้อีกด้วย แต่ **ห้าม** ใช้ใน `WHERE` หรือ `ON` เพราะ `WHERE`/`ON` ถูกประมวลผลก่อน `SELECT`",
    wrongWhy: [
      "ถูกต้อง — ORDER BY ประมวลผลหลัง SELECT จึงรู้จัก Alias",
      "ถูกต้อง — MySQL รองรับการอ้างอิง Select Alias ใน GROUP BY และ HAVING",
      "WHERE ทำงานก่อน SELECT จึงไม่รู้จัก Alias (เกิด Unknown column 'yr' in 'where clause')",
      "ON ทำงานในขั้นตอน JOIN ก่อน SELECT เช่นกัน"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/problems-with-alias.html" },

  { id: "MYSQL-102", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "ต้องการหาเมืองที่มีประชากรมากกว่าค่าเฉลี่ยประชากรของทุกเมืองในตาราง `city` ข้อใดเขียน Subquery ได้ถูกต้อง?",
    options: [
      "SELECT Name, Population FROM city WHERE Population > (SELECT AVG(Population) FROM city);",
      "SELECT Name, Population FROM city WHERE Population > AVG(Population);",
      "SELECT Name, Population FROM city HAVING Population > AVG(Population);",
      "SELECT Name, Population FROM city WHERE Population IN (SELECT COUNT(*) FROM city);"
    ],
    answer: [0],
    explanation: "การใช้ Scalar Subquery `(SELECT AVG(Population) FROM city)` ภายใน `WHERE` คำนวณค่าเฉลี่ยรวมทั้งตารางออกมาก่อน แล้วนำไปเปรียบเทียบกับ `Population` ของแต่ละเมือง",
    wrongWhy: [
      "ถูกต้อง — Scalar Subquery ใช้เปรียบเทียบกับ Aggregate ใน WHERE ได้",
      "ห้ามใส่ Aggregate Function (AVG) ลงใน WHERE โดยตรง",
      "หากไม่มี GROUP BY การใส่ AVG() ใน HAVING จะรวมทั้งตารางเป็น 1 แถวและติด ONLY_FULL_GROUP_BY",
      "COUNT(*) คืนจำนวนแถว ไม่ใช่ค่าเฉลี่ยประชากร"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/scalar-subqueries.html" },

  /* ================= DOMAIN 5 — Troubleshooting & DBA/Dev Path (18: 5.1=11, 5.2=7) ================= */

  { id: "MYSQL-103", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "เมื่อบริการ `mysqld` ไม่สามารถ Start ขึ้นมาได้หลังแก้ไขไฟล์ `my.cnf` ไฟล์บันทึกใดที่ DBA ควรเปิดตรวจสอบเป็นอันดับแรก?",
    options: [
      "Error Log",
      "Slow Query Log",
      "General Query Log",
      "Binary Log"
    ],
    answer: [0],
    explanation: "`Error Log` บันทึกข้อความการเริ่มต้นและปิดตัวของ `mysqld` รวมถึงข้อผิดพลาดวิกฤต (เช่น พอร์ตชน พารามิเตอร์ใน `my.cnf` ผิด หรือไฟล์ข้อมูลเสียหาย) จึงเป็นจุดแรกในการวิเคราะห์ปัญหา Startup",
    wrongWhy: [
      "ถูกต้อง — Error Log เก็บข้อมูล Startup/Shutdown และ Critical Errors",
      "Slow Query Log เก็บเฉพาะคิวรีที่รันช้าหลังจากเซิร์ฟเวอร์ทำงานแล้ว",
      "General Query Log เก็บคำสั่งจาก Client ไม่ได้เก็บเหตุผลที่ mysqld Start ไม่ขึ้น",
      "Binary Log เก็บเหตุการณ์การเปลี่ยนแปลงข้อมูล (DML/DDL)"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/error-log.html" },

  { id: "MYSQL-104", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "ไฟล์ Log ใดใน MySQL ที่ใช้ตรวจจับคำสั่ง SQL ที่ใช้เวลาประมวลผลนานเกินค่า `long_query_time` (และคิวรีที่ไม่ใช้ Index เมื่อเปิด `log_queries_not_using_indexes`)?",
    options: [
      "Slow Query Log",
      "Error Log",
      "Redo Log",
      "Undo Log"
    ],
    answer: [0],
    explanation: "`Slow Query Log` ถูกออกแบบมาเพื่อบันทึกคิวรีที่ทำงานช้าเกินเกณฑ์ `long_query_time` (เป็นวินาที/มิลลิวินาที) เพื่อนำไปวิเคราะห์ปรับปรุงด้วย `EXPLAIN` และสร้าง Index",
    wrongWhy: [
      "ถูกต้อง — Slow Query Log ใช้หาคิวรีที่ช้าเพื่อทำการ Tuning",
      "Error Log เก็บปัญหาและสถานะการทำงานของเซิร์ฟเวอร์ ไม่ใช่บันทึกคิวรีช้า",
      "Redo Log เป็น Log ภายในของ InnoDB สำหรับ Crash Recovery",
      "Undo Log ใช้สำหรับ Rollback และ MVCC"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/slow-query-log.html" },

  { id: "MYSQL-105", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "เหตุใดจึง **ไม่แนะนำ** ให้เปิด `General Query Log` ทิ้งไว้ตลอดเวลาบนเซิร์ฟเวอร์ Production ที่มีทราฟฟิกสูง?",
    options: [
      "เพราะบันทึกทุกการเชื่อมต่อและทุกคำสั่ง SQL จึงสร้าง Disk I/O สูง กินพื้นที่เร็ว และลดประสิทธิภาพโดยรวม",
      "เพราะจะลบข้อมูลในตาราง InnoDB อัตโนมัติทุกคืน",
      "เพราะ General Query Log ทำให้ผู้ใช้ทุกคนกลายเป็น root",
      "เพราะ General Query Log บันทึกเฉพาะ Error 1064 เท่านั้น"
    ],
    answer: [0],
    explanation: "`General Query Log` เขียนบันทึกทุกคำสั่งที่ส่งเข้าเซิร์ฟเวอร์ จึงเติบโตเร็วมากและสร้าง Overhead ด้าน Disk I/O สูง เหมาะสำหรับเปิดชั่วคราวขณะ Debug เท่านั้น",
    wrongWhy: [
      "ถูกต้อง — Overhead ด้านพื้นที่และ I/O สูงมากในระบบ Production",
      "Log ไม่ได้ลบข้อมูลในตาราง",
      "Log ไม่ได้เปลี่ยนแปลงสิทธิ์ของผู้ใช้",
      "General Query Log บันทึกทุกคำสั่งที่เข้ามา ไม่ใช่แค่ Error 1064"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/query-log.html" },

  { id: "MYSQL-106", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "แอปพลิเคชันพยายามเชื่อมต่อ MySQL แล้วได้รับ `ERROR 1045 (28000): Access denied for user 'app'@'10.0.2.15' (using password: YES)` สาเหตุที่เป็นไปได้มากที่สุดคือข้อใด?",
    options: [
      "รหัสผ่านไม่ถูกต้อง หรือไม่มีบัญชี `'app'@'10.0.2.15'` (หรือ Host Pattern ที่ตรงกัน) หรือปลั๊กอิน Authentication ไม่ตรงกัน",
      "คำสั่ง SELECT มีไวยากรณ์ผิดพลาด",
      "โปรเซส mysqld ยังไม่ได้เปิดทำงานบนเซิร์ฟเวอร์",
      "เกิด Deadlock ระหว่างสอง Transaction"
    ],
    answer: [0],
    explanation: "Error `1045` (`ER_ACCESS_DENIED_ERROR`) เกิดเมื่อเซิร์ฟเวอร์ติดต่อได้แล้ว แต่การยืนยันตัวตน (Username + Host + Password / Auth Plugin) ล้มเหลว",
    wrongWhy: [
      "ถูกต้อง — 1045 คือปัญหา Authentication/User-Host/Password",
      "ไวยากรณ์ SQL ผิดคือ Error 1064",
      "ติดต่อ mysqld ไม่ได้คือ Error 2002 หรือ 2003",
      "Deadlock คือ Error 1213"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-errors/8.4/en/server-error-reference.html#error_er_access_denied_error" },

  { id: "MYSQL-107", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "เมื่อรัน `mysql -u root -p` บน Linux แล้วพบ `ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/var/run/mysqld/mysqld.sock'` หมายความว่าอย่างไร?",
    options: [
      "ไคลเอนต์ติดต่อ Local Socket ไม่ได้ — โดยทั่วไปเกิดจากบริการ `mysqld` หยุดทำงานอยู่ หรือไฟล์ Socket อยู่ที่ Path อื่น",
      "รหัสผ่านของ root ผิด",
      "มีค่าซ้ำใน Primary Key ของตาราง",
      "ตารางเต็มไม่สามารถเพิ่มแถวได้"
    ],
    answer: [0],
    explanation: "Error `2002` เกิดเมื่อเชื่อมต่อผ่าน Local Unix Socket ไม่สำเร็จ (มักเกิดจาก `mysqld` ไม่ได้รันอยู่) ส่วน Error `2003` มักเกิดเมื่อเชื่อมต่อผ่าน TCP/IP ไปยัง Host/Port ไม่ได้ (เช่น ติด Firewall หรือ Port ผิด)",
    wrongWhy: [
      "ถูกต้อง — 2002 คือเชื่อม Local Socket ไม่ได้ (มักเพราะ mysqld ไม่ได้รัน)",
      "รหัสผ่านผิดจะเป็น Error 1045 หลังติดต่อ Socket/Port สำเร็จแล้ว",
      "ค่าซ้ำใน PK คือ Error 1062",
      "ไม่ใช่ปัญหาตารางเต็ม"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/can-not-connect-to-server.html" },

  { id: "MYSQL-108", domain: "5", objective: "5.1", type: "multiple", difficulty: "recall",
    question: "จับคู่รหัสข้อผิดพลาด MySQL ต่อไปนี้ให้ถูกต้อง (เลือก 2 ข้อที่ตรงกันจริง)",
    options: [
      "Error 1064: You have an error in your SQL syntax (ไวยากรณ์ SQL ผิดหรือใช้คำสงวนไม่ครอบ Backticks)",
      "Error 1062: Duplicate entry for key (พยายาม INSERT/UPDATE ค่าซ้ำใน Primary Key หรือ Unique Key)",
      "Error 1045: Table does not exist",
      "Error 2003: Deadlock found when trying to get lock"
    ],
    answer: [0, 1],
    explanation: "รหัส Error ที่พบบ่อยใน MySQL: `1064` = Syntax Error, `1062` = Duplicate Entry (PK/Unique), `1045` = Access Denied, `2002/2003` = Connection Failed, `1213` = Deadlock, `1146` = Table doesn't exist",
    wrongWhy: [
      "ถูกต้อง — 1064 คือ SQL Syntax Error",
      "ถูกต้อง — 1062 คือ Duplicate Key Entry",
      "1045 คือ Access Denied (Table doesn't exist คือ 1146)",
      "2003 คือ Can't connect via TCP/IP (Deadlock คือ 1213)"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-errors/8.4/en/server-error-reference.html" },

  { id: "MYSQL-109", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "ผู้ใช้งานแจ้งว่าหน้าเว็บค้างเป็นเวลานาน DBA ต้องการตรวจดูว่ามีคิวรีหรือการเชื่อมต่อใดกำลังรันค้างหรือติด Lock อยู่ในขณะนี้ และต้องการยกเลิกเฉพาะคำสั่งนั้นควรทำอย่างไร?",
    options: [
      "รัน `SHOW PROCESSLIST;` เพื่อหา Thread Id ที่ค้าง แล้วใช้ `KILL QUERY <id>;` (หรือ `KILL <id>;` เพื่อตัดการเชื่อมต่อ)",
      "รัน `SHOW DATABASES;` แล้วสั่ง `DROP DATABASE`",
      "รัน `DESCRIBE PROCESSLIST;`",
      "รัน `TRUNCATE TABLE mysql.process;`"
    ],
    answer: [0],
    explanation: "`SHOW PROCESSLIST;` (หรือ `SHOW FULL PROCESSLIST;`) แสดง Thread ทั้งหมดที่ทำงานอยู่ สถานะ (`State`) และ SQL ที่รันอยู่ จากนั้นใช้ `KILL QUERY <id>;` เพื่อหยุดเฉพาะคำสั่งที่ค้างหรือ `KILL <id>;` เพื่อปิด Connection นั้น",
    wrongWhy: [
      "ถูกต้อง — SHOW PROCESSLIST + KILL/KILL QUERY เป็นขั้นตอนแก้ปัญหาคิวรีค้าง",
      "DROP DATABASE จะทำลายข้อมูลทั้งหมด ไม่ใช่วิธีแก้คิวรีค้าง",
      "ไม่มีตารางชื่อ PROCESSLIST สำหรับ DESCRIBE (อยู่ใน information_schema.PROCESSLIST)",
      "ไม่มีตาราง mysql.process"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/show-processlist.html" },

  { id: "MYSQL-110", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "เมื่อรัน `EXPLAIN SELECT * FROM orders WHERE customer_email = 'a@b.com';` แล้วพบค่า `type: ALL` และ `key: NULL` แปลว่าอะไร?",
    options: [
      "MySQL ทำ Full Table Scan (อ่านทุกแถวทั้งตารางโดยไม่ใช้ Index) ควรพิจารณาสร้าง Index บนคอลัมน์ `customer_email`",
      "MySQL ใช้ Index ทุกตัวที่มีอยู่ในตารางพร้อมกันและเร็วที่สุดแล้ว",
      "คำสั่งนี้คืนผลลัพธ์ 0 แถวอย่างแน่นอน",
      "ตาราง orders เก็บข้อมูลอยู่ใน MEMORY Engine"
    ],
    answer: [0],
    explanation: "ใน `EXPLAIN` ค่า `type = ALL` หมายถึง Full Table Scan และ `key = NULL` แปลว่าไม่มี Index ถูกใช้งาน หากตารางมีขนาดใหญ่จะทำให้คิวรีช้าและเกิด Slow Query",
    wrongWhy: [
      "ถูกต้อง — type=ALL กับ key=NULL คือสัญญาณ Full Table Scan ที่ควรจูนด้วย Index",
      "ALL ไม่ได้แปลว่าใช้ทุก Index แต่แปลว่าอ่านทุกแถวทั้งตาราง (ไม่ใช้ Index)",
      "ALL ไม่ได้หมายถึง 0 แถว แต่หมายถึงต้องสแกนทุกแถวเพื่อกรอง",
      "EXPLAIN type=ALL เกิดขึ้นได้กับทุก Storage Engine รวมถึง InnoDB"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/explain-output.html" },

  { id: "MYSQL-111", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "หลังรันคำสั่ง `INSERT` หรือ `LOAD DATA` แล้วพบข้อความ `Query OK, 1 row affected, 2 warnings` ควรใช้คำสั่งใดเพื่อดูรายละเอียดของ 2 warnings นั้นทันที?",
    options: [
      "SHOW WARNINGS;",
      "SHOW LOGS;",
      "EXPLAIN WARNINGS;",
      "SELECT * FROM mysql.warnings;"
    ],
    answer: [0],
    explanation: "`SHOW WARNINGS;` แสดงรายการ Warning, Note และ Error ที่เกิดจากคำสั่งล่าสุดในเซสชัน (เช่น ข้อมูลถูกตัดความยาว หรือวันที่ไม่ถูกต้องถูกแปลง) ส่วน `SHOW ERRORS;` แสดงเฉพาะระดับ Error",
    wrongWhy: [
      "ถูกต้อง — SHOW WARNINGS แสดงรายละเอียดคำเตือนล่าสุด",
      "ไม่มีคำสั่ง SHOW LOGS;",
      "EXPLAIN WARNINGS ใช้ดูคิวรีที่ Optimizer Rewrite ไม่ใช่ข้อความเตือนหลัง DML",
      "ไม่มีตาราง mysql.warnings"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/show-warnings.html" },

  { id: "MYSQL-112", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "เมื่อเกิด InnoDB Deadlock (Error 1213) ระหว่าง 2 Transaction ระบบจัดการฐานข้อมูล InnoDB จะดำเนินการอย่างไร?",
    options: [
      "ตรวจจับวงจรรอล็อกอัตโนมัติ แล้วสั่ง ROLLBACK ฝั่งหนึ่ง (ฝั่งที่มีการแก้ไขน้อยกว่า) เพื่อให้อีกฝั่งทำงานต่อได้",
      "หยุดการทำงานของทั้งเซิร์ฟเวอร์ (Crash) เพื่อรอผู้ดูแลระบบมารีสตาร์ท",
      "ปล่อยให้ค้างถาวรตลอดไปโดยไม่มีกลไกตรวจจับ",
      "ลบทั้งสองตารางที่เกี่ยวข้องทิ้ง"
    ],
    answer: [0],
    explanation: "InnoDB มี Deadlock Detection (ค่าเริ่มต้นเปิดอยู่) เมื่อพบวงจรรอล็อกกัน (Circular Wait) จะเลือกเหยื่อ 1 Transaction (ปกติคือฝั่งที่สร้าง Undo Log น้อยกว่า) สั่ง ROLLBACK พร้อมส่ง Error 1213 เพื่อให้แอป Retry ใหม่อย่างปลอดภัย",
    wrongWhy: [
      "ถูกต้อง — InnoDB ตรวจจับ Deadlock และ Rollback 1 ฝั่งโดยอัตโนมัติ",
      "Deadlock ไม่ได้ทำให้เซิร์ฟเวอร์ Crash",
      "InnoDB ไม่ปล่อยให้ Deadlock ค้างถาวร",
      "InnoDB ไม่เคยลบตารางเมื่อเกิด Deadlock"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/innodb-deadlocks.html" },

  { id: "MYSQL-113", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "คอลัมน์ `created_at` มี B-Tree Index อยู่แล้ว แต่นักพัฒนาเขียน `WHERE YEAR(created_at) = 2026` แล้วพบใน `EXPLAIN` ว่าไม่ใช้ Index ควรปรับคิวรีเป็นแบบใดเพื่อให้ใช้ Index ได้ (SARGable)?",
    options: [
      "WHERE created_at >= '2026-01-01 00:00:00' AND created_at < '2027-01-01 00:00:00'",
      "WHERE DATE_FORMAT(created_at, '%Y') = '2026'",
      "WHERE SUBSTRING(created_at, 1, 4) = '2026'",
      "WHERE created_at + 0 >= 20260101"
    ],
    answer: [0],
    explanation: "การครอบคอลัมน์ด้วยฟังก์ชัน (เช่น `YEAR(col)`, `DATE_FORMAT(col, ...)`, `SUBSTRING(col, ...)`) หรือการคำนวณ (`col + 0`) ทำให้ Optimizer ใช้ B-Tree Index บนคอลัมน์นั้นไม่ได้ ต้องแปลงเป็นเงื่อนไขช่วงค่า (Range) บนคอลัมน์ตรงๆ",
    wrongWhy: [
      "ถูกต้อง — เงื่อนไข Range บนคอลัมน์โดยตรงทำให้ใช้ B-Tree Index (type=range) ได้",
      "DATE_FORMAT(created_at, ...) ยังครอบฟังก์ชันบนคอลัมน์ จึงไม่ใช้ Index",
      "SUBSTRING(created_at, ...) ก็ยังครอบฟังก์ชันบนคอลัมน์เช่นกัน",
      "created_at + 0 เป็นนิพจน์คำนวณบนคอลัมน์ ทำให้ใช้ Index ไม่ได้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/range-optimization.html" },

  { id: "MYSQL-114", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "คำสั่งใดใช้สำรองข้อมูลฐานข้อมูล `shop` (ตาราง InnoDB) ด้วย `mysqldump` เพื่อให้ได้ข้อมูลที่สอดคล้องกันทั้งฐานข้อมูลโดยไม่ล็อกการเขียนของแอปพลิเคชัน?",
    options: [
      "mysqldump -u root -p --single-transaction shop > shop_backup.sql",
      "mysqldump -u root -p --lock-all-tables shop > shop_backup.sql",
      "mysql -u root -p --backup shop > shop_backup.sql",
      "mysqld -u root -p --dump shop > shop_backup.sql"
    ],
    answer: [0],
    explanation: "แฟล็ก `--single-transaction` ของ `mysqldump` เปิด Transaction แบบ `REPEATABLE READ` (MVCC Snapshot) เพื่ออ่านข้อมูลทุกตาราง InnoDB ณ จุดเวลาเดียวกันโดยไม่ล็อกตารางระหว่างสำรองข้อมูล",
    wrongWhy: [
      "ถูกต้อง — --single-transaction เหมาะที่สุดสำหรับการสำรอง InnoDB แบบ Online",
      "--lock-all-tables จะล็อกไม่ให้เขียนข้อมูลระหว่างสำรองข้อมูล",
      "mysql CLI ไม่มีแฟล็ก --backup",
      "mysqld เป็นเซิร์ฟเวอร์ Daemon ไม่ใช่เครื่องมือ Dump"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/mysqldump.html" },

  { id: "MYSQL-115", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "ข้อใดคือข้อได้เปรียบหลักของ MySQL Shell Utilities (`util.dumpInstance()`, `util.dumpSchemas()`, `util.loadDump()`) เมื่อเทียบกับ `mysqldump` แบบดั้งเดิม?",
    options: [
      "ทำงานแบบ Multi-threaded (ขนานหลาย Thread), บีบอัดข้อมูลความเร็วสูง (Zstd) และรองรับการ Dump/Load ขึ้น OCI Object Storage โดยตรง",
      "ไม่จำเป็นต้องเชื่อมต่อกับ MySQL Server ก็สร้างข้อมูลจำลองได้",
      "บันทึกเฉพาะโครงสร้างตารางโดยไม่บันทึกแถวข้อมูล",
      "ใช้งานได้เฉพาะกับ Storage Engine MyISAM เท่านั้น"
    ],
    answer: [0],
    explanation: "MySQL Shell Dump & Load Utilities ออกแบบมาสำหรับฐานข้อมูลขนาดใหญ่ ทำงานขนานหลาย Thread ทั้งตอน Export และ Import, บีบอัด Zstd, ตรวจ Upgrade/Cloud Compatibility และเชื่อมกับ OCI Object Storage ได้",
    wrongWhy: [
      "ถูกต้อง — ความเร็วแบบ Parallel, การบีบอัด และ Cloud Integration คือจุดเด่นหลัก",
      "util.dump* ต้องเชื่อมต่อกับ MySQL Server เพื่อดึงข้อมูลจริง",
      "util.dump* สำรองทั้ง DDL โครงสร้างและข้อมูลครบถ้วน",
      "ทำงานร่วมกับ InnoDB เป็นหลัก"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-shell/8.4/en/mysql-shell-utilities-dump-instance-schema.html" },

  { id: "MYSQL-116", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "หากมีไฟล์ Logical Backup ชื่อ `sakila_bak.sql` ที่สร้างจาก `mysqldump` วิธี Restore กลับเข้าฐานข้อมูล `sakila_test` ที่สร้างไว้แล้วคือข้อใด?",
    options: [
      "mysql -u root -p sakila_test < sakila_bak.sql",
      "mysqldump -u root -p sakila_test < sakila_bak.sql",
      "mysql -u root -p sakila_test > sakila_bak.sql",
      "mysqlsh --restore sakila_bak.sql"
    ],
    answer: [0],
    explanation: "ไฟล์ที่ได้จาก `mysqldump` คือชุดคำสั่ง SQL จึงกู้คืนได้ด้วยการป้อนไฟล์เข้าโปรแกรมไคลเอนต์ `mysql` ด้วย `< sakila_bak.sql` (หรือเข้า `mysql` แล้วรัน `source sakila_bak.sql;`)",
    wrongWhy: [
      "ถูกต้อง — ป้อน SQL script กลับเข้า mysql client",
      "mysqldump ใช้ Export ไม่ใช่ Import",
      "เครื่องหมาย > จะเขียนทับไฟล์ backup ทิ้ง!",
      "mysqlsh ใช้ util.loadDump() สำหรับโฟลเดอร์ที่ Dump ด้วย mysqlsh ไม่ใช่ --restore"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/reloading-sql-format-dumps.html" },

  { id: "MYSQL-117", domain: "5", objective: "5.2", type: "multiple", difficulty: "understand",
    question: "ในการแยกแยะระหว่าง Logical Backup และ Physical Backup ใน MySQL ข้อใดกล่าวถูกต้อง? (เลือก 2 ข้อ)",
    options: [
      "Logical Backup (เช่น mysqldump, mysqlsh util.dump*) เก็บเป็นไฟล์ SQL/TSV ซึ่งย้ายข้ามเวอร์ชัน OS หรือข้ามระบบคลาวด์ได้ยืดหยุ่น",
      "Physical Backup (เช่น MySQL Enterprise Backup) คัดลอกไฟล์ Datafile และ Logs ของฐานข้อมูลโดยตรง จึง Restore ฐานข้อมูลขนาดหลาย TB ได้เร็วกว่า",
      "Logical Backup สามารถ Restore กลับได้เร็วกว่า Physical Backup เสมอเมื่อฐานข้อมูลมีขนาด 10 TB",
      "Physical Backup ไม่สามารถใช้งานกับ Storage Engine InnoDB ได้"
    ],
    answer: [0, 1],
    explanation: "Logical Backup ยืดหยุ่นและอ่านตรวจสอบได้ง่ายแต่ต้องประมวลผล INSERT/สร้าง Index ใหม่ตอนกู้คืน ส่วน Physical Backup คัดลอกไฟล์ไบนารีจริงจึงกู้คืนฐานข้อมูลขนาดใหญ่มากได้เร็วกว่า",
    wrongWhy: [
      "ถูกต้อง — Logical Backup พกพาง่ายข้ามแพลตฟอร์มและเวอร์ชัน",
      "ถูกต้อง — Physical Backup เร็วกว่ามากสำหรับฐานข้อมูลขนาดใหญ่ระดับ TB",
      "เมื่อ DB ใหญ่มาก Logical Backup จะช้ากว่าตอน Restore เพราะต้อง Replay SQL และ Rebuild Indexes",
      "MySQL Enterprise Backup ออกแบบมาเพื่อ Hot Physical Backup บน InnoDB โดยเฉพาะ"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/backup-types.html" },

  { id: "MYSQL-118", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "ใน MySQL ไฟล์บันทึกใดที่ทำงานร่วมกับ Full Backup เพื่อให้สามารถทำ Point-in-Time Recovery (PITR) ย้อนกลับไปยังวินาทีก่อนเกิดเหตุลบข้อมูลผิดพลาดได้?",
    options: [
      "Binary Log (binlog) ผ่านเครื่องมือ `mysqlbinlog`",
      "Slow Query Log",
      "General Query Log",
      "MySQL Workbench History Log"
    ],
    answer: [0],
    explanation: "การทำ Point-in-Time Recovery (PITR) อาศัย Full Backup ล่าสุด + การ Replay เหตุการณ์เปลี่ยนแปลงข้อมูลจาก `Binary Log` ด้วย `mysqlbinlog` จนถึงเวลาหรือ Position ก่อนเกิดอุบัติเหตุ",
    wrongWhy: [
      "ถูกต้อง — Binary Log เก็บทุกการเปลี่ยนแปลงข้อมูลสำหรับ PITR และ Replication",
      "Slow Query Log เก็บเฉพาะคิวรีที่ช้า ไม่ได้เก็บทุก DML ที่เกิดขึ้น",
      "General Query Log ไม่ได้ออกแบบมาเพื่อ PITR และขาดตำแหน่ง LSN/GTID/Position",
      "History Log ของ Workbench เก็บแค่ประวัติฝั่ง GUI ของผู้ใช้คนเดียว"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/point-in-time-recovery.html" },

  { id: "MYSQL-119", domain: "5", objective: "5.2", type: "multiple", difficulty: "recall",
    question: "หลังจากจบหลักสูตรพื้นฐาน MySQL Explorer แล้ว เส้นทางใบรับรองและทักษะขั้นสูงอย่างเป็นทางการของ Oracle / MySQL มีรายการใดบ้าง? (เลือก 2 ข้อ)",
    options: [
      "MySQL 8.0 Database Administrator (1Z0-908) และ MySQL Implementation Associate (1Z0-922)",
      "MySQL HeatWave Explorer และ MySQL HeatWave Implementation Associate (1Z0-915-1)",
      "Oracle Linux Kernel Maintainer Badge (OLKM-101)",
      "MyISAM Legacy Architect Expert (MLAE-999)"
    ],
    answer: [0, 1],
    explanation: "ผู้เรียนสามารถต่อยอดจาก `MySQL Explorer` ไปยัง `MySQL HeatWave Explorer` (สาย Cloud Analytics/ML/GenAI) รวมถึงใบรับรองระดับ Professional/Associate เช่น `1Z0-908` (MySQL DBA), `1Z0-922` และ `1Z0-915-1` (HeatWave)",
    wrongWhy: [
      "ถูกต้อง — 1Z0-908 และ 1Z0-922 เป็นใบรับรองทางการสาย MySQL DBA/Implementation",
      "ถูกต้อง — MySQL HeatWave Explorer และ 1Z0-915-1 เป็นสายคลาวด์ HeatWave",
      "ไม่ใช่รหัสใบรับรองของ Oracle/MySQL",
      "ไม่มีใบรับรองชื่อ MyISAM Legacy Architect Expert"
    ],
    refLink: "https://education.oracle.com/mysql/pPillar_640" },

  { id: "MYSQL-120", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "เหตุใดสคีมา `sys` ใน MySQL 8.x จึงเป็นเครื่องมือสำคัญสำหรับผู้เริ่มต้นสาย MySQL DBA และ Developer?",
    options: [
      "เพราะรวม Views สำเร็จรูปที่สรุปข้อมูลเชิงลึกจาก Performance Schema และ INFORMATION_SCHEMA ให้อ่านง่าย เช่น คิวรีที่กินเวลารวมสูงสุด หรือ Unused Indexes",
      "เพราะเก็บไฟล์ Backup ทั้งหมดของเซิร์ฟเวอร์ไว้ในรูปแบบ ZIP",
      "เพราะใช้แทนคำสั่ง SELECT และ JOIN ในแอปพลิเคชันทั้งหมด",
      "เพราะเป็นฐานข้อมูลตัวอย่างสำหรับฝึกเขียนเว็บเหมือน sakila"
    ],
    answer: [0],
    explanation: "`sys` Schema แปลงตารางตัวเลขที่อ่านยากใน `performance_schema` ให้เป็น Views ที่มนุษย์อ่านเข้าใจทันที เช่น `sys.statement_analysis`, `sys.schema_unused_indexes` และ `sys.innodb_lock_waits`",
    wrongWhy: [
      "ถูกต้อง — sys schema ช่วยให้ DBA วิเคราะห์คอขวดได้รวดเร็ว",
      "sys schema ไม่ได้เก็บไฟล์ Backup",
      "sys schema เป็นเพียงสคีมาเครื่องมือวินิจฉัยของระบบ",
      "ฐานข้อมูลตัวอย่างฝึกเรียนคือ world และ sakila ไม่ใช่ sys"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.4/en/sys-schema.html" }
];


