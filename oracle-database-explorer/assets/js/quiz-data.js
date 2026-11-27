/* Oracle Database Explorer (DB-EXPLORER) — Quiz bank (120 ข้อ เขียนขึ้นใหม่ทั้งหมดเพื่อการเรียนรู้)
   โครงสร้าง: {id, domain, objective, type, difficulty, question, options, answer, explanation, wrongWhy, refLink}
   สัดส่วน: D1=24, D2=30, D3=24, D4=18, D5=24 (รวม 120 ข้อ; single=100, multi=20) */
window.QUIZ_DATA = [

  /* ================= DOMAIN 1 — Oracle Database Overview & Deployment (24: 1.1=12, 1.2=12) ================= */

  { id: "DB-001", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "แนวคิด Converged Database ของ Oracle Database หมายถึงข้อใด?",
    options: [
      "ฐานข้อมูลเดียวที่รองรับหลายโมเดลข้อมูล (Relational, JSON, Graph, Spatial, Vector) และหลาย Workload",
      "การรวมเซิร์ฟเวอร์ Web Server และ Database Server ไว้ในคอนเทนเนอร์เดียว",
      "ฐานข้อมูลที่รองรับเฉพาะตาราง Relational แบบดั้งเดิมเท่านั้น",
      "เครื่องมือสำหรับแปลงฐานข้อมูล MySQL เป็น PostgreSQL อัตโนมัติ"
    ],
    answer: [0],
    explanation: "Oracle Converged Database คือฐานข้อมูลแบบรวมศูนย์ที่จัดการข้อมูลหลากหลายรูปแบบ (Relational, JSON, Graph, Spatial, AI Vector) ในเอนจินเดียว ลดความซับซ้อนของการดูแลฐานข้อมูลเฉพาะทางหลายตัว",
    wrongWhy: [
      "ถูกต้องตามนิยาม Converged Database",
      "ไม่เกี่ยวกับการรวม Web Server กับ Database Server",
      "Converged Database รองรับ Multi-model ไม่ใช่แค่ Relational",
      "ไม่ใช่เครื่องมือแปลงฐานข้อมูลอื่น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/introduction-to-oracle-database.html" },

  { id: "DB-002", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "องค์ประกอบใดในสถาปัตยกรรม Multitenant ที่ทำหน้าที่เป็นแม่แบบ Read-Only สำหรับสร้าง Pluggable Database (PDB) ใหม่?",
    options: [
      "PDB$SEED",
      "CDB$ROOT",
      "SYSTEM$PDB",
      "UNDO$CONTAINER"
    ],
    answer: [0],
    explanation: "PDB$SEED เป็น Seed Container แบบ Read-Only ที่มาพร้อมกับทุก CDB เพื่อให้ DBA สามารถโคลนสร้าง PDB ใหม่ได้อย่างรวดเร็ว",
    wrongWhy: [
      "ถูกต้อง — PDB$SEED เป็นแม่แบบ Read-Only",
      "CDB$ROOT เป็น Root Container หลักเก็บ Metadata ระบบและ Common Users",
      "ไม่มีชื่อคอนเทนเนอร์ SYSTEM$PDB ในสถาปัตยกรรมมาตรฐาน",
      "ไม่มีคอนเทนเนอร์ชื่อ UNDO$CONTAINER"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/overview-of-the-multitenant-architecture.html" },

  { id: "DB-003", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "ในสถาปัตยกรรม Multitenant คอนเทนเนอร์ใดที่เก็บ Metadata ระบบของ Oracle และ Common Users?",
    options: [
      "CDB$ROOT",
      "PDB$SEED",
      "Application PDB",
      "User Schema"
    ],
    answer: [0],
    explanation: "CDB$ROOT เป็น Root Container ของ Container Database ทำหน้าที่เก็บ Data Dictionary หลักของระบบ Oracle และ Common Users ที่มองเห็นข้าม PDB",
    wrongWhy: [
      "ถูกต้อง — CDB$ROOT เก็บ Metadata ระบบและ Common Users",
      "PDB$SEED เป็นเพียงแม่แบบสำหรับสร้าง PDB ใหม่",
      "Application PDB เก็บข้อมูลแอปพลิเคชันเฉพาะตัว",
      "User Schema เป็นกลุ่มอ็อบเจกต์ภายในฐานข้อมูล ไม่ใช่ระดับ CDB Root"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/overview-of-the-multitenant-architecture.html" },

  { id: "DB-004", domain: "1", objective: "1.1", type: "multi", difficulty: "understand",
    question: "ข้อใดคือประโยชน์หลักของสถาปัตยกรรม Multitenant (CDB/PDB)? (เลือก 2 ข้อ)",
    options: [
      "รวมหลาย PDB ไว้ใน CDB เดียวเพื่อแชร์ SGA และ Background Processes ช่วยประหยัดทรัพยากร",
      "สามารถโคลนหรือย้าย (Unplug/Plug) PDB ไปยัง CDB อื่นได้อย่างรวดเร็ว",
      "แต่ละ PDB มี SGA และ Background Processes แยกขาดจากกันทั้งหมด",
      "ไม่ต้องใช้ Control File หรือ Online Redo Log ในระดับ CDB"
    ],
    answer: [0, 1],
    explanation: "Multitenant ช่วยทำ Consolidation แชร์หน่วยความจำ SGA และ Background Processes ร่วมกันในระดับ CDB และรองรับการโคลนหรือ Unplug/Plug PDB ได้คล่องตัว",
    wrongWhy: [
      "ถูกต้อง — ประหยัด RAM และ CPU จากการแชร์ Instance",
      "ถูกต้อง — ย้ายและโคลนระดับ PDB ได้รวดเร็ว",
      "ผิด — PDBs ใน CDB เดียวกันแชร์ SGA และ Background Processes ร่วมกัน",
      "ผิด — CDB ยังคงใช้ Control File และ Online Redo Logs ร่วมกันทั้ง CDB"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/overview-of-the-multitenant-architecture.html" },

  { id: "DB-005", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "JSON Relational Duality Views ใน Oracle Database 23ai ช่วยนักพัฒนาและ DBA อย่างไร?",
    options: [
      "ให้นักพัฒนาเข้าถึงข้อมูลเป็น JSON Document ในขณะที่จัดเก็บจริงแบบ Relational Tables ที่ Normalized",
      "แปลงข้อมูลทั้งหมดในฐานข้อมูลให้เป็นไฟล์ CSV อัตโนมัติ",
      "บังคับให้นักพัฒนาเลิกใช้ SQL และเขียนเฉพาะ NoSQL เท่านั้น",
      "แยก JSON และ Relational ให้อยู่คนละ Database Instance"
    ],
    answer: [0],
    explanation: "JSON Relational Duality Views ผสานข้อดีของ Document Model (JSON) เข้ากับความสอดคล้องของ Relational Model (Normalization และ ACID) ในฐานข้อมูลเดียว",
    wrongWhy: [
      "ถูกต้อง — ใช้งานแบบ JSON ได้โดยยังคงโครงสร้าง Relational",
      "ไม่เกี่ยวกับการแปลงเป็นไฟล์ CSV",
      "ยังใช้ทั้ง SQL และ Document API ร่วมกันได้",
      "ทำงานร่วมกันภายใน Oracle Database Instance เดียวกัน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/jsnvu/overview-of-json-relational-duality-views.html" },

  { id: "DB-006", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "ตั้งแต่ Oracle Database 21c เป็นต้นไป สถาปัตยกรรมฐานข้อมูลแบบใดที่ถูกบังคับใช้งานเป็นมาตรฐานเดียว?",
    options: [
      "Multitenant Architecture (CDB/PDB)",
      "Non-CDB Architecture เท่านั้น",
      "Single-User Flat File Database",
      "Hierarchical Network Database"
    ],
    answer: [0],
    explanation: "Oracle ยกเลิกการรองรับ Non-CDB (Desupported) ตั้งแต่เวอร์ชัน 21c เป็นต้นไป โดยฐานข้อมูลทุกตัวต้องสร้างในรูปแบบ Multitenant (CDB/PDB)",
    wrongWhy: [
      "ถูกต้อง — Multitenant เป็นมาตรฐานบังคับตั้งแต่ 21c",
      "Non-CDB ถูกยกเลิกการรองรับตั้งแต่ 21c",
      "Oracle ไม่ใช่ระบบ Flat File",
      "Oracle เป็น Converged/Relational RDBMS"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/overview-of-multitenant-architecture.html" },

  { id: "DB-007", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ใน CDB เดียวกัน หาก PDB1 และ PDB2 มีตารางชื่อ EMPLOYEES เหมือนกัน จะเกิดปัญหาชื่อซ้ำหรือไม่?",
    options: [
      "ไม่เกิดปัญหา เพราะแต่ละ PDB มี Data Dictionary และ Namespace ของตนเองแยกจากกัน",
      "เกิด Error ORA-00955 เพราะชื่อตารางต้องไม่ซ้ำกันทั้ง CDB",
      "ระบบจะรวมข้อมูลของทั้งสองตารางเข้าด้วยกันอัตโนมัติ",
      "ต้องเปลี่ยนชื่อ Schema ใน PDB2 เป็น C## เสมอ"
    ],
    answer: [0],
    explanation: "PDB แต่ละตัวมีการแยก Isolation ทั้ง Data Dictionary, Tablespaces, Schemas และผู้ใช้ จึงสามารถมีชื่อ Schema และชื่อตารางเหมือนกันได้โดยไม่ชนกัน",
    wrongWhy: [
      "ถูกต้อง — PDB แยก Namespace อิสระต่อกัน",
      "ไม่เกิด ORA-00955 ข้าม PDB",
      "ข้อมูลไม่ถูกรวมกันระหว่าง PDB",
      "C## ใช้สำหรับ Common User ใน CDB$ROOT ไม่ใช่ชื่อตารางใน PDB"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/overview-of-the-multitenant-architecture.html" },

  { id: "DB-008", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "บริษัทต้องการจัดทำระบบ RAG (Retrieval-Augmented Generation) โดยค้นหาเอกสารด้วยความหมายเชิงเวกเตอร์ร่วมกับเงื่อนไขสิทธิ์ของพนักงานในตาราง HR ควรใช้ความสามารถใดของ Oracle Database?",
    options: [
      "AI Vector Search เพื่อเก็บ Vector Embeddings ร่วมกับข้อมูล Relational ในตารางเดียว",
      "ย้ายข้อมูลพนักงานทั้งหมดออกจาก Oracle ไปเก็บใน Text File",
      "ใช้เฉพาะ Property Graph โดยไม่เก็บข้อมูลตัวเลข",
      "ปิดการใช้งาน Multitenant เพื่อลดขนาดข้อมูล"
    ],
    answer: [0],
    explanation: "Oracle AI Vector Search ใน Oracle Database 23ai ช่วยเก็บ Vector Embeddings คู่กับข้อมูลธุรกิจในฐานข้อมูลเดียว ทำให้ทำ Similarity Search ร่วมกับ SQL JOIN/WHERE และความปลอดภัยเดิมได้",
    wrongWhy: [
      "ถูกต้อง — AI Vector Search ออกแบบมาเพื่องานนี้โดยตรง",
      "การย้ายออกเป็น Text File เพิ่มความเสี่ยงและทำ Query ยาก",
      "Graph เหมาะกับความสัมพันธ์เครือข่าย ไม่ใช่ Vector Similarity Search",
      "Multitenant ไม่ได้เป็นอุปสรรคต่อการทำ Vector Search"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/vecse/overview-of-ai-vector-search.html" },

  { id: "DB-009", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่าง Common User และ Local User ใน Container Database คือข้อใด?",
    options: [
      "Common User สร้างที่ CDB$ROOT และเข้าถึงได้หลาย PDB ส่วน Local User สร้างและใช้งานได้เฉพาะใน PDB เดียว",
      "Local User มีสิทธิ์มากกว่า Common User เสมอ",
      "Common User ไม่สามารถมีสิทธิ์ SYSDBA ได้",
      "Local User สามารถสลับคอนเทนเนอร์ไปยัง CDB$ROOT ได้เสมอ"
    ],
    answer: [0],
    explanation: "Common User (เช่น C##ADMIN) ถูกนิยามไว้ใน CDB$ROOT เพื่อบริหารข้ามคอนเทนเนอร์ ส่วน Local User (เช่น HR) มีตัวตนเฉพาะใน PDB ที่สร้างขึ้นเท่านั้น",
    wrongWhy: [
      "ถูกต้อง — ขอบเขตการใช้งานต่างกันระหว่างระดับ CDB และ PDB",
      "สิทธิ์ขึ้นอยู่กับการ Grant ไม่ได้แปลว่า Local User มีสิทธิ์มากกว่า",
      "Common User สามารถได้รับสิทธิ์ SYSDBA ได้",
      "Local User ถูกจำกัดอยู่เฉพาะใน PDB ของตนเอง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/administering-users-and-security-in-a-cdb.html" },

  { id: "DB-010", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "คุณสมบัติ Resource Manager ใน CDB มีบทบาทสำคัญอย่างไรเมื่อมีหลาย PDB ทำงานพร้อมกัน?",
    options: [
      "จัดสรรสัดส่วน CPU และ I/O ให้แต่ละ PDB เพื่อป้องกันปัญหา Noisy Neighbor",
      "ลบ PDB ที่ไม่ได้ใช้งานออกอัตโนมัติทุกวัน",
      "แปลงข้อมูล JSON ให้เป็น XML โดยอัตโนมัติ",
      "สร้าง Backup ลงเทปแม่เหล็ก"
    ],
    answer: [0],
    explanation: "CDB Resource Plan ช่วยกำหนด Shares และ Limits ของ CPU, I/O และ Parallel Execution ให้แต่ละ PDB ไม่แย่งทรัพยากรจนกระทบ PDB อื่น",
    wrongWhy: [
      "ถูกต้อง — Resource Manager คุมการจัดสรรทรัพยากรระหว่าง PDB",
      "ไม่ลบ PDB อัตโนมัติ",
      "ไม่เกี่ยวกับการแปลง JSON เป็น XML",
      "ไม่เกี่ยวกับการสำรองข้อมูลลงเทป"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/using-oracle-resource-manager-for-pdbs-with-sql-plus.html" },

  { id: "DB-011", domain: "1", objective: "1.1", type: "multi", difficulty: "understand",
    question: "ข้อมูลประเภทใดบ้างที่ Oracle Converged Database รองรับได้ภายในเอนจินเดียว? (เลือก 3 ข้อ)",
    options: [
      "Relational Tables",
      "JSON Documents",
      "Spatial & Graph Data",
      "ข้อมูลไบนารีที่ไม่สามารถกำหนด Schema หรือ Query ใดๆ ได้เลยเท่านั้น"
    ],
    answer: [0, 1, 2],
    explanation: "Oracle Converged Database รองรับทั้ง Relational, JSON, Spatial, Graph และ AI Vector ภายในฐานข้อมูลเดียว",
    wrongWhy: [
      "ถูกต้อง — Relational เป็นแกนหลักของ Oracle",
      "ถูกต้อง — รองรับ JSON ทั้ง Native JSON Data Type และ Duality Views",
      "ถูกต้อง — มี Spatial และ Graph Engine ในตัว",
      "ผิด — ไม่ได้จำกัดแค่ไฟล์ไบนารีที่ Query ไม่ได้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/introduction-to-oracle-database.html" },

  { id: "DB-012", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "ทีมพัฒนาต้องการฐานข้อมูลจำลองขนาด 500 GB จาก Production PDB เพื่อทดสอบแพตช์ใหม่ภายในเวลาไม่กี่นาทีโดยไม่กินพื้นที่ดิสก์เพิ่มทันที ควรใช้วิธีใด?",
    options: [
      "ใช้การโคลน PDB (Thin Cloning / Snapshot Clone) ในสถาปัตยกรรม Multitenant",
      "Export ข้อมูลทั้ง 500 GB เป็นไฟล์ CSV แล้ว Import ใหม่",
      "ติดตั้งเซิร์ฟเวอร์ใหม่ทั้งหมดและป้อนข้อมูลด้วยมือ",
      "คัดลอกเฉพาะไฟล์ alert.log มาเปิด"
    ],
    answer: [0],
    explanation: "สถาปัตยกรรม Multitenant รองรับการทำ PDB Cloning และ Thin/Snapshot Cloning แบบ Copy-on-Write ทำให้สร้างชุดทดสอบได้รวดเร็วและประหยัดสตอเรจ",
    wrongWhy: [
      "ถูกต้อง — PDB Cloning ตอบโจทย์ความเร็วและพื้นที่",
      "Export/Import CSV 500 GB ช้ามากและไม่ครบทั้ง Schema/Constraints",
      "การป้อนข้อมูลด้วยมือเป็นไปไม่ได้กับข้อมูล 500 GB",
      "alert.log เป็นเพียงไฟล์บันทึกเหตุการณ์ ไม่มีข้อมูลตาราง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/cloning-a-pdb.html" },

  { id: "DB-013", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "บริการใดบน OCI ที่เป็นฐานข้อมูล Oracle แบบจัดการตัวเองอัตโนมัติ (Self-Driving, Self-Securing, Self-Repairing)?",
    options: [
      "Oracle Autonomous Database",
      "OCI Compute Bare Metal",
      "OCI Object Storage",
      "Oracle VirtualBox"
    ],
    answer: [0],
    explanation: "Oracle Autonomous Database (ATP/ADW) ใช้ Machine Learning และ Automation ในการปรับจูน แพตช์ สำรองข้อมูล และซ่อมแซมตัวเองโดยอัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — Autonomous Database มีคุณสมบัติทั้ง 3 ด้าน",
      "Compute Bare Metal เป็น IaaS ที่ผู้ใช้ต้องดูแล OS/DB เอง",
      "Object Storage เป็นบริการเก็บไฟล์/อ็อบเจกต์",
      "VirtualBox เป็นโปรแกรมจำลองเครื่องบน Desktop"
    ],
    refLink: "https://docs.oracle.com/en/cloud/paas/autonomous-database/index.html" },

  { id: "DB-014", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ความแตกต่างหลักระหว่าง Autonomous Transaction Processing (ATP) และ Autonomous Data Warehouse (ADW) คือข้อใด?",
    options: [
      "ATP ปรับแต่งเพื่อธุรกรรม OLTP ความหน่วงต่ำ ส่วน ADW ปรับแต่งเพื่อการวิเคราะห์ข้อมูลขนาดใหญ่แบบ Columnar",
      "ATP รันบน AWS เท่านั้น ส่วน ADW รันบน Azure เท่านั้น",
      "ADW ไม่รองรับคำสั่ง SQL SELECT",
      "ATP ไม่มีการสำรองข้อมูลอัตโนมัติ"
    ],
    answer: [0],
    explanation: "ทั้ง ATP และ ADW รันบนโครงสร้าง Exadata แต่ ATP เน้น Row-format และ Index สำหรับธุรกรรมความเร็วสูง ส่วน ADW เน้น Columnar Storage และ Parallel Scan สำหรับ BI/Analytics",
    wrongWhy: [
      "ถูกต้อง — แบ่งตามลักษณะ Workload OLTP vs Analytics",
      "ทั้งคู่เป็นบริการหลักของ OCI และใช้งานบน Multicloud ได้",
      "ADW รองรับ SQL เต็มรูปแบบ โดยเฉพาะ Analytic Queries",
      "ทั้ง ATP และ ADW มีระบบสำรองข้อมูลอัตโนมัติ"
    ],
    refLink: "https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/autonomous-intro.html" },

  { id: "DB-015", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "องค์กรมีกฎหมาย Data Residency บังคับให้ข้อมูลทางการเงินต้องเก็บอยู่ภายในศูนย์ข้อมูลของบริษัทเอง แต่ต้องการระบบ Automation และการคิดค่าใช้จ่ายแบบคลาวด์จาก OCI ควรเลือกรูปแบบใด?",
    options: [
      "Exadata Cloud@Customer",
      "Autonomous Database Serverless บน Public Region ต่างประเทศ",
      "Oracle Database Express Edition บนเครื่องโน้ตบุ๊ก",
      "OCI Base Database Service บน Public Region"
    ],
    answer: [0],
    explanation: "Exadata Cloud@Customer นำตู้ฮาร์ดแวร์ Exadata มาติดตั้งในศูนย์ข้อมูลของลูกค้าเองเพื่อให้ข้อมูลไม่ออกนอกองค์กร ขณะที่บริหารจัดการ Lifecycle ผ่าน OCI Control Plane",
    wrongWhy: [
      "ถูกต้อง — ตอบโจทย์ Data Residency ใน DC ลูกค้าพร้อม Cloud Automation",
      "Public Region ต่างประเทศผิดข้อกำหนด Data Residency",
      "Express Edition ไม่เหมาะกับระบบการเงินระดับองค์กร",
      "Base DB บน Public Region ข้อมูลยังอยู่บนคลาวด์สาธารณะ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/doc/ecc-overview.html" },

  { id: "DB-016", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "OCI Base Database Service แตกต่างจาก Oracle Autonomous Database อย่างไรในแง่การบริหารจัดการ?",
    options: [
      "Base Database Service ให้สิทธิ์เข้าถึง OS (SSH) เพื่อปรับแต่งระบบได้ แต่ Autonomous Database ปิดสิทธิ์ OS และจัดการให้อัตโนมัติทั้งหมด",
      "Base Database Service ไม่สามารถสร้าง PDB ได้",
      "Autonomous Database ต้องใช้ไฟล์ init.ora แก้ด้วยมือทุกวัน",
      "Base Database Service ใช้ได้เฉพาะกับข้อมูล JSON"
    ],
    answer: [0],
    explanation: "Base Database Service เป็น Co-managed บน Compute VM ที่ DBA ยังเข้า SSH ไปดูไฟล์ระบบหรือปรับแต่งระดับ OS ได้ ส่วน Autonomous Database เป็น Fully Managed ที่ไม่อนุญาตให้เข้า OS",
    wrongWhy: [
      "ถูกต้อง — ความต่างสำคัญคือระดับการควบคุม OS vs Fully Autonomous",
      "Base Database Service รองรับสถาปัตยกรรม CDB/PDB เต็มรูปแบบ",
      "Autonomous Database จัดการพารามิเตอร์ให้อัตโนมัติ",
      "Base Database Service รองรับ Oracle Converged DB เต็มรูปแบบ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/overview-base-database-service.html" },

  { id: "DB-017", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "บริการ Oracle Multicloud เช่น Oracle Database@Azure, Oracle Database@AWS และ Oracle Database@Google Cloud มีสถาปัตยกรรมหลักอย่างไร?",
    options: [
      "ติดตั้งฮาร์ดแวร์ฐานข้อมูลที่บริหารโดย OCI ไว้ภายในศูนย์ข้อมูลของ Azure/AWS/GCP โดยตรง (Colocated)",
      "เชื่อมต่อผ่าน Public Internet จากเซิร์ฟเวอร์ On-Premises เท่านั้น",
      "รัน Oracle Database ผ่าน Emulator บนเบราว์เซอร์",
      "เป็นบริการ Object Storage ที่ไม่มีเอนจิน SQL"
    ],
    answer: [0],
    explanation: "Oracle Multicloud (Database@CSP) วางฮาร์ดแวร์ Exadata/Autonomous ของ OCI ไว้ในศูนย์ข้อมูลของ Hyperscaler โดยตรง เพื่อให้แอปพลิเคชันบนคลาวด์นั้นต่อฐานข้อมูลด้วยความหน่วงต่ำกว่า 2 ms",
    wrongWhy: [
      "ถูกต้อง — Colocated ในศูนย์ข้อมูลของ Hyperscaler",
      "ไม่ผ่าน Public Internet แต่เชื่อมผ่าน Private Network ภายใน DC",
      "รันบนฮาร์ดแวร์ Exadata จริง ไม่ใช่ Emulator",
      "เป็นบริการฐานข้อมูล Oracle เต็มรูปแบบ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "DB-018", domain: "1", objective: "1.2", type: "multi", difficulty: "understand",
    question: "ข้อใดคือจุดเด่นของ Exadata Database Service บน OCI เมื่อเทียบกับ Base Database Service? (เลือก 2 ข้อ)",
    options: [
      "มีฮาร์ดแวร์ Exadata Storage Servers พร้อม Smart Scan และ RDMA ลดคอขวด I/O",
      "รองรับการขยายขนาดระดับ Enterprise Mission-Critical และ Database Consolidation สูง",
      "ให้บริการฟรีโดยไม่มีค่าใช้จ่ายใดๆ ตลอดชีพ",
      "รองรับเฉพาะ Single-Node และไม่สามารถทำ RAC ได้"
    ],
    answer: [0, 1],
    explanation: "Exadata Database Service ใช้ฮาร์ดแวร์เฉพาะทางของ Oracle (Smart Scan, Storage Indexes, RDMA) และรองรับ 2+ Node RAC สำหรับงานระดับองค์กรขนาดใหญ่",
    wrongWhy: [
      "ถูกต้อง — Smart Scan และ RDMA เป็นเอกลักษณ์ของ Exadata",
      "ถูกต้อง — เหมาะกับ Consolidation และ Mission-Critical",
      "ผิด — Exadata เป็นบริการระดับองค์กรที่มีค่าใช้จ่าย",
      "ผิด — Exadata รองรับ RAC เต็มรูปแบบ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/doc/overview.html" },

  { id: "DB-019", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ข้อแตกต่างระหว่าง Autonomous Database Serverless (ADB-S) และ Autonomous Database on Dedicated Exadata Infrastructure (ADB-D) คือข้อใด?",
    options: [
      "ADB-S แชร์โครงสร้าง Exadata แบบ Elastic และเริ่มใช้ง่าย ส่วน ADB-D ได้ตู้ Exadata แยกส่วนตัวและคุมหน้าต่าง Maintenance เองได้",
      "ADB-D ไม่รองรับการเข้ารหัสข้อมูล",
      "ADB-S ไม่สามารถปรับขนาด CPU ได้",
      "ADB-D ใช้ได้เฉพาะบนเครื่อง Desktop"
    ],
    answer: [0],
    explanation: "ADB-S เหมาะกับการเริ่มใช้งานรวดเร็วและจ่ายตามจริงบน Shared Exadata ส่วน ADB-D ให้ความเป็นส่วนตัวระดับฮาร์ดแวร์และกำหนดนโยบาย Patching/Maintenance เอง",
    wrongWhy: [
      "ถูกต้อง — ต่างกันที่การแชร์ vs แยกฮาร์ดแวร์และการคุม Maintenance",
      "ADB-D เข้ารหัสข้อมูลด้วย TDE อัตโนมัติ",
      "ADB-S รองรับ Auto-scaling CPU/Storage สูงสุด 3 เท่า",
      "ADB-D เป็นบริการคลาวด์ระดับองค์กรบน Exadata"
    ],
    refLink: "https://docs.oracle.com/en/cloud/paas/autonomous-database/index.html" },

  { id: "DB-020", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "แอปพลิเคชัน .NET และบริการ Azure OpenAI ของบริษัททำงานอยู่บน Microsoft Azure แต่ต้องการเชื่อมต่อกับ Oracle Exadata ด้วยความหน่วงระดับ < 2 ms และไม่เสียค่า Egress ใน Region เดียวกัน ควรเลือก Deployment ใด?",
    options: [
      "Oracle Database@Azure",
      "ติดตั้ง Oracle Database บนเซิร์ฟเวอร์ในสำนักงานใหญ่แล้วต่อ VPN",
      "ใช้ OCI Base Database Service ข้ามทวีปผ่านอินเทอร์เน็ต",
      "ใช้ Oracle Database XE บนเครื่องนักพัฒนา"
    ],
    answer: [0],
    explanation: "Oracle Database@Azure ติดตั้งฮาร์ดแวร์ Exadata ไว้ใน Azure Data Center โดยตรงและเชื่อมเข้า VNet ของลูกค้า ทำให้ได้ความหน่วงต่ำระดับ Sub-2ms และ Zero Data Egress ใน Region เดียวกัน",
    wrongWhy: [
      "ถูกต้อง — Colocated ใน Azure DC",
      "การต่อ VPN กลับสำนักงานใหญ่มีความหน่วงสูงมาก",
      "การวิ่งข้ามทวีปผ่านอินเทอร์เน็ตช้าและไม่ปลอดภัย",
      "XE ไม่รองรับงานระดับ Exadata Enterprise"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/home.htm" },

  { id: "DB-021", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "รูปแบบการติดตั้ง Oracle Database On-Premises มีข้อดีหลักในด้านใด?",
    options: [
      "องค์กรควบคุมฮาร์ดแวร์ ระบบปฏิบัติการ เครือข่าย และความปลอดภัยทางกายภาพได้เอง 100%",
      "ไม่ต้องซื้อฮาร์ดแวร์หรือดูแลไฟฟ้าและแอร์ในห้องเซิร์ฟเวอร์",
      "Oracle เป็นผู้เปลี่ยนดิสก์ที่เสียให้โดยอัตโนมัติในห้องเซิร์ฟเวอร์ลูกค้าทุกกรณีโดยไม่ต้องแจ้ง",
      "ไม่ต้องวางแผนเรื่อง Backup และ High Availability"
    ],
    answer: [0],
    explanation: "On-Premises ให้การควบคุมสูงสุดในสภาพแวดล้อมขององค์กรเอง แต่ผู้ดูแลระบบต้องรับผิดชอบทั้งฮาร์ดแวร์ OS แพตช์ และการทำ Backup/HA เอง",
    wrongWhy: [
      "ถูกต้อง — ควบคุมได้เต็มที่แต่ออกแรงดูแลเองทั้งหมด",
      "On-Premises ต้องลงทุนและดูแลห้องเซิร์ฟเวอร์เอง",
      "เป็นลักษณะของ Cloud/Managed Hardware ไม่ใช่ On-Premises ทั่วไป",
      "On-Premises ยิ่งต้องวางแผน Backup/HA เองอย่างรอบคอบ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/introduction-to-oracle-database.html" },

  { id: "DB-022", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "หากบริษัทมีแอปพลิเคชันเดิมที่ใช้ Oracle PL/SQL และ Stored Procedures จำนวนมาก และต้องการย้ายขึ้น OCI Base Database Service จะต้องเขียนโค้ด PL/SQL ใหม่ทั้งหมดหรือไม่?",
    options: [
      "ไม่ต้องเขียนใหม่ เพราะใช้ Oracle Database Engine เดียวกัน (Zero-Rewrite Compatibility)",
      "ต้องเขียนใหม่เป็นภาษา Python ทั้งหมด",
      "ต้องแปลง Stored Procedures เป็น JavaScript ก่อนทุกครั้ง",
      "OCI Base Database Service ไม่รองรับ PL/SQL"
    ],
    answer: [0],
    explanation: "Oracle Database ทั้ง On-Premises, OCI และ Multicloud ใช้เอนจินฐานข้อมูลเดียวกัน จึงรองรับ SQL และ PL/SQL เดิมได้ทันทีโดยไม่ต้องเขียนโค้ดใหม่",
    wrongWhy: [
      "ถูกต้อง — เข้ากันได้ 100%",
      "ไม่ต้องเขียนใหม่เป็น Python",
      "ไม่ต้องแปลงเป็น JavaScript",
      "Base Database Service รองรับ PL/SQL เต็มรูปแบบ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/overview-base-database-service.html" },

  { id: "DB-023", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "ตัวเลือก Deployment ใดที่เหมาะสำหรับนักศึกษาหรือนักพัฒนาที่ต้องการติดตั้ง Oracle Database ฟรีบนเครื่องส่วนตัวเพื่อเรียนรู้และทดสอบ?",
    options: [
      "Oracle Database Free / Express Edition (XE)",
      "Exadata Cloud@Customer",
      "Exadata Database Service X10M Quarter Rack",
      "Autonomous Database Dedicated"
    ],
    answer: [0],
    explanation: "Oracle Database Free (และ Express Edition ในรุ่นก่อนหน้า) เปิดให้ดาวน์โหลดติดตั้งใช้งานฟรีสำหรับการเรียนรู้ พัฒนา และงานขนาดเล็ก",
    wrongWhy: [
      "ถูกต้อง — Free/XE ออกแบบมาเพื่อการเรียนรู้และพัฒนาฟรี",
      "Exadata Cloud@Customer เป็นตู้แร็คระดับองค์กร",
      "Exadata Database Service มีค่าบริการระดับองค์กร",
      "Autonomous Database Dedicated เป็นบริการคลาวด์ที่มีค่าใช้จ่าย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/xeinw/index.html" },

  { id: "DB-024", domain: "1", objective: "1.2", type: "multi", difficulty: "understand",
    question: "การเลือก Cloud Deployment (เช่น OCI Base DB, Exadata DB, Autonomous DB) มีข้อได้เปรียบเหนือ On-Premises ในด้านใดบ้าง? (เลือก 2 ข้อ)",
    options: [
      "Provisioning ฐานข้อมูลใหม่ได้รวดเร็วภายในไม่กี่นาทีผ่าน Console/API/Terraform",
      "ปรับขยาย CPU และ Storage (Scaling) ตามความต้องการใช้งานได้ยืดหยุ่นโดยไม่ต้องรอจัดซื้อฮาร์ดแวร์",
      "ยกเลิกความจำเป็นในการออกแบบ Data Model และ Index ทั้งหมด",
      "อนุญาตให้ปิดการเข้ารหัสและ Firewall ได้อย่างเสรีเพื่อความเร็ว"
    ],
    answer: [0, 1],
    explanation: "Cloud Deployment ช่วยลดเวลาจัดเตรียมระบบและเพิ่มความยืดหยุ่นในการปรับขยายทรัพยากรตามภาระงานจริง",
    wrongWhy: [
      "ถูกต้อง — Automation ช่วยให้ Provisioning รวดเร็ว",
      "ถูกต้อง — Elastic Scaling ไม่ต้องรอสั่งซื้อเซิร์ฟเวอร์",
      "ผิด — การออกแบบ Data Model ที่ดียังคงสำคัญ",
      "ผิด — Cloud เน้น Security-by-Default เช่น เข้ารหัส TDE อัตโนมัติ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Database/Concepts/databaseoverview.htm" },

  /* ================= DOMAIN 2 — Introduction to Oracle Database Architecture (30: 2.1=10, 2.2=10, 2.3=10) ================= */

  { id: "DB-025", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "Oracle Database Instance ประกอบด้วยโครงสร้างหลัก 2 ส่วนใด?",
    options: [
      "หน่วยความจำ SGA (System Global Area) และ Background Processes",
      "Datafiles และ Control Files เท่านั้น",
      "SQL*Plus และ Oracle Net Listener",
      "Tablespaces และ Segments"
    ],
    answer: [0],
    explanation: "Oracle Database Instance คือส่วนที่ทำงานในหน่วยความจำและโปรเซสของระบบ ประกอบด้วย SGA และ Background Processes ส่วน Datafiles/Control Files เป็นส่วน Database บนดิสก์",
    wrongWhy: [
      "ถูกต้อง — Instance = SGA + Background Processes",
      "Datafiles และ Control Files คือ Physical Database Files บนดิสก์",
      "SQL*Plus และ Listener เป็นเครื่องมือเชื่อมต่อและเครือข่าย",
      "Tablespaces และ Segments เป็น Logical Storage Structures"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/oracle-database-instance.html" },

  { id: "DB-026", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ส่วนประกอบใดของ SGA ที่เก็บคำสั่ง SQL ที่ถูก Parse แล้วและ Execution Plans เพื่อลดการทำ Hard Parse ซ้ำ?",
    options: [
      "Library Cache (ภายใน Shared Pool)",
      "Redo Log Buffer",
      "Database Buffer Cache",
      "Java Pool"
    ],
    answer: [0],
    explanation: "Library Cache ซึ่งอยู่ใน Shared Pool ทำหน้าที่แคชคำสั่ง SQL, PL/SQL และ Execution Plans ที่ Parse แล้ว หากมีผู้ใช้รันคำสั่งเดิมซ้ำจะทำ Soft Parse ได้ทันที",
    wrongWhy: [
      "ถูกต้อง — Library Cache เก็บ SQL และ Execution Plans",
      "Redo Log Buffer เก็บบันทึกการเปลี่ยนแปลงข้อมูลชั่วคราว",
      "Database Buffer Cache เก็บสำเนา Data Blocks",
      "Java Pool เก็บโค้ดของ JVM"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-027", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "Data Dictionary Cache (Row Cache) ใน Shared Pool ทำหน้าที่เก็บข้อมูลใด?",
    options: [
      "นิยามโครงสร้างตาราง คอลัมน์ ชื่อผู้ใช้ และสิทธิ์การเข้าถึง (Metadata)",
      "ผลลัพธ์ของคำสั่ง SELECT ทั้งหมดของผู้ใช้",
      "สำเนาไฟล์ Archived Redo Logs",
      "ไฟล์รหัสผ่านของระบบปฏิบัติการ"
    ],
    answer: [0],
    explanation: "Data Dictionary Cache เก็บ Metadata จาก Data Dictionary ของ Oracle เพื่อให้ขั้นตอน Parse และตรวจสอบสิทธิ์ SQL ทำงานได้รวดเร็วโดยไม่ต้องอ่านจาก SYSTEM Tablespace ซ้ำๆ",
    wrongWhy: [
      "ถูกต้อง — เก็บ Metadata ตารางและสิทธิ์",
      "ผลลัพธ์ของ SELECT ไม่ได้เก็บใน Data Dictionary Cache",
      "Archived Redo Logs เก็บบนดิสก์",
      "ไม่เกี่ยวกับรหัสผ่าน OS"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-028", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "เมื่อ Server Process ต้องการอ่านหรือแก้ไขข้อมูลในตาราง แต่ Data Block นั้นยังไม่อยู่ใน Database Buffer Cache ระบบจะทำอย่างไร?",
    options: [
      "อ่าน Data Block จาก Datafile บนดิสก์เข้ามาเก็บใน Database Buffer Cache ก่อน",
      "อ่านจาก Redo Log Buffer โดยตรง",
      "สร้างตารางใหม่ใน PGA",
      "คืนค่า Error ORA-01555 ทันที"
    ],
    answer: [0],
    explanation: "ข้อมูลทุกอย่างที่ถูกอ่านหรือแก้ไขต้องถูกโหลดจาก Datafile เข้ามาใน Database Buffer Cache ของ SGA ก่อนเสมอ (หากไม่พบใน Cache จะเกิด Physical Read)",
    wrongWhy: [
      "ถูกต้อง — โหลดจาก Datafile เข้า Buffer Cache",
      "Redo Log Buffer เก็บเฉพาะ Change Vectors ไม่ใช่ Data Block เต็ม",
      "PGA ไม่ได้ใช้เก็บ Data Blocks ของตาราง",
      "ORA-01555 เป็น Snapshot Too Old เกิดกับ Undo ไม่ใช่การไม่พบใน Cache"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-029", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "หน่วยความจำใดที่เป็นพื้นที่ส่วนตัวของแต่ละ Server Process และไม่ได้แชร์กับโปรเซสอื่น?",
    options: [
      "PGA (Program Global Area)",
      "SGA (System Global Area)",
      "Shared Pool",
      "Redo Log Buffer"
    ],
    answer: [0],
    explanation: "PGA เป็นหน่วยความจำ Non-shared ของแต่ละ Server/Background Process ใช้เก็บข้อมูล Session State, Private SQL Area และพื้นที่ทำงาน Sort/Hash",
    wrongWhy: [
      "ถูกต้อง — PGA เป็น Private Memory",
      "SGA เป็น Shared Memory",
      "Shared Pool เป็นส่วนหนึ่งของ SGA",
      "Redo Log Buffer เป็นส่วนหนึ่งของ SGA"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-030", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "Query ที่มีคำสั่ง ORDER BY และ Hash Join ขนาดใหญ่ใช้พื้นที่ทำงานเกินขนาด SQL Work Area ใน PGA แล้ว ระบบจะใช้พื้นที่ใดรองรับข้อมูลส่วนเกิน?",
    options: [
      "TEMP Tablespace บนดิสก์",
      "Redo Log Buffer",
      "SYSAUX Tablespace",
      "Control File"
    ],
    answer: [0],
    explanation: "หาก Sort Area หรือ Hash Area ใน PGA ไม่เพียงพอ Oracle จะเขียนข้อมูลชั่วคราวลง TEMP Tablespace บนดิสก์ (Temp Spill)",
    wrongWhy: [
      "ถูกต้อง — TEMP Tablespace รองรับการ Sort/Hash ที่ล้นจาก PGA",
      "Redo Log Buffer เก็บบันทึกการเปลี่ยนแปลงข้อมูล",
      "SYSAUX เก็บข้อมูลคอมโพเนนต์เสริมของระบบ",
      "Control File เก็บโครงสร้างฐานข้อมูลเท่านั้น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-031", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "Large Pool ใน SGA มีประโยชน์หลักในสถานการณ์ใด?",
    options: [
      "จัดสรรหน่วยความจำขนาดใหญ่ให้ RMAN Backup I/O Buffers, Shared Server UGA และ Parallel Execution เพื่อไม่ให้รบกวน Shared Pool",
      "ใช้แทนที่ Database Buffer Cache ทั้งหมด",
      "เก็บไฟล์ Archived Redo Logs บนดิสก์",
      "เก็บคำสั่ง SQL ที่ Syntax ผิดพลาด"
    ],
    answer: [0],
    explanation: "Large Pool เป็นพูลเสริมใน SGA ที่ช่วยแยกการจัดสรรหน่วยความจำก้อนใหญ่ (เช่น RMAN, Shared Server UGA, Parallel Query) ออกจาก Shared Pool เพื่อลด Memory Fragmentation",
    wrongWhy: [
      "ถูกต้อง — แยกงานก้อนใหญ่ออกจาก Shared Pool",
      "ไม่ได้ใช้แทน Database Buffer Cache",
      "Archived Logs อยู่นอกหน่วยความจำบนดิสก์",
      "คำสั่ง SQL ที่ผิดพลาดไม่ถูกเก็บใน Large Pool"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-032", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "Buffer ใน Database Buffer Cache ที่ถูกแก้ไขข้อมูลแล้วในหน่วยความจำแต่ยังไม่ได้เขียนลง Datafile บนดิสก์ มีสถานะเรียกว่าอะไร?",
    options: [
      "Dirty Buffer",
      "Clean Buffer",
      "Unused Buffer",
      "Archived Buffer"
    ],
    answer: [0],
    explanation: "Dirty Buffer คือบล็อกข้อมูลใน Cache ที่ถูกเปลี่ยนแปลงแล้วและข้อมูลยังไม่ตรงกับบนดิสก์ ต้องรอ DBWn เขียนลง Datafile",
    wrongWhy: [
      "ถูกต้อง — Dirty Buffer คือบล็อกที่แก้ไขแล้วยังไม่ลงดิสก์",
      "Clean Buffer คือบล็อกที่ข้อมูลตรงกับ Datafile บนดิสก์แล้ว",
      "Unused Buffer คือช่องว่างที่ยังไม่เคยใช้งาน",
      "ไม่มีสถานะ Archived Buffer"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-033", domain: "2", objective: "2.1", type: "multi", difficulty: "recall",
    question: "ข้อใดคือส่วนประกอบหลัก 3 ส่วนที่ต้องมีเสมอใน SGA? (เลือก 3 ข้อ)",
    options: [
      "Shared Pool",
      "Database Buffer Cache",
      "Redo Log Buffer",
      "Private SQL Area"
    ],
    answer: [0, 1, 2],
    explanation: "SGA ต้องมี Shared Pool, Database Buffer Cache และ Redo Log Buffer เสมอ ส่วน Large Pool, Java Pool และ Streams Pool เป็นทางเลือก",
    wrongWhy: [
      "ถูกต้อง — Shared Pool อยู่ใน SGA",
      "ถูกต้อง — Database Buffer Cache อยู่ใน SGA",
      "ถูกต้อง — Redo Log Buffer อยู่ใน SGA",
      "ผิด — Private SQL Area อยู่ใน PGA"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-034", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "Streams Pool ใน SGA ถูกใช้งานโดยฟีเจอร์ใด?",
    options: [
      "Oracle GoldenGate หรือ Oracle Streams สำหรับการเก็บ Buffered Queue Messages",
      "การเรียงลำดับข้อมูลของ ORDER BY",
      "การเก็บ Data Dictionary ของ CDB$ROOT",
      "การพิสูจน์ตัวตนด้วย Password File"
    ],
    answer: [0],
    explanation: "Streams Pool เป็นพูลเสริมใน SGA ที่ใช้เก็บข้อความคิวในหน่วยความจำสำหรับระบบ Data Replication/Streaming เช่น Oracle GoldenGate",
    wrongWhy: [
      "ถูกต้อง — ใช้กับ GoldenGate/Streams",
      "ORDER BY ใช้พื้นที่ใน PGA หรือ TEMP",
      "Data Dictionary อยู่ใน Shared Pool (Dictionary Cache)",
      "Password File อยู่นอก SGA บนไฟล์ระบบ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/memory-architecture.html" },

  { id: "DB-035", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "Background Process ใดที่ทำหน้าที่เขียน Dirty Buffers จาก Database Buffer Cache ลงสู่ Datafiles บนดิสก์?",
    options: [
      "DBWn (Database Writer Process)",
      "LGWR (Log Writer Process)",
      "PMON (Process Monitor Process)",
      "LREG (Listener Registration Process)"
    ],
    answer: [0],
    explanation: "DBWn รับผิดชอบในการเขียน Dirty Buffers จาก Buffer Cache ลง Datafiles (สามารถมีได้หลายโปรเซส เช่น DBW0, DBW1)",
    wrongWhy: [
      "ถูกต้อง — DBWn เขียน Dirty Buffers ลง Datafiles",
      "LGWR เขียน Redo Log Buffer ลง Online Redo Log Files",
      "PMON ทำความสะอาดโปรเซสผู้ใช้ที่หลุด/ล้มเหลว",
      "LREG ลงทะเบียน Service กับ Listener"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-036", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "เมื่อผู้ใช้รันคำสั่ง COMMIT; โปรเซสใดจะต้องเขียนข้อมูลลงดิสก์ทันทีเพื่อให้การ Commit เสร็จสมบูรณ์?",
    options: [
      "LGWR เขียนรายการ Redo จาก Redo Log Buffer ลง Online Redo Log File",
      "DBWn เขียน Dirty Buffers ทั้งหมดลง Datafiles ทันทีทุกครั้งที่ Commit",
      "ARCn คัดลอกไฟล์ไปที่ FRA ทันที",
      "SMON ลบ Temporary Segments"
    ],
    answer: [0],
    explanation: "Oracle ใช้หลักการ Fast Commit โดย LGWR จะเขียน Redo Entries ของ Transaction นั้นลง Online Redo Log ทันทีที่ COMMIT ส่วน DBWn จะทยอยเขียน Data Blocks ลง Datafile ภายหลังแบบ Asynchronous",
    wrongWhy: [
      "ถูกต้อง — LGWR เขียน Redo ลง Online Redo Log เมื่อ COMMIT",
      "DBWn ไม่จำเป็นต้องเขียน Dirty Buffers ทันทีทุกครั้งที่ Commit",
      "ARCn ทำงานเมื่อ Redo Log Group เต็มและเกิด Log Switch",
      "SMON ไม่ได้ทำงานนี้ตอน Commit"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-037", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "Background Process ใดที่มีหน้าที่หลักในการทำ Instance Recovery อัตโนมัติเมื่อเปิดฐานข้อมูลหลังระบบล่ม?",
    options: [
      "SMON (System Monitor Process)",
      "PMON (Process Monitor Process)",
      "CKPT (Checkpoint Process)",
      "MMON (Manageability Monitor Process)"
    ],
    answer: [0],
    explanation: "SMON เป็นผู้ทำ Instance Recovery (ทั้ง Roll Forward และ Rollback) อัตโนมัติตอน Startup Open รวมถึงเก็บกวาด Temporary Segments ที่ค้างอยู่",
    wrongWhy: [
      "ถูกต้อง — SMON ทำ Instance Recovery",
      "PMON ดูแลการทำความสะอาด User/Server Process ที่หลุด",
      "CKPT อัปเดต Checkpoint SCN ใน Control File และ Datafile Headers",
      "MMON เก็บสถิติ AWR Snapshot"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-038", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "หาก User Process ของไคลเอนต์หลุดการเชื่อมต่อกะทันหันขณะที่ถือ Row Lock ค้างไว้ โปรเซสใดจะเข้ามาปล่อย Lock และคืนทรัพยากรของเซสชันนั้น?",
    options: [
      "PMON (Process Monitor Process)",
      "LGWR (Log Writer Process)",
      "ARCn (Archiver Process)",
      "DBWn (Database Writer Process)"
    ],
    answer: [0],
    explanation: "PMON ตรวจจับโปรเซสที่ล้มเหลวหรือหลุดการเชื่อมต่อ จากนั้น Rollback งานที่ค้าง ปล่อย Locks และคืน Buffer/PGA ที่เซสชันนั้นถือครอง",
    wrongWhy: [
      "ถูกต้อง — PMON ทำความสะอาดเซสชันที่ล้มเหลว",
      "LGWR เขียน Redo Log",
      "ARCn สำเนา Redo Log",
      "DBWn เขียน Dirty Buffers ลง Datafile"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-039", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "หน้าที่ของ Background Process ชื่อ CKPT (Checkpoint Process) คือข้อใด?",
    options: [
      "ส่งสัญญาณให้ DBWn เขียน Dirty Buffers และอัปเดต Checkpoint SCN ลง Control File และ Header ของ Datafiles",
      "เขียนคำสั่ง SQL ลงใน Library Cache",
      "เปิดปิดพอร์ต 1521 ของ Listener",
      "บีบอัดตารางใน ADW"
    ],
    answer: [0],
    explanation: "CKPT ไม่ได้เขียนข้อมูลตารางลง Datafile เอง แต่สั่ง DBWn และอัปเดต Metadata (Checkpoint SCN) ใน Datafile Headers และ Control File เพื่อให้จุดกู้คืนสอดคล้องกัน",
    wrongWhy: [
      "ถูกต้อง — CKPT อัปเดต Headers และประสานงานกับ DBWn",
      "Library Cache จัดการโดย Server Process",
      "พอร์ต 1521 จัดการโดย Listener",
      "ไม่เกี่ยวกับการบีบอัดตาราง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-040", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "Background Process ใดทำหน้าที่ลงทะเบียน Database Services และสถานะโหลดไปยัง Oracle Net Listener โดยอัตโนมัติ (Dynamic Service Registration)?",
    options: [
      "LREG (Listener Registration Process)",
      "ARCn (Archiver Process)",
      "SMON (System Monitor Process)",
      "DBWn (Database Writer Process)"
    ],
    answer: [0],
    explanation: "ตั้งแต่ Oracle 12c งานลงทะเบียน Instance กับ Listener ถูกแยกจาก PMON มาเป็นโปรเซสเฉพาะชื่อ LREG",
    wrongWhy: [
      "ถูกต้อง — LREG ลงทะเบียนกับ Listener",
      "ARCn คัดลอก Redo Log",
      "SMON ทำ Instance Recovery",
      "DBWn เขียน Datafile"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-041", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "โปรเซส ARCn (Archiver Process) จะทำงานก็ต่อเมื่อฐานข้อมูลอยู่ในสถานะใด?",
    options: [
      "เปิดใช้งานโหมด ARCHIVELOG",
      "ปิดฐานข้อมูลด้วย SHUTDOWN ABORT",
      "อยู่ในโหมด NOARCHIVELOG เท่านั้น",
      "มีเฉพาะเมื่อใช้ Shared Server"
    ],
    answer: [0],
    explanation: "ARCn เป็นโปรเซสเสริมที่จะทำงานเมื่อฐานข้อมูลเปิดโหมด ARCHIVELOG เพื่อคัดลอก Online Redo Log ที่เต็มแล้วไปยังปลายทาง Archive",
    wrongWhy: [
      "ถูกต้อง — ทำงานเฉพาะในโหมด ARCHIVELOG",
      "เมื่อปิดฐานข้อมูล โปรเซสทั้งหมดหยุดทำงาน",
      "NOARCHIVELOG ไม่มีการ Archive Redo Logs",
      "ARCn ไม่ขึ้นกับ Shared Server"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-042", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "โปรเซสใดทำหน้าที่เก็บสถิติประสิทธิภาพลง AWR (Automatic Workload Repository) เป็นระยะๆ และสร้างการแจ้งเตือนเมื่อเกิดปัญหา?",
    options: [
      "MMON (Manageability Monitor Process)",
      "LGWR (Log Writer Process)",
      "LREG (Listener Registration Process)",
      "PMON (Process Monitor Process)"
    ],
    answer: [0],
    explanation: "MMON เก็บสถิติการทำงานของระบบลง AWR Snapshots ทุกชั่วโมงและตรวจสอบ Threshold เพื่อออก Alert",
    wrongWhy: [
      "ถูกต้อง — MMON ดูแลงาน AWR และ Manageability",
      "LGWR เขียน Redo Log",
      "LREG ลงทะเบียน Listener",
      "PMON ดูแลเซสชันที่หลุด"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-043", domain: "2", objective: "2.2", type: "multi", difficulty: "understand",
    question: "เหตุการณ์ใดบ้างที่กระตุ้นให้ LGWR เขียนข้อมูลจาก Redo Log Buffer ลง Online Redo Log Files? (เลือก 3 ข้อ)",
    options: [
      "เมื่อผู้ใช้สั่ง COMMIT",
      "เมื่อ Redo Log Buffer มีข้อมูลเต็ม 1/3 ของขนาดบัฟเฟอร์",
      "ก่อนที่ DBWn จะเขียน Dirty Buffers ลง Datafiles (Write-Ahead Logging)",
      "ทุกครั้งที่ผู้ใช้รันคำสั่ง SELECT แบบ Read-Only"
    ],
    answer: [0, 1, 2],
    explanation: "LGWR เขียน Redo เมื่อ: มีการ COMMIT, Redo Log Buffer เต็ม 1/3 (หรือ 1 MB), ทุกๆ 3 วินาที และก่อน DBWn เขียน Dirty Buffers",
    wrongWhy: [
      "ถูกต้อง — COMMIT กระตุ้น LGWR ทันที",
      "ถูกต้อง — 1/3 Full threshold",
      "ถูกต้อง — Write-Ahead Logging",
      "ผิด — SELECT ไม่สร้าง Redo Entries"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-044", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "เหตุใด Oracle จึงบังคับให้ LGWR ต้องเขียน Redo ลงดิสก์ก่อนที่ DBWn จะเขียน Dirty Buffer ลง Datafile?",
    options: [
      "เพื่อรับประกันว่าสามารถกู้คืนหรือ Rollback ข้อมูลได้หากระบบล่มกลางคัน (Write-Ahead Logging)",
      "เพราะ LGWR อ่านภาษา SQL เก่งกว่า DBWn",
      "เพื่อลดขนาดของ Datafile บนดิสก์",
      "เพราะ Datafile เปิดอ่านไม่ได้จนกว่า Redo Log จะเต็ม"
    ],
    answer: [0],
    explanation: "หลักการ Write-Ahead Logging ช่วยให้มั่นใจว่าข้อมูลการเปลี่ยนแปลง (รวมถึง Undo Redo) ถูกบันทึกลง Redo Log อย่างปลอดภัยแล้วก่อนที่บล็อกข้อมูลจริงบนดิสก์จะถูกเขียนทับ",
    wrongWhy: [
      "ถูกต้อง — ป้องกันข้อมูลสูญหายหรือไม่สอดคล้องหาก Crash",
      "ทั้งสองโปรเซสไม่ได้ Parse SQL",
      "ไม่เกี่ยวกับการลดขนาด Datafile",
      "Datafile อ่านได้ปกติไม่เกี่ยวกับ Redo เต็ม"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-045", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "ข้อใดเรียงลำดับชั้นการจัดเก็บข้อมูลเชิงตรรกะ (Logical Storage Hierarchy) จากใหญ่ที่สุดไปเล็กที่สุดได้ถูกต้อง?",
    options: [
      "Database -> Tablespace -> Segment -> Extent -> Data Block",
      "Tablespace -> Database -> Extent -> Segment -> Data Block",
      "Data Block -> Extent -> Segment -> Tablespace -> Database",
      "Database -> Segment -> Tablespace -> Data Block -> Extent"
    ],
    answer: [0],
    explanation: "ลำดับชั้นจากใหญ่ไปเล็กคือ: Database ประกอบด้วย Tablespaces -> Tablespace เก็บ Segments -> Segment ประกอบด้วย Extents -> Extent ประกอบด้วย Data Blocks",
    wrongWhy: [
      "ถูกต้อง — Database > Tablespace > Segment > Extent > Data Block",
      "Database ใหญ่กว่า Tablespace และ Segment ใหญ่กว่า Extent",
      "เรียงจากเล็กไปใหญ่ (กลับด้าน)",
      "Tablespace ใหญ่กว่า Segment และ Extent ใหญ่กว่า Data Block"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html" },

  { id: "DB-046", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "ความสัมพันธ์ระหว่าง Tablespace กับ Datafile ข้อใดถูกต้อง?",
    options: [
      "1 Tablespace มี Datafiles ได้ตั้งแต่ 1 ไฟล์ขึ้นไป แต่ 1 Datafile สังกัดได้เพียง 1 Tablespace เท่านั้น",
      "1 Datafile สามารถแบ่งใช้ร่วมกันระหว่าง 2 Tablespaces ได้",
      "1 Tablespace ห้ามมี Datafile เกิน 1 ไฟล์",
      "Tablespace เป็นไฟล์กายภาพ ส่วน Datafile เป็นแนวคิดเชิงตรรกะ"
    ],
    answer: [0],
    explanation: "Tablespace (เชิงตรรกะ) สามารถประกอบด้วยหลาย Datafiles (กายภาพ) ได้ แต่ Datafile 1 ไฟล์จะผูกกับ Tablespace เดียวเสมอ",
    wrongWhy: [
      "ถูกต้อง — 1 Tablespace : Many Datafiles",
      "1 Datafile อยู่ข้าม Tablespace ไม่ได้",
      "Smallfile Tablespace มีได้หลาย Datafiles",
      "สลับกัน — Tablespace เป็นเชิงตรรกะ ส่วน Datafile เป็นกายภาพ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/physical-storage-structures.html" },

  { id: "DB-047", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "ไฟล์กายภาพใดที่เก็บชื่อฐานข้อมูล ตำแหน่งของ Datafiles/Online Redo Logs และข้อมูล Checkpoint ล่าสุด?",
    options: [
      "Control File",
      "Password File",
      "SPFILE",
      "tnsnames.ora"
    ],
    answer: [0],
    explanation: "Control File เป็นไฟล์ไบนารีสำคัญที่บันทึกโครงสร้างทางกายภาพทั้งหมดของฐานข้อมูล ตำแหน่งไฟล์ และ SCN ล่าสุด",
    wrongWhy: [
      "ถูกต้อง — Control File เก็บโครงสร้างและสถานะฐานข้อมูล",
      "Password File เก็บข้อมูลยืนยันตัวตน SYSDBA/SYSOPER",
      "SPFILE เก็บ Initialization Parameters",
      "tnsnames.ora เป็นไฟล์เครือข่ายฝั่งไคลเอนต์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/physical-storage-structures.html" },

  { id: "DB-048", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "เหตุใด Oracle Database จึงบังคับให้ต้องมี Online Redo Log อย่างน้อย 2 Groups?",
    options: [
      "เพื่อให้สามารถเขียนสลับแบบวนซ้ำ (Circular) ได้เมื่อ Group หนึ่งเต็มและระหว่างที่กำลัง Archive อีก Group หนึ่ง",
      "เพราะ Group ที่ 1 เก็บเฉพาะคำสั่ง SELECT และ Group ที่ 2 เก็บเฉพาะ DELETE",
      "เพื่อใช้เก็บไฟล์ SPFILE และ PFILE",
      "เพราะ 1 Group เก็บข้อมูลได้ไม่เกิน 10 แถว"
    ],
    answer: [0],
    explanation: "LGWR เขียน Online Redo Log แบบวนซ้ำ เมื่อ Group ปัจจุบันเต็มจะเกิด Log Switch ไปยัง Group ถัดไป หากมีแค่ 1 Group จะไม่สามารถสลับและเขียนต่อได้",
    wrongWhy: [
      "ถูกต้อง — รองรับการสลับ Log Switch แบบวนซ้ำ",
      "SELECT ไม่สร้าง Redo และ Redo ไม่ได้แยก Group ตามชนิดคำสั่ง",
      "SPFILE/PFILE ไม่ได้เก็บใน Redo Log",
      "ขนาด Redo Log กำหนดเป็น MB/GB ไม่ใช่ 10 แถว"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/physical-storage-structures.html" },

  { id: "DB-049", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "ข้อแตกต่างระหว่าง SPFILE และ PFILE (init.ora) ข้อใดถูกต้อง?",
    options: [
      "SPFILE เป็นไฟล์ไบนารีที่แก้ไขค่าแบบถาวรขณะระบบทำงานด้วย ALTER SYSTEM SCOPE=SPFILE ได้ ส่วน PFILE เป็น Text File",
      "PFILE เป็นไฟล์ไบนารีที่เปิดอ่านด้วย Text Editor ไม่ได้",
      "SPFILE ไม่สามารถใช้ในขั้นตอน STARTUP ได้",
      "หากใช้ SPFILE จะไม่สามารถเปลี่ยนพารามิเตอร์ใดๆ ได้อีกเลย"
    ],
    answer: [0],
    explanation: "SPFILE (Server Parameter File) เป็นไฟล์ไบนารีมาตรฐานที่จัดการโดย Oracle Server ทำให้สั่ง ALTER SYSTEM SET ... SCOPE=SPFILE/BOTH เพื่อบันทึกค่าถาวรได้ทันที",
    wrongWhy: [
      "ถูกต้อง — SPFILE เป็น Binary และแก้ผ่าน SQL ได้",
      "PFILE เป็น Text File ส่วน SPFILE เป็น Binary",
      "SPFILE เป็นไฟล์เริ่มต้นตัวแรกที่ STARTUP มองหา",
      "SPFILE แก้ไขได้สะดวกผ่าน ALTER SYSTEM"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/managing-initialization-parameters.html" },

  { id: "DB-050", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "Tablespace ใดที่ Oracle ใช้เก็บภาพข้อมูลเดิมก่อนถูกแก้ไข เพื่อทำ Rollback และ Read Consistency?",
    options: [
      "UNDO Tablespace",
      "TEMP Tablespace",
      "SYSAUX Tablespace",
      "USERS Tablespace"
    ],
    answer: [0],
    explanation: "UNDO Tablespace เก็บ Undo Records (ภาพก่อนเปลี่ยนแปลง) เพื่อใช้ยกเลิก Transaction (Rollback), สร้างภาพข้อมูลเดิมให้ Query ที่รันค้าง (Read Consistency) และทำ Transaction Recovery",
    wrongWhy: [
      "ถูกต้อง — UNDO Tablespace เก็บภาพเดิมก่อนแก้",
      "TEMP ใช้สำหรับ Sort/Hash ชั่วคราว",
      "SYSAUX เก็บข้อมูลเครื่องมือเสริมเช่น AWR",
      "USERS เก็บข้อมูลตารางของผู้ใช้ทั่วไป"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html" },

  { id: "DB-051", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "พื้นที่จัดเก็บ Fast Recovery Area (FRA) มีไว้เพื่อวัตถุประสงค์ใด?",
    options: [
      "รวมศูนย์การจัดเก็บและจัดการไฟล์สำรองและกู้คืนอัตโนมัติ เช่น RMAN Backups และ Archived Redo Logs",
      "เก็บ Datafiles หลักของระบบปฏิบัติการ Linux",
      "ใช้เป็น RAM สำรองแทน SGA",
      "เก็บไฟล์ Log ของเว็บเบราว์เซอร์"
    ],
    answer: [0],
    explanation: "FRA เป็นตำแหน่งสตอเรจที่ Oracle บริหารจัดการพื้นที่อัตโนมัติสำหรับเก็บ RMAN Backups, Archived Redo Logs, Control File Autobackups และ Flashback Logs",
    wrongWhy: [
      "ถูกต้อง — ศูนย์รวมไฟล์สำรองและกู้คืน",
      "ไม่เกี่ยวกับ OS files",
      "FRA อยู่บนดิสก์ ไม่ใช่ RAM",
      "ไม่เกี่ยวกับเว็บเบราว์เซอร์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/bradv/configuring-the-rman-environment.html" },

  { id: "DB-052", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "Tablespace ใดที่เก็บ Data Dictionary หลักของฐานข้อมูล Oracle?",
    options: [
      "SYSTEM Tablespace",
      "TEMP Tablespace",
      "EXAMPLE Tablespace",
      "UNDO Tablespace"
    ],
    answer: [0],
    explanation: "SYSTEM Tablespace เป็น Tablespace บังคับที่เก็บ Data Dictionary หลักทั้งหมดของฐานข้อมูล (ส่วน SYSAUX เป็น Tablespace เสริม)",
    wrongWhy: [
      "ถูกต้อง — SYSTEM เก็บ Data Dictionary หลัก",
      "TEMP เก็บข้อมูล Sort ชั่วคราว",
      "EXAMPLE เก็บข้อมูลตัวอย่างเท่านั้น",
      "UNDO เก็บ Undo Data"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/logical-storage-structures.html" },

  { id: "DB-053", domain: "2", objective: "2.3", type: "multi", difficulty: "recall",
    question: "ข้อใดต่อไปนี้จัดเป็น Physical Database Files หลัก 3 ประเภทของ Oracle Database? (เลือก 3 ข้อ)",
    options: [
      "Datafiles",
      "Control Files",
      "Online Redo Log Files",
      "Tablespaces"
    ],
    answer: [0, 1, 2],
    explanation: "ไฟล์กายภาพหลักของตัวฐานข้อมูลคือ Datafiles, Control Files และ Online Redo Log Files (ส่วน Tablespaces เป็นโครงสร้างเชิงตรรกะ)",
    wrongWhy: [
      "ถูกต้อง — Datafiles เป็นไฟล์กายภาพ",
      "ถูกต้อง — Control Files เป็นไฟล์กายภาพ",
      "ถูกต้อง — Online Redo Log Files เป็นไฟล์กายภาพ",
      "ผิด — Tablespaces เป็น Logical Storage Structure"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/physical-storage-structures.html" },

  { id: "DB-054", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "องค์กรต้องการให้สามารถสำรองข้อมูลแบบ Online (Hot Backup) ขณะที่ผู้ใช้ยังใช้งานฐานข้อมูลอยู่ได้ และสามารถกู้คืนข้อมูลย้อนหลังถึงวินาทีล่าสุดก่อนดิสก์เสียได้ ต้องตั้งค่าฐานข้อมูลในโหมดใด?",
    options: [
      "ARCHIVELOG Mode",
      "NOARCHIVELOG Mode",
      "READ ONLY Mode",
      "RESTRICTED Mode"
    ],
    answer: [0],
    explanation: "โหมด ARCHIVELOG จะสำเนา Online Redo Log ทุกไฟล์เก็บไว้เป็น Archived Redo Logs ทำให้สามารถทำ Online Backup และ Point-in-Time Recovery (PITR) ได้",
    wrongWhy: [
      "ถูกต้อง — ARCHIVELOG รองรับ Hot Backup และ PITR",
      "NOARCHIVELOG ต้องปิดฐานข้อมูลเพื่อ Backup และกู้ได้แค่จุด Backup ล่าสุด",
      "READ ONLY ไม่อนุญาตให้แก้ไขข้อมูล",
      "RESTRICTED เป็นโหมดจำกัดผู้ใช้ ไม่ใช่โหมดสำรองข้อมูล"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/managing-archived-redo-log-files.html" },

  /* ================= DOMAIN 3 — Accessing an Oracle Database (24: 3.1=8, 3.2=8, 3.3=8) ================= */

  { id: "DB-055", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "พอร์ต TCP มาตรฐานเริ่มต้นของ Oracle Net Listener คือพอร์ตหมายเลขใด?",
    options: [
      "1521",
      "3306",
      "5432",
      "1433"
    ],
    answer: [0],
    explanation: "Oracle Net Listener ใช้พอร์ต TCP 1521 เป็นค่าเริ่มต้นในการรอรับคำขอเชื่อมต่อจากไคลเอนต์",
    wrongWhy: [
      "ถูกต้อง — 1521 เป็นพอร์ตมาตรฐานของ Oracle",
      "3306 เป็นพอร์ตของ MySQL",
      "5432 เป็นพอร์ตของ PostgreSQL",
      "1433 เป็นพอร์ตของ Microsoft SQL Server"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netag/configuring-and-administering-oracle-net-listener.html" },

  { id: "DB-056", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ไฟล์คอนฟิกูเรชันใดของ Oracle Net ที่อยู่ฝั่งไคลเอนต์เพื่อจับคู่ Net Service Name กับ Connect Descriptor (Host, Port, Service Name)?",
    options: [
      "tnsnames.ora",
      "listener.ora",
      "spfileorcl.ora",
      "oratab"
    ],
    answer: [0],
    explanation: "tnsnames.ora เป็นไฟล์ Local Naming ฝั่งไคลเอนต์สำหรับแปลงชื่อ Alias (Net Service Name) เป็นที่อยู่เครือข่ายและ Service Name ของฐานข้อมูล",
    wrongWhy: [
      "ถูกต้อง — tnsnames.ora แปลงชื่อเชื่อมต่อฝั่งไคลเอนต์",
      "listener.ora อยู่ฝั่งเซิร์ฟเวอร์เพื่อตั้งค่า Listener",
      "spfile เป็นไฟล์พารามิเตอร์ของ Instance",
      "oratab เป็นไฟล์รายการ SID บน Linux"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netag/configuring-naming-methods.html" },

  { id: "DB-057", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "ข้อใดคือรูปแบบการเชื่อมต่อแบบ Easy Connect (EZCONNECT) ที่ถูกต้องและไม่ต้องอาศัยไฟล์ tnsnames.ora?",
    options: [
      "sqlplus hr/password@dbserver.corp.com:1521/pdb1",
      "sqlplus hr/password@listener.ora:pdb1",
      "sqlplus hr/password#dbserver:pdb1",
      "sqlplus hr@1521//pdb1"
    ],
    answer: [0],
    explanation: "รูปแบบมาตรฐานของ Easy Connect คือ username/password@host[:port][/service_name] โดยไม่จำเป็นต้องมีไฟล์ tnsnames.ora",
    wrongWhy: [
      "ถูกต้องตามไวยากรณ์ Easy Connect",
      "ไม่ใส่ชื่อไฟล์ listener.ora ใน Connect String",
      "ใช้เครื่องหมาย @ และ / ไม่ใช่ #",
      "ขาดชื่อ Host ก่อนหมายเลขพอร์ต"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netag/configuring-naming-methods.html" },

  { id: "DB-058", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "หาก Oracle Net Listener ถูกสั่งหยุดทำงาน (lsnrctl stop) จะเกิดอะไรขึ้นกับ User Sessions ที่เชื่อมต่ออยู่ก่อนหน้านั้นแล้ว?",
    options: [
      "Session ที่เชื่อมต่ออยู่แล้วยังทำงานต่อได้ตามปกติ แต่จะไม่มีใครเชื่อมต่อใหม่ผ่าน Listener ได้จนกว่าจะเปิด Listener ใหม่",
      "Session ทั้งหมดที่เชื่อมต่ออยู่จะถูกตัดทันที",
      "Database Instance จะ Shutdown Abort ทันที",
      "ข้อมูลใน SGA จะถูกลบทิ้งทั้งหมด"
    ],
    answer: [0],
    explanation: "Listener มีหน้าที่เฉพาะตอน Handshake เริ่มการเชื่อมต่อเพื่อส่งต่อให้ Server Process หลังจากนั้น Client สื่อสารกับ Server Process โดยตรง",
    wrongWhy: [
      "ถูกต้อง — กระทบเฉพาะการเชื่อมต่อใหม่",
      "Session เดิมไม่หลุด",
      "Listener เป็นคนละโปรเซสกับ Instance จึงไม่ทำให้ Instance ดับ",
      "SGA ไม่ได้รับผลกระทบ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netag/configuring-and-administering-oracle-net-listener.html" },

  { id: "DB-059", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ไฟล์คอนฟิกูเรชันใดของ Oracle Net ที่ใช้ตั้งค่าพอร์ตและโปรโตคอลของ Listener ฝั่งเซิร์ฟเวอร์?",
    options: [
      "listener.ora",
      "tnsnames.ora",
      "init.ora",
      "alert.log"
    ],
    answer: [0],
    explanation: "listener.ora อยู่ใน $ORACLE_HOME/network/admin ฝั่งเซิร์ฟเวอร์ เพื่อกำหนด Listener Name, Port, Protocol และ Static Services",
    wrongWhy: [
      "ถูกต้อง — listener.ora ตั้งค่าฝั่ง Listener",
      "tnsnames.ora ใช้ฝั่งไคลเอนต์",
      "init.ora เป็น PFILE ของ Instance",
      "alert.log เป็นไฟล์บันทึกเหตุการณ์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netag/configuring-and-administering-oracle-net-listener.html" },

  { id: "DB-060", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "ความแตกต่างหลักระหว่าง Dedicated Server และ Shared Server Architecture คือข้อใด?",
    options: [
      "Dedicated Server ให้ 1 Server Process ต่อ 1 User Session ส่วน Shared Server ให้หลาย User Session แชร์ Server Processes ร่วมกันผ่าน Dispatcher",
      "Shared Server ให้ 1 Server Process ต่อ 1 User Session เท่านั้น",
      "Dedicated Server เก็บ UGA ไว้ใน Large Pool ของ SGA เสมอ",
      "Shared Server ไม่สามารถใช้งานผ่าน Oracle Net Listener ได้"
    ],
    answer: [0],
    explanation: "Dedicated Server มีอัตราส่วน 1:1 ระหว่าง User Session กับ Server Process เหมาะกับงานหนัก ส่วน Shared Server ใช้ Dispatchers และ Request Queue เพื่อประหยัด RAM เมื่อมีผู้เชื่อมต่อจำนวนมาก",
    wrongWhy: [
      "ถูกต้อง — อธิบายความแตกต่าง 1:1 vs Shared Pool of Processes",
      "สลับความหมายกัน",
      "ใน Dedicated Server ค่า UGA อยู่ใน PGA ไม่ใช่ SGA",
      "Shared Server เชื่อมผ่าน Listener เพื่อส่งต่อไปยัง Dispatcher"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/process-architecture.html" },

  { id: "DB-061", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ไฟล์ sqlnet.ora มีหน้าที่หลักอย่างไรในระบบ Oracle Net Services?",
    options: [
      "กำหนดโปรไฟล์เครือข่าย เช่น ลำดับวิธีแปลงชื่อ (NAMES.DIRECTORY_PATH), Timeout และการเข้ารหัส",
      "เก็บข้อมูลตารางพนักงานของ HR Schema",
      "ใช้สตาร์ท Database Instance",
      "เก็บคำสั่ง PL/SQL Triggers"
    ],
    answer: [0],
    explanation: "sqlnet.ora ควบคุมพฤติกรรมระดับโปรไฟล์ของ Oracle Net เช่น กำหนดลำดับการหาชื่อ (TNSNAMES, EZCONNECT), SQLNET.EXPIRE_TIME และการตั้งค่า Trace",
    wrongWhy: [
      "ถูกต้อง — ตั้งค่าโปรไฟล์ Oracle Net",
      "ข้อมูลตารางอยู่ใน Datafiles",
      "สตาร์ท Instance ใช้ SQL*Plus / SRVCTL",
      "Triggers เก็บใน Data Dictionary"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netrf/parameters-for-the-sqlnet-ora-file.html" },

  { id: "DB-062", domain: "3", objective: "3.1", type: "multi", difficulty: "scenario",
    question: "เมื่อใดที่ผู้ดูแลระบบควรเลือกใช้ Dedicated Server แทน Shared Server? (เลือก 2 ข้อ)",
    options: [
      "เมื่อรันงาน Batch ขนาดใหญ่หรือ Query ที่ประมวลผลต่อเนื่องยาวนาน",
      "เมื่อเชื่อมต่อเพื่อทำหน้าที่ DBA เช่น Startup, Shutdown หรือ RMAN Backup",
      "เมื่อมีผู้ใช้เชื่อมต่อพร้อมกัน 15,000 คนที่ส่วนใหญ่ไม่ได้ส่ง Query ตลอดเวลาและ RAM มีจำกัด",
      "เมื่อต้องการย้าย UGA ของทุกเซสชันเข้าไปอยู่ใน SGA"
    ],
    answer: [0, 1],
    explanation: "งาน Batch หรืองาน DBA (Startup/Shutdown/RMAN) ต้องการ Dedicated Server Process เฉพาะตัว ส่วนระบบที่มีผู้ใช้หลักหมื่นคนและ Idle เยอะจะเหมาะกับ Shared Server",
    wrongWhy: [
      "ถูกต้อง — งาน Batch/Heavy Query เหมาะกับ Dedicated",
      "ถูกต้อง — งาน DBA/RMAN ต้องใช้ Dedicated",
      "ผิด — สถานการณ์นี้เหมาะกับ Shared Server",
      "ผิด — การย้าย UGA เข้า SGA เป็นลักษณะของ Shared Server"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/managing-processes.html" },

  { id: "DB-063", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "เครื่องมือบรรทัดคำสั่ง (CLI) ยุคใหม่ของ Oracle ที่มี Tab Completion, ประวัติคำสั่ง และจัดรูปแบบผลลัพธ์เป็น JSON/CSV ได้ในตัวคือข้อใด?",
    options: [
      "SQLcl (SQL Developer Command Line)",
      "DBCA",
      "LSNRCTL",
      "ADRCI"
    ],
    answer: [0],
    explanation: "SQLcl เป็นเครื่องมือ CLI สมัยใหม่ที่ใช้เทคโนโลยีเดียวกับ SQL Developer มีฟีเจอร์ Tab Completion, SQLFORMAT (JSON/CSV/ANSICONSOLE) และ Liquibase",
    wrongWhy: [
      "ถูกต้อง — SQLcl เป็น CLI ยุคใหม่",
      "DBCA เป็นเครื่องมือสร้างฐานข้อมูล",
      "LSNRCTL เป็นตัวจัดการ Listener",
      "ADRCI เป็นตัวดู Diagnostic Logs ใน ADR"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/sql-developer-command-line/index.html" },

  { id: "DB-064", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่าง Oracle Enterprise Manager (EM) Database Express และ EM Cloud Control คือข้อใด?",
    options: [
      "EM Database Express เป็นเครื่องมือเว็บบริหารฐานข้อมูลเดี่ยวแบบ Built-in ส่วน EM Cloud Control ใช้จัดการฐานข้อมูลและโครงสร้างพื้นฐานหลายร้อยระบบจากศูนย์กลาง",
      "EM Database Express ต้องซื้อเซิร์ฟเวอร์แยกต่างหากเสมอ",
      "EM Cloud Control ใช้ได้เฉพาะกับฐานข้อมูล 1 ตัวเท่านั้น",
      "EM Database Express เป็นโปรแกรมบรรทัดคำสั่งที่ไม่มีหน้าเว็บ"
    ],
    answer: [0],
    explanation: "EM Database Express ติดตั้งมากับฐานข้อมูลแต่ละตัวโดยใช้ทรัพยากรน้อยมาก เหมาะกับงานดูสถานะและประสิทธิภาพของ DB เดี่ยว ส่วน EM Cloud Control เป็นระบบ Enterprise Monitoring แบบรวมศูนย์",
    wrongWhy: [
      "ถูกต้อง — แยกตามขอบเขต Single DB (Built-in) vs Enterprise Multi-Target",
      "EM Database Express เป็น Built-in ไม่ต้องตั้งเซิร์ฟเวอร์แยก",
      "EM Cloud Control ออกแบบมาสำหรับจัดการหลายระบบพร้อมกัน",
      "EM Database Express มีหน้าเว็บ UI ผ่านเบราว์เซอร์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admqs/getting-started-with-database-administration.html" },

  { id: "DB-065", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "เครื่องมือ GUI ฟรีสำหรับเดสก์ท็อปของ Oracle ที่นิยมใช้เขียน SQL/PLSQL, ดูโครงสร้าง Schema และ Export ข้อมูลคือข้อใด?",
    options: [
      "Oracle SQL Developer",
      "Oracle Net Configuration Assistant (NETCA)",
      "RMAN",
      "Data Pump (expdp)"
    ],
    answer: [0],
    explanation: "Oracle SQL Developer เป็น IDE/GUI ฟรีของ Oracle สำหรับนักพัฒนาและ DBA ในการเขียน Query, Debug PL/SQL และดูอ็อบเจกต์ฐานข้อมูล",
    wrongWhy: [
      "ถูกต้อง — Oracle SQL Developer",
      "NETCA ใช้ตั้งค่าไฟล์เครือข่าย Listener/tnsnames",
      "RMAN เป็น CLI สำรองและกู้คืนข้อมูล",
      "Data Pump เป็น CLI นำเข้า/ส่งออกข้อมูลความเร็วสูง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/sql-developer/index.html" },

  { id: "DB-066", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "ใน SQL*Plus หากต้องการตรวจสอบว่าขณะนี้ Session กำลังเชื่อมต่ออยู่กับคอนเทนเนอร์ใด (CDB$ROOT หรือ PDB) ควรใช้คำสั่งใด?",
    options: [
      "SHOW CON_NAME",
      "SHOW SGA",
      "LSNRCTL STATUS",
      "SELECT * FROM TAB;"
    ],
    answer: [0],
    explanation: "คำสั่ง SHOW CON_NAME (หรือ SELECT SYS_CONTEXT('USERENV','CON_NAME') FROM DUAL;) ใช้แสดงชื่อ Container ปัจจุบันใน SQL*Plus และ SQLcl",
    wrongWhy: [
      "ถูกต้อง — SHOW CON_NAME แสดงชื่อคอนเทนเนอร์ปัจจุบัน",
      "SHOW SGA แสดงขนาดหน่วยความจำ SGA",
      "LSNRCTL STATUS เป็นคำสั่ง OS สำหรับตรวจ Listener",
      "TAB แสดงรายชื่อตารางใน Schema ปัจจุบัน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/administering-a-cdb-with-sql-plus.html" },

  { id: "DB-067", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "คำสั่ง SQL*Plus ใดใช้สลับ Session จาก CDB$ROOT เข้าไปยัง Pluggable Database ชื่อ ORCLPDB?",
    options: [
      "ALTER SESSION SET CONTAINER = ORCLPDB;",
      "CONNECT CONTAINER ORCLPDB;",
      "USE DATABASE ORCLPDB;",
      "SWITCH PDB ORCLPDB;"
    ],
    answer: [0],
    explanation: "ใน SQL*Plus/SQLcl คำสั่งมาตรฐานสำหรับย้ายบริบท Session ไปยัง PDB อื่นคือ ALTER SESSION SET CONTAINER = <pdb_name>;",
    wrongWhy: [
      "ถูกต้อง — ALTER SESSION SET CONTAINER",
      "ไม่มีคำสั่ง CONNECT CONTAINER",
      "USE DATABASE เป็นไวยากรณ์ของ MySQL/SQL Server",
      "ไม่มีคำสั่ง SWITCH PDB"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/administering-a-cdb-with-sql-plus.html" },

  { id: "DB-068", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "ผู้ดูแลระบบเข้าใช้งานเซิร์ฟเวอร์ Linux ผ่าน SSH และต้องการรันสคริปต์สั่ง STARTUP, SHUTDOWN และสร้างฐานข้อมูลด้วย SQL โดยไม่มีหน้าต่าง GUI ควรใช้เครื่องมือใด?",
    options: [
      "SQL*Plus หรือ SQLcl",
      "Oracle SQL Developer (Desktop GUI)",
      "EM Database Express (Web Browser)",
      "Microsoft Excel"
    ],
    answer: [0],
    explanation: "SQL*Plus และ SQLcl เป็นเครื่องมือ CLI ที่รันผ่าน SSH Terminal ได้โดยตรง และรองรับคำสั่งควบคุม Instance (STARTUP/SHUTDOWN) อย่างครบถ้วน",
    wrongWhy: [
      "ถูกต้อง — SQL*Plus/SQLcl ทำงานบน CLI ผ่าน SSH ได้ทันที",
      "SQL Developer ต้องใช้ GUI",
      "EM Database Express ต้องใช้เบราว์เซอร์และฐานข้อมูลต้องเปิดอยู่",
      "Excel ไม่สามารถสั่ง Startup/Shutdown Oracle Instance"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/sqpug/index.html" },

  { id: "DB-069", domain: "3", objective: "3.2", type: "multi", difficulty: "understand",
    question: "ข้อใดคือความสามารถของเครื่องมือ SQL*Plus? (เลือก 2 ข้อ)",
    options: [
      "รันคำสั่ง SQL และบล็อก PL/SQL พร้อมสคริปต์อัตโนมัติ (.sql)",
      "สั่ง STARTUP และ SHUTDOWN ฐานข้อมูลด้วยสิทธิ์ SYSDBA/SYSOPER",
      "ออกแบบ ER Diagram แบบลากวางบนหน้าจอ",
      "แก้ไขไฟล์ Binary Control File ด้วยตนเอง"
    ],
    answer: [0, 1],
    explanation: "SQL*Plus เป็นเครื่องมือ CLI หลักสำหรับรัน SQL/PLSQL สคริปต์ และคำสั่งผู้ดูแลระบบระดับ Instance",
    wrongWhy: [
      "ถูกต้อง — รัน SQL, PL/SQL และสคริปต์ได้",
      "ถูกต้อง — สั่ง STARTUP/SHUTDOWN ได้",
      "ผิด — การวาด ER Diagram เป็นฟีเจอร์ของ SQL Developer Data Modeler",
      "ผิด — ห้ามแก้ไขไฟล์ Control File โดยตรง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/sqpug/index.html" },

  { id: "DB-070", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "คำสั่งใดใน Linux ใช้ตรวจสอบสถานะของ Oracle Net Listener และดูรายการ Service ที่ลงทะเบียนไว้?",
    options: [
      "lsnrctl status",
      "tnsping status",
      "sqlplus status",
      "dbca status"
    ],
    answer: [0],
    explanation: "lsnrctl status เป็นคำสั่งของ Listener Control Utility ใช้แสดงพอร์ตที่ Listener ฟังอยู่ ไฟล์ listener.ora และรายชื่อ Services/Instances ที่ลงทะเบียนแล้ว",
    wrongWhy: [
      "ถูกต้อง — lsnrctl status",
      "tnsping ใช้ทดสอบการเข้าถึง Net Service Name ไม่ใช่คำสั่ง status",
      "sqlplus ไม่มีอาร์กิวเมนต์ status แบบนี้",
      "dbca ไม่มีคำสั่ง status"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/netrf/lsnrctl-commands.html" },

  { id: "DB-071", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "ใน Oracle Database คำว่า Schema หมายถึงข้อใด?",
    options: [
      "ชุดของอ็อบเจกต์ฐานข้อมูล (เช่น Tables, Views, Indexes) ที่เป็นของ Database User หนึ่งคน",
      "ไฟล์ Physical Datafile บนดิสก์",
      "ชื่อของเครื่องเซิร์ฟเวอร์ Linux",
      "พอร์ตเครือข่ายของ Listener"
    ],
    answer: [0],
    explanation: "ใน Oracle 1 User จะมี 1 Schema ที่มีชื่อเดียวกับ User นั้น เพื่อเก็บอ็อบเจกต์ทั้งหมดที่ User สร้างขึ้น",
    wrongWhy: [
      "ถูกต้อง — Schema คือชุดอ็อบเจกต์ของ User",
      "Datafile เป็นไฟล์กายภาพในระดับ Tablespace",
      "ไม่ใช่ชื่อ Hostname",
      "ไม่ใช่หมายเลขพอร์ต"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/schema-objects.html" },

  { id: "DB-072", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "หลังจากสร้าง Database User ใหม่ด้วยคำสั่ง CREATE USER alice IDENTIFIED BY ...; แล้ว เหตุใด alice จึงยังไม่สามารถ Log in เข้าฐานข้อมูลได้?",
    options: [
      "ยังไม่ได้รับ System Privilege ชื่อ CREATE SESSION",
      "ยังไม่ได้สร้างตารางอย่างน้อย 1 ตาราง",
      "ยังไม่ได้เปิดใช้งาน Shared Server",
      "ต้องรีสตาร์ทฐานข้อมูลก่อนทุกครั้งที่สร้าง User"
    ],
    answer: [0],
    explanation: "User ที่เพิ่งสร้างใหม่จะยังไม่มีสิทธิ์ใดๆ เลย จำเป็นต้องได้รับสิทธิ์ CREATE SESSION อย่างน้อยจึงจะสามารถเชื่อมต่อเข้าฐานข้อมูลได้",
    wrongWhy: [
      "ถูกต้อง — ต้อง GRANT CREATE SESSION ก่อน",
      "ไม่จำเป็นต้องมีตารางจึงจะ Log in ได้",
      "ไม่เกี่ยวกับ Shared Server",
      "ไม่ต้องรีสตาร์ทฐานข้อมูลเมื่อสร้าง User"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/dbseg/configuring-privilege-and-role-authorization.html" },

  { id: "DB-073", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "ข้อใดคือความแตกต่างระหว่าง System Privilege และ Object Privilege?",
    options: [
      "System Privilege ให้สิทธิ์ดำเนินการระดับระบบ (เช่น CREATE TABLE) ส่วน Object Privilege ให้สิทธิ์กระทำกับอ็อบเจกต์เฉพาะ (เช่น SELECT ON hr.employees)",
      "Object Privilege ใช้ได้เฉพาะกับ DBA เท่านั้น",
      "System Privilege ระบุชื่อตารางเจาะจงเสมอ",
      "ไม่มีความแตกต่างกัน สามารถใช้แทนกันได้ทุกคำสั่ง"
    ],
    answer: [0],
    explanation: "System Privileges ควบคุมสิทธิ์สร้าง/จัดการโครงสร้างระดับฐานข้อมูลหรือคอนเทนเนอร์ ส่วน Object Privileges ควบคุมสิทธิ์เข้าถึงอ็อบเจกต์เฉพาะเจาะจง เช่น SELECT, INSERT, UPDATE, EXECUTE",
    wrongWhy: [
      "ถูกต้อง — แยกตามระดับระบบ vs ระดับอ็อบเจกต์เฉพาะ",
      "ผู้ใช้ทั่วไปสามารถได้รับ Object Privileges บนตารางได้",
      "System Privilege ไม่ระบุชื่ออ็อบเจกต์เฉพาะ",
      "ทั้งสองประเภทมีขอบเขตและไวยากรณ์ต่างกัน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/dbseg/configuring-privilege-and-role-authorization.html" },

  { id: "DB-074", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "Role ใน Oracle Database มีไว้เพื่อวัตถุประสงค์ใด?",
    options: [
      "จัดกลุ่ม System Privileges และ Object Privileges หลายรายการเข้าด้วยกันเพื่อมอบให้ผู้ใช้ได้สะดวก",
      "แทนที่ Password ของผู้ใช้ทั้งหมด",
      "เพิ่มขนาดของ Database Buffer Cache",
      "ใช้สำหรับเข้ารหัสไฟล์ Redo Log"
    ],
    answer: [0],
    explanation: "Role คือกลุ่มของสิทธิ์ (Privileges) และ/หรือ Roles อื่นๆ ที่ตั้งชื่อไว้ เพื่อให้การบริหารสิทธิ์แก่ผู้ใช้จำนวนมากทำได้ง่ายและเป็นมาตรฐาน",
    wrongWhy: [
      "ถูกต้อง — Role ใช้จัดกลุ่มสิทธิ์",
      "Role ไม่ได้แทนที่ Password",
      "ไม่เกี่ยวกับขนาด SGA",
      "ไม่เกี่ยวกับการเข้ารหัส Redo Log"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/dbseg/configuring-privilege-and-role-authorization.html" },

  { id: "DB-075", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่างสิทธิ์ SYSDBA และ SYSOPER ข้อใดถูกต้อง?",
    options: [
      "SYSDBA มีสิทธิ์สูงสุดรวมถึงสร้าง/ลบฐานข้อมูลและดูข้อมูลผู้ใช้ (เข้า Schema SYS) ส่วน SYSOPER คุม Startup/Shutdown/Backup ได้แต่ดูข้อมูลผู้ใช้ไม่ได้",
      "SYSOPER มีสิทธิ์สูงกว่า SYSDBA",
      "SYSDBA ไม่สามารถสั่ง SHUTDOWN IMMEDIATE ได้",
      "SYSOPER สามารถสร้าง Tablespace และดูข้อมูลตารางลูกค้าได้ทุกตาราง"
    ],
    answer: [0],
    explanation: "SYSOPER ออกแบบมาสำหรับ Operator เพื่อเปิด/ปิดและสำรองฐานข้อมูลโดยไม่เข้าถึงข้อมูลธุรกิจ (Schema PUBLIC) ส่วน SYSDBA เป็นสิทธิ์สูงสุดของ DBA (Schema SYS)",
    wrongWhy: [
      "ถูกต้อง — SYSDBA สูงสุด, SYSOPER จำกัดเฉพาะงานปฏิบัติการ",
      "SYSDBA สูงกว่า SYSOPER",
      "SYSDBA สั่ง SHUTDOWN IMMEDIATE ได้",
      "SYSOPER ไม่สามารถดูข้อมูลในตารางผู้ใช้หรือสร้าง Tablespace"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/getting-started-with-database-administration.html" },

  { id: "DB-076", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "ผู้ดูแลระบบต้องการสั่ง STARTUP ฐานข้อมูลจากระยะไกลผ่าน Oracle Net (Client-Server) ขณะที่ฐานข้อมูลยังปิดอยู่ ไฟล์ใดจำเป็นต้องมีเพื่อพิสูจน์ตัวตนสิทธิ์ SYSDBA?",
    options: [
      "Password File (เช่น orapw<SID>)",
      "tnsnames.ora เท่านั้น",
      "Sample HR Schema",
      "TEMP Tablespace"
    ],
    answer: [0],
    explanation: "เนื่องจากฐานข้อมูลยังไม่ OPEN จึงยังไม่สามารถอ่านตาราง Data Dictionary ได้ Oracle จึงต้องใช้ Password File ภายนอกเพื่อตรวจสอบรหัสผ่านของ SYSDBA/SYSOPER เมื่อเชื่อมจากระยะไกล",
    wrongWhy: [
      "ถูกต้อง — Password File ใช้ตรวจสิทธิ์ SYSDBA/SYSOPER นอกฐานข้อมูล",
      "tnsnames.ora ใช้แค่บอกที่อยู่เซิร์ฟเวอร์ ไม่ได้เก็บรหัสผ่าน",
      "HR Schema อยู่ใน Datafiles ซึ่งยังอ่านไม่ได้ตอนปิด DB",
      "TEMP Tablespace ไม่ได้เก็บข้อมูลยืนยันตัวตน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/getting-started-with-database-administration.html" },

  { id: "DB-077", domain: "3", objective: "3.3", type: "multi", difficulty: "recall",
    question: "ข้อใดคือ Administrative Privileges เฉพาะทางใน Oracle Database ที่แยกหน้าที่ตามหลัก Least Privilege? (เลือก 3 ข้อ)",
    options: [
      "SYSBACKUP",
      "SYSDG",
      "SYSKM",
      "SYSSELECT"
    ],
    answer: [0, 1, 2],
    explanation: "Oracle แยกสิทธิ์ผู้ดูแลเฉพาะทางออกเป็น SYSBACKUP (สำรอง/กู้คืน), SYSDG (Data Guard) และ SYSKM (จัดการกุญแจเข้ารหัส TDE) เพื่อลดการใช้ SYSDBA เกินจำเป็น",
    wrongWhy: [
      "ถูกต้อง — SYSBACKUP สำหรับงาน Backup/Recovery",
      "ถูกต้อง — SYSDG สำหรับงาน Data Guard",
      "ถูกต้อง — SYSKM สำหรับงาน Key Management",
      "ผิด — ไม่มี Administrative Privilege ชื่อ SYSSELECT"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/dbseg/configuring-privilege-and-role-authorization.html" },

  { id: "DB-078", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "คำสั่ง sqlplus / as sysdba เมื่อรันบนเครื่อง Database Server เอง ใช้กลไกใดในการอนุญาตให้เข้าใช้งานโดยไม่ต้องพิมพ์รหัสผ่าน?",
    options: [
      "OS Authentication (ตรวจสอบสมาชิกกลุ่ม OS เช่น dba)",
      "การปิดระบบความปลอดภัยทั้งหมดของฐานข้อมูล",
      "การดึงรหัสผ่านจากเว็บไซต์ภายนอก",
      "การใช้สิทธิ์ GUEST_USER อัตโนมัติ"
    ],
    answer: [0],
    explanation: "เมื่อล็อกอินบนเครื่องเซิร์ฟเวอร์ด้วย OS User ที่อยู่ในกลุ่ม OSDBA (เช่น dba) ระบบ OS Authentication จะอนุญาตให้เชื่อมต่อด้วย / as sysdba ได้ทันที",
    wrongWhy: [
      "ถูกต้อง — OS Authentication ตรวจกลุ่มผู้ใช้ OS",
      "ไม่ได้ปิดระบบความปลอดภัย แต่เชื่อถือการ Login ระดับ OS",
      "ไม่มีการต่อเว็บภายนอก",
      "ไม่มีผู้ใช้ชื่อ GUEST_USER แบบนี้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/getting-started-with-database-administration.html" },

  /* ================= DOMAIN 4 — Creating an Oracle Database Using DBCA (18: 4.1=9, 4.2=9) ================= */

  { id: "DB-079", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "DBCA ย่อมาจากอะไร และเป็นเครื่องมือสำหรับทำหน้าที่หลักใด?",
    options: [
      "Database Configuration Assistant — เครื่องมือสร้าง กำหนดค่า ลบ และจัดการ PDB ของฐานข้อมูล Oracle",
      "Database Backup Compression Agent — โปรแกรมบีบอัดไฟล์สำรอง",
      "Dynamic Buffer Cache Analyzer — เครื่องมือปรับขนาด SGA อัตโนมัติ",
      "Data Block Checksum Utility — เครื่องมือซ่อมดิสก์เสีย"
    ],
    answer: [0],
    explanation: "DBCA (Database Configuration Assistant) เป็นเครื่องมืออย่างเป็นทางการของ Oracle สำหรับสร้างฐานข้อมูลใหม่ ลบฐานข้อมูล จัดการ PDB และสร้าง Templates",
    wrongWhy: [
      "ถูกต้อง — Database Configuration Assistant",
      "ไม่เกี่ยวกับการบีบอัด Backup",
      "ไม่ใช่ตัววิเคราะห์ Buffer Cache",
      "ไม่ใช่เครื่องมือซ่อมดิสก์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-080", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "หากต้องการติดตั้งสร้างฐานข้อมูล Oracle บนเซิร์ฟเวอร์ Linux ที่ไม่มีหน้าจอ GUI (No X11) หรือต้องการทำ Automation ผ่านสคริปต์ ควรรัน DBCA ในโหมดใด?",
    options: [
      "Silent Mode (dbca -silent พร้อมพารามิเตอร์หรือ Response File)",
      "Interactive GUI Mode เท่านั้น",
      "Browser Express Mode",
      "Safe Mode ของ Windows"
    ],
    answer: [0],
    explanation: "DBCA Silent Mode ช่วยให้สร้างฐานข้อมูลผ่าน Command Line โดยไม่ต้องมีหน้าจอ GUI และทำซ้ำได้อย่างแม่นยำด้วย Response File (.rsp)",
    wrongWhy: [
      "ถูกต้อง — Silent Mode ใช้ใน CLI และ Automation",
      "GUI Mode ต้องมี X11/Display",
      "ไม่มี Browser Express Mode ใน DBCA",
      "ไม่เกี่ยวกับ Windows Safe Mode"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-081", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "เหตุใดการสร้างฐานข้อมูลด้วยเทมเพลต 'General Purpose or Transaction Processing' ใน DBCA จึงใช้เวลาน้อยกว่า 'Custom Database'?",
    options: [
      "เพราะ General Purpose มี Seed Datafiles สำเร็จรูปมาให้คัดลอกใช้งานทันที ส่วน Custom Database ต้องรันสคริปต์สร้าง Data Dictionary ใหม่ทั้งหมด",
      "เพราะ General Purpose ไม่ต้องสร้าง Control File",
      "เพราะ Custom Database ต้องดาวน์โหลดข้อมูลจากอินเทอร์เน็ตทุกครั้ง",
      "เพราะ General Purpose ไม่มี Tablespace SYSTEM"
    ],
    answer: [0],
    explanation: "เทมเพลต General Purpose และ Data Warehouse มาพร้อม Pre-configured Seed Datafiles ทำให้ DBCA เพียงคัดลอกและปรับแต่งเล็กน้อย จึงเร็วกว่า Custom Database ที่สร้างทุกอย่างจากศูนย์",
    wrongWhy: [
      "ถูกต้อง — ใช้ Seed Datafiles vs รันสคริปต์สร้างใหม่",
      "ทุกฐานข้อมูลต้องมี Control File",
      "DBCA ทำงานแบบออฟไลน์จากไฟล์ใน ORACLE_HOME",
      "ทุกฐานข้อมูลต้องมี SYSTEM Tablespace"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-082", domain: "4", objective: "4.1", type: "multi", difficulty: "recall",
    question: "เทมเพลตมาตรฐาน 3 แบบที่ให้เลือกเมื่อสร้างฐานข้อมูลใน DBCA คือข้อใด? (เลือก 3 ข้อ)",
    options: [
      "General Purpose or Transaction Processing",
      "Data Warehouse",
      "Custom Database",
      "NoSQL Document Store Only"
    ],
    answer: [0, 1, 2],
    explanation: "DBCA มีเทมเพลตมาตรฐาน 3 แบบ ได้แก่ General Purpose/OLTP, Data Warehouse และ Custom Database",
    wrongWhy: [
      "ถูกต้อง — สำหรับงานทั่วไปและ OLTP",
      "ถูกต้อง — สำหรับคลังข้อมูลและวิเคราะห์",
      "ถูกต้อง — สำหรับปรับแต่งละเอียดเองทั้งหมด",
      "ผิด — ไม่มีเทมเพลตชื่อนี้ใน DBCA"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-083", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "เทมเพลตใดของ DBCA ที่ควรเลือกเมื่อ DBA ต้องการปรับแต่ง Database Block Size, เลือก/ตัด Database Components ออกเอง และกำหนด Tablespaces เองอย่างละเอียด?",
    options: [
      "Custom Database",
      "General Purpose or Transaction Processing",
      "Typical Minimal",
      "Data Warehouse Express"
    ],
    answer: [0],
    explanation: "Custom Database Template ไม่ได้ใช้ Seed Datafiles สำเร็จรูป จึงเปิดโอกาสให้ DBA กำหนด Block Size, Components และ Tablespaces เองได้ทั้งหมด",
    wrongWhy: [
      "ถูกต้อง — Custom Database ยืดหยุ่นที่สุด",
      "General Purpose ใช้ค่าที่ตั้งมากับ Seed Datafiles",
      "Typical Configuration ตั้งค่าแบบย่อ ไม่ยืดหยุ่นเท่า Custom",
      "ไม่มีเทมเพลตชื่อ Data Warehouse Express"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-084", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "นอกจากภารกิจ 'Create a database' แล้ว DBCA ยังสามารถใช้ทำภารกิจใดได้อีก?",
    options: [
      "Configure an existing database, Delete a database, Manage Pluggable Databases และ Manage Templates",
      "เขียนโค้ด Frontend React/HTML",
      "อัปเกรดระบบปฏิบัติการ Windows เป็น Linux",
      "ตั้งค่า Router และ Switch ในเครือข่าย"
    ],
    answer: [0],
    explanation: "DBCA รองรับวงจรชีวิตหลักของฐานข้อมูล ทั้งการสร้าง ปรับแต่ง ลบ จัดการ PDBs และสร้าง/จัดการ Templates",
    wrongWhy: [
      "ถูกต้อง — ครบทั้ง Create, Configure, Delete, Manage PDBs & Templates",
      "ไม่เกี่ยวกับการเขียน Frontend",
      "ไม่เกี่ยวกับการเปลี่ยน OS",
      "ไม่เกี่ยวกับการตั้งค่าอุปกรณ์เครือข่าย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-085", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "DBA ต้องการตรวจสอบคำสั่ง SQL และสคริปต์ทั้งหมดที่จะใช้สร้างฐานข้อมูลก่อนรันจริง หรือเก็บไว้เป็นหลักฐานเพื่อรันในเวลาอื่น ควรเลือกตัวเลือกใดในหน้าสุดท้ายของ DBCA?",
    options: [
      "Generate Database Creation Scripts",
      "Delete Database Immediately",
      "Enable NOARCHIVELOG Only",
      "Skip Listener Configuration"
    ],
    answer: [0],
    explanation: "ในหน้า Creation Options ของ DBCA สามารถเลือก Generate Database Creation Scripts เพื่อให้ DBCA สร้างไฟล์สคริปต์ (.sh/.sql) ออกมาให้ตรวจสอบหรือรันภายหลังได้",
    wrongWhy: [
      "ถูกต้อง — สร้างสคริปต์เก็บไว้ตรวจและรันภายหลังได้",
      "ไม่ใช่การลบฐานข้อมูล",
      "ไม่เกี่ยวกับโหมด Archivelog",
      "ไม่เกี่ยวกับการข้าม Listener"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-086", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "ข้อกำหนดเบื้องต้น (Prerequisite) ที่ต้องทำก่อนรัน DBCA เพื่อสร้างฐานข้อมูลบนเซิร์ฟเวอร์ใหม่คือข้อใด?",
    options: [
      "ต้องติดตั้งซอฟต์แวร์ Oracle Database (ORACLE_HOME) และเตรียม OS Groups/พื้นที่ดิสก์ให้เรียบร้อยก่อน",
      "ต้องสร้างตารางในฐานข้อมูลให้เสร็จก่อนรัน DBCA",
      "ต้องปิดการใช้งาน RAM อย่างน้อยครึ่งหนึ่ง",
      "ต้องลบไฟล์ /etc/oratab ทิ้งก่อนเสมอ"
    ],
    answer: [0],
    explanation: "DBCA เป็นเครื่องมือที่อยู่ใน $ORACLE_HOME/bin จึงต้องติดตั้ง Oracle Database Software (Software-only) และเตรียมทรัพยากร OS ให้พร้อมก่อน",
    wrongWhy: [
      "ถูกต้อง — ต้องมี ORACLE_HOME และพื้นที่ดิสก์พร้อมก่อน",
      "ยังไม่มีฐานข้อมูลจึงสร้างตารางก่อนไม่ได้",
      "ไม่ควรปิด RAM",
      "ไม่ควรลบ /etc/oratab"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-087", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "เหตุใดการลบฐานข้อมูลด้วย DBCA (Delete a Database) จึงปลอดภัยและสะอาดกว่าการลบไฟล์ .dbf ด้วยคำสั่ง rm ใน OS เอง?",
    options: [
      "DBCA จะหยุด Instance, ลบ Datafiles/Control Files/Redo Logs/SPFILE และล้างรายการใน /etc/oratab รวมถึง OCR/ASM ให้อัตโนมัติ",
      "คำสั่ง rm ไม่สามารถลบไฟล์ .dbf ได้",
      "DBCA จะย้ายข้อมูลไปเก็บใน Google Drive อัตโนมัติ",
      "การลบด้วย DBCA จะยังคงเก็บฐานข้อมูลไว้ให้ใช้งานต่อได้"
    ],
    answer: [0],
    explanation: "DBCA Delete Database ทำความสะอาดทั้งไฟล์ฐานข้อมูล ไฟล์พารามิเตอร์ รายการใน /etc/oratab และค่า Register ใน Oracle Restart/Clusterware อย่างครบถ้วน",
    wrongWhy: [
      "ถูกต้อง — ล้างทั้งไฟล์และ Metadata ระบบครบถ้วน",
      "rm ลบไฟล์ได้แต่อาจทิ้งขยะ Metadata ค้างไว้",
      "DBCA ไม่ยุ่งกับ Google Drive",
      "Delete Database เป็นการลบฐานข้อมูลออกจริง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-088", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "Database Character Set ใดที่ DBCA แนะนำเป็นค่าเริ่มต้นเพื่อรองรับภาษาทั่วโลกรวมถึงภาษาไทยอย่างสมบูรณ์?",
    options: [
      "AL32UTF8",
      "US7ASCII",
      "WE8ISO8859P1",
      "LATIN1"
    ],
    answer: [0],
    explanation: "AL32UTF8 (Unicode UTF-8) เป็น Character Set มาตรฐานแนะนำของ Oracle เพราะรองรับตัวอักษรทุกภาษาทั่วโลก รวมถึงภาษาไทยและอักขระพิเศษ",
    wrongWhy: [
      "ถูกต้อง — AL32UTF8 รองรับ Unicode และภาษาไทย",
      "US7ASCII รองรับเฉพาะตัวอักษรภาษาอังกฤษ 7-bit",
      "WE8ISO8859P1 รองรับภาษายุโรปตะวันตก ไม่รองรับภาษาไทย",
      "LATIN1 ไม่รองรับภาษาไทย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/nlspg/choosing-a-character-set.html" },

  { id: "DB-089", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "Global Database Name ใน DBCA ประกอบด้วยส่วนใดบ้าง?",
    options: [
      "Database Name (DB_NAME) รวมกับ Database Domain (DB_DOMAIN) เช่น prod.example.com",
      "ชื่อผู้ใช้ OS รวมกับพอร์ต Listener",
      "หมายเลข IP ของเครื่อง Client",
      "ชื่อของ Tablespace SYSTEM และ SYSAUX"
    ],
    answer: [0],
    explanation: "Global Database Name เป็นชื่อเต็มเฉพาะตัวของฐานข้อมูลในเครือข่าย ซึ่งประกอบจาก DB_NAME และ DB_DOMAIN (เช่น orcl.corp.com)",
    wrongWhy: [
      "ถูกต้อง — DB_NAME + DB_DOMAIN",
      "ไม่ใช่ชื่อผู้ใช้ OS และพอร์ต",
      "ไม่ใช่ IP ของ Client",
      "ไม่ใช่ชื่อ Tablespace"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-090", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ฟีเจอร์ Oracle-Managed Files (OMF) ที่เลือกเปิดใช้ในหน้า Storage Locations ของ DBCA มีประโยชน์อย่างไร?",
    options: [
      "ให้ Oracle สร้าง ตั้งชื่อ และลบไฟล์ Datafiles, Control Files และ Redo Logs ให้อัตโนมัติภายใต้ไดเรกทอรีที่กำหนด",
      "เข้ารหัสไฟล์ด้วยรหัสผ่านของ Windows",
      "ย้ายไฟล์ฐานข้อมูลไปเก็บใน Browser Cache",
      "บีบอัดไฟล์ฐานข้อมูลให้เหลือขนาด 0 ไบต์"
    ],
    answer: [0],
    explanation: "OMF ช่วยลดภาระการตั้งชื่อและจัดการ Path ของไฟล์กายภาพ โดย Oracle จะจัดการสร้างและลบไฟล์ให้อัตโนมัติเมื่อสร้างหรือลบ Tablespace",
    wrongWhy: [
      "ถูกต้อง — จัดการชื่อและลบไฟล์กายภาพให้อัตโนมัติ",
      "OMF ไม่ได้ใช้รหัสผ่าน Windows",
      "ฐานข้อมูลไม่ได้เก็บใน Browser Cache",
      "ไม่ลดขนาดไฟล์เหลือ 0 ไบต์"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/using-oracle-managed-files.html" },

  { id: "DB-091", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่างโหมดจัดการหน่วยความจำ AMM (Automatic Memory Management) และ ASMM (Automatic Shared Memory Management) ใน DBCA คือข้อใด?",
    options: [
      "AMM บริหารทั้ง SGA และ PGA ร่วมกันภายใต้ MEMORY_TARGET ส่วน ASMM บริหารเฉพาะพูลใน SGA (SGA_TARGET) และแยกคุม PGA ต่างหาก",
      "ASMM ปิดการใช้งาน SGA ทั้งหมด",
      "AMM ใช้ได้เฉพาะกับระบบที่ไม่มี RAM",
      "ทั้งสองโหมดต้องกำหนดขนาด Library Cache ด้วยมือแบบคงที่เท่านั้น"
    ],
    answer: [0],
    explanation: "AMM (MEMORY_TARGET) ปรับสมดุลระหว่าง SGA และ PGA อัตโนมัติ ส่วน ASMM (SGA_TARGET + PGA_AGGREGATE_TARGET) แยกคุม SGA กับ PGA และนิยมใช้บน Linux ที่มี RAM สูงร่วมกับ HugePages",
    wrongWhy: [
      "ถูกต้อง — AMM คุม SGA+PGA รวมกัน, ASMM แยกคุม SGA และ PGA",
      "ASMM ยังใช้ SGA ตามปกติ",
      "ฐานข้อมูลทุกตัวต้องใช้ RAM",
      "ทั้ง AMM และ ASMM ปรับขนาดพูลภายใน SGA ให้อัตโนมัติ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/managing-memory.html" },

  { id: "DB-092", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "ตัวเลือกการจัดเก็บ (Storage Type) หลักใน DBCA มีอะไรบ้าง?",
    options: [
      "File System และ Oracle ASM (Automatic Storage Management)",
      "Google Drive และ Dropbox",
      "RAM Disk และ Tape Drive",
      "Registry และ Cookie"
    ],
    answer: [0],
    explanation: "DBCA รองรับการจัดเก็บไฟล์ฐานข้อมูลบน File System (OS หรือ Network File System) หรือบน Oracle ASM Disk Groups",
    wrongWhy: [
      "ถูกต้อง — File System และ Oracle ASM",
      "ไม่ใช่สตอเรจฐานข้อมูลใน DBCA",
      "ไม่ใช้ Tape Drive เก็บ Datafiles ออนไลน์",
      "ไม่ใช่สตอเรจของ Oracle DB"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-093", domain: "4", objective: "4.2", type: "multi", difficulty: "scenario",
    question: "หลัง DBCA สร้างฐานข้อมูลเสร็จสิ้น ควรตรวจสอบรายการใดบ้างเพื่อยืนยันว่าระบบพร้อมใช้งาน? (เลือก 3 ข้อ)",
    options: [
      "ตรวจสอบสถานะ Instance ว่าเปิดถึงขั้น OPEN (SELECT status FROM v$instance;)",
      "ตรวจสอบสถานะ PDB ว่าอยู่ในโหมด READ WRITE (SHOW PDBS)",
      "ตรวจสอบว่า Listener ลงทะเบียน Service ของฐานข้อมูลแล้ว (lsnrctl status)",
      "ลบไฟล์ SPFILE ทิ้งเพื่อประหยัดพื้นที่"
    ],
    answer: [0, 1, 2],
    explanation: "Post-Creation Checks มาตรฐานคือตรวจสถานะ Instance (OPEN), ตรวจ PDB (READ WRITE) และตรวจการเชื่อมต่อผ่าน Listener",
    wrongWhy: [
      "ถูกต้อง — ยืนยันว่า Instance เปิดสมบูรณ์",
      "ถูกต้อง — ยืนยันว่า PDB พร้อมใช้งาน",
      "ถูกต้อง — ยืนยันว่า Client เชื่อมต่อผ่านเครือข่ายได้",
      "ผิด — ห้ามลบ SPFILE ทิ้ง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  { id: "DB-094", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "ในระบบปฏิบัติการ Linux คำสั่งใดใช้ตั้งค่า Environment Variables (ORACLE_SID, ORACLE_HOME, PATH) ให้ตรงกับฐานข้อมูลที่เพิ่งสร้างจาก DBCA?",
    options: [
      ". oraenv",
      "lsnrctl env",
      "dbca --set-env",
      "sqlplus / env"
    ],
    answer: [0],
    explanation: "สคริปต์ oraenv (รันด้วย . oraenv เพื่อตั้งค่าใน Shell ปัจจุบัน) จะอ่านข้อมูลจาก /etc/oratab เพื่อกำหนด ORACLE_HOME และ ORACLE_SID ให้ถูกต้อง",
    wrongWhy: [
      "ถูกต้อง — . oraenv",
      "lsnrctl ไม่มีคำสั่ง env",
      "dbca ไม่มี flag --set-env",
      "sqlplus ไม่มีคำสั่งนี้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/ladbi/setting-the-oracle-user-environment-variables.html" },

  { id: "DB-095", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "หากเลือกใช้ Linux HugePages สำหรับฐานข้อมูลที่มี SGA ขนาดใหญ่ (> 4 GB) ใน DBCA ควรเลือกโหมดจัดการหน่วยความจำใด?",
    options: [
      "ASMM (Automatic Shared Memory Management)",
      "AMM (Automatic Memory Management)",
      "ปิด SGA ทั้งหมด",
      "Manual Memory 0 MB"
    ],
    answer: [0],
    explanation: "บน Linux การใช้ HugePages ไม่รองรับกับ AMM (MEMORY_TARGET) จึงต้องใช้ ASMM (SGA_TARGET + PGA_AGGREGATE_TARGET) แทน",
    wrongWhy: [
      "ถูกต้อง — ASMM ทำงานร่วมกับ Linux HugePages ได้",
      "AMM ไม่รองรับ Linux HugePages",
      "ไม่สามารถปิด SGA ได้",
      "SGA 0 MB ไม่สามารถเปิด Instance ได้"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/ladbi/configuring-hugepages-for-oracle-linux.html" },

  { id: "DB-096", domain: "4", objective: "4.2", type: "multi", difficulty: "understand",
    question: "ตัวเลือกใดบ้างที่สามารถเปิดใช้งานและกำหนดค่าได้โดยตรงระหว่างขั้นตอนการสร้างฐานข้อมูลใน DBCA? (เลือก 2 ข้อ)",
    options: [
      "กำหนดตำแหน่งและขนาดของ Fast Recovery Area (FRA) พร้อมเปิดโหมด Archiving",
      "ติดตั้ง Sample Schemas (เช่น HR) สำหรับการเรียนรู้และทดสอบ",
      "เขียนโค้ด Frontend JavaScript ของแอปพลิเคชัน",
      "ติดตั้งโปรแกรม Adobe Photoshop"
    ],
    answer: [0, 1],
    explanation: "DBCA มีหน้า Recovery Options สำหรับตั้งค่า FRA/Archiving และหน้า Database Options สำหรับเลือกติดตั้ง Sample Schemas",
    wrongWhy: [
      "ถูกต้อง — ตั้งค่า FRA และ Archiving ได้ใน DBCA",
      "ถูกต้อง — เลือกติดตั้ง Sample Schemas ได้",
      "ผิด — DBCA ไม่ได้พัฒนาแอปพลิเคชัน",
      "ผิด — ไม่เกี่ยวกับซอฟต์แวร์ภายนอก"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/creating-and-configuring-an-oracle-database.html" },

  /* ================= DOMAIN 5 — Starting Up & Shutting Down a Database Instance (24: 5.1=8, 5.2=8, 5.3=8) ================= */

  { id: "DB-097", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "ลำดับสถานะการ Startup ฐานข้อมูล Oracle ที่ถูกต้องตั้งแต่เริ่มต้นจนพร้อมใช้งานคือข้อใด?",
    options: [
      "SHUTDOWN -> NOMOUNT -> MOUNT -> OPEN",
      "SHUTDOWN -> MOUNT -> NOMOUNT -> OPEN",
      "SHUTDOWN -> OPEN -> MOUNT -> NOMOUNT",
      "NOMOUNT -> SHUTDOWN -> OPEN -> MOUNT"
    ],
    answer: [0],
    explanation: "การ Startup ไล่จาก: 1) NOMOUNT (อ่าน SPFILE/PFILE, จอง SGA, เปิด Processes) -> 2) MOUNT (เปิด Control Files) -> 3) OPEN (เปิด Datafiles และ Online Redo Logs)",
    wrongWhy: [
      "ถูกต้อง — ลำดับมาตรฐาน NOMOUNT -> MOUNT -> OPEN",
      "ไม่สามารถ MOUNT ก่อน NOMOUNT ได้เพราะยังไม่ได้อ่านพารามิเตอร์",
      "ไม่สามารถ OPEN ก่อน MOUNT ได้",
      "ลำดับไม่ถูกต้อง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-098", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "ในขั้นตอน STARTUP NOMOUNT ระบบ Oracle ดำเนินการใดบ้าง?",
    options: [
      "อ่าน SPFILE หรือ PFILE, จัดสรรหน่วยความจำ SGA และเปิด Background Processes (ยังไม่เปิด Control File)",
      "เปิด Datafiles และ Online Redo Logs ทั้งหมด",
      "เปิดให้ผู้ใช้ทั่วไปเข้า Query ตาราง HR.EMPLOYEES",
      "อ่านข้อมูลจาก Control File เพื่อตรวจสอบตำแหน่ง Datafiles"
    ],
    answer: [0],
    explanation: "ขั้น NOMOUNT เป็นการเริ่มเฉพาะ Oracle Instance เท่านั้น โดยอ่าน Initialization Parameter File เพื่อจอง SGA และสตาร์ท Background Processes",
    wrongWhy: [
      "ถูกต้อง — ขั้น NOMOUNT เริ่มเฉพาะ Instance",
      "Datafiles และ Redo Logs เปิดในขั้น OPEN",
      "ผู้ใช้ทั่วไปเข้าใช้งานได้ในขั้น OPEN",
      "การเปิด Control File เกิดขึ้นในขั้น MOUNT"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-099", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "งานใดต่อไปนี้ที่จำเป็นต้องทำในขณะที่ฐานข้อมูลอยู่ในสถานะ MOUNT (ยังไม่ OPEN)?",
    options: [
      "เปิดหรือปิดโหมด ARCHIVELOG (ALTER DATABASE ARCHIVELOG;) หรือย้ายตำแหน่ง Datafiles",
      "รันคำสั่ง INSERT INTO hr.employees",
      "สร้าง User ใหม่ใน PDB",
      "ดูข้อมูลยอดขายจากตารางของแอปพลิเคชัน"
    ],
    answer: [0],
    explanation: "การเปลี่ยนโหมด ARCHIVELOG, การเปลี่ยนชื่อ/ย้าย Datafiles และการกู้คืน Control File/Datafiles ต้องทำในสถานะ MOUNT เพื่อไม่ให้ผู้ใช้แก้ไขข้อมูลใน Datafiles",
    wrongWhy: [
      "ถูกต้อง — งานบำรุงรักษาระดับโครงสร้างไฟล์ทำในขั้น MOUNT",
      "INSERT ข้อมูลต้องทำในขั้น OPEN",
      "สร้าง User ใน PDB ต้องทำเมื่อ CDB/PDB เปิดใช้งาน",
      "ดูข้อมูลในตารางผู้ใช้ต้องทำในขั้น OPEN"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-100", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "หาก DBA สั่ง STARTUP NOMOUNT ไปแล้ว และต้องการเลื่อนสถานะไปยัง MOUNT โดยไม่ต้องปิด Instance ควรใช้คำสั่งใด?",
    options: [
      "ALTER DATABASE MOUNT;",
      "STARTUP MOUNT FORCE;",
      "ALTER INSTANCE MOUNT;",
      "SET DATABASE MOUNT;"
    ],
    answer: [0],
    explanation: "เมื่อ Instance อยู่ที่ NOMOUNT แล้ว ใช้คำสั่ง ALTER DATABASE MOUNT; เพื่อเปิด Control Files และตามด้วย ALTER DATABASE OPEN; เพื่อเปิดฐานข้อมูล",
    wrongWhy: [
      "ถูกต้อง — ALTER DATABASE MOUNT;",
      "คำสั่ง STARTUP ใช้เมื่อ Instance ยังปิดอยู่",
      "ไม่มีคำสั่ง ALTER INSTANCE MOUNT",
      "ไม่มีคำสั่ง SET DATABASE MOUNT"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-101", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "เมื่อสั่ง STARTUP ฐานข้อมูล CDB ตามปกติ สถานะเริ่มต้นของ Pluggable Databases (PDBs) ภายในจะเป็นอย่างไร (หากไม่ได้ตั้งค่า SAVE STATE ไว้)?",
    options: [
      "PDBs จะอยู่ในสถานะ MOUNTED (ต้องสั่ง ALTER PLUGGABLE DATABASE ... OPEN จึงจะเข้าใช้งานได้)",
      "PDBs ทั้งหมดจะถูกลบทิ้งอัตโนมัติ",
      "PDBs จะอยู่ในสถานะ NOMOUNT",
      "PDBs จะเปิด READ WRITE เสมอแม้ไม่เคย Save State"
    ],
    answer: [0],
    explanation: "โดยค่าเริ่มต้นเมื่อเปิด CDB แล้ว PDBs ทั้งหมดจะอยู่ที่สถานะ MOUNTED จนกว่าจะสั่ง ALTER PLUGGABLE DATABASE ALL OPEN; (และสามารถสั่ง SAVE STATE เพื่อให้จำสถานะเปิดไว้ในครั้งถัดไป)",
    wrongWhy: [
      "ถูกต้อง — ค่าเริ่มต้นของ PDB คือ MOUNTED",
      "PDB ไม่ถูกลบ",
      "PDB ไม่มีสถานะ NOMOUNT (Instance อยู่ที่ระดับ CDB)",
      "ต้องใช้ SAVE STATE หากต้องการให้เปิดอัตโนมัติ"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/multi/administering-pdbs-with-sql-plus.html" },

  { id: "DB-102", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "คำสั่ง STARTUP RESTRICT มีไว้เพื่อวัตถุประสงค์ใด?",
    options: [
      "เปิดฐานข้อมูลให้เชื่อมต่อได้เฉพาะผู้ที่มีสิทธิ์ RESTRICTED SESSION (เช่น DBA) สำหรับงานบำรุงรักษา",
      "เปิดฐานข้อมูลโดยปิดการใช้งาน SGA",
      "ลบผู้ใช้ทั้งหมดออกจากระบบ",
      "เปิดฐานข้อมูลในโหมด NOARCHIVELOG อัตโนมัติ"
    ],
    answer: [0],
    explanation: "STARTUP RESTRICT ช่วยให้ DBA เข้ามาบำรุงรักษาฐานข้อมูลในสถานะ OPEN โดยป้องกันไม่ให้ผู้ใช้ทั่วไปเชื่อมต่อเข้ามาแทรกแซง",
    wrongWhy: [
      "ถูกต้อง — จำกัดเฉพาะผู้มีสิทธิ์ RESTRICTED SESSION",
      "SGA ยังทำงานปกติ",
      "ไม่ลบผู้ใช้",
      "ไม่เปลี่ยนโหมด Archivelog"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-103", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "ระหว่างสั่ง STARTUP ระบบแจ้ง Error ว่าไม่พบไฟล์ Control File ที่ระบุใน CONTROL_FILES Instance จะหยุดค้างอยู่ที่สถานะใด?",
    options: [
      "NOMOUNT",
      "MOUNT",
      "OPEN",
      "READ WRITE"
    ],
    answer: [0],
    explanation: "เพราะในขั้น NOMOUNT ยังไม่ได้เปิด Control File แต่เมื่อพยายามเข้าสู่ขั้น MOUNT แล้วไม่พบ Control File กระบวนการจึงล้มเหลวและค้างอยู่ที่สถานะ NOMOUNT",
    wrongWhy: [
      "ถูกต้อง — ผ่าน NOMOUNT แล้วแต่เข้า MOUNT ไม่ได้",
      "MOUNT สำเร็จก็ต่อเมื่อเปิด Control File ได้ครบ",
      "ยังไม่ถึงขั้น OPEN",
      "ยังไม่ถึงขั้น READ WRITE"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-104", domain: "5", objective: "5.1", type: "multi", difficulty: "understand",
    question: "ข้อใดถูกต้องเกี่ยวกับการทำงานในขั้นตอน STARTUP OPEN? (เลือก 2 ข้อ)",
    options: [
      "ระบบเปิด Datafiles และ Online Redo Log Files ทั้งหมด",
      "ระบบตรวจสอบความสอดคล้องของไฟล์และทำ Instance Recovery อัตโนมัติหากครั้งก่อนปิดไม่สะอาด",
      "ระบบเพิ่งเริ่มอ่าน SPFILE เป็นครั้งแรกในขั้นตอนนี้",
      "ผู้ใช้ทั่วไปยังไม่สามารถเชื่อมต่อได้จนกว่าจะสั่ง ALTER DATABASE MOUNT"
    ],
    answer: [0, 1],
    explanation: "ในขั้น OPEN ระบบจะเปิด Datafiles และ Online Redo Logs ตรวจสอบ SCN และทำ Instance Recovery (ถ้ามี) ก่อนเปิดรับผู้ใช้ทั่วไป",
    wrongWhy: [
      "ถูกต้อง — เปิด Datafiles และ Redo Logs",
      "ถูกต้อง — ตรวจความสอดคล้องและกู้คืนอัตโนมัติ",
      "ผิด — SPFILE อ่านตั้งแต่ขั้น NOMOUNT",
      "ผิด — MOUNT มาก่อน OPEN"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-105", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "หากพิมพ์คำสั่ง SHUTDOWN; ใน SQL*Plus โดยไม่ระบุโหมดต่อท้าย ระบบจะใช้โหมดใดเป็นค่าเริ่มต้น?",
    options: [
      "NORMAL",
      "IMMEDIATE",
      "TRANSACTIONAL",
      "ABORT"
    ],
    answer: [0],
    explanation: "ค่าเริ่มต้นของคำสั่ง SHUTDOWN คือ SHUTDOWN NORMAL ซึ่งจะรอให้ผู้ใช้ทั้งหมด Disconnect ออกไปเอง",
    wrongWhy: [
      "ถูกต้อง — NORMAL เป็นค่าเริ่มต้น",
      "IMMEDIATE ต้องพิมพ์ระบุคำว่า SHUTDOWN IMMEDIATE",
      "TRANSACTIONAL ต้องระบุชัดเจน",
      "ABORT ต้องระบุชัดเจน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-106", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "โหมดการปิดฐานข้อมูลใดที่เป็นที่นิยมใช้มากที่สุดในงานดูแลระบบทั่วไป เพราะปิดได้เร็ว ตัด Session ทันที Rollback ธุรกรรมค้าง และปิดไฟล์อย่างสะอาด?",
    options: [
      "SHUTDOWN IMMEDIATE",
      "SHUTDOWN NORMAL",
      "SHUTDOWN ABORT",
      "SHUTDOWN TRANSACTIONAL"
    ],
    answer: [0],
    explanation: "SHUTDOWN IMMEDIATE ไม่รอผู้ใช้ Logout แต่ Rollback ธุรกรรมที่ยังไม่ Commit ทำ Checkpoint และปิดไฟล์อย่างสอดคล้อง ทำให้เปิดใหม่ได้เร็วโดยไม่ต้องทำ Instance Recovery",
    wrongWhy: [
      "ถูกต้อง — เร็วและสะอาด (Consistent Shutdown)",
      "NORMAL อาจรอนานไม่มีกำหนดหากผู้ใช้ลืมปิดโปรแกรม",
      "ABORT ปิดไม่สะอาด ต้องทำ Instance Recovery ตอนเปิดใหม่",
      "TRANSACTIONAL ต้องรอให้ Transaction ที่ค้างอยู่จบเองก่อน"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-107", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "โหมดการปิดฐานข้อมูลใดที่อนุญาตให้ Transaction ที่กำลังทำงานอยู่ Commit หรือ Rollback ให้เสร็จก่อน แต่ไม่อนุญาตให้เริ่ม Transaction ใหม่แล้วจึงตัด Session และปิดฐานข้อมูล?",
    options: [
      "SHUTDOWN TRANSACTIONAL",
      "SHUTDOWN IMMEDIATE",
      "SHUTDOWN ABORT",
      "SHUTDOWN NORMAL"
    ],
    answer: [0],
    explanation: "SHUTDOWN TRANSACTIONAL รอเฉพาะ Active Transactions ให้จบงานแล้วจึงตัด Session ปิดฐานข้อมูลอย่างสะอาด",
    wrongWhy: [
      "ถูกต้อง — รอเฉพาะ Transaction ปัจจุบันจบ",
      "IMMEDIATE ตัด Session และ Rollback ทันทีโดยไม่รอ",
      "ABORT หยุด Instance ทันทีโดยไม่รอและไม่ Rollback",
      "NORMAL รอจนกว่าผู้ใช้จะ Logout เองแม้ไม่มี Transaction ค้าง"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-108", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "ฐานข้อมูลค้างไม่ตอบสนองต่อ SHUTDOWN IMMEDIATE และ DBA จำเป็นต้องสั่ง SHUTDOWN ABORT จะเกิดผลกระทบใดในครั้งถัดไปที่สั่ง STARTUP?",
    options: [
      "SMON จะต้องทำ Instance Recovery โดยอัตโนมัติในขั้นตอน STARTUP OPEN",
      "ฐานข้อมูลจะถูกลบข้อมูลทั้งหมดทิ้ง",
      "ไม่เกิดผลกระทบใดๆ และไม่ต้องทำ Instance Recovery",
      "ต้องติดตั้งซอฟต์แวร์ Oracle ใหม่ทั้งหมด"
    ],
    answer: [0],
    explanation: "SHUTDOWN ABORT ไม่ทำ Checkpoint และไม่เขียน Dirty Buffers ลงดิสก์ ดังนั้นตอนเปิดใหม่ SMON จึงต้องทำ Instance Recovery (Roll Forward + Rollback) ให้ฐานข้อมูลกลับมาสอดคล้อง",
    wrongWhy: [
      "ถูกต้อง — ต้องทำ Instance Recovery ตอนเปิดใหม่",
      "ข้อมูลที่ Commit แล้วไม่หายเพราะอยู่ใน Redo Log",
      "ABORT เป็น Unclean Shutdown จึงต้อง Recovery เสมอ",
      "ไม่ต้องติดตั้งซอฟต์แวร์ใหม่"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-109", domain: "5", objective: "5.2", type: "multi", difficulty: "recall",
    question: "โหมด SHUTDOWN ใดบ้างที่ทำ Checkpoint และปิดไฟล์อย่างสอดคล้อง (Consistent Shutdown) โดยไม่ต้องทำ Instance Recovery ในการเปิดครั้งถัดไป? (เลือก 3 ข้อ)",
    options: [
      "SHUTDOWN NORMAL",
      "SHUTDOWN TRANSACTIONAL",
      "SHUTDOWN IMMEDIATE",
      "SHUTDOWN ABORT"
    ],
    answer: [0, 1, 2],
    explanation: "ทั้ง NORMAL, TRANSACTIONAL และ IMMEDIATE ล้วนทำ Checkpoint และปิดไฟล์อย่างสะอาด มีเพียง ABORT เท่านั้นที่ไม่สะอาด",
    wrongWhy: [
      "ถูกต้อง — Clean Shutdown",
      "ถูกต้อง — Clean Shutdown",
      "ถูกต้อง — Clean Shutdown",
      "ผิด — ABORT เป็น Unclean Shutdown"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-110", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "DBA สั่ง SHUTDOWN ABORT เพื่อหยุดฐานข้อมูลที่ค้าง และต้องการคัดลอกไฟล์ Datafiles/Control Files เพื่อทำ Cold Backup ทันที ขั้นตอนที่ถูกต้องก่อนคัดลอกไฟล์คืออะไร?",
    options: [
      "สั่ง STARTUP แล้วตามด้วย SHUTDOWN IMMEDIATE ก่อน เพื่อให้เกิด Instance Recovery และปิดฐานข้อมูลแบบ Consistent",
      "คัดลอกไฟล์ได้เลยทันทีหลัง SHUTDOWN ABORT",
      "ลบ Online Redo Logs ทิ้งก่อนคัดลอก",
      "เปลี่ยนชื่อ Control File เป็น .bak"
    ],
    answer: [0],
    explanation: "ไฟล์ที่ได้หลัง SHUTDOWN ABORT ยังไม่สอดคล้อง (Inconsistent) หากนำไป Backup อาจใช้กู้คืนไม่ได้ จึงต้อง STARTUP เพื่อ Recovery แล้ว SHUTDOWN IMMEDIATE ก่อนทำ Cold Backup",
    wrongWhy: [
      "ถูกต้อง — ต้องทำให้ Consistent ก่อน Cold Backup",
      "Cold Backup จากสถานะหลัง ABORT จะไม่ Consistent",
      "ห้ามลบ Online Redo Logs",
      "การเปลี่ยนชื่อ Control File ไม่ทำให้ข้อมูล Consistent"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-111", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "คำสั่ง STARTUP FORCE เทียบเท่ากับการทำงานของคำสั่งคู่ใด?",
    options: [
      "SHUTDOWN ABORT ตามด้วย STARTUP",
      "SHUTDOWN NORMAL ตามด้วย STARTUP",
      "SHUTDOWN IMMEDIATE ตามด้วย ALTER DATABASE MOUNT",
      "ALTER SYSTEM CHECKPOINT ตามด้วย EXIT"
    ],
    answer: [0],
    explanation: "STARTUP FORCE จะบังคับหยุด Instance แบบ ABORT แล้วสตาร์ทใหม่ทันที ใช้ในกรณีฉุกเฉินเท่านั้น",
    wrongWhy: [
      "ถูกต้อง — ABORT + STARTUP",
      "ไม่ใช่ NORMAL",
      "ไม่ใช่ IMMEDIATE + MOUNT",
      "ไม่ใช่ CHECKPOINT"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-112", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "เมื่อสั่ง SHUTDOWN NORMAL ขณะที่มี User Session 1 คนเปิด SQL*Plus ทิ้งไว้โดยไม่ได้ทำ Transaction ใดๆ ฐานข้อมูลจะเป็นอย่างไร?",
    options: [
      "ฐานข้อมูลจะค้างรออยู่อย่างนั้นจนกว่า User คนนั้นจะ Logout (Disconnect) ออกไปเอง",
      "ฐานข้อมูลจะตัด Session นั้นภายใน 5 วินาที",
      "ฐานข้อมูลจะเปลี่ยนเป็น SHUTDOWN ABORT อัตโนมัติ",
      "ฐานข้อมูลจะลบ User นั้นทิ้ง"
    ],
    answer: [0],
    explanation: "SHUTDOWN NORMAL รอให้ทุก User Session ปิดการเชื่อมต่อเอง แม้จะไม่ได้ทำ Transaction อยู่ก็ตาม",
    wrongWhy: [
      "ถูกต้อง — รอจนกว่าทุก Session จะ Disconnect เอง",
      "ไม่มี Timeout 5 วินาทีในโหมด NORMAL",
      "ไม่เปลี่ยนเป็น ABORT เอง",
      "ไม่ลบ User"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/starting-up-and-shutting-down.html" },

  { id: "DB-113", domain: "5", objective: "5.3", type: "single", difficulty: "recall",
    question: "ไฟล์บันทึกเหตุการณ์หลักตามลำดับเวลาของ Oracle Instance (เช่น Startup, Shutdown, Log Switch, ข้อผิดพลาด ORA-) คือไฟล์ใด?",
    options: [
      "Alert Log",
      "tnsnames.ora",
      "Password File",
      "init.ora"
    ],
    answer: [0],
    explanation: "Alert Log เป็นไฟล์แรกที่ DBA ควรตรวจสอบเมื่อเกิดปัญหาฐานข้อมูล โดยเก็บประวัติเหตุการณ์สำคัญของ Instance ไว้ทั้งหมด",
    wrongWhy: [
      "ถูกต้อง — Alert Log เก็บเหตุการณ์และ Error สำคัญ",
      "tnsnames.ora เป็นไฟล์เครือข่าย",
      "Password File เก็บข้อมูลยืนยันตัวตน",
      "init.ora เก็บพารามิเตอร์เริ่มต้น"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/monitoring-the-database.html" },

  { id: "DB-114", domain: "5", objective: "5.3", type: "single", difficulty: "recall",
    question: "โครงสร้างไดเรกทอรีแบบรวมศูนย์สำหรับเก็บ Alert Log, Trace Files และ Incident Dumps ของ Oracle Database เรียกว่าอะไร?",
    options: [
      "ADR (Automatic Diagnostic Repository)",
      "FRA (Fast Recovery Area)",
      "SGA (System Global Area)",
      "OMF (Oracle Managed Files)"
    ],
    answer: [0],
    explanation: "ADR (กำหนดตำแหน่งรากด้วยพารามิเตอร์ DIAGNOSTIC_DEST) เป็นคลังรวมข้อมูลวินิจฉัยปัญหาของ Oracle Database และจัดการผ่านเครื่องมือ ADRCI",
    wrongWhy: [
      "ถูกต้อง — ADR เก็บข้อมูลวินิจฉัยและ Logs",
      "FRA เก็บ Backup และ Archived Logs",
      "SGA เป็นหน่วยความจำใน RAM",
      "OMF เป็นระบบตั้งชื่อไฟล์ฐานข้อมูล"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/managing-diagnostic-data.html" },

  { id: "DB-115", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "กระบวนการ Instance Recovery ที่ดำเนินการโดย SMON ประกอบด้วย 2 ขั้นตอนหลักตามลำดับใด?",
    options: [
      "1) Cache Recovery (Roll Forward จาก Online Redo Logs) -> 2) Transaction Recovery (Rollback ธุรกรรมที่ยังไม่ Commit ด้วย Undo)",
      "1) ลบข้อมูลเก่าทั้งหมด -> 2) อ่านจาก Tape Backup",
      "1) Transaction Recovery -> 2) ปิด Listener",
      "1) ฟอร์แมต Datafiles -> 2) รัน DBCA ใหม่"
    ],
    answer: [0],
    explanation: "ขั้นแรก Cache Recovery นำการเปลี่ยนแปลงทั้งหมดจาก Online Redo Log กลับมา (Roll Forward) จากนั้นเปิด DB และขั้นสอง Transaction Recovery ใช้ Undo ย้อนกลับเฉพาะรายการที่ยังไม่ Commit",
    wrongWhy: [
      "ถูกต้อง — Roll Forward ก่อน แล้ว Rollback",
      "Instance Recovery ไม่ต้องใช้ Backup ภายนอก",
      "Roll Forward ต้องมาก่อนเพื่อสร้าง Undo ที่จำเป็น",
      "ไม่ฟอร์แมต Datafiles"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/backup-and-recovery.html" },

  { id: "DB-116", domain: "5", objective: "5.3", type: "single", difficulty: "recall",
    question: "เครื่องมือบรรทัดคำสั่งใดใช้ดู Alert Log, ค้นหา Incidents และสร้าง Diagnostic Package ภายใน ADR?",
    options: [
      "ADRCI (Automatic Diagnostic Repository Command Interpreter)",
      "DBCA",
      "LSNRCTL",
      "NETCA"
    ],
    answer: [0],
    explanation: "ADRCI เป็นยูทิลิตี้ CLI สำหรับเรียกดู Alert Log (SHOW ALERT), ตรวจสอบ Incidents และแพ็กไฟล์ส่ง Oracle Support",
    wrongWhy: [
      "ถูกต้อง — ADRCI จัดการข้อมูลใน ADR",
      "DBCA ใช้สร้างฐานข้อมูล",
      "LSNRCTL ใช้คุม Listener",
      "NETCA ใช้ตั้งค่าเครือข่าย"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/sutil/oracle-adr-command-interpreter-adrci.html" },

  { id: "DB-117", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "Trace Files แตกต่างจาก Alert Log อย่างไร?",
    options: [
      "Alert Log เก็บเหตุการณ์ภาพรวมของทั้ง Instance ส่วน Trace Files เก็บรายละเอียดเชิงลึกเฉพาะโปรเซสหนึ่งๆ เมื่อเกิด Error หรือเปิด Trace",
      "Trace Files เก็บเฉพาะรายชื่อผู้ใช้งานที่ Login สำเร็จ",
      "Alert Log เป็นไฟล์ไบนารีที่อ่านไม่ได้เลย",
      "Trace Files อยู่ภายใน Shared Pool ของ SGA"
    ],
    answer: [0],
    explanation: "Alert Log มี 1 ชุดต่อ Instance เพื่อบอกภาพรวม ส่วน Trace Files สร้างขึ้นเฉพาะโปรเซส (Server หรือ Background Process) เพื่อดีบักปัญหาเฉพาะจุด",
    wrongWhy: [
      "ถูกต้อง — ภาพรวมทั้ง Instance vs เจาะจงรายโปรเซส",
      "Trace Files เก็บข้อมูลดีบักและ Error stack",
      "Alert Log อ่านเป็นข้อความได้ (ทั้ง log.xml และ alert_<SID>.log)",
      "Trace Files เป็นไฟล์บนดิสก์ใน ADR"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/admin/managing-diagnostic-data.html" },

  { id: "DB-118", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "พารามิเตอร์ใดที่ระบุตำแหน่งราก (Root Directory) ของ Automatic Diagnostic Repository (ADR)?",
    options: [
      "DIAGNOSTIC_DEST",
      "CONTROL_FILES",
      "DB_RECOVERY_FILE_DEST",
      "SGA_TARGET"
    ],
    answer: [0],
    explanation: "DIAGNOSTIC_DEST กำหนดตำแหน่ง ADR Base ซึ่งภายในจะจัดเก็บไดเรกทอรี alert, trace, incident และ cdump",
    wrongWhy: [
      "ถูกต้อง — DIAGNOSTIC_DEST",
      "CONTROL_FILES ระบุตำแหน่ง Control Files",
      "DB_RECOVERY_FILE_DEST ระบุตำแหน่ง FRA",
      "SGA_TARGET กำหนดขนาด SGA"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/refrn/DIAGNOSTIC_DEST.html" },

  { id: "DB-119", domain: "5", objective: "5.3", type: "single", difficulty: "scenario",
    question: "เซิร์ฟเวอร์ไฟดับกะทันหันขณะที่กำลังมีการแก้ไขข้อมูล 1 ล้านแถว (ยังไม่ Commit) และมีบางรายการที่ Commit ไปแล้ว เมื่อเปิดเครื่องและสั่ง STARTUP ฐานข้อมูลจะกู้คืนอย่างไร?",
    options: [
      "SMON จะทำ Cache Recovery เพื่อนำข้อมูลที่ Commit แล้วกลับมา และทำ Transaction Recovery เพื่อ Rollback รายการ 1 ล้านแถวที่ยังไม่ Commit",
      "ข้อมูลทั้งที่ Commit แล้วและยังไม่ Commit จะหายทั้งหมด",
      "รายการที่ยังไม่ Commit 1 ล้านแถวจะถูกบันทึกถาวรลงฐานข้อมูล",
      "ฐานข้อมูลไม่สามารถเปิดได้อีกเลยแม้มี Online Redo Logs ครบ"
    ],
    answer: [0],
    explanation: "ด้วย Instance Recovery (Roll Forward จาก Online Redo Log + Rollback ด้วย Undo) Oracle รับประกันว่าข้อมูลที่ Commit แล้วจะอยู่ครบ และข้อมูลที่ยังไม่ Commit จะถูกย้อนกลับทั้งหมด",
    wrongWhy: [
      "ถูกต้อง — รักษา ACID (Durability & Atomicity)",
      "ข้อมูลที่ Commit แล้วปลอดภัยใน Online Redo Log",
      "รายการที่ยังไม่ Commit จะถูก Rollback ไม่บันทึกถาวร",
      "เปิดได้อัตโนมัติโดย SMON"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/backup-and-recovery.html" },

  { id: "DB-120", domain: "5", objective: "5.3", type: "multi", difficulty: "understand",
    question: "ข้อใดถูกต้องเกี่ยวกับการทำงานของ Instance Recovery และการลดเวลา Recovery? (เลือก 2 ข้อ)",
    options: [
      "พารามิเตอร์ FAST_START_MTTR_TARGET ช่วยควบคุมเวลาเป้าหมายในการทำ Instance Recovery",
      "หลังจาก Cache Recovery เสร็จ ฐานข้อมูลสามารถเปิด OPEN ให้ผู้ใช้เชื่อมต่อได้ทันทีโดยไม่ต้องรอ Transaction Recovery เสร็จทั้งหมด (Fast-Start On-Demand Rollback)",
      "Instance Recovery จำเป็นต้องใช้ไฟล์ RMAN Backup จากเทปทุกครั้ง",
      "LGWR เป็นผู้ทำ Transaction Recovery หลังจากปิดฐานข้อมูลแล้ว"
    ],
    answer: [0, 1],
    explanation: "FAST_START_MTTR_TARGET ช่วยให้ CKPT/DBWn เขียน Dirty Buffers สม่ำเสมอเพื่อลดจำนวน Redo ที่ต้องอ่านตอนกู้คืน และ Oracle ใช้ Fast-Start On-Demand Rollback เพื่อให้เปิด DB ได้เร็ว",
    wrongWhy: [
      "ถูกต้อง — คุม MTTR ของ Instance Recovery",
      "ถูกต้อง — เปิดรับการเชื่อมต่อก่อน แล้ว Rollback แบบ On-Demand",
      "ผิด — Instance Recovery ใช้เพียง Online Redo Logs บนดิสก์",
      "ผิด — SMON และ Server Processes เป็นผู้ทำ Recovery ขณะเปิด DB"
    ],
    refLink: "https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/backup-and-recovery.html" }
];
