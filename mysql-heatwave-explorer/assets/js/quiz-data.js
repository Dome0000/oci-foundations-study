/* MySQL HeatWave Explorer (HEATWAVE-EXPLORER) — Quiz bank (120 ข้อ เขียนขึ้นใหม่ทั้งหมดเพื่อการเรียนรู้)
   โครงสร้าง: {id, domain, objective, type, difficulty, question, options, answer, explanation, wrongWhy, refLink}
   สัดส่วน: D1=24, D2=24, D3=24, D4=24, D5=24 (รวม 120 ข้อ; single=102, multi=18) */
window.QUIZ_DATA = [

  /* ================= DOMAIN 1 — MySQL HeatWave Database Service Overview (24: 1.1=12, 1.2=12) ================= */

  { id: "HW-001", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "จุดเด่นเชิงสถาปัตยกรรมหลักของบริการ MySQL HeatWave ที่แตกต่างจากระบบแยก OLTP และ OLAP แบบดั้งเดิมคือข้อใด?",
    options: [
      "รวม OLTP, Real-Time Analytics (OLAP), Lakehouse, AutoML และ GenAI ไว้ในบริการเดียวโดยไม่ต้องทำ ETL แยกฐานข้อมูล",
      "แยกฐานข้อมูล MySQL สำหรับเขียนข้อมูลและต้องตั้งค่า ETL Batch กลางคืนไปยังคลังข้อมูลภายนอกเสมอ",
      "รองรับเฉพาะงาน Data Warehouse แบบ Batch เท่านั้น ไม่เหมาะกับงานธุรกรรม (OLTP)",
      "ทำงานได้เฉพาะบนเครื่อง On-Premises ที่ติดตั้ง Oracle Linux ด้วยตนเองเท่านั้น"
    ],
    answer: [0],
    explanation: "MySQL HeatWave เป็นบริการฐานข้อมูลคลาวด์แบบ Fully Managed ที่รวมความสามารถด้าน OLTP, OLAP (Analytics), Lakehouse, AutoML และ GenAI ไว้ในระบบเดียว ช่วยตัดขั้นตอนการทำ ETL ไปยังฐานข้อมูลวิเคราะห์ภายนอก",
    wrongWhy: [
      "ถูกต้อง — จุดขายหลักของ MySQL HeatWave คือ Zero-ETL Unified Service",
      "ผิด เพราะ MySQL HeatWave ตัดความจำเป็นในการทำ ETL ข้ามระบบแบบเดิม",
      "ผิด เพราะ InnoDB ใน MySQL DB System รองรับงาน OLTP เต็มรูปแบบควบคู่กับ HeatWave Cluster",
      "ผิด เพราะ MySQL HeatWave เป็นบริการคลาวด์บน OCI, AWS และ Azure"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-002", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "เหตุใดการใช้ MySQL HeatWave จึงช่วยลดค่าใช้จ่ายด้านการพัฒนาและลดความเสี่ยงด้านความปลอดภัยเมื่อเทียบกับการต่อท่อ ETL ไปยัง Data Warehouse แยก?",
    options: [
      "เพราะข้อมูลอยู่ในบริการเดียวแบบ Zero-ETL ทำให้ไม่ต้องเขียน/ดูแล Pipeline ซ้ำซ้อน ไม่ต้องทำสำเนาข้อมูลออกนอกระบบ และได้ข้อมูล Real-Time",
      "เพราะระบบลบข้อมูล OLTP ทิ้งอัตโนมัติทันทีหลังโหลดเข้าสู่คลังข้อมูล",
      "เพราะระบบบังคับปิดการเข้ารหัสทั้งหมดเพื่อลดเวลาส่งข้อมูลข้ามเน็ตเวิร์ก",
      "เพราะนักพัฒนาไม่ต้องเขียนคำสั่ง SQL แต่ใช้เฉพาะ API NoSQL อย่างเดียว"
    ],
    answer: [0],
    explanation: "การรวม OLTP และ Analytics ในระบบเดียวช่วยลด Attack Surface จากการย้ายข้อมูลหลายทอด ลดค่าดูแล ETL Pipeline และทำให้ Query วิเคราะห์เห็นข้อมูลล่าสุดแบบ Real-Time",
    wrongWhy: [
      "ถูกต้อง — Zero-ETL ลดทั้งต้นทุน Pipeline ความล่าช้าของข้อมูล และความเสี่ยงจากการทำสำเนาข้อมูล",
      "ผิด ระบบยังคงเก็บข้อมูล OLTP ใน InnoDB ตามปกติ",
      "ผิด MySQL HeatWave เข้ารหัสข้อมูลทั้ง At Rest และ In Transit เป็นค่าเริ่มต้น",
      "ผิด HeatWave ใช้มาตรฐาน MySQL SQL เต็มรูปแบบ"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-introduction.html" },

  { id: "HW-003", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "MySQL HeatWave พร้อมให้บริการบนแพลตฟอร์มคลาวด์ใดบ้างในปัจจุบัน?",
    options: [
      "Oracle Cloud Infrastructure (OCI), Amazon Web Services (AWS) และ Microsoft Azure",
      "เฉพาะ Oracle Cloud Infrastructure (OCI) เพียงแห่งเดียวเท่านั้น",
      "เฉพาะ Google Cloud Platform และ IBM Cloud เท่านั้น",
      "เฉพาะเครื่อง VirtualBox ส่วนตัวบนเดสก์ท็อป"
    ],
    answer: [0],
    explanation: "Oracle ให้บริการ MySQL HeatWave แบบ Multicloud ทั้งบน OCI (Native), MySQL HeatWave on AWS และบน Microsoft Azure (ผ่าน OCI Interconnect / Multicloud)",
    wrongWhy: [
      "ถูกต้อง — MySQL HeatWave รองรับทั้ง OCI, AWS และ Microsoft Azure",
      "ผิด ปัจจุบันขยายการให้บริการสู่ AWS และ Azure แล้ว",
      "ผิด ไม่ได้จำกัดเฉพาะ GCP และ IBM Cloud",
      "ผิด VirtualBox ไม่ใช่ Cloud Managed Service"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-004", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ในบริการ MySQL HeatWave การประมวลผล Query ลักษณะใดที่ถูกส่งต่อไปทำงานบน HeatWave Cluster แทน MySQL DB System (InnoDB) โดยอัตโนมัติ?",
    options: [
      "คำสั่ง Analytic Query ที่ซับซ้อน (เช่น JOIN หลายตาราง, Aggregation, Scan ข้อมูลขนาดใหญ่) เมื่อเปิดใช้งาน HeatWave และโหลดตารางแล้ว",
      "คำสั่ง INSERT, UPDATE และ DELETE รายแถวสำหรับระบบ Point-of-Sale",
      "คำสั่ง CREATE USER และ GRANT สิทธิ์ผู้ใช้งานทั้งหมด",
      "คำสั่ง SHOW DATABASES และ USE schema เท่านั้น"
    ],
    answer: [0],
    explanation: "MySQL DB System (InnoDB) รับผิดชอบงาน OLTP (INSERT/UPDATE/DELETE และ Lookup สั้นๆ) ส่วน Analytic Query ที่เหมาะสมจะถูก Offload ไปยัง HeatWave In-Memory Cluster โดยอัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — HeatWave ออกแบบมาเพื่อเร่ง Analytic Query, Lakehouse, ML และ Vector Search",
      "ผิด งาน OLTP Write ทำงานบน InnoDB ของ MySQL DB System",
      "ผิด งานจัดการบัญชีผู้ใช้ดำเนินการบน MySQL Server Layer",
      "ผิด คำสั่ง Metadata สั้นๆ ทำงานบน MySQL DB System โดยตรง"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-architecture.html" },

  { id: "HW-005", domain: "1", objective: "1.1", type: "multi", difficulty: "understand",
    question: "ข้อใดคือ Workload หลักที่สามารถรันภายในบริการ MySQL HeatWave เดียวกันได้โดยไม่ต้องย้ายข้อมูลไปบริการอื่น? (เลือก 3 ข้อ)",
    options: [
      "Transaction Processing (OLTP) บน InnoDB",
      "Real-Time Analytics (OLAP) และ Lakehouse Query",
      "In-Database Machine Learning (AutoML) และ GenAI / RAG",
      "การเรนเดอร์วิดีโอ 3D ผ่าน GPU Cloud Gaming",
      "การโฮสต์ Static CDN เว็บไซต์ขนาดใหญ่แทน Object Storage"
    ],
    answer: [0, 1, 2],
    explanation: "MySQL HeatWave รวม 5 แกนหลัก ได้แก่ OLTP, Analytics (OLAP), Lakehouse (Object Storage/S3), AutoML และ GenAI (Vector Store + In-DB LLMs) ไว้ในบริการเดียว",
    wrongWhy: [
      "ถูกต้อง — InnoDB จัดการ OLTP ใน DB System",
      "ถูกต้อง — HeatWave Cluster และ Lakehouse จัดการ OLAP และไฟล์บน Object Storage",
      "ถูกต้อง — AutoML และ GenAI ทำงานในฐานข้อมูลโดยตรง",
      "ผิด HeatWave ไม่ใช่บริการ GPU Rendering หรือ Cloud Gaming",
      "ผิด ไม่ได้ทำหน้าที่เป็น Static Website CDN"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-006", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "คำว่า 'Fully Managed' ในบริการ MySQL HeatWave บน OCI หมายความว่า Oracle รับผิดชอบงานใดแทนผู้ใช้?",
    options: [
      "Provisioning โครงสร้างพื้นฐาน, การแพตช์ OS และ MySQL, การสำรองข้อมูลอัตโนมัติ, High Availability และ Monitoring พื้นฐาน",
      "การออกแบบ Business Logic ในโค้ด Frontend ของแอปพลิเคชันทั้งหมด",
      "การสร้างบัญชีผู้ใช้ปลายทางในแอปพลิเคชันแทนทีม Developer",
      "การเขียนคำสั่ง SELECT ทุกตัวของทีม Data Analyst"
    ],
    answer: [0],
    explanation: "บริการ Fully Managed ช่วยลดภาระ DBA ในด้าน Infra, Patching, Upgrade, Automated Backup และ HA Failover ทำให้ทีมโฟกัสที่ Schema, Query และแอปพลิเคชันได้เต็มที่",
    wrongWhy: [
      "ถูกต้อง — Oracle ดูแล Infrastructure, OS/DB Patching, Backup และ HA ให้",
      "ผิด ทีมพัฒนายังต้องพัฒนา Application Logic เอง",
      "ผิด การกำหนดสิทธิ์ระดับแอปและฐานข้อมูลเป็นหน้าที่ของผู้ดูแลระบบของลูกค้า",
      "ผิด ลูกค้าเป็นคนพัฒนา Query ของตนเอง"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-007", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "บริษัท E-Commerce แห่งหนึ่งใช้ MySQL สำหรับรับคำสั่งซื้อ และเดิมต้องทำ Batch Export ทุกเที่ยงคืนไปที่ Data Warehouse แยก ส่งผลให้ทีมการตลาดเห็นยอดขายช้าไป 1 วัน หากย้ายมาใช้ MySQL HeatWave จะแก้ปัญหานี้อย่างไร?",
    options: [
      "ใช้ MySQL DB System รับคำสั่งซื้อ (OLTP) และเปิด HeatWave Cluster เพื่อวิเคราะห์ยอดขาย Real-Time บนข้อมูลเดียวกันโดยไม่ต้องทำ Batch ETL",
      "ตั้งค่า Cron Job Export ไฟล์ CSV ทุก 1 ชั่วโมงแทนทุกเที่ยงคืน",
      "ปิด Transaction ทั้งหมดบน InnoDB เพื่อบังคับให้ระบบเขียนลง Data Warehouse โดยตรง",
      "เปลี่ยนตารางคำสั่งซื้อทั้งหมดเป็น MyISAM บนเครื่อง Local"
    ],
    answer: [0],
    explanation: "HeatWave Cluster ซิงโครไนซ์การเปลี่ยนแปลงข้อมูลจาก InnoDB เข้าสู่หน่วยความจำแบบ Real-Time ทำให้ทีมการตลาด Query วิเคราะห์ยอดขายล่าสุดได้ทันทีโดยไม่ต้องรอ Batch ETL",
    wrongWhy: [
      "ถูกต้อง — Hybrid OLTP + Real-Time OLAP ตัดท่อ Batch ETL ทิ้งได้ทันที",
      "ผิด ยังคงเป็นการทำ ETL ซ้ำซ้อนและมีความล่าช้าอยู่ดี",
      "ผิด InnoDB จำเป็นต้องใช้ ACID Transaction สำหรับระบบรับคำสั่งซื้อ",
      "ผิด MyISAM ไม่รองรับ Transaction และไม่ใช่บริการ Managed Cloud"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-introduction.html" },

  { id: "HW-008", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "จุดเด่นของ MySQL HeatWave Lakehouse ที่เพิ่มเข้ามาเหนือการวิเคราะห์เฉพาะข้อมูลในตาราง InnoDB คืออะไร?",
    options: [
      "สามารถ Query ข้อมูลไฟล์ขนาดใหญ่ใน Object Storage / Amazon S3 (เช่น Parquet, CSV, Avro, JSON) ด้วย SQL ร่วมกับตาราง InnoDB ได้โดยไม่ต้องนำเข้าทั้งหมดก่อน",
      "บังคับให้แปลงไฟล์ทุกประเภทใน Object Storage เป็นตาราง InnoDB ก่อนจึงจะสืบค้นได้",
      "ใช้สำหรับเก็บไฟล์รูปภาพและวิดีโอของเว็บไซต์แทน Object Storage",
      "เป็นซอฟต์แวร์ Backup สำหรับเครื่องลูกข่าย Windows เท่านั้น"
    ],
    answer: [0],
    explanation: "HeatWave Lakehouse ช่วยให้ HeatWave Cluster ประมวลผลไฟล์ข้อมูลใน Object Storage (OCI) หรือ S3 (AWS) ร่วมกับตาราง InnoDB ได้ด้วยคำสั่ง SQL เดียว",
    wrongWhy: [
      "ถูกต้อง — Lakehouse ขยายพลังประมวลผล In-Memory ไปยังไฟล์ใน Object Storage/S3",
      "ผิด จุดเด่นของ Lakehouse คือ Query ไฟล์ใน Object Storage ได้โดยไม่ต้องนำเข้าเป็น InnoDB",
      "ผิด ไม่ใช่พื้นที่เก็บรูปภาพ/วิดีโอสำหรับเว็บ แต่เป็น Analytics Engine เหนือไฟล์ข้อมูล",
      "ผิด ไม่เกี่ยวข้องกับซอฟต์แวร์ Backup เดสก์ท็อป"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/heatwave-lakehouse.html" },

  { id: "HW-009", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "ความเข้ากันได้ของ MySQL HeatWave กับแอปพลิเคชัน MySQL เดิม (MySQL Protocol & SQL Compatibility) เป็นอย่างไร?",
    options: [
      "เข้ากันได้กับมาตรฐาน MySQL SQL, Drivers, Connectors และเครื่องมือ BI/Client เดิมโดยไม่ต้องแก้ไขโค้ดแอปพลิเคชันใหม่ทั้งหมด",
      "ต้องเขียน SQL ใหม่ทั้งหมดเป็นภาษา PL/SQL ของ Oracle Database เท่านั้น",
      "ต้องเปลี่ยน Driver จาก MySQL Connector เป็น PostgreSQL JDBC Driver",
      "ไม่รองรับ Stored Procedures และ Views ของ MySQL"
    ],
    answer: [0],
    explanation: "MySQL HeatWave พัฒนาบนเอนจิน MySQL โดยทีมวิศวกร MySQL ของ Oracle จึงรองรับ MySQL Protocol, Connectors และคำสั่ง SQL เดิมได้ทันที",
    wrongWhy: [
      "ถูกต้อง — แอปและเครื่องมือที่ต่อ MySQL อยู่แล้วสามารถใช้งานได้ต่อเนื่อง",
      "ผิด MySQL HeatWave ใช้ MySQL SQL Dialect ไม่ใช่ PL/SQL",
      "ผิด ยังคงใช้ MySQL Connectors (JDBC/ODBC/Python/Node.js) ตามปกติ",
      "ผิด รองรับ Views และ Stored Procedures มาตรฐานของ MySQL"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-010", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "เหตุใดแอปพลิเคชันที่ใช้ HeatWave จึงไม่จำเป็นต้องระบุ Hint พิเศษในคำสั่ง SQL เพื่อส่งงานไปประมวลผลที่ HeatWave Cluster?",
    options: [
      "เพราะ MySQL Optimizer จะประเมินต้นทุน (Cost-Based Optimization) และเลือกส่ง Query ที่เหมาะสมไปยัง HeatWave Cluster โดยอัตโนมัติ",
      "เพราะ HeatWave บังคับให้ทุกคำสั่งแม้แต่ INSERT 1 แถววิ่งผ่าน HeatWave Node เท่านั้น",
      "เพราะผู้ใช้งานต้องรีสตาร์ตเซิร์ฟเวอร์ทุกครั้งก่อนรัน Analytic Query",
      "เพราะ HeatWave ปิดการทำงานของ Optimizer ใน MySQL ทิ้งทั้งหมด"
    ],
    answer: [0],
    explanation: "เมื่อตารางถูกโหลดเข้า HeatWave และเปิด secondary_engine แล้ว Optimizer จะเปรียบเทียบ Cost และ Offload Query ที่ได้ประโยชน์ไปยัง HeatWave โดยอัตโนมัติและโปร่งใสต่อแอป",
    wrongWhy: [
      "ถูกต้อง — Transparent Query Offload ทำผ่าน Cost-Based Optimizer",
      "ผิด DML แบบ OLTP ทำงานบน InnoDB ตามปกติ",
      "ผิด ไม่ต้องรีสตาร์ตเซิร์ฟเวอร์",
      "ผิด MySQL Optimizer เป็นตัวตัดสินใจหลักในการเลือกแผน"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-query-execution.html" },

  { id: "HW-011", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "ทีม Data Science ต้องการสร้างโมเดลทำนายลูกค้าที่มีโอกาสยกเลิกบริการ (Churn Prediction) จากตารางลูกค้าใน MySQL โดยไม่อยากย้ายข้อมูล Sensitive ออกไปฝึกโมเดลในแพลตฟอร์มภายนอก ควรใช้ความสามารถใดของ MySQL HeatWave?",
    options: [
      "HeatWave AutoML เพื่อฝึก ทดสอบ และอธิบายโมเดล ML ภายในฐานข้อมูลโดยตรงด้วยคำสั่ง SQL",
      "ส่งออกตารางลูกค้าทั้งหมดเป็นไฟล์ CSV แบบไม่เข้ารหัสแล้วส่งอีเมลให้ทีมวิเคราะห์",
      "เขียน Trigger ด้วย SQL เพื่อคำนวณ Neural Network ใน InnoDB",
      "เปลี่ยนไปใช้ MySQL Community Edition บนเครื่องส่วนตัวแทน"
    ],
    answer: [0],
    explanation: "HeatWave AutoML ทำงานแบบ In-Database ML (ผ่าน Routine เช่น `ML_TRAIN`, `ML_PREDICT_ROW`, `ML_EXPLAIN`) ทำให้ข้อมูลไม่ออกนอกฐานข้อมูลและปลอดภัยตามนโยบาย",
    wrongWhy: [
      "ถูกต้อง — HeatWave AutoML ลดความเสี่ยงการรั่วไหลของข้อมูล Sensitive",
      "ผิด การ Export CSV แบบไม่เข้ารหัสเพิ่มความเสี่ยงด้านความปลอดภัย",
      "ผิด InnoDB Trigger ไม่ได้ออกแบบมาเพื่อ Train โมเดล ML",
      "ผิด Community Edition ไม่มี HeatWave AutoML"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl.html" },

  { id: "HW-012", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "บทบาทของ InnoDB Storage Engine ภายในสถาปัตยกรรม MySQL HeatWave คือข้อใด?",
    options: [
      "เป็น Storage Engine หลักสำหรับเก็บข้อมูลถาวรบนดิสก์ (Persistent Storage) และประมวลผล ACID Transaction (OLTP)",
      "เป็นหน่วยความจำชั่วคราวที่ไม่บันทึกลงดิสก์และสูญหายเมื่อรีสตาร์ต",
      "ทำหน้าที่เฉพาะฝึกโมเดล LLM และสร้าง Embeddings เท่านั้น",
      "เป็นตัวจัดการ Virtual Cloud Network (VCN) ใน OCI"
    ],
    answer: [0],
    explanation: "MySQL DB System ใช้ InnoDB เป็นฐานข้อมูลหลักบนดิสก์ที่รับรอง ACID Transaction แล้วส่งต่อข้อมูลและ Change Log ไปยัง HeatWave In-Memory Cluster",
    wrongWhy: [
      "ถูกต้อง — InnoDB เป็น Persistent OLTP Engine หลัก",
      "ผิด ที่ไม่ลงดิสก์คือ MEMORY Engine แต่ InnoDB บันทึกลงดิสก์และ Redo Log",
      "ผิด LLM และ Embeddings อยู่ในความสามารถ HeatWave GenAI",
      "ผิด VCN เป็นบริการเครือข่ายของ OCI"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-architecture.html" },

  { id: "HW-013", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "MySQL HeatWave อยู่บนรากฐานของ MySQL รุ่นใดที่รวมความสามารถระดับองค์กร (เช่น Thread Pool, Data Masking, Enterprise Audit, Firewall) มาให้ในบริการคลาวด์?",
    options: [
      "MySQL Enterprise Edition",
      "MySQL Community Edition เวอร์ชัน 5.5",
      "SQLite Embedded Edition",
      "Oracle Berkeley DB เท่านั้น"
    ],
    answer: [0],
    explanation: "MySQL HeatWave บน OCI พัฒนาต่อยอดจาก MySQL Enterprise Edition โดยรวม Enterprise Security, Audit, Data Masking, Firewall และ Thread Pool ไว้ให้พร้อมใช้งาน",
    wrongWhy: [
      "ถูกต้อง — HeatWave รวมความสามารถของ MySQL Enterprise Edition มาในตัว",
      "ผิด Community Edition ไม่มีฟีเจอร์ Enterprise เหล่านี้และไม่ใช่เวอร์ชัน 5.5",
      "ผิด SQLite เป็นฐานข้อมูลคนละตระกูล",
      "ผิด Berkeley DB ไม่ใช่ฐานข้อมูลของ MySQL HeatWave"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-014", domain: "1", objective: "1.2", type: "multi", difficulty: "understand",
    question: "ความสามารถระดับ MySQL Enterprise ใดบ้างที่ถูกรวมมาให้ใช้งานในบริการ MySQL HeatWave บน OCI โดยไม่ต้องซื้อ License แยก? (เลือก 3 ข้อ)",
    options: [
      "MySQL Enterprise Data Masking and De-identification",
      "MySQL Enterprise Audit และ MySQL Enterprise Firewall",
      "MySQL Enterprise Thread Pool",
      "Oracle RAC Cache Fusion สำหรับไฟล์ Control File ของ Oracle 23ai",
      "Microsoft SQL Server Always On Availability Groups"
    ],
    answer: [0, 1, 2],
    explanation: "MySQL HeatWave มาพร้อมความสามารถระดับ Enterprise ได้แก่ Data Masking, Audit, Firewall, Encryption และ Thread Pool ในตัวบริการ",
    wrongWhy: [
      "ถูกต้อง — ช่วยซ่อนข้อมูลส่วนบุคคล (PII) เช่น เลขบัตรประชาชนหรืออีเมล",
      "ถูกต้อง — ช่วยบันทึก Audit Log และป้องกัน SQL Injection / Query ที่ไม่ได้รับอนุญาต",
      "ถูกต้อง — ช่วยบริหาร Thread เมื่อมี Concurrency สูง",
      "ผิด Oracle RAC Cache Fusion เป็นของ Oracle Database ไม่ใช่ MySQL",
      "ผิด เป็นเทคโนโลยีของ Microsoft SQL Server"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-015", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "เครื่องมือใดใน Ecosystem ของ MySQL ที่ออกแบบมาเป็น Shell รุ่นใหม่ รองรับทั้ง SQL, JavaScript, Python และมี Utility สำหรับ Dump/Load ขึ้น OCI Object Storage ได้รวดเร็วแบบ Parallel?",
    options: [
      "MySQL Shell (mysqlsh)",
      "MySQL Workbench เวอร์ชัน 5.0",
      "mysqldump แบบ Single-Thread รุ่นดั้งเดิม",
      "OCI Cloud Guard"
    ],
    answer: [0],
    explanation: "MySQL Shell (`mysqlsh`) เป็นเครื่องมือ CLI รุ่นใหม่ที่มี `util.dumpInstance()`, `util.dumpSchemas()`, `util.loadDump()` รองรับการถ่ายโอนข้อมูลเข้า MySQL HeatWave ผ่าน Object Storage แบบ Multi-Thread",
    wrongWhy: [
      "ถูกต้อง — `mysqlsh` เป็นเครื่องมือหลักที่ Oracle แนะนำสำหรับการจัดการและ Migrate สู่ HeatWave",
      "ผิด Workbench เป็น GUI Tool ไม่ใช่ Multi-Language Shell CLI",
      "ผิด `mysqldump` ทำงานช้ากว่าแบบ Parallel ของ `mysqlsh` มากเมื่อข้อมูลมีขนาดใหญ่",
      "ผิด OCI Cloud Guard เป็นบริการตรวจจับภัยคุกคามด้านความปลอดภัยของ OCI"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-shell/8.0/en/" },

  { id: "HW-016", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ใน OCI Ecosystem บริการใดที่ช่วยให้ผู้ดูแลระบบสามารถมอนิเตอร์ Performance, Top SQL และความสมบูรณ์ของ MySQL HeatWave DB System ได้จากหน้า Console ของ OCI?",
    options: [
      "OCI Database Management (และ OCI Monitoring / Metrics)",
      "OCI Email Delivery",
      "OCI Container Registry (OCIR)",
      "OCI DNS Steering"
    ],
    answer: [0],
    explanation: "OCI Monitoring แสดง Metrics พื้นฐานของ DB System ส่วน OCI Database Management สำหรับ MySQL HeatWave ให้มุมมองเชิงลึกด้าน Performance Hub, Top SQL และการจัดการ",
    wrongWhy: [
      "ถูกต้อง — OCI Database Management และ OCI Monitoring ใช้ติดตามประสิทธิภาพ MySQL HeatWave",
      "ผิด Email Delivery ใช้ส่งอีเมลแจ้งเตือน/ธุรกรรม",
      "ผิด OCIR ใช้เก็บ Docker/OCI Container Images",
      "ผิด DNS Steering ใช้จัดการทราฟฟิก DNS"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/monitoring-mysql-db-systems.html" },

  { id: "HW-017", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "แหล่งเอกสารทางการหลัก (Official Documentation) สำหรับคำสั่ง SQL ของ MySQL HeatWave เช่น Autopilot, Lakehouse, AutoML และ GenAI คือเว็บไซต์ใด?",
    options: [
      "dev.mysql.com/doc/heatwave/en/ และ docs.oracle.com (OCI MySQL HeatWave Documentation)",
      "wikipedia.org/wiki/MySQL เท่านั้น",
      "github.com/torvalds/linux",
      "pypi.org/project/requests"
    ],
    answer: [0],
    explanation: "เอกสารทางการแบ่งเป็นฝั่ง Cloud Control Plane บน `docs.oracle.com/en-us/iaas/mysql-database/` และคู่มือเอนจิน/SQL ของ HeatWave บน `dev.mysql.com/doc/heatwave/en/`",
    wrongWhy: [
      "ถูกต้อง — ทั้ง dev.mysql.com และ docs.oracle.com เป็นแหล่งอ้างอิงทางการของ Oracle",
      "ผิด Wikipedia เป็นสารานุกรมทั่วไป ไม่ใช่คู่มือทางการของ Oracle",
      "ผิด เป็น Repository ของ Linux Kernel",
      "ผิด เป็นไลบรารี Python HTTP"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/" },

  { id: "HW-018", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "องค์ประกอบใดใน Ecosystem ที่ทำหน้าที่เป็นตัวกลาง Routing คำสั่งอ่าน/เขียนไปยัง Primary และ Read Replicas ของ MySQL DB System อย่างโปร่งใสต่อแอปพลิเคชัน?",
    options: [
      "MySQL Router",
      "MySQL Enterprise Backup",
      "OCI File Storage (FSS)",
      "OCI GoldenGate Stream Analytics"
    ],
    answer: [0],
    explanation: "MySQL Router เป็น Lightweight Middleware ที่กระจายทราฟฟิก Read/Write ไปยัง Primary และ Read-Only ไปยัง Read Replicas หรือจัดการการย้ายทราฟฟิกเมื่อเกิด Failover",
    wrongWhy: [
      "ถูกต้อง — MySQL Router ทำหน้าที่ Transparent Connection Routing",
      "ผิด Enterprise Backup ใช้สำรองข้อมูล On-Premises",
      "ผิด FSS เป็นบริการ Shared File System บน OCI",
      "ผิด เป็นเครื่องมือ Stream Processing"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-router/8.0/en/" },

  { id: "HW-019", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "บริษัทต้องการย้ายฐานข้อมูล MySQL On-Premises มาขึ้น MySQL HeatWave โดยมีเงื่อนไขว่าข้อมูล PII อย่างเลขบัตรเครดิตต้องถูกปิดบังบางส่วนเมื่อนักพัฒนาดูข้อมูลในชุดทดสอบ ฟีเจอร์ใดใน Ecosystem ตอบโจทย์นี้โดยตรง?",
    options: [
      "MySQL Enterprise Data Masking and De-identification",
      "MySQL HeatWave Lakehouse",
      "MySQL Shell `\\status`",
      "OCI Bastion Port Forwarding"
    ],
    answer: [0],
    explanation: "MySQL Enterprise Data Masking มีฟังก์ชันในตัว (เช่น `mask_inner`, `mask_pan`, `gen_rnd_email`) เพื่อปิดบังข้อมูลละเอียดอ่อนโดยไม่ต้องแก้ข้อมูลต้นฉบับ",
    wrongWhy: [
      "ถูกต้อง — Data Masking ออกแบบมาเพื่อซ่อนข้อมูล PII/PCI โดยเฉพาะ",
      "ผิด Lakehouse ใช้ Query ไฟล์ใน Object Storage",
      "ผิด `\\status` แสดงสถานะการเชื่อมต่อของ MySQL Shell",
      "ผิด Bastion ใช้เปิดช่องทางเชื่อมต่อเครือข่ายที่ปลอดภัย"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/data-masking.html" },

  { id: "HW-020", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "ตัวเชื่อมต่อใดที่เปิดให้ผู้ใช้งานใช้ฟีเจอร์ของ MySQL HeatWave จากเครื่องมือ BI ยอดนิยมอย่าง Oracle Analytics Cloud (OAC), Tableau หรือ Power BI ได้?",
    options: [
      "MySQL Connectors (เช่น ODBC, JDBC, ADO.NET, Connector/Python) ที่เชื่อมต่อผ่านพอร์ต MySQL มาตรฐาน",
      "ต้องติดตั้ง Agent เฉพาะที่ไม่รองรับ ODBC/JDBC",
      "ต้องแปลงคำสั่งเป็น GraphQL ก่อนจึงจะต่อ BI ได้",
      "ไม่สามารถเชื่อมต่อจากเครื่องมือ BI ภายนอกได้เลย"
    ],
    answer: [0],
    explanation: "MySQL HeatWave รองรับการเชื่อมต่อจาก BI Tools มาตรฐานผ่าน MySQL Connectors (JDBC/ODBC) และให้ผลลัพธ์ความเร็วสูงจาก HeatWave Cluster",
    wrongWhy: [
      "ถูกต้อง — ใช้ Connectors มาตรฐานของ MySQL ได้ทันที",
      "ผิด ไม่ต้องใช้ Agent เฉพาะทางนอกเหนือจาก Driver MySQL มาตรฐาน",
      "ผิด ไม่ได้บังคับใช้ GraphQL",
      "ผิด HeatWave รองรับ BI Integration อย่างเต็มรูปแบบ"
    ],
    refLink: "https://dev.mysql.com/doc/connectors/en/" },

  { id: "HW-021", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "เครื่องมือ GUI อย่างเป็นทางการจากทีม MySQL สำหรับออกแบบ EER Diagram, เขียน SQL, ดู Visual Explain และจัดการ MySQL HeatWave คือข้อใด?",
    options: [
      "MySQL Workbench",
      "Oracle SQL*Plus",
      "OCI Resource Manager",
      "Oracle RMAN"
    ],
    answer: [0],
    explanation: "MySQL Workbench เป็นเครื่องมือ GUI หลักสำหรับนักพัฒนาและ DBA ของ MySQL ใช้ได้ทั้งเขียน Query, Visual Explain, Schema Inspection และออกแบบ EER Model",
    wrongWhy: [
      "ถูกต้อง — MySQL Workbench เป็น Official GUI Tool ของ MySQL",
      "ผิด SQL*Plus เป็น CLI ของ Oracle Database",
      "ผิด OCI Resource Manager เป็นบริการ Terraform Automation",
      "ผิด Oracle RMAN เป็นเครื่องมือ Backup/Recovery ของ Oracle Database"
    ],
    refLink: "https://dev.mysql.com/doc/workbench/en/" },

  { id: "HW-022", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "เครื่องมือใดใน OCI ที่ช่วยให้ทีมงานสามารถเขียนโค้ด Infrastructure as Code (Terraform) เพื่อสร้าง MySQL HeatWave DB System ซ้ำได้อย่างมีมาตรฐาน?",
    options: [
      "OCI Resource Manager (และ OCI Terraform Provider / OCI CLI / SDKs)",
      "MySQL Error Log",
      "HeatWave Auto Unload",
      "OCI Object Storage Pre-Authenticated Request"
    ],
    answer: [0],
    explanation: "MySQL HeatWave บน OCI รองรับการสร้างและจัดการผ่าน Console, OCI CLI, REST APIs, SDKs และ OCI Resource Manager (Terraform)",
    wrongWhy: [
      "ถูกต้อง — OCI Resource Manager ใช้ Terraform จัดการทรัพยากร DB System",
      "ผิด Error Log ใช้ดูข้อผิดพลาดการทำงาน",
      "ผิด Auto Unload เป็นส่วนหนึ่งของ Autopilot ในหน่วยความจำ",
      "ผิด Pre-Authenticated Request ใช้สร้าง URL เข้าถึงไฟล์ Object Storage"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-023", domain: "1", objective: "1.2", type: "multi", difficulty: "recall",
    question: "ช่องทางใดบ้างที่รองรับการสร้างและบริหารจัดการ MySQL HeatWave DB System บน OCI? (เลือก 3 ข้อ)",
    options: [
      "OCI Web Console",
      "OCI CLI และ REST APIs / SDKs",
      "Terraform ผ่าน OCI Resource Manager",
      "BIOS Setup Menu ของเครื่องลูกข่าย",
      "Oracle DBCA (Database Configuration Assistant)"
    ],
    answer: [0, 1, 2],
    explanation: "การบริหารจัดการ Control Plane ของ MySQL HeatWave บน OCI ทำได้ผ่าน Web Console, OCI CLI, SDKs, REST APIs และ Terraform (OCI Resource Manager)",
    wrongWhy: [
      "ถูกต้อง — ใช้งานผ่านหน้าเว็บ OCI Console ได้โดยตรง",
      "ถูกต้อง — รองรับ Automation ผ่าน CLI, SDK และ API",
      "ถูกต้อง — รองรับ IaC ด้วย Terraform",
      "ผิด BIOS ไม่เกี่ยวข้องกับ Cloud Control Plane",
      "ผิด DBCA เป็นเครื่องมือสร้างฐานข้อมูลของ Oracle Database"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-024", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "องค์กรการเงินต้องเก็บหลักฐานว่าใครเรียกดูตารางบัญชีลูกค้าบ้างและป้องกันคำสั่ง SQL ที่ผิดปกติไม่ให้รันบน Production ของ MySQL HeatWave ควรเปิดใช้ Enterprise Plugin คู่ใด?",
    options: [
      "MySQL Enterprise Audit และ MySQL Enterprise Firewall",
      "MySQL HeatWave AutoML และ HeatWave Chat",
      "MySQL Workbench EER Diagram และ MyISAM",
      "OCI Logging Analytics และ FTP Server"
    ],
    answer: [0],
    explanation: "MySQL Enterprise Audit บันทึกกิจกรรมและ Query ตามนโยบาย ส่วน MySQL Enterprise Firewall อนุญาตเฉพาะ Query Pattern ที่อยู่ใน Allowlist และบล็อกคำสั่งต้องสงสัย",
    wrongWhy: [
      "ถูกต้อง — Audit เก็บหลักฐานการเข้าถึง และ Firewall คัดกรอง Query ผิดปกติ",
      "ผิด AutoML และ GenAI ไม่ใช่เครื่องมือ Audit/Firewall",
      "ผิด ไม่ได้ทำหน้าที่ Audit และ Firewall",
      "ผิด FTP Server ไม่เกี่ยวข้องกับความปลอดภัย SQL"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/firewall.html" },

  /* ================= DOMAIN 2 — MySQL DB System Features, HA & Security (24: 2.1=8, 2.2=8, 2.3=8) ================= */

  { id: "HW-025", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "ตัวเลือก Deployment Type สำหรับ MySQL DB System แบบ High Availability (HA) บน OCI ใช้เทคโนโลยีใดในการซิงโครไนซ์ข้อมูลระหว่าง 3 โหนด?",
    options: [
      "MySQL Group Replication (แบบ 3-node Cluster: 1 Primary + 2 Secondary)",
      "การ Copy ไฟล์ `.ibd` ด้วย `scp` ทุก 1 ชั่วโมง",
      "MySQL NDB Cluster 8 โหนด",
      "RAID-0 ข้าม Object Storage"
    ],
    answer: [0],
    explanation: "HA DB System บน OCI สร้างอินสแตนซ์ 3 ตัว (1 Primary Read/Write และ 2 Secondary) กระจายข้าม Availability Domains หรือ Fault Domains โดยใช้ MySQL Group Replication (Paxos-based)",
    wrongWhy: [
      "ถูกต้อง — MySQL Group Replication 3 โหนดรับประกัน Zero Data Loss (RPO = 0) เมื่อโหนดล่ม 1 โหนด",
      "ผิด การ Copy ไฟล์ไม่รองรับ Zero-Data-Loss Synchronous Failover",
      "ผิด OCI MySQL DB System HA ใช้ Group Replication 3 โหนด ไม่ใช่ NDB Cluster",
      "ผิด RAID-0 ไม่มีความทนทานต่อความเสียหายของดิสก์"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/high-availability.html" },

  { id: "HW-026", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "โดยปกติระยะเวลาในการทำ Automatic Failover ของ MySQL HeatWave DB System แบบ High Availability (HA) เมื่อ Primary Instance ล้มเหลวอยู่ที่ประมาณเท่าใด?",
    options: [
      "น้อยกว่า 60 วินาที (Automatic Failover โดยไม่ต้องเปลี่ยน IP Endpoint ของแอป)",
      "ประมาณ 4 ชั่วโมงและต้องเปลี่ยน IP ในโค้ดแอปทุกครั้ง",
      "ต้องให้ผู้ดูแลระบบสร้าง DB System ใหม่จาก Backup เท่านั้น",
      "ใช้เวลา 24 ชั่วโมงในการ Promote Secondary"
    ],
    answer: [0],
    explanation: "เมื่อ Primary ล่ม Group Replication จะเลือก Primary ใหม่จาก Secondary ที่ซิงก์ข้อมูลล่าสุด และย้ายการชี้ทราฟฟิกของ Endpoint อัตโนมัติภายในเวลาไม่ถึง 60 วินาที (RTO < 1 นาที, RPO = 0)",
    wrongWhy: [
      "ถูกต้อง — Automatic Failover ใช้เวลา < 60 วินาทีและคง Endpoint IP เดิม",
      "ผิด ไม่ใช่ 4 ชั่วโมงและไม่ต้องแก้ IP ของแอป",
      "ผิด ไม่ต้อง Restore จาก Backup เพราะมี Secondary พร้อมทำงานอยู่แล้ว",
      "ผิด ไม่ใช่ 24 ชั่วโมง"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/high-availability.html" },

  { id: "HW-027", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ความแตกต่างสำคัญระหว่าง 'Standalone DB System' กับ 'High Availability (HA) DB System' บน OCI คือข้อใด?",
    options: [
      "Standalone มีเพียง 1 Instance เหมาะกับ Dev/Test ที่ยอมรับ Downtime ได้ ส่วน HA มี 3 Instances กระจาย AD/FD พร้อม Automatic Failover และ RPO=0",
      "Standalone ไม่รองรับ InnoDB ส่วน HA รองรับเฉพาะ MyISAM",
      "Standalone ไม่สามารถทำ Automated Backup ได้",
      "HA ไม่สามารถเชื่อมต่อจาก Private Subnet ได้"
    ],
    answer: [0],
    explanation: "Standalone มี 1 โหนด (1 Fault Domain) ประหยัดค่าใช้จ่ายสำหรับ Dev/Test ส่วน HA มี 3 โหนดกระจายข้าม Availability Domains (ใน Multi-AD Region) หรือ Fault Domains (ใน Single-AD Region)",
    wrongWhy: [
      "ถูกต้อง — แตกต่างกันที่จำนวนโหนด ความพร้อมใช้งาน และค่าใช้จ่าย",
      "ผิด ทั้ง Standalone และ HA ใช้ InnoDB เหมือนกัน",
      "ผิด Standalone ก็รองรับ Automated Backup และ PITR",
      "ผิด ทั้งคู่ทำงานใน Private Subnet เป็นค่าเริ่มต้น"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/db-system-overview.html" },

  { id: "HW-028", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "หากระบบมีทราฟฟิกการอ่าน (Read-Heavy OLTP Queries) สูงมากจน CPU ของ Primary DB System เต็ม ควรใช้ฟีเจอร์ใดเพื่อ Scale-Out การอ่าน?",
    options: [
      "Read Replicas พร้อม Load Balancer ของ Read Replica Endpoint เพื่อกระจายทราฟฟิก Read-Only",
      "ลดขนาด Compute Shape ของ Primary ให้เล็กลง",
      "ปิด Group Replication ใน HA Cluster",
      "ลบดัชนี (Indexes) ทั้งหมดออกจากตาราง"
    ],
    answer: [0],
    explanation: "Read Replicas เป็นสำเนา Read-Only แบบ Asynchronous ที่ช่วยกระจายภาระ Read Queries ออกจาก Primary ได้มากสุดหลายตัว พร้อม Read Replica Load Balancer Endpoint เดียว",
    wrongWhy: [
      "ถูกต้อง — Read Replicas + Load Balancer ออกแบบมาเพื่อ Scale-Out งาน Read-Only",
      "ผิด การลด Shape จะทำให้คอขวดหนักขึ้น",
      "ผิด การปิด HA ทำให้เสียความทนทานและไม่ได้ช่วย Scale การอ่าน",
      "ผิด การลบ Index ทำให้การอ่านช้าลงอย่างมาก"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/read-replicas.html" },

  { id: "HW-029", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ระหว่างโหนด Secondary ใน HA DB System กับ Read Replica แตกต่างกันอย่างไรในด้านการใช้งานเชื่อมต่อของแอปพลิเคชัน?",
    options: [
      "Secondary ใน HA มีไว้รับ Failover อัตโนมัติ (แอปไม่ต่อตรงเพื่ออ่าน) ส่วน Read Replica แยกสร้างเพื่อให้แอปส่งทราฟฟิก Read-Only มาใช้ได้จริง",
      "Read Replica สามารถรับคำสั่ง INSERT และ UPDATE ได้เหมือน Primary",
      "Secondary ใน HA ใช้โปรโตคอล HTTP ส่วน Read Replica ใช้ FTP",
      "HA DB System ไม่สามารถเพิ่ม Read Replica ได้"
    ],
    answer: [0],
    explanation: "ใน HA 3-node แอปจะต่อผ่าน Primary Endpoint เดียว (Secondary รอ Promote เมื่อ Failover) หากต้องการกระจายโหลดอ่าน ต้องสร้าง Read Replicas เพิ่มเติม (สร้างได้ทั้งกับ Standalone และ HA)",
    wrongWhy: [
      "ถูกต้อง — HA Secondary เพื่อ High Availability ส่วน Read Replica เพื่อ Read Scalability",
      "ผิด Read Replica เป็น Read-Only เท่านั้น",
      "ผิด ทั้งคู่ใช้ MySQL Protocol ปกติ",
      "ผิด HA DB System สามารถสร้าง Read Replicas เพิ่มเติมได้"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/read-replicas.html" },

  { id: "HW-030", domain: "2", objective: "2.1", type: "multi", difficulty: "understand",
    question: "ข้อใดถูกต้องเกี่ยวกับการวางตำแหน่ง (Placement) ของ 3 โหนดใน MySQL HA DB System บน OCI? (เลือก 2 ข้อ)",
    options: [
      "ใน Multi-AD Region ระบบกระจาย 3 โหนดไปยังคนละ Availability Domain (AD1, AD2, AD3)",
      "ใน Single-AD Region ระบบกระจาย 3 โหนดไปยังคนละ Fault Domain (FD1, FD2, FD3)",
      "ทั้ง 3 โหนดถูกบังคับให้อยู่บน Physical Host เดียวกันเสมอ",
      "Primary Endpoint IP เปลี่ยนทุกครั้งที่เกิด Failover"
    ],
    answer: [0, 1],
    explanation: "OCI กระจาย 3 โหนดของ HA DB System ข้าม 3 Availability Domains (ถ้ามีหลาย AD) หรือ 3 Fault Domains (ถ้ามี AD เดียว) เพื่อป้องกัน Single Point of Failure",
    wrongWhy: [
      "ถูกต้อง — Multi-AD Region ให้ความทนทานระดับ Data Center",
      "ถูกต้อง — Single-AD Region กระจายข้าม 3 Fault Domains",
      "ผิด การวางบนโฮสต์เดียวกันจะทำให้เกิด Single Point of Failure",
      "ผิด แอปต่อผ่าน Endpoint เดิมที่ถูก Re-point ไปยัง Primary ใหม่"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/high-availability.html" },

  { id: "HW-031", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "ทีมพัฒนาต้องการสร้างสภาพแวดล้อม Staging สำหรับทดสอบฟีเจอร์ใหม่เป็นเวลา 2 สัปดาห์โดยประหยัดงบประมาณที่สุด และไม่ต้องการความพร้อมใช้งานแบบ 3 โหนด ควรเลือก Deployment Type แบบใด และต่อยอดเพิ่มเป็น HA ภายหลังได้หรือไม่?",
    options: [
      "เลือก Standalone DB System และสามารถ Enable High Availability ภายหลังได้เมื่อขึ้น Production",
      "ต้องเลือก High Availability 3 โหนดเท่านั้น เพราะ Standalone เปิดแล้วลบไม่ได้",
      "เลือก HeatWave Cluster อย่างเดียวโดยไม่สร้าง MySQL DB System",
      "เลือก Read Replica โดยไม่ต้องมี Primary DB System"
    ],
    answer: [0],
    explanation: "Standalone เหมาะกับ Dev/Test เพื่อประหยัดค่าใช้จ่าย 1 ใน 3 ของ HA และใน OCI สามารถเปิด/ปิด HA (Enable/Disable HA) บน DB System ที่มีอยู่ได้ภายหลัง",
    wrongWhy: [
      "ถูกต้อง — ใช้ Standalone สำหรับ Staging แล้วค่อย Enable HA เมื่อต้องการ",
      "ผิด OCI รองรับการ Enable HA บน Standalone DB System ที่มีอยู่",
      "ผิด HeatWave Cluster ต้องแนบอยู่กับ MySQL DB System เสมอ",
      "ผิด Read Replica ต้องผูกกับ Source DB System"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/high-availability.html" },

  { id: "HW-032", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "ข้อใดกล่าวถูกต้องเกี่ยวกับการทำ Load Balancing เมื่อสร้าง Read Replicas หลายตัวให้กับ MySQL DB System?",
    options: [
      "OCI จัดเตรียม Read Replica Load Balancer Endpoint ให้เพียงจุดเดียวเพื่อกระจายทราฟฟิก Read-Only ไปยังทุก Read Replica โดยอัตโนมัติ",
      "แอปพลิเคชันต้องสุ่ม IP ของแต่ละ Replica เองในโค้ดเท่านั้น ไม่มี Endpoint กลาง",
      "Read Replica Load Balancer จะส่งคำสั่ง WRITE ไปยัง Replica ด้วย",
      "สามารถสร้าง Read Replica ได้มากที่สุดเพียง 1 ตัวต่อ DB System"
    ],
    answer: [0],
    explanation: "OCI มี Read Replica Load Balancer ในตัว ทำให้แอปต่อเข้า Endpoint กลางเพียงหนึ่งเดียวเพื่อกระจายงานอ่านไปยังทุก Read Replica (รองรับได้สูงสุดหลาย Replica ตามโควตา)",
    wrongWhy: [
      "ถูกต้อง — Load Balancer Endpoint ช่วยให้ Scale Read ได้ง่ายโดยไม่ต้องแก้ Connection String",
      "ผิด แม้จะมี IP รายตัวให้เลือก แต่มี Load Balancer Endpoint กลางให้ใช้",
      "ผิด Read Replicas รับเฉพาะ Read-Only เท่านั้น",
      "ผิด สร้าง Read Replica ได้มากกว่า 1 ตัว (สูงสุด 18 ตัวต่อ DB System)"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/read-replicas.html" },

  { id: "HW-033", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "ฟีเจอร์ Point-in-Time Recovery (PITR) บน MySQL HeatWave DB System อาศัยองค์ประกอบใดในการกู้คืนข้อมูลย้อนหลังไปยังวินาทีที่ต้องการ?",
    options: [
      "Automated Backups ร่วมกับ Binary Logs (Binlogs) ที่ถูกสำรองเก็บไว้อย่างต่อเนื่อง",
      "เฉพาะ Snapshot รายสัปดาห์โดยไม่มี Binary Logs",
      "การอ่านข้อมูลที่ค้างอยู่ใน RAM ของ HeatWave Cluster",
      "ไฟล์ Error Log ของระบบปฏิบัติการ Linux"
    ],
    answer: [0],
    explanation: "เมื่อเปิดใช้ PITR ระบบจะนำ Automated Full Backup ล่าสุดมา Replay ต่อด้วย Binary Logs ไปยังจุดเวลาที่ระบุ (หรือสถานะล่าสุด) เพื่อสร้าง DB System ใหม่",
    wrongWhy: [
      "ถูกต้อง — PITR ใช้ Automated Backup + Binary Logs ในการ Restore ข้อมูลตามเวลาที่เจาะจง",
      "ผิด Snapshot รายสัปดาห์อย่างเดียวจะกู้คืนได้เฉพาะเวลาที่ทำ Snapshot",
      "ผิด ข้อมูลใน RAM ไม่ได้ใช้ทำ PITR ของ InnoDB",
      "ผิด Error Log ไม่ได้เก็บ Transaction Data"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/point-in-time-recovery.html" },

  { id: "HW-034", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "เมื่อพื้นที่ดิสก์ข้อมูล (Data Storage) ของ MySQL DB System บน OCI ใกล้เต็ม ฟีเจอร์ 'Storage Auto-Expansion' ช่วยป้องกันระบบล่มอย่างไร?",
    options: [
      "ขยายขนาด Block Storage ของ DB System เพิ่มขึ้นอัตโนมัติตามเกณฑ์เมื่อพื้นที่ใช้งานใกล้ถึงขีดจำกัด (ไม่เกิน Maximum Storage ที่กำหนด)",
      "ลบข้อมูลแถวที่เก่าที่สุดในตารางอัตโนมัติเพื่อคืนพื้นที่",
      "ปิด MySQL Server ทันทีเพื่อป้องกันข้อมูลเสียหาย",
      "ย้ายตารางทั้งหมดไปเก็บใน Local `/tmp` ของ Compute Jump Host"
    ],
    answer: [0],
    explanation: "Storage Auto-Expansion ตรวจสอบการใช้งานดิสก์อัตโนมัติและขยายขนาด Volume เพิ่มให้เมื่อพื้นที่เหลือน้อย ลดความเสี่ยง Disk Full ที่ทำให้ฐานข้อมูลหยุดรับการเขียน",
    wrongWhy: [
      "ถูกต้อง — Auto-Expansion ขยาย Storage อัตโนมัติโดยไม่ลบข้อมูล",
      "ผิด ฐานข้อมูลห้ามลบข้อมูลผู้ใช้เองโดยพลการ",
      "ผิด จุดประสงค์ของ Auto-Expansion คือป้องกันไม่ให้ระบบต้องหยุดทำงาน",
      "ผิด ไม่มีการย้ายข้อมูลไปเครื่อง Jump Host"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/storage-management.html" },

  { id: "HW-035", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "Automated Backups กับ Manual Backups ใน MySQL HeatWave DB System แตกต่างกันอย่างไรในด้าน Retention Period?",
    options: [
      "Automated Backups เก็บตามรอบวัน Retention (1–35 วัน) และถูกลบเมื่อหมดอายุ ส่วน Manual Backups เก็บได้ยาวนานสูงสุดถึง 365 วันจนกว่าผู้ใช้จะสั่งลบ",
      "Automated Backups เก็บได้ตลอดไปโดยไม่เสียค่าใช้จ่าย ส่วน Manual Backups ลบอัตโนมัติใน 24 ชั่วโมง",
      "Manual Backups สามารถใช้ได้เฉพาะตอนที่ DB System ล่มแล้วเท่านั้น",
      "Automated Backups เก็บไว้ใน RAM ของ Compute Node เท่านั้น"
    ],
    answer: [0],
    explanation: "Automated Backups กำหนด Retention ได้ 1–35 วันตามรอบเวลาที่ตั้งไว้ ส่วน Manual Backups สร้างได้ทุกเมื่อและตั้ง Retention ได้สูงสุด 365 วัน (หรือเก็บไว้ได้แม้ลบ DB System แล้วตามนโยบาย)",
    wrongWhy: [
      "ถูกต้อง — Automated (1–35 วัน) vs Manual (สูงสุด 365 วัน)",
      "ผิด สลับกันกับความเป็นจริง",
      "ผิด Manual Backup ทำได้ตลอดเวลาขณะ DB System ทำงานปกติ",
      "ผิด Backup ถูกจัดเก็บอย่างทนทานใน OCI Object Storage"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/backups.html" },

  { id: "HW-036", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "ความสามารถใดที่ใช้เชื่อมต่อ Replication แบบ Asynchronous จากฐานข้อมูล MySQL ภายนอก (เช่น On-Premises หรือ Cloud อื่น) เข้ามายัง MySQL HeatWave DB System บน OCI แบบต่อเนื่อง?",
    options: [
      "Inbound Replication Channels",
      "HeatWave Auto Unload",
      "OCI Bastion Port Forwarding",
      "Data Dictionary Cache"
    ],
    answer: [0],
    explanation: "Inbound Replication Channels ช่วยให้ MySQL HeatWave DB System ทำหน้าที่เป็น Replica รับ Binary Log จาก Source MySQL ภายนอก เพื่อทำ Minimal-Downtime Migration หรือ Hybrid Cloud Sync",
    wrongWhy: [
      "ถูกต้อง — Inbound Replication Channels ใช้รับ Replication Stream จากภายนอกเข้าสู่ DB System",
      "ผิด Auto Unload ใช้ถอดตารางออกจาก HeatWave Cluster",
      "ผิด Bastion ใช้เชื่อมต่อ Admin/Client ชั่วคราว ไม่ใช่ Replication Channel",
      "ผิด ไม่เกี่ยวข้องกับ Replication"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/replication.html" },

  { id: "HW-037", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "นักพัฒนาเผลอรันคำสั่ง `DELETE FROM orders;` โดยลืมใส่ `WHERE` เวลา 14:15 น. ขณะที่รอบ Automated Backup ทำงานตอน 02:00 น. หากเปิดใช้ PITR ไว้ ควรแก้ไขอย่างไร?",
    options: [
      "สั่ง Restore from Backup แบบ Point-in-Time Recovery ย้อนกลับไปยังเวลา 14:14 น. (ก่อนเกิดเหตุ) เพื่อสร้าง DB System ใหม่และกู้ข้อมูลคืน",
      "ต้องยอมเสียข้อมูลทั้งหมดระหว่างเวลา 02:00 น. ถึง 14:14 น.",
      "สั่ง `ROLLBACK;` จากเครื่องลูกข่ายคนละ Session หลังจาก `autocommit` ทำงานไปแล้ว",
      "รีสตาร์ต HeatWave Cluster เพื่อดึงข้อมูล InnoDB กลับมา"
    ],
    answer: [0],
    explanation: "PITR สามารถกู้ข้อมูลไปยังเวลา 14:14 น. ก่อนคำสั่งผิดพลาดได้โดย Replay Binary Logs ต่อจาก Backup 02:00 น. ลดข้อมูลสูญหายจนเกือบเป็นศูนย์",
    wrongWhy: [
      "ถูกต้อง — PITR กู้ไปยังวินาทีก่อนเหตุการณ์ได้",
      "ผิด ด้วย Binary Logs ไม่จำเป็นต้องเสียข้อมูลระหว่างวัน",
      "ผิด เมื่อ Commit/Autocommit แล้วคำสั่ง ROLLBACK ไม่สามารถย้อนคืนได้",
      "ผิด การรีสตาร์ต Cluster ไม่ได้ย้อน Transaction ที่ Commit ไปแล้ว"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/point-in-time-recovery.html" },

  { id: "HW-038", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "การทำ Cross-Region Backup Copy ใน MySQL HeatWave DB System มีวัตถุประสงค์หลักเพื่ออะไร?",
    options: [
      "ตอบโจทย์ Disaster Recovery (DR) และ Compliance โดยคัดลอก Backup ไปเก็บใน OCI Region อื่นกรณี Region หลักเกิดเหตุขัดข้อง",
      "เพิ่มความเร็วของ Query Analytic ใน HeatWave Cluster ให้เร็วขึ้น 10 เท่า",
      "แทนที่ความจำเป็นของ Primary Subnet และ Security List",
      "เปลี่ยน Character Set จาก utf8mb4 เป็น latin1 อัตโนมัติ"
    ],
    answer: [0],
    explanation: "Cross-Region Backup Copy คัดลอก Backup ไปเก็บยัง Region ปลายทาง เพื่อใช้ Restore DB System ใน Region ใหม่เมื่อเกิดภัยพิบัติระดับ Region",
    wrongWhy: [
      "ถูกต้อง — ใช้สำหรับ Disaster Recovery ข้ามภูมิภาค",
      "ผิด ไม่ได้เพิ่มความเร็ว Query ใน Cluster",
      "ผิด ไม่เกี่ยวข้องกับเครือข่าย VCN",
      "ผิด ไม่ได้เปลี่ยน Character Set"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/backups.html" },

  { id: "HW-039", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "ในการจัดการ Lifecycle ของ MySQL DB System บน OCI งานอัปเดตเวอร์ชันย่อย (Minor Version Upgrade / Security Patching) ทำงานอย่างไร?",
    options: [
      "Oracle ดูแล Automated Maintenance & Patching ตาม Maintenance Window ที่กำหนดไว้ (และแบบ HA มี Rolling Upgrade เพื่อลด Downtime)",
      "ผู้ใช้ต้อง SSH เข้าไปรัน `yum update mysql-server` บน OS ด้วยตนเอง",
      "ต้องลบ DB System ทิ้งแล้วสร้างใหม่ทุกครั้งที่มี Security Patch",
      "MySQL HeatWave ไม่เคยมีการอัปเดตแพตช์ความปลอดภัย"
    ],
    answer: [0],
    explanation: "เพราะเป็น Fully Managed Service ผู้ใช้ไม่สามารถ SSH เข้า OS ของ DB System ได้ แต่ OCI จะทำ Automated Maintenance/Upgrade ตามหน้าต่างเวลาที่กำหนดให้ (และ HA ทำ Rolling Upgrade ทีละโหนด)",
    wrongWhy: [
      "ถูกต้อง — OCI จัดการ Automated Upgrades & Patching ให้ทั้งหมด",
      "ผิด ผู้ใช้ไม่มีสิทธิ์ SSH เข้า OS ของ DB System",
      "ผิด ไม่ต้องลบสร้างใหม่",
      "ผิด มีการอัปเดตแพตช์สม่ำเสมอตามรอบ"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/upgrading-db-system.html" },

  { id: "HW-040", domain: "2", objective: "2.2", type: "multi", difficulty: "understand",
    question: "ข้อใดคือความสามารถด้าน Storage และ Compute Scaling ของ MySQL DB System บน OCI? (เลือก 2 ข้อ)",
    options: [
      "สามารถเปลี่ยน Compute Shape (Scale Up/Down OCPU และ RAM) ของ DB System ได้ตามภาระงาน",
      "สามารถขยายขนาด Storage ด้วยตนเองหรือเปิด Storage Auto-Expansion ได้",
      "สามารถลดขนาด Block Storage ที่จัดสรรไปแล้วให้เล็กลงเหลือครึ่งเดียวได้ทันทีโดยกดปุ่มเดียว",
      "ต้องรันบน Compute Shape เดิมตลอดอายุการใช้งาน เปลี่ยนไม่ได้เลย"
    ],
    answer: [0, 1],
    explanation: "OCI MySQL DB System รองรับการเปลี่ยน Compute Shape (เช่น จากเล็กไปใหญ่หรือปรับให้เหมาะสม) และการขยาย Storage ทั้งแบบ Manual และ Auto-Expansion (แต่ Block Storage ไม่สามารถย่อขนาดลงโดยตรง)",
    wrongWhy: [
      "ถูกต้อง — เปลี่ยน Compute Shape เพื่อปรับ CPU/RAM ได้",
      "ถูกต้อง — ขยาย Storage ได้ทั้ง Manual และ Auto-Expansion",
      "ผิด Block Storage ขยายเพิ่มได้แต่ไม่สามารถ Shrink ขนาดลงได้โดยตรง",
      "ผิด สามารถอัปเกรดหรือเปลี่ยน Compute Shape ได้"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/updating-db-system.html" },

  { id: "HW-041", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "แนวคิด Security-First Design ของ MySQL HeatWave DB System กำหนดให้เชื่อมต่อเครือข่ายในลักษณะใดเป็นค่าเริ่มต้น?",
    options: [
      "ใช้งาน Private IP ภายใน Private Subnet เท่านั้น ไม่สามารถกำหนด Public IP ให้กับ DB System ได้โดยตรง",
      "เปิด Public IP และพอร์ต 3306 ออกสู่ 0.0.0.0/0 เป็นค่าเริ่มต้น",
      "บังคับปิด TLS Encryption เพื่อความรวดเร็ว",
      "ปิดการใช้รหัสผ่านสำหรับบัญชี `admin`"
    ],
    answer: [0],
    explanation: "MySQL HeatWave DB System ไม่มี Public IP และอยู่ใน Private Subnet ของ VCN เท่านั้น เพื่อป้องกันการโจมตีตรงจากอินเทอร์เน็ต",
    wrongWhy: [
      "ถูกต้อง — DB System อยู่ใน Private Subnet และใช้ Private IP เสมอ",
      "ผิด OCI ไม่อนุญาตให้กำหนด Public IP โดยตรงให้ DB System",
      "ผิด ระบบบังคับใช้และรองรับ TLS Encryption in Transit",
      "ผิด บังคับใช้การยืนยันตัวตนที่ปลอดภัยและตั้งรหัสผ่านที่แข็งแรง"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/security.html" },

  { id: "HW-042", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "การเข้ารหัสข้อมูล (Encryption) ของ MySQL HeatWave DB System บน OCI ครอบคลุมส่วนใดบ้าง?",
    options: [
      "ทั้ง Data at Rest (Volume & Backups) และ Data in Transit (TLS connections)",
      "เฉพาะการเชื่อมต่อ TLS เท่านั้น ข้อมูลบนดิสก์ไม่ได้เข้ารหัส",
      "เฉพาะ Manual Backup เท่านั้น ข้อมูลฐานข้อมูลจริงไม่เข้ารหัส",
      "เฉพาะตารางที่เก็บคอลัมน์ชนิด `JSON` เท่านั้น"
    ],
    answer: [0],
    explanation: "ข้อมูลทั้งหมดของ DB System รวมถึง Boot/Data Volumes และ Backups ถูกเข้ารหัส At Rest โดยอัตโนมัติ (สามารถเลือกใช้ Customer-Managed Key ผ่าน OCI Vault ได้) และรองรับ TLS สำหรับการสื่อสาร In Transit",
    wrongWhy: [
      "ถูกต้อง — เข้ารหัสครบทั้ง Data at Rest และ Data in Transit",
      "ผิด ข้อมูลบน Block Storage และ Backup ถูกเข้ารหัสทั้งหมด",
      "ผิด ฐานข้อมูลหลักและ Automated Backup ก็เข้ารหัสเช่นกัน",
      "ผิด เข้ารหัสระดับ Volume/Backup ครอบคลุมทุกชนิดข้อมูล"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/security.html" },

  { id: "HW-043", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "หากองค์กรมีข้อกำหนดด้าน Compliance ให้ต้องควบคุมกุญแจเข้ารหัส (BYOK / Customer-Managed Keys) ของ MySQL DB System และ Backup ด้วยตนเอง ต้องเชื่อมต่อกับบริการใดของ OCI?",
    options: [
      "OCI Vault (Master Encryption Keys)",
      "OCI DNS",
      "OCI Budget Alerts",
      "OCI Edge Services WAF"
    ],
    answer: [0],
    explanation: "โดยค่าเริ่มต้น OCI ใช้ Oracle-Managed Keys แต่ลูกค้าสามารถเลือกใช้ Customer-Managed Keys (CMK) ที่เก็บและหมุนเวียนใน OCI Vault ได้",
    wrongWhy: [
      "ถูกต้อง — OCI Vault จัดการ Master Encryption Keys สำหรับ Customer-Managed Encryption",
      "ผิด OCI DNS จัดการโดเมน",
      "ผิด Budget Alerts ใช้แจ้งเตือนค่าใช้จ่าย",
      "ผิด WAF ใช้ป้องกันทราฟฟิกเว็บ HTTP/HTTPS"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/encryption-keys.html" },

  { id: "HW-044", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "กลไกใดใน OCI ที่ควบคุมว่า IAM Group ใดมีสิทธิ์สร้าง ลบ สำรองข้อมูล หรือดูรายละเอียดของ MySQL DB System ใน Compartment นั้นๆ?",
    options: [
      "OCI IAM Policies (ใช้ Resource-Type เช่น `mysql-family`, `mysql-db-systems`, `mysql-backups`)",
      "MySQL `GRANT SELECT` ภายใน SQL",
      "ไฟล์ `my.cnf` บนเครื่องลูกข่าย",
      "Browser Cookies"
    ],
    answer: [0],
    explanation: "สิทธิ์ระดับ Cloud Control Plane (ใครสร้าง/ลบ/สำรองข้อมูล DB System ได้) ควบคุมด้วย OCI IAM Policies ส่วนสิทธิ์ระดับ SQL (ใครอ่าน/เขียนตารางใด) ควบคุมด้วย MySQL `CREATE USER` / `GRANT`",
    wrongWhy: [
      "ถูกต้อง — OCI IAM Policies ควบคุมสิทธิ์ระดับทรัพยากรคลาวด์",
      "ผิด `GRANT` ใน MySQL ใช้คุมสิทธิ์ข้อมูลภายในฐานข้อมูล ไม่ใช่ Control Plane ของ OCI",
      "ผิด `my.cnf` เป็นไฟล์คอนฟิกฝั่งไคลเอนต์/เซิร์ฟเวอร์",
      "ผิด ไม่ได้ใช้ควบคุมสิทธิ์ OCI"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/iam-policies.html" },

  { id: "HW-045", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "ฟีเจอร์ 'Delete Protection' บน MySQL HeatWave DB System มีประโยชน์อย่างไร?",
    options: [
      "ป้องกันการเผลอกดลบ DB System โดยไม่ได้ตั้งใจ จนกว่าจะสั่งปิด Delete Protection ก่อน",
      "ป้องกันคำสั่ง `DROP TABLE` ภายใน SQL ของผู้ใช้ทุกคน",
      "ลบ Backup เก่าทิ้งอัตโนมัติทุกวัน",
      "บล็อกการเชื่อมต่อจาก MySQL Workbench"
    ],
    answer: [0],
    explanation: "Delete Protection เป็น Safety Lock ระดับ OCI Resource ที่ไม่อนุญาตให้ลบ DB System (หรือ Compartment ที่มี DB System นั้นอยู่) หากยังเปิด Protection ไว้",
    wrongWhy: [
      "ถูกต้อง — ป้องกัน Accidental Deletion ของตัว DB System เอง",
      "ผิด คำสั่ง `DROP TABLE` ควบคุมด้วย MySQL Privileges ไม่ใช่ Delete Protection ของ OCI",
      "ผิด ไม่ได้ลบ Backup",
      "ผิด ไม่เกี่ยวข้องกับการเชื่อมต่อ Client"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/creating-db-system.html" },

  { id: "HW-046", domain: "2", objective: "2.3", type: "multi", difficulty: "understand",
    question: "ข้อใดคือมาตรการ Security-in-Depth สำหรับ MySQL HeatWave DB System บน OCI? (เลือก 3 ข้อ)",
    options: [
      "จำกัดการเข้าถึงพอร์ต 3306/33060 ด้วย Network Security Groups (NSGs) หรือ Security Lists",
      "บังคับใช้ TLS (`require_secure_transport=ON` หรือ `--ssl-mode=REQUIRED`) ระหว่าง Client และ DB System",
      "ใช้ Crash Recovery และ Delete Protection ควบคู่กับ OCI IAM Least Privilege",
      "แจก Public IP ให้ทุก Node ใน HA Cluster เพื่อให้ง่ายต่อการสแกนพอร์ต",
      "ใช้บัญชี `admin` เพียงบัญชีเดียวร่วมกันทั้งบริษัทโดยไม่สร้าง User แยก"
    ],
    answer: [0, 1, 2],
    explanation: "การรักษาความปลอดภัยหลายชั้นครอบคลุม Network (Private Subnet + NSG), Transport (TLS), Identity (IAM + Least Privilege MySQL Users) และ Resource Protection",
    wrongWhy: [
      "ถูกต้อง — ควบคุมทราฟฟิกระดับ Subnet/VNIC",
      "ถูกต้อง — เข้ารหัสข้อมูลระหว่างส่งผ่านเครือข่าย",
      "ถูกต้อง — ป้องกันการลบผิดพลาดและจำกัดสิทธิ์เข้าถึง",
      "ผิด ห้ามเปิด Public IP ให้ DB System และไม่ควรเปิดกว้างต่ออินเทอร์เน็ต",
      "ผิด ขัดหลัก Least Privilege และตรวจสอบย้อนหลังไม่ได้ว่าใครทำอะไร"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/security.html" },

  { id: "HW-047", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "ผู้ตรวจสอบความปลอดภัยพบว่าแม้ DB System จะอยู่ใน Private Subnet แล้ว แต่แอปพลิเคชันต่อเข้า MySQL โดยไม่ได้บังคับ TLS และใครใน VCN ก็ลองเชื่อมพอร์ต 3306 ได้ ควรปรับปรุงอย่างไร?",
    options: [
      "ใช้ NSG อนุญาตเฉพาะ CIDR/NSG ของ App Server มายังพอร์ต 3306/33060 และบังคับให้ Client เชื่อมต่อด้วย TLS (`REQUIRE SSL` / `require_secure_transport`)",
      "ย้าย DB System ไปไว้ใน Public Subnet เพื่อใช้ Internet Gateway กรอง",
      "ปิดพอร์ต 3306 และ 33060 ทั้งหมดใน VCN จนแอปต่อไม่ได้",
      "เปลี่ยนรหัสผ่าน `admin` เป็นค่าว่างเพื่อให้ TLS ทำงาน"
    ],
    answer: [0],
    explanation: "การจำกัด Source ด้วย NSG ระดับ Workload-to-Workload ร่วมกับการบังคับใช้ TLS ช่วยปิดช่องโหว่การดักฟังและ Lateral Movement ภายใน VCN",
    wrongWhy: [
      "ถูกต้อง — Network Micro-segmentation (NSG) + TLS Encryption",
      "ผิด การย้ายไป Public Subnet เพิ่มความเสี่ยงมากขึ้นและทำไม่ได้กับ DB System",
      "ผิด หากปิดพอร์ตทั้งหมดแม้แต่ App Server ก็ใช้งานไม่ได้",
      "ผิด รหัสผ่านว่างไม่ปลอดภัยและไม่เกี่ยวกับการเปิดใช้ TLS"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/security.html" },

  { id: "HW-048", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "ฟีเจอร์ 'Crash Recovery' ใน MySQL DB System บน OCI ช่วยเรื่องใด?",
    options: [
      "ช่วยให้ InnoDB กู้สถานะฐานข้อมูลกลับมาอย่างปลอดภัยและสอดคล้องกัน (Consistent) หลังเกิดเหตุขัดข้องหรือไฟดับโดยอัตโนมัติ แต่ไม่ควรปิดใน Production",
      "กู้คืนไฟล์ที่ถูกลบออกจาก Object Storage ถาวรได้แม้ไม่มี Backup",
      "สำรองข้อมูลข้าม Region อัตโนมัติ",
      "เร่งความเร็วของการเทรนโมเดล AutoML"
    ],
    answer: [0],
    explanation: "Crash Recovery ทำให้ InnoDB ทำ Redo/Undo recovery อัตโนมัติหลัง Restart/Crash เพื่อให้ข้อมูลไม่เสียหาย (อาจเลือกปิดเฉพาะตอนโหลดข้อมูล Bulk ขนาดใหญ่มากใน Dev แล้วเปิดกลับ)",
    wrongWhy: [
      "ถูกต้อง — Crash Recovery รับประกันความสอดคล้องของ InnoDB หลังเกิด Crash",
      "ผิด ไม่ได้กู้ไฟล์ใน Object Storage",
      "ผิด นั่นคือ Cross-Region Backup Copy",
      "ผิด ไม่เกี่ยวข้องกับ AutoML"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/creating-db-system.html" },

  /* ================= DOMAIN 3 — Connecting to a MySQL HeatWave DB System (24: 3.1=8, 3.2=8, 3.3=8) ================= */

  { id: "HW-049", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "พอร์ตมาตรฐาน TCP ของ MySQL Classic Protocol และ MySQL X Protocol ที่ต้องอนุญาตใน Security List หรือ NSG ของ Subnet เพื่อเชื่อมต่อไปยัง MySQL HeatWave DB System คือพอร์ตใด?",
    options: [
      "3306 (MySQL Classic Protocol) และ 33060 (MySQL X Protocol)",
      "1521 (Oracle Net) และ 5500 (EM Express)",
      "5432 (PostgreSQL) และ 6379 (Redis)",
      "22 (SSH) และ 80 (HTTP)"
    ],
    answer: [0],
    explanation: "MySQL DB System รับการเชื่อมต่อมาตรฐานที่พอร์ต `3306` และรับ X Protocol (ใช้โดย MySQL Shell และ Document Store) ที่พอร์ต `33060`",
    wrongWhy: [
      "ถูกต้อง — 3306 (Classic) และ 33060 (X Protocol)",
      "ผิด 1521/5500 เป็นพอร์ตของ Oracle Database",
      "ผิด 5432/6379 เป็นพอร์ตของ PostgreSQL และ Redis",
      "ผิด 22 เป็น SSH (ใช้ที่ Bastion/Jump Host) และ 80 เป็น HTTP"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-to-db-system.html" },

  { id: "HW-050", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "เหตุใดนักพัฒนาจากโน้ตบุ๊กส่วนตัวบนอินเทอร์เน็ตจึงไม่สามารถเชื่อมต่อตรงไปยัง Private IP ของ MySQL HeatWave DB System ได้โดยไม่มีตัวกลาง?",
    options: [
      "เพราะ DB System อยู่ใน Private Subnet และไม่มี Public IP จึงไม่สามารถ Route ทราฟฟิกจาก Public Internet เข้าถึงได้โดยตรง",
      "เพราะ MySQL ไม่รองรับการเชื่อมต่อผ่าน TCP/IP",
      "เพราะ OCI ปิดพอร์ต 3306 ในทุก VCN ถาวร",
      "เพราะต้องใช้สาย HDMI ต่อเข้าหน้าเครื่องเซิร์ฟเวอร์"
    ],
    answer: [0],
    explanation: "Private IP ใน Private Subnet ไม่สามารถเข้าถึงจากอินเทอร์เน็ตโดยตรงได้ จึงต้องเชื่อมผ่านตัวกลางในเครือข่าย เช่น OCI Bastion, Compute Jump Host (Public Subnet), VPN หรือ FastConnect",
    wrongWhy: [
      "ถูกต้อง — Private Subnet แยกออกจากอินเทอร์เน็ตเพื่อความปลอดภัย",
      "ผิด MySQL ใช้ TCP/IP เป็นหลัก",
      "ผิด สามารถเปิดพอร์ต 3306 ใน VCN ได้ด้วย Security List/NSG",
      "ผิด เป็นบริการ Cloud ไม่ได้ต่อสายตรง"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-to-db-system.html" },

  { id: "HW-051", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "OCI Bastion Service ช่วยให้ผู้ดูแลระบบเชื่อมต่อจากเครื่องส่วนตัวไปยัง MySQL HeatWave DB System ใน Private Subnet ได้อย่างไรโดยไม่ต้องเปิด Public IP ให้ Bastion Host ตลอดเวลา?",
    options: [
      "สร้าง Bastion (Managed Service) และเปิด SSH Port Forwarding Session ชั่วคราว (มี TTL จำกัด) เพื่อส่งผ่านพอร์ต 3306/33060 มายัง localhost ของเครื่องผู้ดูแล",
      "กำหนด Public IP ถาวรให้ตัว MySQL DB System ชั่วคราว 1 ชั่วโมง",
      "ปิด Security List ทั้งหมดใน VCN ให้เปิดกว้าง 0.0.0.0/0",
      "ส่งรหัสผ่านฐานข้อมูลผ่าน HTTP GET"
    ],
    answer: [0],
    explanation: "OCI Bastion เป็นบริการ Managed ไม่ต้องดูแล Compute VM ของ Jump Host เอง โดยสร้าง Port Forwarding Session แบบจำกัดเวลา (สูงสุด 3 ชั่วโมง) แล้วทำ SSH Tunnel (`ssh -L 3306:<db-ip>:3306 ...`)",
    wrongWhy: [
      "ถูกต้อง — OCI Bastion SSH Port Forwarding Session เชื่อมต่อไปยัง Private IP ได้อย่างปลอดภัยและชั่วคราว",
      "ผิด DB System ไม่มี Public IP ในทุกกรณี",
      "ผิด ห้ามเปิด Security List เป็น 0.0.0.0/0",
      "ผิด ไม่ได้ส่งข้อมูลผ่าน HTTP GET"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-bastion.html" },

  { id: "HW-052", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "หากต้องการใช้ OCI Compute Instance ใน Public Subnet เป็น Jump Host (Bastion VM) เพื่อเชื่อมต่อไปยัง MySQL DB System ใน Private Subnet ควรกำหนด Security Rules อย่างไร?",
    options: [
      "อนุญาต Inbound TCP 22 (SSH) จาก IP ของผู้ดูแลมายัง Public Subnet และอนุญาต Inbound TCP 3306/33060 จาก Subnet/NSG ของ Jump Host มายัง Private Subnet ของ DB System",
      "อนุญาต Inbound TCP 3306 จาก 0.0.0.0/0 มายัง Private Subnet ของ DB System โดยตรง",
      "ไม่อนุญาตพอร์ตใดๆ เลยทั้งบน Public Subnet และ Private Subnet",
      "เปิดพอร์ต 80 และ 443 มายัง DB System"
    ],
    answer: [0],
    explanation: "สถาปัตยกรรม Jump Host ต้องเปิด SSH (22) เฉพาะ IP ที่ไว้ใจได้เข้า Jump Host แล้วเปิดเฉพาะพอร์ต 3306/33060 จาก Jump Host มายัง DB System ใน Private Subnet",
    wrongWhy: [
      "ถูกต้อง — แยกชั้นเครือข่ายและการอนุญาตพอร์ตตามหลัก Least Privilege",
      "ผิด ไม่ควรเปิดพอร์ต 3306 จาก 0.0.0.0/0",
      "ผิด หากไม่เปิดพอร์ต 22 และ 3306/33060 จะเชื่อมต่อไม่ได้",
      "ผิด MySQL DB System ไม่ได้ฟังพอร์ต 80/443"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-compute.html" },

  { id: "HW-053", domain: "3", objective: "3.1", type: "multi", difficulty: "recall",
    question: "วิธีใดบ้างที่องค์กรสามารถใช้เชื่อมต่อระบบจาก On-Premises มายัง MySQL HeatWave DB System บน OCI Private Subnet ได้โดยตรงแบบ Private Network? (เลือก 2 ข้อ)",
    options: [
      "OCI Site-to-Site VPN (ผ่าน Dynamic Routing Gateway - DRG)",
      "OCI FastConnect (Dedicated Private Connection)",
      "Oracle Internet Gateway บน Public Subnet โดยต่อตรง Private IP ผ่านอินเทอร์เน็ต",
      "Service Gateway ออกไปยัง Public Social Media"
    ],
    answer: [0, 1],
    explanation: "การเชื่อมเครือข่ายองค์กร On-Premises เข้ากับ VCN Private Subnet ทำได้ผ่าน Site-to-Site VPN (IPsec บนอินเทอร์เน็ต) หรือ FastConnect (สายส่วนตัว Latency ต่ำ) ผ่าน DRG",
    wrongWhy: [
      "ถูกต้อง — Site-to-Site VPN เชื่อมต่อแบบเข้ารหัสผ่าน DRG",
      "ถูกต้อง — FastConnect เป็น Private Dedicated Link",
      "ผิด Internet Gateway Route เฉพาะ Public IP ไม่สามารถ Route ตรงเข้า Private IP ของ DB System จากภายนอก",
      "ผิด Service Gateway ใช้เข้าถึงบริการ OCI เช่น Object Storage ภายในภูมิภาค ไม่ใช่เชื่อม On-Premises"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-to-db-system.html" },

  { id: "HW-054", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "บริษัทไม่มีความต้องการดูแล Linux VM สำหรับทำ Jump Host และอยากให้ DBA เชื่อมต่อด้วย MySQL Workbench จากเครื่องทำงานได้เฉพาะช่วงเวลา 2 ชั่วโมงที่มีใบอนุญาต ควรเลือกวิธีใด?",
    options: [
      "ใช้ OCI Bastion Service แบบ Port Forwarding Session ร่วมกับ SSH Tunnel ไปยังพอร์ต 3306 แล้วให้ Workbench ต่อที่ `127.0.0.1`",
      "เปิด Compute VM ทิ้งไว้ตลอดปีใน Public Subnet โดยเปิดพอร์ต 22 ให้ 0.0.0.0/0",
      "สร้าง Public Load Balancer ชี้ตรงเข้าพอร์ต 3306 เปิดให้ทั่วโลก",
      "ปิดไฟร์วอลล์ทั้งหมดแล้วเชื่อมตรง Public IP ของ DB System"
    ],
    answer: [0],
    explanation: "OCI Bastion ไม่เสียค่า VM เพิ่ม ไม่ต้องแพตช์ OS เอง และจำกัดเวลา Session ได้ พร้อมใช้ร่วมกับ MySQL Workbench ผ่าน SSH Tunnel บน `localhost`",
    wrongWhy: [
      "ถูกต้อง — OCI Bastion เหมาะที่สุดสำหรับงานชั่วคราวแบบ Zero-VM Management",
      "ผิด การเปิด 22 ให้ 0.0.0.0/0 เสี่ยงถูก Brute-force และต้องดูแล VM เอง",
      "ผิด การเปิด 3306 สู่สาธารณะเป็นความเสี่ยงร้ายแรง",
      "ผิด DB System ไม่มี Public IP"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-bastion.html" },

  { id: "HW-055", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "เมื่อสร้าง SSH Tunnel ด้วยคำสั่ง `ssh -N -L 3306:10.0.2.15:3306 opc@<bastion-ip>` จากเครื่อง Local แล้ว ควรตั้งค่า Hostname ใน `mysql` CLI หรือ MySQL Workbench เป็นค่าใด?",
    options: [
      "`127.0.0.1` (หรือ `localhost` โดยบังคับใช้ TCP) และพอร์ต `3306`",
      "`10.0.2.15` พอร์ต `22`",
      "`<bastion-ip>` พอร์ต `33060`",
      "`0.0.0.0` พอร์ต `80`"
    ],
    answer: [0],
    explanation: "SSH Local Port Forwarding (`-L 3306:10.0.2.15:3306`) จะฟังที่พอร์ต 3306 ของเครื่อง Local (`127.0.0.1`) แล้วส่งทราฟฟิกผ่านอุโมงค์ SSH ไปยัง Private IP `10.0.2.15:3306`",
    wrongWhy: [
      "ถูกต้อง — Client เชื่อมที่ `127.0.0.1:3306` (ควรใช้ `127.0.0.1` หรือ `--protocol=TCP` เพื่อเลี่ยง Unix Socket)",
      "ผิด เครื่อง Local Route ตรงไปยัง Private IP `10.0.2.15` ไม่ได้ และพอร์ต 22 คือ SSH",
      "ผิด Bastion ไม่ได้ฟังพอร์ต 33060 เพื่อเข้าถึง DB โดยตรงนอก Tunnel",
      "ผิด พอร์ต 80 เป็น HTTP"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-compute.html" },

  { id: "HW-056", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "ใน OCI VCN ข้อแตกต่างระหว่าง Security List กับ Network Security Group (NSG) ที่นิยมใช้ควบคุมทราฟฟิกของ MySQL DB System คือข้อใด?",
    options: [
      "Security List ผูกกับระดับ Subnet (ทุก VNIC ใน Subnet ใช้กฎเดียวกัน) ส่วน NSG ผูกกับระดับ VNIC ของแต่ละ Resource ทำให้กำหนดกฎระดับ Workload ได้ละเอียดกว่า",
      "Security List ใช้กับพอร์ต 3306 เท่านั้น ส่วน NSG ใช้กับพอร์ต 80 เท่านั้น",
      "NSG ไม่รองรับ Stateful Rules",
      "Security List ใช้งานได้เฉพาะบน AWS เท่านั้น"
    ],
    answer: [0],
    explanation: "NSG สามารถนำไปแปะเฉพาะ VNIC ของ MySQL DB System และระบุ Source/Destination เป็น NSG ของ Application Server ได้อย่างยืดหยุ่นกว่าการเหมาทั้ง Subnet ด้วย Security List",
    wrongWhy: [
      "ถูกต้อง — NSG คุมระดับ VNIC ส่วน Security List คุมระดับทั้ง Subnet",
      "ผิด ทั้งคู่รองรับทุกพอร์ตและโปรโตคอล",
      "ผิด ทั้ง Security List และ NSG รองรับ Stateful Rules",
      "ผิด ทั้งคู่เป็นฟีเจอร์มาตรฐานของ OCI VCN"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/security.html" },

  { id: "HW-057", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "ในการย้ายฐานข้อมูล MySQL ขนาดใหญ่จากภายนอกขึ้นมายัง MySQL HeatWave DB System Oracle แนะนำให้ใช้คู่คำสั่งใดของ MySQL Shell (`mysqlsh`)?",
    options: [
      "`util.dumpInstance()` (หรือ `util.dumpSchemas()`) ส่งขึ้น OCI Object Storage แล้วนำเข้าด้วย `util.loadDump()`",
      "`SELECT * INTO OUTFILE` ทีละแถวผ่านเบราว์เซอร์",
      "`mysqldump --single-transaction` แบบ Single-Thread โดยไม่ใช้ Compression",
      "`CREATE TABLE ... ENGINE=CSV` แล้วอัปโหลดผ่านอีเมล"
    ],
    answer: [0],
    explanation: "`mysqlsh` มี `util.dumpInstance()` และ `util.loadDump()` ที่ทำงานแบบ Parallel Multi-Thread พร้อมตรวจสอบความเข้ากันได้กับ HeatWave (`ocimds: true`) และอัปโหลด/โหลดผ่าน OCI Object Storage ได้โดยตรง",
    wrongWhy: [
      "ถูกต้อง — เป็นแนวทางหลักอย่างเป็นทางการของ Oracle สำหรับ Migration สู่ HeatWave",
      "ผิด ช้าและไม่เหมาะกับฐานข้อมูลขนาดใหญ่หรือหลายตาราง",
      "ผิด ช้ากว่า MySQL Shell มากและไม่มีตัวเช็กความเข้ากันได้ `ocimds`",
      "ผิด ไม่ใช่วิธี Migrate มาตรฐาน"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/importing-data.html" },

  { id: "HW-058", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "พารามิเตอร์ `{ocimds: true}` ในคำสั่ง `util.dumpInstance()` ของ MySQL Shell มีหน้าที่สำคัญอย่างไรก่อนย้ายข้อมูลขึ้น MySQL HeatWave DB System?",
    options: [
      "ตรวจสอบความเข้ากันได้กับ OCI MySQL Service เช่น ตรวจ Definer, Storage Engine ที่ไม่รองรับ (เช่น MyISAM), Tablespace และสิทธิ์ที่ต้องปรับแก้",
      "ลบตารางทั้งหมดในฐานข้อมูลต้นทางทันที",
      "สร้าง HeatWave Cluster ให้อัตโนมัติโดยไม่ต้องมีบัญชี OCI",
      "แปลงภาษา SQL ของ Oracle 23ai เป็น MySQL"
    ],
    answer: [0],
    explanation: "ตัวเลือก `ocimds: true` ช่วยตรวจและแจ้งเตือน/แก้ไขปัญหาความเข้ากันได้ล่วงหน้า (เช่น เปลี่ยน MyISAM เป็น InnoDB, จัดการ `DEFINER` หรือ `GRANT` สิทธิ์ที่ไม่รองรับใน Managed Service) ผ่าน `compatibility` options",
    wrongWhy: [
      "ถูกต้อง — `ocimds: true` ตรวจและเตรียม Dump ให้พร้อมโหลดเข้า OCI MySQL HeatWave",
      "ผิด ไม่ได้ลบข้อมูลต้นทาง",
      "ผิด ไม่ได้สร้าง Cluster อัตโนมัติ",
      "ผิด ใช้สำหรับ MySQL-to-MySQL ไม่ใช่ Oracle-to-MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-shell/8.0/en/mysql-shell-utilities-dump-instance-schema.html" },

  { id: "HW-059", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "เมื่อเชื่อมต่อจากเครื่อง Compute Jump Host ไปยัง MySQL HeatWave DB System ผ่าน `mysql` CLI พารามิเตอร์ใดใช้ระบุ Host IP, Port และ User ตามลำดับ?",
    options: [
      "`mysql -h <ip> -P 3306 -u <user> -p`",
      "`mysql -u <ip> -h <user> -p 3306`",
      "`mysql --port-ip <ip> --login <user>`",
      "`mysqlsh --dump-only <ip>`"
    ],
    answer: [0],
    explanation: "ใน `mysql` CLI Flag `-h` คือ Hostname/IP, `-P` (ตัวพิมพ์ใหญ่) คือ Port, `-u` คือ Username และ `-p` (ตัวพิมพ์เล็ก) คือให้ถามรหัสผ่าน",
    wrongWhy: [
      "ถูกต้อง — `-h` Host, `-P` Port, `-u` User, `-p` Password prompt",
      "ผิด สลับความหมายระหว่าง `-u` และ `-h` และ `-p 3306` จะตีความ 3306 เป็นรหัสผ่าน",
      "ผิด ไม่มี Flag ชื่อ `--port-ip` และ `--login`",
      "ผิด ไม่มี Flag ชื่อ `--dump-only`"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/mysql.html" },

  { id: "HW-060", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "เหตุใดในการรัน `util.loadDump()` จาก Compute Instance บน OCI เพื่อโหลดข้อมูลขนาดหลายร้อย GB เข้า MySQL DB System จึงนิยมวาง Dump ไว้ใน OCI Object Storage?",
    options: [
      "เพราะเข้าถึงได้ด้วยแบนด์วิดท์สูงภายใน OCI Region ผ่าน Service Gateway / Private Network และ `util.loadDump()` สามารถอ่านข้อมูลแบบ Parallel จาก Object Storage ได้โดยตรง",
      "เพราะ MySQL DB System สามารถเชื่อม Object Storage โดยไม่ต้องใช้ Network ได้",
      "เพราะ Object Storage แปลงไฟล์ SQL เป็นไฟล์ MP4 เพื่อย่อขนาด",
      "เพราะ `mysqlsh` ไม่อนุญาตให้อ่านไฟล์จาก Local Disk เลย"
    ],
    answer: [0],
    explanation: "การใช้ OCI Object Storage ร่วมกับ `osBucketName` ใน `mysqlsh` ทำให้ไม่ต้องเปลือง Local Disk บน Jump Host และสามารถทำ Parallel Stream Load ด้วยความเร็วสูง (หรือใช้การ Import ตั้งแต่ตอนสร้าง DB System ผ่าน Console ได้ด้วย)",
    wrongWhy: [
      "ถูกต้อง — Object Storage ให้ Bandwidth สูง ทนทาน และอ่านโหลดแบบ Parallel ได้",
      "ผิด การส่งข้อมูลยังคงวิ่งผ่านเครือข่ายภายใน Region",
      "ผิด ใช้การบีบอัดมาตรฐานเช่น `zstd` หรือ `gzip` ไม่ใช่ MP4",
      "ผิด `mysqlsh` อ่าน Local Disk ได้ แต่ Object Storage เหมาะกับข้อมูลใหญ่และใช้งานตอน Provision DB System ได้ด้วย"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/importing-data.html" },

  { id: "HW-061", domain: "3", objective: "3.2", type: "multi", difficulty: "understand",
    question: "ข้อใดคือวิธีที่สามารถนำข้อมูลเข้าสู่ MySQL HeatWave DB System บน OCI ได้จริง? (เลือก 3 ข้อ)",
    options: [
      "ใช้ `mysqlsh` `util.loadDump()` อ่านจาก OCI Object Storage Bucket หรือ Local Disk",
      "ระบุ Data Import จาก Object Storage (PAR URL) ตั้งแต่ขั้นตอนสร้าง DB System ใน OCI Console",
      "ตั้งค่า Inbound Replication Channel เพื่อซิงก์ต่อเนื่องจาก MySQL ภายนอก",
      "คัดลอกไฟล์ `/var/lib/mysql/ibdata1` ไปวางบนหน้า OCI Console โดยตรง",
      "ใช้คำสั่ง `COPY FROM S3` ของ PostgreSQL"
    ],
    answer: [0, 1, 2],
    explanation: "วิธีนำข้อมูลเข้า DB System ได้แก่ `mysqlsh` Dump & Load, Data Import ตอน Provision DB System ผ่าน Object Storage PAR, หรือ Inbound Replication (รวมถึง OCI GoldenGate สำหรับ Zero-Downtime)",
    wrongWhy: [
      "ถูกต้อง — วิธีมาตรฐานความเร็วสูงด้วย MySQL Shell",
      "ถูกต้อง — สามารถนำเข้าจาก Dump บน Object Storage ตั้งแต่ตอนสร้าง DB System",
      "ถูกต้อง — เหมาะสำหรับการย้ายแบบลด Downtime",
      "ผิด ผู้ใช้ไม่สามารถวางไฟล์ Physical `ibdata1` เข้า Storage ของ DB System ได้โดยตรง",
      "ผิด ไม่ใช่คำสั่งของ MySQL"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/importing-data.html" },

  { id: "HW-062", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "ขณะทีมงานรัน `util.dumpInstance('s3_or_local', {ocimds: true})` พบ Error แจ้งว่ามีตารางบางตารางใช้ Storage Engine เป็น `MyISAM` และมี View ที่อ้างอิง `DEFINER='root'@'localhost'` ควรแก้ด้วยตัวเลือกใดใน `compatibility`?",
    options: [
      "ระบุ `compatibility: ['force_innodb', 'strip_definers']` เพื่อให้ `mysqlsh` แปลงตารางเป็น InnoDB และตัด Definer ที่ไม่รองรับออกระหว่าง Dump",
      "สั่ง `DROP DATABASE` เพื่อลบข้อมูลที่มีปัญหาทิ้งทั้งหมด",
      "ปิด `ocimds: false` แล้วบังคับอัดเข้า MyISAM บน OCI",
      "เปลี่ยนไปใช้ `mysqldump` โดยไม่แก้ไข Engine หรือ Definer ใดๆ"
    ],
    answer: [0],
    explanation: "MySQL HeatWave DB System รองรับเฉพาะ `InnoDB` (ไม่รองรับ MyISAM สำหรับข้อมูลผู้ใช้) และจำกัดสิทธิ์บัญชี `root` ดังนั้น `compatibility: ['force_innodb', 'strip_definers']` ช่วยแก้ปัญหาให้ระหว่าง Dump ได้ทันที",
    wrongWhy: [
      "ถูกต้อง — `force_innodb` และ `strip_definers` (หรือ `strip_restricted_grants`) เป็นตัวเลือกมาตรฐานของ `util.dumpInstance`",
      "ผิด เป็นการทำลายข้อมูล",
      "ผิด DB System จะไม่อนุญาตให้สร้างตาราง MyISAM เมื่อโหลดเข้าจริง",
      "ผิด การไม่แก้ MyISAM/Definer จะทำให้ Load ล้มเหลวภายหลัง"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-shell/8.0/en/mysql-shell-utilities-dump-instance-schema.html" },

  { id: "HW-063", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "ใน MySQL Shell (`mysqlsh`) เมื่อเชื่อมต่อเข้า DB System ด้วย Flag `--sql` หรือสลับโหมดด้วยคำสั่ง `\\sql` หมายความว่าอย่างไร?",
    options: [
      "เปลี่ยนโหมดการทำงานของ Shell ให้รับคำสั่ง SQL มาตรฐานได้โดยตรง (แทนโหมด JavaScript หรือ Python)",
      "สั่งปิดเซิร์ฟเวอร์ MySQL ทันที",
      "เปิดโหมดแก้ไขไฟล์ CSS ของ OCI Console",
      "สลับพอร์ตจาก 3306 เป็น 80"
    ],
    answer: [0],
    explanation: "`mysqlsh` มี 3 โหมดคือ JavaScript (`\\js` ค่าเริ่มต้น), Python (`\\py`) และ SQL (`\\sql`) เมื่อเข้าโหมด `\\sql` สามารถพิมพ์คำสั่ง SQL ได้เหมือน `mysql` CLI",
    wrongWhy: [
      "ถูกต้อง — `\\sql` สลับเข้าโหมด SQL ของ MySQL Shell",
      "ผิด ไม่ได้ปิดเซิร์ฟเวอร์",
      "ผิด ไม่เกี่ยวข้องกับ CSS",
      "ผิด ไม่ได้เปลี่ยนพอร์ตเชื่อมต่อ"
    ],
    refLink: "https://dev.mysql.com/doc/mysql-shell/8.0/en/mysqlsh.html" },

  { id: "HW-064", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "ข้อดีของการใช้ MySQL Shell (`mysqlsh`) เชื่อมต่อผ่าน X Protocol (พอร์ต 33060) เทียบกับ Classic Protocol (พอร์ต 3306) คือข้อใด?",
    options: [
      "รองรับการทำงานแบบ Asynchronous, CRUD/Document Store (NoSQL JSON Collections) และ JSON API สมัยใหม่ควบคู่กับ SQL",
      "ไม่จำเป็นต้องใช้รหัสผ่านหรือ TLS ในการเชื่อมต่อ",
      "รองรับเฉพาะคำสั่ง `SELECT` ไม่รองรับ `INSERT`",
      "ทำให้ไฟล์ฐานข้อมูลบนดิสก์เล็กลงครึ่งหนึ่งทันที"
    ],
    answer: [0],
    explanation: "X Protocol (พอร์ต 33060) ออกแบบมาเพื่อทำงานกับ X DevAPI ทั้ง Relational SQL และ JSON Document Store พร้อมการสื่อสารแบบ Pipelining/Asynchronous",
    wrongWhy: [
      "ถูกต้อง — X Protocol รองรับทั้ง SQL, Document Store (NoSQL JSON) และ Async Execution",
      "ผิด ยังคงต้องยืนยันตัวตนและรองรับ TLS",
      "ผิด รองรับ CRUD และ DML ครบถ้วน",
      "ผิด เป็นโปรโตคอลการสื่อสาร ไม่ใช่การบีบอัดดิสก์"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/x-plugin.html" },

  { id: "HW-065", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "ในการจัดการ Read Replicas ของ MySQL DB System Endpoint ใดใช้สำหรับรับคำสั่งเขียน/อ่านหลัก (INSERT, UPDATE, DELETE) และ Endpoint ใดใช้รับเฉพาะการอ่านจาก Replicas?",
    options: [
      "Primary DB System Endpoint (Read/Write) และ Read Replica Load Balancer Endpoint (Read-Only)",
      "Read Replica Endpoint (Read/Write) และ Primary Endpoint (Read-Only)",
      "HeatWave Node IP สำหรับเขียน และ Object Storage URL สำหรับอ่าน",
      "ทั้ง Primary และ Read Replica รับคำสั่งเขียน INSERT ได้พร้อมกันโดยอิสระ"
    ],
    answer: [0],
    explanation: "การเขียนทั้งหมดต้องส่งไปที่ Primary DB System Endpoint ส่วนคำสั่ง Read-Only สามารถแยกส่งไปยัง Read Replica Endpoint หรือ Read Replica Load Balancer Endpoint",
    wrongWhy: [
      "ถูกต้อง — Primary รับ R/W ส่วน Read Replica รับ Read-Only",
      "ผิด สลับบทบาทกัน",
      "ผิด แอปไม่ได้ต่อตรงเข้า HeatWave Node IP และ Object Storage ไม่ใช่ OLTP Endpoint",
      "ผิด Read Replica เป็น Read-Only (มี `read_only=ON` / `super_read_only=ON`)"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/read-replicas.html" },

  { id: "HW-066", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "หากผู้ใช้สั่ง `mysql -h <db-ip> -P 3306 -u admin -p` จาก Jump Host แล้วขึ้นข้อความ `ERROR 2003 (HY000): Can't connect to MySQL server on '<db-ip>:3306' (110)` (Connection timed out) สาเหตุที่เป็นไปได้มากที่สุดคือข้อใด?",
    options: [
      "Security List หรือ NSG ของ Private Subnet ยังไม่อนุญาต Inbound TCP พอร์ต 3306 จาก Jump Host หรือ Route Table/Subnet ไม่สามารถสื่อสารกันได้",
      "รหัสผ่านของบัญชี `admin` ผิดพลาด",
      "ตารางในฐานข้อมูลยังไม่ได้โหลดเข้า HeatWave Cluster",
      "ไฟล์ `quiz-data.js` มี Syntax Error"
    ],
    answer: [0],
    explanation: "Error 2003 Timeout หมายความว่าแพ็กเก็ต TCP ไม่ได้รับคำตอบจากปลายทาง มักเกิดจาก Security List, NSG, Firewall บน OS หรือ Routing ผิดพลาด (ถ้า Password ผิดจะได้ Error 1045 Access Denied แทน)",
    wrongWhy: [
      "ถูกต้อง — Timeout เกิดจากระดับ Network/Firewall (Security List/NSG)",
      "ผิด ถ้ารหัสผ่านผิดจะเชื่อมต่อ TCP สำเร็จแล้วจึงได้ Error 1045",
      "ผิด การไม่โหลดตารางเข้า HeatWave ไม่ได้ขวางการ Login เข้า MySQL",
      "ผิด ไม่เกี่ยวข้องกับ MySQL Server"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/can-not-connect-to-server.html" },

  { id: "HW-067", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "เมื่อเชื่อมต่อได้แล้วแต่พบข้อผิดพลาด `ERROR 1045 (28000): Access denied for user 'appuser'@'10.0.1.25' (using password: YES)` ต้องตรวจสอบเรื่องใดเป็นอันดับแรก?",
    options: [
      "ตรวจสอบชื่อผู้ใช้ รหัสผ่าน และส่วน Host pattern (`'appuser'@'10.0.1.%'` หรือ `'appuser'@'%'`) ในตารางสิทธิ์ของ MySQL รวมถึงการเลือกใช้ TLS/SSL หากผู้ใช้ถูกตั้ง `REQUIRE SSL`",
      "ตรวจสอบว่าสาย FastConnect ขาดหรือไม่",
      "ขยายพื้นที่ Block Storage ของ DB System",
      "เปิด HeatWave AutoML ใหม่"
    ],
    answer: [0],
    explanation: "Error 1045 หมายความว่า Network/TCP เชื่อมต่อถึง MySQL Server แล้ว แต่การยืนยันตัวตน (Username, Password, Allowed Host, Authentication Plugin หรือ SSL requirement) ไม่ผ่าน",
    wrongWhy: [
      "ถูกต้อง — 1045 เป็นปัญหา Authentication/Privilege ที่ฝั่ง MySQL",
      "ผิด หากสายขาดจะได้ Connection Timeout ไม่ใช่ Error 1045",
      "ผิด ไม่เกี่ยวกับพื้นที่ดิสก์",
      "ผิด ไม่เกี่ยวกับ AutoML"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/problems-connecting.html" },

  { id: "HW-068", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "แอปพลิเคชันต่อเข้า Read Replica Load Balancer Endpoint แล้วพยายามรันคำสั่ง `UPDATE users SET active = 0` ส่งผลให้ Error แจ้งว่าเซิร์ฟเวอร์ทำงานในโหมด `read-only` ควรแก้ปัญหาที่ฝั่งแอปพลิเคชันอย่างไร?",
    options: [
      "แยก Connection Pool โดยส่งคำสั่ง Write (INSERT/UPDATE/DELETE) ไปที่ Primary DB System Endpoint และส่งเฉพาะ Read-Only Queries ไปที่ Read Replica Endpoint",
      "ล็อกอินด้วยบัญชี `admin` แล้วสั่ง `SET GLOBAL read_only = OFF` บน Read Replica",
      "ลบ Read Replica ทิ้งทั้งหมดและปิดระบบ HA",
      "เปลี่ยนคำสั่งเป็น `DELETE` แทน `UPDATE`"
    ],
    answer: [0],
    explanation: "Read Replica บน OCI ถูกตั้งค่าเป็น Read-Only เพื่อป้องกันข้อมูลไม่ตรงกับ Primary (Split-Brain/Divergence) ดังนั้นแอปหรือ MySQL Router ต้องส่ง Write ไปที่ Primary Endpoint เสมอ",
    wrongWhy: [
      "ถูกต้อง — Read/Write Splitting เป็นสถาปัตยกรรมที่ถูกต้องเมื่อใช้ Read Replica",
      "ผิด OCI Managed Service ไม่อนุญาตให้เปิดเขียนบน Read Replica",
      "ผิด การลบ Read Replica จะทำให้ขาดตัวช่วย Scale-Out การอ่าน",
      "ผิด `DELETE` ก็เป็นคำสั่ง Write ที่รันบน Read Replica ไม่ได้เช่นกัน"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/read-replicas.html" },

  { id: "HW-069", domain: "3", objective: "3.3", type: "multi", difficulty: "understand",
    question: "หากแอปพลิเคชันบน Compute Instance ใน VCN เชื่อมต่อเข้า MySQL HeatWave DB System ไม่ได้ ควรตรวจสอบรายการใดใน Connectivity Troubleshooting Checklist? (เลือก 3 ข้อ)",
    options: [
      "สถานะของ MySQL DB System ใน OCI Console ต้องเป็น `ACTIVE` (ไม่ใช่ `CREATING`, `UPDATING` หรือ `INACTIVE`)",
      "NSG / Security List ของ Private Subnet อนุญาต Ingress พอร์ต 3306 (และ/หรือ 33060) และ Subnet ของ Client อนุญาต Egress ออกไปได้",
      "Connection String ใช้ Private IP / FQDN ที่ถูกต้อง และ Client ใช้ TLS ตามที่ผู้ใช้/เซิร์ฟเวอร์กำหนด",
      "ตรวจสอบว่าเปิด Public IP บน MySQL DB System แล้วหรือยัง",
      "ตรวจสอบว่าตารางมีจำนวนแถวมากกว่า 1 ล้านแถวหรือไม่"
    ],
    answer: [0, 1, 2],
    explanation: "Checklist หลักประกอบด้วย: 1) สถานะ DB System `ACTIVE` 2) กฎ Ingress/Egress (NSG/Security List) และ Route Table 3) Endpoint IP/Port/TLS/MySQL Credentials ถูกต้อง",
    wrongWhy: [
      "ถูกต้อง — ถ้าระบบหยุดหรือกำลัง Provision จะยังเชื่อมต่อไม่ได้",
      "ถูกต้อง — ต้องเช็กทั้งฝั่ง Egress ของ Client และ Ingress ของ DB System",
      "ถูกต้อง — ต้องเช็ก Host, Port, Credentials และ SSL Mode",
      "ผิด DB System ไม่มี Public IP อยู่แล้ว",
      "ผิด จำนวนแถวไม่เกี่ยวกับการเชื่อมต่อเครือข่าย"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/troubleshooting.html" },

  { id: "HW-070", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "เมื่อต้องการเชื่อมต่อ MySQL HeatWave ด้วย Hostname (FQDN) แทนตัวเลข Private IP ภายใน VCN ต้องเปิดใช้งานฟีเจอร์ใดของ VCN และ Subnet?",
    options: [
      "เปิดใช้ DNS Resolution ใน VCN และกำหนด DNS Label ให้กับทั้ง VCN และ Subnet รวมถึงระบุ Hostname Label ให้ DB System",
      "จดทะเบียนโดเมน `.com` กับ Public DNS Registrar แล้วชี้ Public IP",
      "แก้ไขไฟล์ `/etc/passwd` บน Compute Instance",
      "เปิดใช้งาน Internet Gateway บน Private Subnet"
    ],
    answer: [0],
    explanation: "เมื่อเปิด DNS Resolution ใน VCN และใส่ DNS Label ให้ VCN/Subnet + Hostname ให้ DB System ระบบจะมี Private FQDN ในรูปแบบ `<hostname>.<subnet>.<vcn>.oraclevcn.com`",
    wrongWhy: [
      "ถูกต้อง — OCI VCN Private DNS ใช้ DNS Labels ของ VCN/Subnet/Resource",
      "ผิด Private IP ไม่ควรชี้ผ่าน Public DNS หากไม่จำเป็น",
      "ผิด `/etc/passwd` เป็นไฟล์บัญชีผู้ใช้ Linux ไม่ใช่ DNS",
      "ผิด Internet Gateway ไม่ได้ให้บริการ Private DNS"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-to-db-system.html" },

  { id: "HW-071", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "นักพัฒนาใช้คำสั่ง `mysql -h localhost -u admin -p` บนเครื่องตัวเองที่เปิด SSH Tunnel ไว้แล้ว แต่พบ Error `Can't connect to local MySQL server through socket '/var/run/mysqld/mysqld.sock'` ควรแก้อย่างไร?",
    options: [
      "เปลี่ยน `-h localhost` เป็น `-h 127.0.0.1` (หรือเพิ่ม `--protocol=TCP`) เพื่อให้ `mysql` CLI เชื่อมผ่าน TCP Port 3306 เข้าสู่ SSH Tunnel แทน Unix Socket",
      "สร้างไฟล์ว่างที่ `/var/run/mysqld/mysqld.sock` ด้วยคำสั่ง `touch`",
      "เปลี่ยนพอร์ตเป็น `-P 22`",
      "ลบ SSH Tunnel ทิ้งแล้วเชื่อม Private IP ตรงจากอินเทอร์เน็ต"
    ],
    answer: [0],
    explanation: "บน Linux/macOS เมื่อระบุ `-h localhost` ไคลเอนต์ `mysql` จะพยายามต่อผ่าน Unix Socket File แทน TCP ดังนั้นเมื่อใช้ SSH Tunnel ต้องระบุ `-h 127.0.0.1` หรือ `--protocol=TCP`",
    wrongWhy: [
      "ถูกต้อง — `-h 127.0.0.1` บังคับให้ต่อผ่าน TCP 3306 ที่ SSH Tunnel เปิดรอไว้",
      "ผิด ไฟล์ Socket ว่างไม่มีโปรเซส MySQL Server มารับการเชื่อมต่อ",
      "ผิด พอร์ต 22 คือโปรโตคอล SSH ไม่ใช่ MySQL",
      "ผิด Private IP ต่อตรงจากอินเทอร์เน็ตไม่ได้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/connecting.html" },

  { id: "HW-072", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "เมื่อตั้งค่า `mysql` CLI เชื่อมต่อผ่าน OCI Bastion แล้วเกิด Error `SSL connection error` หรือต้องการยืนยันว่าเชื่อมต่อแบบเข้ารหัส ควรระบุ Flag ใดใน `mysql` CLI?",
    options: [
      "`--ssl-mode=REQUIRED` (หรือ `VERIFY_CA` / `VERIFY_IDENTITY` ตามระดับการตรวจ Certificate)",
      "`--no-ssl-forever`",
      "`--enable-http-plaintext`",
      "`--force-myisam`"
    ],
    answer: [0],
    explanation: "ใน MySQL 8.0+ ใช้ Flag `--ssl-mode=REQUIRED` เพื่อบังคับเข้ารหัส TLS หรือใช้ `VERIFY_CA`/`VERIFY_IDENTITY` เพื่อตรวจสอบความถูกต้องของ Certificate ร่วมด้วย",
    wrongWhy: [
      "ถูกต้อง — `--ssl-mode` เป็นพารามิเตอร์มาตรฐานควบคุม TLS ของ MySQL Client",
      "ผิด ไม่มี Flag นี้และไม่ควรปิด SSL",
      "ผิด ไม่มี Flag นี้",
      "ผิด ไม่มี Flag นี้"
    ],
    refLink: "https://dev.mysql.com/doc/refman/8.0/en/using-encrypted-connections.html" },

  /* ================= DOMAIN 4 — HeatWave In-Memory Cluster, Autopilot & Lakehouse (24: 4.1=8, 4.2=8, 4.3=8) ================= */

  { id: "HW-073", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "เหตุใด HeatWave Cluster จึงประมวลผล Analytic Query ได้เร็วกว่า InnoDB แบบดั้งเดิมหลายสิบถึงหลายร้อยเท่า?",
    options: [
      "เพราะเป็น Massively Parallel Scale-Out In-Memory Engine ที่จัดเก็บข้อมูลในรูปแบบ Hybrid Columnar ในหน่วยความจำของหลายโหนด",
      "เพราะลดขนาดข้อมูลโดยลบข้อมูลแถวเก่าออกครึ่งหนึ่งก่อนประมวลผล",
      "เพราะใช้ฮาร์ดดิสก์แม่เหล็ก (HDD 5400 RPM) แทน RAM",
      "เพราะทำงานแบบ Single-Thread บน Node เดียวเสมอ"
    ],
    answer: [0],
    explanation: "HeatWave Cluster โหลดข้อมูลในรูปแบบ Hybrid Columnar ไว้ใน RAM และกระจายข้อมูลข้ามหลาย Node เพื่อประมวลผลแบบ Massively Parallel (Inter-node และ Intra-node parallelism)",
    wrongWhy: [
      "ถูกต้อง — In-Memory + Hybrid Columnar + Massively Parallel Processing (MPP)",
      "ผิด ข้อมูลยังคงครบถ้วนถูกต้อง 100% ตรงกับ InnoDB",
      "ผิด HeatWave ทำงานในหน่วยความจำหลัก (RAM) ไม่ใช่ HDD",
      "ผิด HeatWave ออกแบบให้ Scale-Out หลายโหนดและหลาย Core พร้อมกัน"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-architecture.html" },

  { id: "HW-074", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "การจัดเก็บข้อมูลแบบ 'Hybrid Columnar Format' ใน HeatWave Cluster มีข้อดีอย่างไรเมื่อต้องรัน Query อย่าง `SELECT SUM(amount) FROM sales WHERE region = 'APAC'`?",
    options: [
      "ระบบอ่านเฉพาะคอลัมน์ `amount` และ `region` ที่เกี่ยวข้อง (Column Pruning) และบีบอัด/ประมวลผลแบบ Vectorized ได้มีประสิทธิภาพสูงโดยไม่ต้องอ่านทุกคอลัมน์ของแถว",
      "บังคับให้ต้องอ่านทุกคอลัมน์ในตาราง รวมถึงคอลัมน์ `notes` ขนาดใหญ่มาทุกครั้ง",
      "เปลี่ยนตาราง InnoDB บนดิสก์ให้เป็นคอลัมน์ทั้งหมดจนทำ OLTP ไม่ได้",
      "ทำให้ไม่สามารถใช้ `WHERE` clause ได้"
    ],
    answer: [0],
    explanation: "Hybrid Columnar จัดเก็บคอลัมน์ติดกันในหน่วยความจำและจัดกลุ่มแถวอย่างเหมาะสม ช่วยให้ Query Analytics อ่านเฉพาะคอลัมน์ที่ต้องการและใช้ประโยชน์จาก CPU Cache / SIMD ได้เต็มที่",
    wrongWhy: [
      "ถูกต้อง — อ่านเฉพาะคอลัมน์ที่ Query ใช้จริงและบีบอัดข้อมูลในคอลัมน์เดียวกันได้ดี",
      "ผิด นั่นคือข้อจำกัดของ Row-Oriented Storage ไม่ใช่ Hybrid Columnar",
      "ผิด ตารางบนดิสก์ของ InnoDB ยังคงเป็น Row-Oriented สำหรับ OLTP ตามเดิม",
      "ผิด `WHERE` ทำงานได้เร็วขึ้นมากด้วย Vectorized Scan และ Compression"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-architecture.html" },

  { id: "HW-075", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "เมื่อมีการ `INSERT`, `UPDATE` หรือ `DELETE` ข้อมูลบนตาราง InnoDB ใน MySQL DB System ข้อมูลใน HeatWave Cluster จะอัปเดตตามอย่างไร?",
    options: [
      "Change Propagation จะส่งการเปลี่ยนแปลงจาก InnoDB ไปอัปเดตใน HeatWave Cluster แบบอัตโนมัติและ Real-Time",
      "ผู้ดูแลระบบต้องสั่ง Unload และ Reload ตารางทั้งตารางใหม่ด้วยตนเองทุกครั้งหลัง `INSERT` 1 แถว",
      "ข้อมูลใน HeatWave จะไม่อัปเดตตลอดไปจนกว่าจะลบ Cluster สร้างใหม่",
      "InnoDB จะถูกตั้งเป็น Read-Only ทันทีเมื่อเปิด HeatWave Cluster"
    ],
    answer: [0],
    explanation: "HeatWave มีกลไก Real-Time Change Propagation คอยส่งต่อการเปลี่ยนแปลงจาก InnoDB เข้าสู่หน่วยความจำของ HeatWave Nodes อัตโนมัติ ทำให้ Query วิเคราะห์ได้ข้อมูลสดใหม่ตลอดเวลา",
    wrongWhy: [
      "ถูกต้อง — Real-Time Change Propagation รักษาความสอดคล้องของข้อมูลโดยไม่ต้อง Reload เอง",
      "ผิด ไม่ต้อง Manual Reload ทุกครั้งที่ข้อมูลเปลี่ยน",
      "ผิด ข้อมูลซิงก์แบบต่อเนื่อง",
      "ผิด OLTP Writes บน InnoDB ยังทำงานได้ตามปกติ"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-change-propagation.html" },

  { id: "HW-076", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "ก่อนที่ Query จะสามารถ Offload ไปทำงานบน HeatWave Cluster ได้ ผู้ใช้ต้องกำหนด Secondary Engine และสั่งโหลดตารางอย่างไร (กรณีไม่ได้ใช้ Autopilot โหลดให้)?",
    options: [
      "`ALTER TABLE tbl SECONDARY_ENGINE=RAPID;` ตามด้วย `ALTER TABLE tbl SECONDARY_LOAD;`",
      "`CREATE INDEX idx_hw ON tbl(*) USING HEATWAVE;`",
      "`SELECT * FROM tbl INTO HEATWAVE;`",
      "`FLUSH PRIVILEGES TO HEATWAVE;`"
    ],
    answer: [0],
    explanation: "HeatWave ใช้ชื่อ Secondary Engine ภายในว่า `RAPID` คำสั่งพื้นฐานคือกำหนด `SECONDARY_ENGINE=RAPID` แล้วสั่ง `SECONDARY_LOAD` (หรือใช้ `heatwave_load` ของ Autopilot ช่วยทำให้อัตโนมัติ)",
    wrongWhy: [
      "ถูกต้อง — `SECONDARY_ENGINE=RAPID` และ `SECONDARY_LOAD` เป็นคำสั่งกำหนดและโหลดตารางเข้า HeatWave",
      "ผิด ไม่มี Syntax `USING HEATWAVE` ใน `CREATE INDEX`",
      "ผิด ไม่มี Syntax `INTO HEATWAVE`",
      "ผิด `FLUSH PRIVILEGES` ใช้รีโหลดสิทธิ์บัญชีผู้ใช้"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-loading-data-manual.html" },

  { id: "HW-077", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "ถ้าต้องการตรวจสอบจากคำสั่ง `EXPLAIN` ว่า Query ถูก MySQL Optimizer ส่งไปประมวลผลที่ HeatWave Cluster (`RAPID`) จริงหรือไม่ สังเกตจากคอลัมน์ `Extra` อย่างไร?",
    options: [
      "จะปรากฏข้อความ `Using secondary engine RAPID` ในส่วน `Extra` ของ `EXPLAIN`",
      "จะปรากฏข้อความ `Using MyISAM disk scan`",
      "จะปรากฏข้อความ `Full InnoDB deadlock`",
      "จะปรากฏข้อความ `Skipped optimizer`"
    ],
    answer: [0],
    explanation: "เมื่อรัน `EXPLAIN <query>` หาก Query ถูก Offload ไปยัง HeatWave Cluster คอลัมน์ `Extra` จะระบุ `Using secondary engine RAPID`",
    wrongWhy: [
      "ถูกต้อง — `Using secondary engine RAPID` ยืนยันว่า Query วิ่งบน HeatWave",
      "ผิด ไม่เกี่ยวข้องกับ MyISAM",
      "ผิด ไม่ใช่ข้อความจาก `EXPLAIN` ของ HeatWave",
      "ผิด ไม่มีข้อความนี้"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-verifying-query-offload.html" },

  { id: "HW-078", domain: "4", objective: "4.1", type: "multi", difficulty: "understand",
    question: "ข้อใดถูกต้องเกี่ยวกับสถาปัตยกรรมและความสัมพันธ์ระหว่าง MySQL DB System กับ HeatWave Cluster? (เลือก 2 ข้อ)",
    options: [
      "HeatWave Cluster เป็นโหนดหน่วยความจำที่แนบ (Attach) อยู่กับ MySQL DB System เพื่อเร่งงาน Analytics/Lakehouse/ML/GenAI",
      "หาก HeatWave Node ตัวใดตัวหนึ่งล้มเหลว ระบบมี Recovery อัตโนมัติ (และสามารถโหลดข้อมูลคืนจาก InnoDB/Object Storage โดยไม่เสียข้อมูลต้นฉบับ)",
      "HeatWave Cluster สามารถทำงานได้โดยลำพังแม้ลบ MySQL DB System ทิ้งไปแล้ว",
      "InnoDB ไม่ต้องเก็บข้อมูลบนดิสก์อีกต่อไปเมื่อเปิดใช้ HeatWave"
    ],
    answer: [0, 1],
    explanation: "HeatWave Cluster ต้องทำงานคู่กับ MySQL DB System เสมอ ข้อมูลหลักอยู่ที่ InnoDB บนดิสก์ และหาก Node มีปัญหา Autopilot/Cluster Recovery จะกู้คืนข้อมูลกลับเข้าหน่วยความจำอัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — HeatWave Cluster แนบอยู่กับ DB System",
      "ถูกต้อง — ข้อมูลต้นฉบับปลอดภัยใน InnoDB/Object Storage และมี Auto Error Recovery",
      "ผิด HeatWave ไม่สามารถทำงานโดดๆ โดยไม่มี MySQL DB System",
      "ผิด InnoDB ยังคงเก็บข้อมูลถาวรบน Block Storage ตามเดิม"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-architecture.html" },

  { id: "HW-079", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "บริษัทเพิ่ม HeatWave Cluster เรียบร้อยแล้ว แต่เมื่อรันคำสั่ง `SELECT COUNT(*) FROM orders JOIN customers ...` กลับพบว่ายังช้าอยู่และ `EXPLAIN` ไม่แสดง `Using secondary engine RAPID` สาเหตุแรกที่ควรตรวจคืออะไร?",
    options: [
      "ตรวจสอบว่าตาราง `orders` และ `customers` ถูกกำหนด `SECONDARY_ENGINE=RAPID` และโหลดเข้าสู่ HeatWave (`SECONDARY_LOAD` หรือ `heatwave_load`) แล้วหรือยัง",
      "ตรวจสอบว่าเปลี่ยน Storage Engine ของตารางเป็น `MEMORY` แล้วหรือยัง",
      "ตรวจสอบว่าปิด `use_secondary_engine` เป็น `OFF` แล้วหรือยัง",
      "ตรวจสอบว่าได้ลบ Primary Key ออกทั้งหมดแล้วหรือยัง"
    ],
    answer: [0],
    explanation: "Query จะ Offload ไป HeatWave ก็ต่อเมื่อทุกตารางที่ Query นั้นใช้งานถูกโหลดเข้าสู่ HeatWave แล้ว (รวมถึง `use_secondary_engine` เปิดอยู่และ Query ไม่มี Feature ที่ไม่รองรับ)",
    wrongWhy: [
      "ถูกต้อง — ตารางต้องถูก Load เข้า HeatWave ก่อนจึงจะ Offload ได้",
      "ผิด ตารางต้องเป็น InnoDB ไม่ใช่ MEMORY Engine",
      "ผิด ต้องตั้ง `use_secondary_engine = ON` (หรือ `FORCED`) ไม่ใช่ `OFF`",
      "ผิด ไม่ควรลบ Primary Key"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-verifying-query-offload.html" },

  { id: "HW-080", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "หากต้องการทดสอบบังคับให้คำสั่ง SQL พยายามใช้ HeatWave Cluster เท่านั้น (และคืน Error ทันทีหาก Offload ไม่ได้) ใน Session ปัจจุบัน ควรตั้งค่า System Variable ใด?",
    options: [
      "`SET SESSION use_secondary_engine = FORCED;`",
      "`SET SESSION innodb_flush_log_at_trx_commit = 0;`",
      "`SET GLOBAL read_only = ON;`",
      "`SET SESSION sql_mode = 'TRADITIONAL';`"
    ],
    answer: [0],
    explanation: "ค่า `use_secondary_engine` มี 3 แบบคือ `ON` (ค่าเริ่มต้น ให้ Optimizer เลือก), `OFF` (ปิด Offload) และ `FORCED` (บังคับ Offload หรือแจ้ง Error หากไม่สามารถรันบน HeatWave ได้)",
    wrongWhy: [
      "ถูกต้อง — `FORCED` ใช้ตรวจสอบเหตุผลที่ Query ไม่ยอม Offload ไป HeatWave",
      "ผิด พารามิเตอร์นี้เกี่ยวกับการเขียน Redo Log ของ InnoDB",
      "ผิด เกี่ยวกับการตั้งค่า Read-Only ของเซิร์ฟเวอร์",
      "ผิด เกี่ยวกับกฎความเข้มงวดของชนิดข้อมูล SQL"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-sysvar-use-secondary-engine.html" },

  { id: "HW-081", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "MySQL Autopilot คืออะไรภายในบริการ MySQL HeatWave?",
    options: [
      "ชุดความสามารถ Machine Learning-based Automation ที่ช่วยจัดการตั้งแต่การประเมินขนาด Cluster, โหลดข้อมูล, ปรับแผน Query และดูแลการทำงานในหน่วยความจำอัตโนมัติ",
      "ระบบขับเคลื่อนรถยนต์ไร้คนขับของ Oracle",
      "เครื่องมือวาดแผนภาพ Flowchart ใน MySQL Workbench",
      "โปรแกรมเปลี่ยนรหัสผ่านผู้ดูแลระบบทุก 1 ชั่วโมง"
    ],
    answer: [0],
    explanation: "MySQL Autopilot ใช้โมเดล ML วิเคราะห์ลักษณะข้อมูลและ Workload เพื่อทำ Automation แทนการจูนด้วยมือทั้งฝั่ง System Setup, Data Load, Query Execution และ Failure Handling",
    wrongWhy: [
      "ถูกต้อง — MySQL Autopilot ใช้ ML เพื่อบริหารและปรับแต่ง HeatWave อัตโนมัติ",
      "ผิด ไม่เกี่ยวข้องกับยานยนต์",
      "ผิด ไม่ใช่เครื่องมือวาดแผนภาพ",
      "ผิด ไม่ใช่ตัวเปลี่ยนรหัสผ่าน"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot.html" },

  { id: "HW-082", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ความสามารถใดของ MySQL Autopilot ที่ช่วยวิเคราะห์ขนาดข้อมูลของตารางที่เลือกแล้วแนะนำจำนวน HeatWave Nodes ที่เหมาะสมก่อนจะเปิด Cluster จริง?",
    options: [
      "Auto Provisioning (ประเมินจำนวนโหนดและหน่วยความจำที่ต้องการ)",
      "Auto Unload",
      "Auto Thread Pooling",
      "Auto Query Plan Improvement"
    ],
    answer: [0],
    explanation: "Auto Provisioning สุ่มตัวอย่างข้อมูล (Sampling) ของตารางเพื่อทำนายหน่วยความจำที่ต้องใช้และแนะนำจำนวนโหนด HeatWave ที่แม่นยำ ช่วยลดการเดาขนาด Cluster",
    wrongWhy: [
      "ถูกต้อง — Auto Provisioning คำนวณขนาด Cluster ที่เหมาะสมล่วงหน้า",
      "ผิด Auto Unload ใช้ถอดตารางที่ไม่ค่อยถูกใช้งานออกจาก RAM เมื่อหน่วยความจำเต็ม",
      "ผิด Auto Thread Pooling จัดการจำนวน Thread สำหรับงาน OLTP Concurrency สูง",
      "ผิด Auto Query Plan Improvement เรียนรู้จากสถิติ Query ที่รันจริงเพื่อปรับ Execution Plan"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot-provisioning.html" },

  { id: "HW-083", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ความสามารถ 'Auto Encoding' และ 'Auto Data Placement' ใน MySQL Autopilot ช่วยปรับปรุงประสิทธิภาพของ HeatWave Cluster อย่างไร?",
    options: [
      "Auto Encoding เลือกวิธีบีบอัด/เข้ารหัสคอลัมน์ (เช่น Dictionary vs Variable-Length) ให้ประหยัด RAM และเร็วขึ้น ส่วน Auto Data Placement เลือกคอลัมน์ Partitioning เพื่อลดการส่งข้อมูลข้ามโหนดตอน JOIN/GROUP BY",
      "Auto Encoding แปลงข้อความภาษาไทยเป็นภาษาอังกฤษอัตโนมัติ",
      "Auto Data Placement ย้ายตารางไปไว้ใน Object Storage ทันทีหลังโหลด",
      "ทั้งคู่ใช้สำหรับตั้งค่ารหัสผ่านของ Compute Jump Host"
    ],
    answer: [0],
    explanation: "Auto Encoding ลดขนาด Footprint ใน RAM และเพิ่มความเร็ว String/Column Scan ส่วน Auto Data Placement กระจายแถวข้าม HeatWave Nodes ตาม Key ที่ลด Network Shuffle ระหว่างโหนด",
    wrongWhy: [
      "ถูกต้อง — ทั้งคู่ช่วยประหยัด RAM และลด Data Movement ระหว่างโหนด",
      "ผิด การเข้ารหัสคอลัมน์ (Column Encoding) เป็นเทคนิคบีบอัดข้อมูล ไม่ใช่การแปลภาษา",
      "ผิด Auto Data Placement จัดวางพาร์ติชันในหน่วยความจำของ HeatWave Nodes",
      "ผิด ไม่เกี่ยวข้องกับการตั้งรหัสผ่าน"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot.html" },

  { id: "HW-084", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "เมื่อหน่วยความจำของ HeatWave Cluster ใกล้เต็มเนื่องจากมีตารางถูกโหลดไว้จำนวนมาก ฟีเจอร์ใดของ Autopilot จะช่วยถอดตารางที่ไม่ค่อยได้ Query ออกจาก RAM อัตโนมัติ (และยังคงอยู่บน InnoDB)?",
    options: [
      "Auto Unload",
      "Auto Parallel Load",
      "Auto Provisioning",
      "Auto Error Recovery"
    ],
    answer: [0],
    explanation: "Auto Unload ติดตามความถี่ในการใช้งานตารางใน HeatWave และเลือก Unload ตารางที่ไม่ได้ใช้นานออกจาก RAM เพื่อเปิดพื้นที่ให้ตารางที่ถูกใช้งานบ่อยกว่า",
    wrongWhy: [
      "ถูกต้อง — Auto Unload จัดการพื้นที่หน่วยความจำเมื่อ RAM ใกล้เต็ม",
      "ผิด Auto Parallel Load ช่วยโหลดตารางเข้า HeatWave แบบขนานและเลือกคอลัมน์อัตโนมัติ",
      "ผิด Auto Provisioning ใช้ประเมินจำนวนโหนด",
      "ผิด Auto Error Recovery ใช้กู้คืนเมื่อ Node ขัดข้อง"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot-unload.html" },

  { id: "HW-085", domain: "4", objective: "4.2", type: "multi", difficulty: "understand",
    question: "ข้อใดคือความสามารถของ MySQL Autopilot ที่ทำงานโดยอัตโนมัติเพื่อเพิ่มประสิทธิภาพและความเสถียร? (เลือก 3 ข้อ)",
    options: [
      "Auto Parallel Load (ปรับจูนระดับ Parallelism และโหลดตารางเข้าหน่วยความจำอย่างรวดเร็ว)",
      "Auto Query Plan Improvement (เรียนรู้จากสถิติการรัน Query เพื่อปรับปรุง Execution Plan รอบถัดไป)",
      "Auto Scheduling & Auto Error Recovery (จัดลำดับงานและกู้ข้อมูลเข้าหน่วยความจำใหม่เมื่อเกิดความล้มเหลวของโหนด)",
      "Auto Schema Deletion (ลบตารางที่ไม่มีคน Query ออกจากดิสก์ InnoDB ถาวร)",
      "Auto Public Exposure (เปิด Public IP อัตโนมัติเมื่อ Query ช้า)"
    ],
    answer: [0, 1, 2],
    explanation: "Autopilot ประกอบด้วย 9+ ฟังก์ชัน เช่น Auto Provisioning, Auto Parallel Load, Auto Encoding, Auto Data Placement, Auto Scheduling, Auto Query Plan Improvement, Auto Change Propagation, Auto Error Recovery, Auto Unload และ Auto Thread Pooling",
    wrongWhy: [
      "ถูกต้อง — เป็นความสามารถของ Autopilot",
      "ถูกต้อง — ปรับปรุง Plan จาก Feedback ของ Query จริง",
      "ถูกต้อง — จัดการคิวงานและฟื้นฟู Cluster อัตโนมัติ",
      "ผิด Autopilot ไม่เคยลบตารางผู้ใช้ออกจาก InnoDB",
      "ผิด ไม่มีการเปิด Public IP อัตโนมัติ"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot.html" },

  { id: "HW-086", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "ระบบ OLTP มีผู้ใช้งานพร้อมกันพุ่งสูงจาก 200 Connections เป็น 3,000 Connections ทำให้ MySQL DB System เกิด Context Switching สูงมาก ฟีเจอร์ Autopilot ใดที่ช่วยควบคุม Thread Concurrency บน DB System ได้อัตโนมัติ?",
    options: [
      "Auto Thread Pooling",
      "Auto Unload",
      "HeatWave Lakehouse",
      "Auto Encoding"
    ],
    answer: [0],
    explanation: "Auto Thread Pooling ใช้ Machine Learning ปรับพารามิเตอร์ Thread Pool แบบ Dynamic ให้เหมาะกับ Workload ป้องกันภาวะ Thread Contention และช่วยให้ Throughput เสถียรเมื่อ Connections สูง",
    wrongWhy: [
      "ถูกต้อง — Auto Thread Pooling จัดการ Connection Concurrency บน DB System",
      "ผิด Auto Unload จัดการ RAM ของ HeatWave Cluster",
      "ผิด Lakehouse ใช้ Query ไฟล์ใน Object Storage",
      "ผิด Auto Encoding ใช้บีบอัดคอลัมน์ใน HeatWave Cluster"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot-thread-pooling.html" },

  { id: "HW-087", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "Stored Procedure ใดของ Autopilot ที่นิยมเรียกใช้ใน SQL เพื่อช่วยโหลดข้อมูลหลายตารางหรือทั้ง Schema เข้า HeatWave Cluster พร้อมคำแนะนำอัตโนมัติ (Dry-run หรือ Load ทันที)?",
    options: [
      "`CALL sys.heatwave_load(...)`",
      "`CALL sys.innodb_reset_all()`",
      "`CALL mysql.drop_cluster()`",
      "`CALL heatwave.export_csv()`"
    ],
    answer: [0],
    explanation: "`sys.heatwave_load(JSON_ARRAY('schema_name'), NULL)` เป็น Autopilot routine ที่ช่วยวิเคราะห์ ตรวจสอบ และโหลดตารางเข้าสู่ HeatWave Cluster โดยอัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — `sys.heatwave_load` เป็น Stored Procedure หลักของ Autopilot สำหรับโหลดข้อมูล",
      "ผิด ไม่มี Stored Procedure ชื่อนี้",
      "ผิด ไม่มี Stored Procedure ชื่อนี้",
      "ผิด ไม่มี Stored Procedure ชื่อนี้"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot-advisor.html" },

  { id: "HW-088", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "ความสามารถ 'Auto Shape Prediction' ใน MySQL Autopilot ช่วยลดต้นทุนหรือแก้ปัญหาใดให้กับองค์กร?",
    options: [
      "วิเคราะห์สถิติการใช้งานจริงเพื่อแนะนำ Compute Shape ที่เหมาะสมสำหรับ MySQL DB System (ไม่ Oversize เกินจำเป็นและไม่ Undersize จนคอขวด)",
      "เปลี่ยนรูปทรงกราฟใน Power BI ให้เป็นวงกลม",
      "บีบอัดไฟล์รูปภาพ JPEG ใน Object Storage",
      "ย้ายฐานข้อมูลข้าม Cloud Provider อัตโนมัติทุกชั่วโมง"
    ],
    answer: [0],
    explanation: "Auto Shape Prediction (ส่วนหนึ่งของ Autopilot) ใช้ ML ประเมิน Memory และ Buffer Pool Workload เพื่อแนะนำ DB System Shape ที่เหมาะสมที่สุด",
    wrongWhy: [
      "ถูกต้อง — ช่วย Optimize ขนาด Compute Shape ของ DB System",
      "ผิด ไม่เกี่ยวกับกราฟ BI",
      "ผิด ไม่เกี่ยวกับรูปภาพ JPEG",
      "ผิด ไม่ได้ย้ายข้าม Cloud อัตโนมัติ"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot.html" },

  { id: "HW-089", domain: "4", objective: "4.3", type: "single", difficulty: "recall",
    question: "HeatWave Lakehouse รองรับการ Query ข้อมูลจากไฟล์รูปแบบใดใน OCI Object Storage หรือ Amazon S3 ได้โดยตรง?",
    options: [
      "Parquet, CSV, Avro, JSON รวมถึงไฟล์ Export จาก Aurora/Redshift",
      "เฉพาะไฟล์ `.exe` และ `.dll` เท่านั้น",
      "เฉพาะไฟล์วิดีโอ `.mp4` เท่านั้น",
      "เฉพาะไฟล์ `.docx` ของ Microsoft Word เท่านั้น"
    ],
    answer: [0],
    explanation: "HeatWave Lakehouse รองรับไฟล์ข้อมูลโครงสร้างและกึ่งโครงสร้างหลัก ได้แก่ CSV, Apache Parquet, Apache Avro, JSON (และไฟล์ Export จาก Aurora/Redshift)",
    wrongWhy: [
      "ถูกต้อง — รองรับ Parquet, CSV, Avro, JSON และ Aurora/Redshift exports",
      "ผิด Executable files ไม่ใช่ไฟล์ข้อมูลเชิงวิเคราะห์",
      "ผิด ไฟล์วิดีโอไม่รองรับใน Lakehouse SQL",
      "ผิด สำหรับเอกสารข้อความ (PDF/TXT/DOCX) จะใช้ในความสามารถ HeatWave GenAI Vector Store ไม่ใช่ Lakehouse Structured Tables"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/heatwave-lakehouse.html" },

  { id: "HW-090", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ข้อดีสำคัญของการเก็บข้อมูลประวัติย้อนหลัง (Historical Logs / Archive Data) ขนาดหลายร้อย TB ใน OCI Object Storage แล้วใช้ HeatWave Lakehouse Query ร่วมกับตาราง InnoDB ปัจจุบันคือข้อใด?",
    options: [
      "ประหยัดพื้นที่ Block Storage ของ InnoDB เพราะข้อมูลไฟล์ใหญ่ถูกเก็บใน Object Storage ราคาถูก และโหลดเฉพาะส่วนที่ต้องการเข้า HeatWave ด้วย SQL เดียวกันได้โดยไม่ต้องทำ ETL",
      "ทำให้ไฟล์ใน Object Storage รองรับการสั่ง `UPDATE` และ `DELETE` ระดับแถวแบบ OLTP Transaction ได้เหมือน InnoDB",
      "ไม่จำเป็นต้องสร้าง HeatWave Cluster ก็สามารถรัน Lakehouse ได้",
      "ลบไฟล์ใน Object Storage ออกทันทีหลังสร้าง External Table"
    ],
    answer: [0],
    explanation: "HeatWave Lakehouse เก็บข้อมูลขนาดมหึมาไว้ใน Object Storage ที่ราคาถูกกว่า Block Storage และใช้ HeatWave Nodes โหลด/ประมวลผลด้วยความเร็วสูงและ JOIN กับ InnoDB Tables ได้ทันที",
    wrongWhy: [
      "ถูกต้อง — Cost-effective storage (Object Storage) + In-Memory speed + Join กับ InnoDB ได้โดยไร้ ETL",
      "ผิด ตาราง Lakehouse (External Tables) ใน Object Storage มีไว้สำหรับวิเคราะห์ (Read/Append) ไม่ใช่ OLTP `UPDATE`/`DELETE` รายแถว",
      "ผิด Lakehouse ต้องอาศัย HeatWave Cluster ในการประมวลผลและโหลดข้อมูล",
      "ผิด ข้อมูลต้นทางยังคงอยู่ใน Object Storage"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-lakehouse.html" },

  { id: "HW-091", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "ในการสร้างตาราง Lakehouse (External Table) เพื่อชี้ไปยังไฟล์ใน OCI Object Storage ตารางนั้นจะใช้ `ENGINE` และ `SECONDARY_ENGINE` ใด?",
    options: [
      "`ENGINE=lakehouse` และ `SECONDARY_ENGINE=RAPID`",
      "`ENGINE=MyISAM` และ `SECONDARY_ENGINE=NULL`",
      "`ENGINE=MEMORY` และ `SECONDARY_ENGINE=BLACKHOLE`",
      "`ENGINE=ARCHIVE` และ `SECONDARY_ENGINE=CSV`"
    ],
    answer: [0],
    explanation: "ตาราง HeatWave Lakehouse สร้างด้วย `ENGINE=lakehouse` และ `SECONDARY_ENGINE=RAPID` (พร้อมระบุ `ENGINE_ATTRIBUTE` ชี้ไปยังไฟล์/Bucket ใน Object Storage) จากนั้นโหลดเข้า HeatWave ด้วย `SECONDARY_LOAD` หรือ `sys.heatwave_load`",
    wrongWhy: [
      "ถูกต้อง — Lakehouse tables ใช้ `ENGINE=lakehouse SECONDARY_ENGINE=RAPID`",
      "ผิด MyISAM ไม่ใช่ Lakehouse Engine",
      "ผิด MEMORY และ BLACKHOLE ไม่เกี่ยวข้องกับ Lakehouse",
      "ผิด ARCHIVE/CSV ไม่ใช่ Lakehouse Engine"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-lakehouse-create-tables.html" },

  { id: "HW-092", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "MySQL Autopilot ช่วยอำนวยความสะดวกในการใช้งาน HeatWave Lakehouse อย่างไร (ผ่าน `sys.heatwave_load` กับ External Object Storage)?",
    options: [
      "ทำ Auto Schema Inference (เดาชนิดคอลัมน์และโครงสร้างจากไฟล์ CSV/Parquet/Avro อัตโนมัติ), ประมาณการใช้ RAM และทำ Auto Parallel Load จาก Object Storage",
      "สร้างบัญชีผู้ใช้ OS Linux บน Object Storage",
      "แปลงไฟล์ Parquet เป็นไฟล์ PDF เพื่อส่งพิมพ์",
      "ปิดการตรวจสอบสิทธิ์ IAM ของ OCI ทั้งหมด"
    ],
    answer: [0],
    explanation: "Autopilot Lakehouse ลดงานเขียน `CREATE TABLE` ด้วยมือจำนวนมาก โดยสแกนตัวอย่างไฟล์ใน Object Storage เพื่ออนุมาน Schema (Auto Schema Inference) และโหลดขนานเข้า HeatWave Nodes",
    wrongWhy: [
      "ถูกต้อง — Autopilot ทำ Schema Inference, Capacity Estimation และ Parallel Load ให้",
      "ผิด Object Storage ไม่มี OS User",
      "ผิด ไม่ได้แปลงเป็น PDF",
      "ผิด ยังต้องใช้ OCI IAM / Resource Principal / PAR อย่างปลอดภัย"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-lakehouse-autopilot.html" },

  { id: "HW-093", domain: "4", objective: "4.3", type: "multi", difficulty: "understand",
    question: "ข้อใดคือวิธีการยืนยันตัวตนหรืออนุญาตให้ MySQL HeatWave Lakehouse เข้าถึงไฟล์ใน OCI Object Storage ได้อย่างปลอดภัย? (เลือก 2 ข้อ)",
    options: [
      "ใช้ OCI Resource Principal (กำหนด IAM Policy ให้ `mysql-db-systems` อ่าน Object Storage Bucket ได้โดยไม่ต้องฝังกุญแจ)",
      "ใช้ Pre-Authenticated Request (PAR) URL ที่มีอายุจำกัด",
      "เปิด Object Storage Bucket เป็น Public Anonymous Access เพื่อให้ทั้งโลกดาวน์โหลดได้",
      "ส่งไฟล์ขึ้น GitHub Public Repository"
    ],
    answer: [0, 1],
    explanation: "บน OCI แนะนำให้ใช้ Resource Principal ร่วมกับ IAM Policy หรือใช้ Pre-Authenticated Request (PAR) ใน `ENGINE_ATTRIBUTE` เพื่อเข้าถึง Bucket แบบปลอดภัยโดยไม่เปิด Public",
    wrongWhy: [
      "ถูกต้อง — Resource Principal + IAM Policy เป็น Best Practice ระดับองค์กร",
      "ถูกต้อง — PAR ใช้เข้าถึง Object/Prefix ที่กำหนดแบบจำกัดเวลาได้",
      "ผิด การเปิด Public Bucket เสี่ยงต่อการรั่วไหลของข้อมูลองค์กร",
      "ผิด ไม่ใช่แหล่งจัดเก็บ Lakehouse ของ OCI"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/heatwave-lakehouse.html" },

  { id: "HW-094", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "ทีมวิเคราะห์ข้อมูลมีไฟล์ Clickstream จากเว็บแอปเก็บเป็น Parquet 50 TB ใน OCI Object Storage และมีตารางโปรไฟล์ลูกค้า 50 GB ใน InnoDB ต้องการเขียนคำสั่ง SQL `JOIN` ระหว่างข้อมูลทั้งสองชุดเพื่อดูพฤติกรรมลูกค้า VIP ควรใช้สถาปัตยกรรมใด?",
    options: [
      "สร้างตาราง `ENGINE=lakehouse` ชี้ไปที่ Parquet ใน Object Storage โหลดเข้า HeatWave Cluster แล้วรัน `SELECT ... JOIN` ร่วมกับตาราง InnoDB ใน Query เดียว",
      "ขยาย Block Storage ของ MySQL DB System เป็น 60 TB แล้วนำเข้า Parquet ทั้งหมดลง InnoDB",
      "ดาวน์โหลด Parquet 50 TB ลงมาเปิดด้วย Excel บนโน้ตบุ๊ก",
      "สร้างอีก 10 Standalone DB Systems เพื่อแยกเก็บไฟล์ Parquet เป็นฐานข้อมูลละปี"
    ],
    answer: [0],
    explanation: "HeatWave Lakehouse ออกแบบมาเพื่อสถานการณ์นี้โดยตรง: รวมไฟล์ Object Storage ขนาดใหญ่เข้ากับตาราง OLTP InnoDB ด้วย SQL `JOIN` เดียวในหน่วยความจำโดยไม่ต้อง Copy ข้อมูลลง InnoDB",
    wrongWhy: [
      "ถูกต้อง — Cross-Engine Join ระหว่าง Lakehouse และ InnoDB บน HeatWave Cluster",
      "ผิด สิ้นเปลืองค่าใช้จ่าย Block Storage และเสียเวลาทำ ETL นำเข้ามาก",
      "ผิด Excel ไม่สามารถเปิดข้อมูล 50 TB ได้",
      "ผิด เพิ่มความซับซ้อนและยัง JOIN ข้ามเครื่องไม่ได้โดยตรง"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/heatwave-lakehouse.html" },

  { id: "HW-095", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "เหตุใดไฟล์รูปแบบ Apache Parquet จึงมักให้ประสิทธิภาพในการโหลดและสืบค้นบน HeatWave Lakehouse ได้ดีกว่าไฟล์ CSV แบบข้อความธรรมดา?",
    options: [
      "เพราะ Parquet เป็นรูปแบบ Columnar Binary ที่มี Schema/Metadata และบีบอัดข้อมูลในตัว ทำให้ HeatWave อ่านเฉพาะคอลัมน์ที่ต้องการและ Decode ได้เร็วกว่า",
      "เพราะ CSV ไม่รองรับตัวเลขทศนิยมเลย",
      "เพราะ Parquet ไม่จำเป็นต้องใช้ RAM ของ HeatWave Cluster",
      "เพราะ CSV ต้องแปลงเป็นรูปภาพก่อนอ่าน"
    ],
    answer: [0],
    explanation: "Parquet เก็บข้อมูลแบบ Columnar พร้อม Statistics และ Encoding ในไฟล์ จึงสแกนเฉพาะคอลัมน์ที่เลือกได้เร็วกว่า CSV ที่ต้อง Parse ตัวอักษรทีละแถว",
    wrongWhy: [
      "ถูกต้อง — Columnar + Binary + Embedded Schema ทำให้โหลดและประมวลผลเร็วกว่า",
      "ผิด CSV เก็บตัวเลขทศนิยมเป็นข้อความได้ แต่ Parse ช้ากว่า",
      "ผิด ทั้ง Parquet และ CSV เมื่อโหลดเข้า HeatWave จะถูกจัดเก็บใน RAM ของ Cluster",
      "ผิด ไม่ได้แปลงเป็นรูปภาพ"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-lakehouse.html" },

  { id: "HW-096", domain: "4", objective: "4.3", type: "single", difficulty: "recall",
    question: "ความสามารถของ HeatWave Lakehouse สามารถรันได้บนระบบใด?",
    options: [
      "ทำงานร่วมกับ HeatWave Cluster เท่านั้น (ไม่ทำงานบน MySQL DB System ที่ไม่มี HeatWave Cluster)",
      "ทำงานได้บน MySQL Community Edition บน Windows Laptop โดยไม่ต้องมี HeatWave",
      "ทำงานได้เฉพาะบน Oracle Exadata Database Service",
      "ทำงานได้เฉพาะบน MyISAM Engine"
    ],
    answer: [0],
    explanation: "HeatWave Lakehouse เป็นความสามารถของ HeatWave Cluster จึงจำเป็นต้องเปิดใช้ MySQL DB System ที่มี HeatWave Cluster แนบอยู่ด้วย",
    wrongWhy: [
      "ถูกต้อง — ต้องมี HeatWave Cluster จึงจะใช้ Lakehouse ได้",
      "ผิด Community Edition ไม่มี HeatWave Lakehouse",
      "ผิด นั่นคือผลิตภัณฑ์ Oracle Database คนละตัวกัน",
      "ผิด ไม่เกี่ยวกับ MyISAM"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-lakehouse.html" },

  /* ================= DOMAIN 5 — HeatWave AutoML, GenAI & Career Path (24: 5.1=8, 5.2=8, 5.3=8) ================= */

  { id: "HW-097", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "ใน HeatWave AutoML คำสั่ง Stored Procedure ใดใช้สำหรับฝึก (Train) โมเดล Machine Learning จากตารางในฐานข้อมูลโดยอัตโนมัติ?",
    options: [
      "`CALL sys.ML_TRAIN('schema.table', 'target_column', JSON_OBJECT('task', '...'), @model);`",
      "`CALL sys.ML_DROP_ALL();`",
      "`CREATE ML_MODEL FROM CSV;`",
      "`ALTER SYSTEM TRAIN MODEL;`"
    ],
    answer: [0],
    explanation: "`sys.ML_TRAIN` เป็น Routine หลักในการทำ Automated Algorithm Selection, Feature Selection, Hyperparameter Tuning และบันทึกโมเดลที่ฝึกเสร็จแล้วลง Model Catalog",
    wrongWhy: [
      "ถูกต้อง — `sys.ML_TRAIN` ใช้ฝึกโมเดล AutoML ใน MySQL HeatWave",
      "ผิด ไม่มี Routine นี้",
      "ผิด ไม่มี DDL Syntax นี้ใน MySQL",
      "ผิด ไม่มีคำสั่ง `ALTER SYSTEM` ใน MySQL"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl-train.html" },

  { id: "HW-098", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "ความแตกต่างระหว่าง `sys.ML_PREDICT_ROW` กับ `sys.ML_PREDICT_TABLE` ใน HeatWave AutoML คือข้อใด?",
    options: [
      "`ML_PREDICT_ROW` ใช้ทำนายผลแบบ Real-Time สำหรับข้อมูล JSON 1 แถว ส่วน `ML_PREDICT_TABLE` ใช้ทำนายแบบ Batch สำหรับข้อมูลทั้งตารางและเขียนผลลงตารางปลายทาง",
      "`ML_PREDICT_ROW` ใช้ฝึกโมเดลใหม่ ส่วน `ML_PREDICT_TABLE` ใช้ลบโมเดล",
      "`ML_PREDICT_ROW` ใช้ได้เฉพาะข้อมูลข้อความ GenAI ส่วน `ML_PREDICT_TABLE` ใช้เฉพาะรูปภาพ",
      "ทั้งสอง Routine ใช้คำนวณเฉพาะค่าเฉลี่ย `AVG()` เท่านั้น"
    ],
    answer: [0],
    explanation: "`ML_PREDICT_ROW` รับ input เป็น JSON object 1 รายการเพื่อตอบกลับผลทำนายทันที ส่วน `ML_PREDICT_TABLE` ประมวลผลทั้งตารางนำเข้าและสร้างตารางผลลัพธ์",
    wrongWhy: [
      "ถูกต้อง — ROW สำหรับ 1 รายการ (Online/Real-time) และ TABLE สำหรับ Batch ทั้งตาราง",
      "ผิด การฝึกใช้ `ML_TRAIN` การลบใช้ `ML_MODEL_UNLOAD`/`DROP`",
      "ผิด ทั้งคู่ใช้กับโมเดล Tabular/Forecasting/Anomaly ของ AutoML",
      "ผิด ไม่ใช่ฟังก์ชัน Aggregate `AVG()`"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl-predict.html" },

  { id: "HW-099", domain: "5", objective: "5.1", type: "multi", difficulty: "recall",
    question: "ประเภทของปัญหา Machine Learning (Tasks) ใดบ้างที่ HeatWave AutoML รองรับโดยไม่ต้องเขียนโค้ด Python? (เลือก 3 ข้อ)",
    options: [
      "Classification และ Regression",
      "Time-Series Forecasting",
      "Anomaly Detection และ Recommendation",
      "Video Deepfake Generation",
      "3D CAD Mechanical Simulation"
    ],
    answer: [0, 1, 2],
    explanation: "HeatWave AutoML รองรับ 5 งานหลัก ได้แก่ Classification, Regression, Time-Series Forecasting, Anomaly Detection (Unsupervised/Semi-supervised) และ Recommendation",
    wrongWhy: [
      "ถูกต้อง — Classification (จำแนกกลุ่ม) และ Regression (ทำนายค่าต่อเนื่อง)",
      "ถูกต้อง — Time-Series Forecasting (พยากรณ์อนุกรมเวลา)",
      "ถูกต้อง — Anomaly Detection (ตรวจจับความผิดปกติ) และ Recommendation (แนะนำสินค้า/เนื้อหา)",
      "ผิด ไม่ได้สร้างวิดีโอ Deepfake",
      "ผิด ไม่ใช่ซอฟต์แวร์จำลองวิศวกรรม CAD"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl.html" },

  { id: "HW-100", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "Routine ใดใน HeatWave AutoML ที่ช่วยตอบคำถามด้าน Explainability เช่น 'เหตุใดโมเดลจึงทำนายว่าลูกค้ารายนี้มีโอกาสย้ายค่ายสูง และ Feature ใดมีอิทธิพลมากที่สุด?'",
    options: [
      "`sys.ML_EXPLAIN` (รวมถึง `ML_EXPLAIN_ROW` / `ML_EXPLAIN_TABLE`)",
      "`sys.ML_SCORE`",
      "`sys.ML_MODEL_LOAD`",
      "`sys.heatwave_load`"
    ],
    answer: [0],
    explanation: "`ML_EXPLAIN` ให้คำอธิบายทั้งระดับ Global (Feature Importance ของโมเดล) และระดับ Local/Prediction (สาเหตุเฉพาะแถวนั้นๆ) เพื่อความโปร่งใสและตรวจสอบได้",
    wrongWhy: [
      "ถูกต้อง — `ML_EXPLAIN` อธิบายเหตุผลเบื้องหลังการทำนายของโมเดล",
      "ผิด `ML_SCORE` ใช้ประเมินคะแนนความแม่นยำของโมเดล (เช่น Accuracy, F1, RMSE)",
      "ผิด `ML_MODEL_LOAD` ใช้โหลดโมเดลเข้าหน่วยความจำก่อนใช้งาน",
      "ผิด `heatwave_load` ใช้โหลดตารางเข้า Cluster"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl-explain.html" },

  { id: "HW-101", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "หลังจากฝึกโมเดลด้วย `ML_TRAIN` แล้ว หากต้องการวัดคุณภาพของโมเดลบนชุดข้อมูล Test Set (เช่น ดูค่า Accuracy, AUC หรือ RMSE) ต้องเรียกใช้ Routine ใด?",
    options: [
      "`sys.ML_SCORE`",
      "`sys.ML_MODEL_UNLOAD`",
      "`sys.ML_EMBED_TABLE`",
      "`SHOW ENGINE INNODB STATUS`"
    ],
    answer: [0],
    explanation: "`sys.ML_SCORE` ประเมินประสิทธิภาพของโมเดลที่ฝึกแล้วกับตาราง Test Data ตาม Metric ที่กำหนด (เช่น `accuracy`, `roc_auc`, `neg_root_mean_squared_error`)",
    wrongWhy: [
      "ถูกต้อง — `ML_SCORE` ใช้ประเมินคะแนนโมเดลบนชุดทดสอบ",
      "ผิด `ML_MODEL_UNLOAD` ใช้เอาโมเดลออกจาก RAM",
      "ผิด `ML_EMBED_TABLE` อยู่ในชุด HeatWave GenAI สำหรับสร้าง Vector Embeddings",
      "ผิด ใช้ดูสถานะ InnoDB ไม่ใช่ AutoML"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl-score.html" },

  { id: "HW-102", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "ธนาคารต้องการตรวจจับรายการรูดบัตรเครดิตที่ผิดปกติจากพฤติกรรมเดิมโดยที่ข้อมูลส่วนใหญ่ไม่มีป้ายกำกับ (Unlabeled Transactions) ควรตั้งค่า `task` ใน `sys.ML_TRAIN` เป็นแบบใด?",
    options: [
      "`anomaly_detection`",
      "`regression`",
      "`forecasting`",
      "`vector_store`"
    ],
    answer: [0],
    explanation: "การตรวจจับความผิดปกติ (Fraud / Outlier) ที่ไม่มี Label หรือมี Label น้อยมาก ใช้ `task: 'anomaly_detection'` ใน HeatWave AutoML",
    wrongWhy: [
      "ถูกต้อง — Anomaly Detection เหมาะกับการหาพฤติกรรมผิดปกติในธุรกรรม",
      "ผิด Regression ใช้ทำนายตัวเลขต่อเนื่องที่มี Label",
      "ผิด Forecasting ใช้พยากรณ์ค่าตามอนุกรมเวลา",
      "ผิด Vector Store เป็นความสามารถด้าน GenAI/RAG"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl-anomaly-detection.html" },

  { id: "HW-103", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "ก่อนเรียกใช้ `ML_PREDICT_ROW` หรือ `ML_SCORE` บนโมเดลที่บันทึกไว้ใน Model Catalog แต่ยังไม่ได้อยู่ในหน่วยความจำ ต้องทำขั้นตอนใดก่อน?",
    options: [
      "เรียก `CALL sys.ML_MODEL_LOAD(@model, NULL);` เพื่อโหลดโมเดลเข้าสู่หน่วยความจำของ HeatWave",
      "สั่ง `DROP TABLE` ตารางที่ใช้ฝึกโมเดลทั้งหมด",
      "รีสตาร์ต MySQL DB System ใหม่ทุกครั้ง",
      "ส่งออกโมเดลเป็นไฟล์ `.jar` แล้วรันบน Java"
    ],
    answer: [0],
    explanation: "โมเดลที่ฝึกเสร็จจะถูกเก็บใน `ML_SCHEMA_<user>.MODEL_CATALOG` เมื่อจะนำไป Predict/Explain/Score ต้องโหลดเข้า Memory ด้วย `ML_MODEL_LOAD` (และเมื่อเลิกใช้สามารถสั่ง `ML_MODEL_UNLOAD` เพื่อคืน RAM)",
    wrongWhy: [
      "ถูกต้อง — ต้อง `ML_MODEL_LOAD` โมเดลเข้า RAM ก่อนเรียกใช้งาน",
      "ผิด ไม่ต้องลบตารางต้นทาง",
      "ผิด ไม่ต้องรีสตาร์ต DB System",
      "ผิด โมเดลทำงานภายใน HeatWave ไม่ต้อง Export เป็น `.jar`"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl-model-load.html" },

  { id: "HW-104", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "ข้อดีของการทำ In-Database Machine Learning ด้วย HeatWave AutoML เทียบกับการดึงข้อมูลออกมาฝึกด้วย Scikit-Learn บนเซิร์ฟเวอร์ภายนอกคือข้อใด?",
    options: [
      "ไม่ต้องย้ายข้อมูล Sensitive ออกนอกฐานข้อมูล ลดเวลา ETL/Preprocessing, ใช้ SQL เรียกใช้ได้ทันที และประมวลผลแบบขนานบน HeatWave Cluster",
      "ไม่ต้องใช้ข้อมูลใดๆ ในการฝึกโมเดลเลย",
      "โมเดล AutoML ใน HeatWave ไม่ต้องใช้ RAM เลยแม้แต่ไบต์เดียว",
      "ทำให้ตาราง InnoDB เปลี่ยนเป็นฐานข้อมูล MongoDB อัตโนมัติ"
    ],
    answer: [0],
    explanation: "HeatWave AutoML ประมวลผล ณ จุดที่ข้อมูลอยู่ (In-Database) ช่วยตัดความเสี่ยงจาก Data Movement และลด Pipeline ซับซ้อนสำหรับ SQL Developers/Analysts",
    wrongWhy: [
      "ถูกต้อง — ปลอดภัย เร็ว แบบ Zero-ETL และใช้งานผ่าน SQL",
      "ผิด การฝึก ML ยังคงต้องใช้ข้อมูลฝึกในตาราง",
      "ผิด การฝึกและการ Load โมเดลใช้ RAM ของ HeatWave Cluster",
      "ผิด ไม่ได้เปลี่ยนฐานข้อมูลเป็น MongoDB"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-automl.html" },

  { id: "HW-105", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "ชนิดข้อมูล (Data Type) เฉพาะทางใน MySQL HeatWave ที่ใช้จัดเก็บ Vector Embeddings สำหรับการค้นหาความคล้ายคลึง (Similarity Search) และ RAG คือข้อใด?",
    options: [
      "`VECTOR(N)` (เช่น `VECTOR(384)`)",
      "`BLOB_VECTOR_3D`",
      "`AI_TEXT_ARRAY`",
      "`GEOMETRY_LLM`"
    ],
    answer: [0],
    explanation: "MySQL 9.x / HeatWave GenAI เพิ่ม Data Type `VECTOR(N)` สำหรับเก็บเวกเตอร์ตัวเลขทศนิยมความยาว N มิติ พร้อมฟังก์ชันเช่น `DISTANCE()` / `VECTOR_DISTANCE`",
    wrongWhy: [
      "ถูกต้อง — `VECTOR(N)` เป็น Native Vector Data Type",
      "ผิด ไม่มีชนิดข้อมูลชื่อนี้",
      "ผิด ไม่มีชนิดข้อมูลชื่อนี้",
      "ผิด ไม่มีชนิดข้อมูลชื่อนี้"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai.html" },

  { id: "HW-106", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "Automated Vector Store ใน HeatWave GenAI ช่วยลดขั้นตอนยุ่งยากให้นักพัฒนาอย่างไร?",
    options: [
      "อ่านเอกสารองค์กร (เช่น PDF, TXT, HTML, DOCX) จาก OCI Object Storage แล้วแบ่ง Chunk, สร้าง Embeddings และเก็บลงตาราง Vector Store ใน HeatWave ให้โดยอัตโนมัติด้วยคำสั่งเดียว",
      "สร้างเว็บไซต์ WordPress สำเร็จรูปให้โดยอัตโนมัติ",
      "ส่งเอกสารทั้งหมดของบริษัทออกไปเผยแพร่บนเว็บไซต์สาธารณะเพื่อฝึก Public LLM",
      "บีบอัดไฟล์ PDF ให้เหลือขนาด 1 KB โดยลบข้อความทิ้ง"
    ],
    answer: [0],
    explanation: "HeatWave GenAI Vector Store (`VECTOR_STORE_LOAD`) ทำ Document Ingestion, Parsing, Chunking และ Embedding Generation ภายในระบบเดียว โดยข้อมูลไม่ออกไปยัง Third-Party Vector DB",
    wrongWhy: [
      "ถูกต้อง — Automated Vector Store จัดการ Pipeline ตั้งแต่เอกสารใน Object Storage จนถึง Vector Table อัตโนมัติ",
      "ผิด ไม่เกี่ยวข้องกับ WordPress",
      "ผิด ข้อมูลยังคงเป็นส่วนตัวภายในระบบของคุณ",
      "ผิด ระบบแบ่ง Chunk เพื่อทำ Embeddings โดยรักษาเนื้อหาครบถ้วน"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai-vector-store.html" },

  { id: "HW-107", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "รูปแบบ Retrieval-Augmented Generation (RAG) ใน HeatWave GenAI (`ML_RAG`) ทำงานอย่างไร?",
    options: [
      "แปลงคำถามผู้ใช้เป็น Vector, ค้นหา Chunk เอกสารที่เกี่ยวข้องที่สุดจาก HeatWave Vector Store แล้วส่งบริบทนั้นให้ In-Database LLM (หรือ OCI GenAI) สร้างคำตอบที่แม่นยำและอ้างอิงแหล่งที่มาได้",
      "ให้ LLM เดาคำตอบจากความจำเดิมโดยไม่อ่านเอกสารขององค์กรเลย",
      "ลบตารางฐานข้อมูลเก่าออกแล้วสร้างตารางใหม่ทุกครั้งที่มีคนถาม",
      "แปลคำถามผู้ใช้เป็นรหัส Morse"
    ],
    answer: [0],
    explanation: "RAG ช่วยลดอาการ Hallucination ของ LLM โดยดึงบริบทจริงจาก Vector Store ใน HeatWave มาประกอบคำตอบ พร้อมระบุ Citation ของเอกสารอ้างอิง",
    wrongWhy: [
      "ถูกต้อง — Retrieve บริบทจาก Vector Store + Augment Prompt + Generate คำตอบ",
      "ผิด การไม่ใช้เอกสารคือ Zero-shot ธรรมดา ไม่ใช่ RAG",
      "ผิด ไม่ได้ลบตาราง",
      "ผิด ไม่ได้แปลเป็นรหัส Morse"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai-rag.html" },

  { id: "HW-108", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "ความสามารถใดใน HeatWave GenAI ที่เปิดให้ผู้ใช้สนทนาโต้ตอบด้วยภาษาธรรมชาติ (Natural Language) กับฐานข้อมูลและเอกสารองค์กรแบบ Multi-Turn พร้อมจำบริบทการสนทนา และแปลงคำถามเป็น SQL ได้ด้วย?",
    options: [
      "HeatWave Chat (รวมถึง NL2SQL / Visual Studio Plugin)",
      "HeatWave Auto Unload",
      "MySQL Binary Log Dump",
      "OCI FastConnect Console"
    ],
    answer: [0],
    explanation: "HeatWave Chat (ใช้งานได้ทั้งผ่าน SQL `HEATWAVE_CHAT` และปลั๊กอิน MySQL HeatWave Studio / VS Code) รองรับการสนทนาต่อเนื่อง การค้นข้อมูลเอกสาร (RAG) และ NL2SQL",
    wrongWhy: [
      "ถูกต้อง — HeatWave Chat เป็นผู้ช่วยสนทนาภาษาธรรมชาติแบบ Integrated RAG + NL2SQL",
      "ผิด Auto Unload จัดการ RAM ของตาราง",
      "ผิด ไม่เกี่ยวข้องกับ GenAI Chat",
      "ผิด ไม่เกี่ยวข้องกับ GenAI Chat"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai-chat.html" },

  { id: "HW-109", domain: "5", objective: "5.2", type: "multi", difficulty: "understand",
    question: "จุดเด่นด้านความปลอดภัยและความคุ้มค่าของ In-Database LLMs ใน HeatWave GenAI คือข้อใด? (เลือก 2 ข้อ)",
    options: [
      "รองรับโมเดล LLM ภายในฐานข้อมูลโดยข้อมูลและ Prompt ไม่ต้องส่งออกไปนอกองค์กร (Data Privacy) และไม่ต้องจ่ายค่า API ภายนอกต่อ Token เพิ่มเมื่อใช้ In-DB LLMs",
      "ผสานรวม Vector Store, Embedding Model และ Relational Tables ใน MySQL HeatWave เดียวกันได้โดยไม่ต้องต่อระบบหลายเจ้า",
      "จำเป็นต้องตั้งค่า Vector Database แยกต่างหากบนคลาวด์อื่นเสมอ",
      "รองรับเฉพาะการสร้างรูปภาพ PNG เท่านั้น"
    ],
    answer: [0, 1],
    explanation: "HeatWave GenAI มี In-Database LLMs และ Embedding Models ในตัว ช่วยให้ข้อมูลไม่รั่วไหลออกนอกระบบ (รวมถึงเลือกต่อกับ OCI Generative AI service ได้ถ้าต้องการ) และลดความซับซ้อนของการดูแล Vector DB แยก",
    wrongWhy: [
      "ถูกต้อง — รักษา Data Privacy และรวมอยู่ในบริการ HeatWave",
      "ถูกต้อง — รวม Vector Store + Relational + LLM ในบริการเดียว",
      "ผิด จุดเด่นคือมี Vector Store ในตัว ไม่ต้องแยก Vector DB",
      "ผิด เน้นงาน Text Generation, Embeddings, RAG และ Chat"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai.html" },

  { id: "HW-110", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "ฝ่าย HR ต้องการสร้าง Chatbot ตอบคำถามพนักงานจากคู่มือนโยบายบริษัทที่เป็นไฟล์ PDF 500 ไฟล์ใน OCI Object Storage โดยต้องตอบอ้างอิงจากเอกสารล่าสุดและห้ามส่งข้อมูลภายในออกสู่ Public ChatGPT ควรใช้สถาปัตยกรรมใด?",
    options: [
      "ใช้ HeatWave GenAI สร้าง Automated Vector Store จากไฟล์ PDF ใน Object Storage แล้วใช้ `ML_RAG` / HeatWave Chat ร่วมกับ In-Database LLM",
      "อัปโหลดไฟล์ PDF ทั้ง 500 ไฟล์ขึ้น Public Web Server แล้วให้ผู้ใช้ Ctrl+F หาเอง",
      "ใช้ `sys.ML_TRAIN` โหมด `regression` ทำนายคำตอบภาษาไทย",
      "เปลี่ยน Storage Engine ของตารางเป็น `MyISAM` เพื่อเปิดโหมด Chatbot"
    ],
    answer: [0],
    explanation: "Automated Vector Store + `ML_RAG` / HeatWave Chat บน In-Database LLM ตอบโจทย์เรื่อง Privacy 100% และการสืบค้นเอกสาร PDF ใน Object Storage ได้ตรงจุด",
    wrongWhy: [
      "ถูกต้อง — HeatWave GenAI RAG + Automated Vector Store + In-DB LLM",
      "ผิด ไม่ใช่ Chatbot และเปิดเผยเอกสารภายในสู่สาธารณะ",
      "ผิด Regression ใช้ทำนายค่าตัวเลข ไม่ใช่การตอบคำถามจากเอกสาร",
      "ผิด MyISAM ไม่ได้เปิดใช้งาน Chatbot"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai-rag.html" },

  { id: "HW-111", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "Routine ใดใน HeatWave GenAI ใช้สำหรับสร้างข้อความตอบกลับจาก LLM โดยตรง หรือทำงาน RAG ร่วมกับ Vector Store ผ่าน SQL?",
    options: [
      "`sys.ML_GENERATE` และ `sys.ML_RAG`",
      "`sys.ML_SCORE` และ `sys.ML_EXPLAIN`",
      "`sys.heatwave_unload` และ `sys.diagnostics`",
      "`util.dumpInstance` และ `util.loadDump`"
    ],
    answer: [0],
    explanation: "`sys.ML_GENERATE` ใช้เรียก LLM สร้างข้อความ/สรุป/แปลจาก Prompt และ `sys.ML_RAG` ใช้ทำ Retrieval-Augmented Generation โดยค้นหาบริบทจาก Vector Store อัตโนมัติ",
    wrongWhy: [
      "ถูกต้อง — `ML_GENERATE` และ `ML_RAG` เป็น SQL Routines หลักของ HeatWave GenAI",
      "ผิด ใช้สำหรับ AutoML Scoring และ Explainability",
      "ผิด ไม่ใช่ Routine ของ GenAI",
      "ผิด เป็น Utility ของ MySQL Shell สำหรับ Migration"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai-routines.html" },

  { id: "HW-112", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "ประโยชน์ของการเก็บ `VECTOR` คอลัมน์ไว้ในตาราง Relational เดียวกันกับข้อมูลธุรกิจ (เช่น `product_id`, `category`, `price`, `embedding`) คือข้อใด?",
    options: [
      "สามารถทำ Hybrid Search ที่กรองเงื่อนไขธุรกิจด้วย SQL `WHERE` (เช่น `price < 5000 AND category = 'Laptop'`) ควบคู่กับการค้นหาความคล้ายคลึงของ Vector ได้ใน Query เดียว",
      "ทำให้ไม่ต้องกำหนด Primary Key ให้กับตารางอีกต่อไป",
      "บังคับให้ตารางห้ามมีคอลัมน์ชนิด `INT` หรือ `VARCHAR` ปนอยู่",
      "ทำให้ค้นหาได้เฉพาะข้อความที่ตรงกันแบบ `=` เป๊ะๆ เท่านั้น"
    ],
    answer: [0],
    explanation: "การรวม Vector และ Relational Attributes ในฐานข้อมูลเดียวช่วยให้ Filter เงื่อนไขโครงสร้าง (ราคา, หมวดหมู่, สิทธิ์ผู้ใช้) ร่วมกับ Semantic Similarity Search ได้แม่นยำและสอดคล้องแบบ ACID",
    wrongWhy: [
      "ถูกต้อง — Hybrid SQL Filtering + Vector Similarity Search ใน Query เดียว",
      "ผิด Primary Key ยังคงสำคัญต่อ InnoDB และ Vector Store",
      "ผิด ตารางมีคอลัมน์ปกติร่วมกับ `VECTOR` ได้",
      "ผิด Vector Search ค้นหาตามความหมาย (Semantic Similarity) ไม่ใช่แค่ Exact Match"
    ],
    refLink: "https://dev.mysql.com/doc/heatwave/en/mys-hw-genai.html" },

  { id: "HW-113", domain: "5", objective: "5.3", type: "single", difficulty: "recall",
    question: "รหัสการสอบรับรองอย่างเป็นทางการของ Oracle University สำหรับสาย Implementation ของ MySQL HeatWave คือรหัสใด?",
    options: [
      "1Z0-915-1 (MySQL HeatWave Implementation Associate)",
      "1Z0-1085-26 (OCI Foundations Associate)",
      "1Z0-1072-26 (OCI Architect Associate)",
      "1Z0-1144-26 (OCI Multicloud Foundations)"
    ],
    answer: [0],
    explanation: "หลังจากผ่านพื้นฐาน MySQL HeatWave Explorer แล้ว เส้นทางสายวิชาชีพถัดไปคือการสอบใบรับรอง MySQL HeatWave Implementation Associate รหัส `1Z0-915-1`",
    wrongWhy: [
      "ถูกต้อง — `1Z0-915-1` คือรหัสสอบ MySQL HeatWave Implementation Associate",
      "ผิด 1Z0-1085-26 เป็น OCI Foundations Associate",
      "ผิด 1Z0-1072-26 เป็น OCI Architect Associate",
      "ผิด 1Z0-1144-26 เป็น OCI Multicloud Foundations Associate"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-114", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "ลำดับการเรียนรู้ที่เหมาะสมบน Oracle MyLearn สำหรับผู้ที่เริ่มต้นจากศูนย์จนถึงระดับ Implementation Specialist ของ MySQL HeatWave คือข้อใด?",
    options: [
      "เริ่มจาก MySQL Explorer / MySQL HeatWave Explorer (ปูพื้นฐานและรับ Explorer Badge) → ต่อด้วยเส้นทาง MySQL HeatWave Implementation Associate (1Z0-915-1) และฝึก Lab ปฏิบัติจริง",
      "ข้ามไปสอบระดับ Exadata Database Machine Administrator ทันทีโดยไม่เรียน MySQL",
      "เรียนเฉพาะการติดตั้ง Windows 11 เท่านั้น",
      "สอบแค่ Explorer Assessment โดยไม่ต้องเข้าใจระบบเครือข่าย VCN หรือ SQL"
    ],
    answer: [0],
    explanation: "MySQL Explorer และ MySQL HeatWave Explorer เป็นจุดเริ่มต้นฟรีเพื่อสร้างรากฐาน ก่อนต่อยอดสู่ระดับ Associate Certification (`1Z0-915-1`) และ MySQL DBA/Developer Certification",
    wrongWhy: [
      "ถูกต้อง — ไต่ระดับจาก Explorer Badge ไปสู่ Implementation Associate (`1Z0-915-1`)",
      "ผิด Exadata เป็นผลิตภัณฑ์ Oracle Database ไม่ใช่ MySQL HeatWave",
      "ผิด ไม่ตรงกับเนื้อหา MySQL HeatWave",
      "ผิด การใช้งานจริงต้องเข้าใจ VCN, Security และ SQL ร่วมด้วย"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-115", domain: "5", objective: "5.3", type: "multi", difficulty: "understand",
    question: "ทักษะหลักใดบ้างที่ MySQL HeatWave Implementation Associate (`1Z0-915-1`) และผู้ดูแลระบบ MySQL Cloud ควรเชี่ยวชาญ? (เลือก 3 ข้อ)",
    options: [
      "การออกแบบ Deployment (Standalone, HA 3-node, Read Replicas) และ Backup/PITR",
      "การตั้งค่า VCN/Private Subnet/NSG/Bastion และการ Migrate ข้อมูลด้วย MySQL Shell (`util.loadDump`)",
      "การบริหารจัดการ HeatWave Cluster, Autopilot, Lakehouse และ AutoML/GenAI เบื้องต้น",
      "การซ่อมแซมแผ่นวงจรฮาร์ดแวร์ในศูนย์ข้อมูล OCI ด้วยหัวแร้ง",
      "การเขียน Kernel Driver ของ macOS"
    ],
    answer: [0, 1, 2],
    explanation: "ผู้เชี่ยวชาญ MySQL HeatWave ต้องเข้าใจครบทั้ง Provisioning/HA/Backup, Secure Connectivity & Migration, และ HeatWave Cluster/Autopilot/Lakehouse/ML",
    wrongWhy: [
      "ถูกต้อง — เป็นหัวใจของ DB System Administration",
      "ถูกต้อง — เป็นทักษะ Connectivity และ Migration ที่ใช้จริง",
      "ถูกต้อง — เป็นความสามารถเฉพาะตัวของ HeatWave",
      "ผิด งานฮาร์ดแวร์ใน Data Center เป็นความรับผิดชอบของ Oracle",
      "ผิด ไม่เกี่ยวข้องกับ MySQL HeatWave"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-116", domain: "5", objective: "5.3", type: "single", difficulty: "recall",
    question: "ลักษณะของแบบทดสอบประเมินผล Oracle University 'Explorer Badge' (เช่น MySQL HeatWave Explorer Assessment) มีจุดประสงค์เพื่ออะไร?",
    options: [
      "ตรวจสอบความเข้าใจพื้นฐานและแนวคิดหลักหลังจบหลักสูตรฟรี (ประมาณ 20 ข้อ 30 นาที เกณฑ์ผ่าน ~75%–80%) เพื่อรับ Digital Explorer Badge",
      "ออกใบอนุญาตทำงานในศูนย์ข้อมูลทางกายภาพของ Oracle",
      "ให้สิทธิ์เข้าถึงข้อมูลลูกค้าของบริษัทอื่น",
      "ใช้แทนใบปริญญาบัตรวิศวกรรมคอมพิวเตอร์"
    ],
    answer: [0],
    explanation: "Explorer Assessment เป็นการประเมินผลสั้นๆ ฟรีบน Oracle MyLearn (รูปแบบ ~20 ข้อ 30 นาที) สำหรับผู้เรียนจบหลักสูตร Explorer เพื่อรับ Digital Badge ยืนยันความเข้าใจพื้นฐาน",
    wrongWhy: [
      "ถูกต้อง — ยืนยันความรู้พื้นฐานและรับ Explorer Digital Badge",
      "ผิด ไม่ใช่บัตรผ่านเข้า Data Center",
      "ผิด ไม่ได้ให้สิทธิ์เข้าข้อมูลผู้อื่น",
      "ผิด เป็นใบรับรองทักษะเฉพาะทางออนไลน์"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-117", domain: "5", objective: "5.3", type: "single", difficulty: "scenario",
    question: "นักพัฒนา PHP/Python ที่คุ้นเคยกับการใช้ MySQL On-Premises อยู่แล้ว ต้องการยกระดับสายอาชีพสู่ Cloud Data Engineer & AI Application Developer บน OCI ควรโฟกัสหัวข้อใดเป็นพิเศษในเส้นทาง MySQL HeatWave?",
    options: [
      "ศึกษา Secure Connectivity (Bastion/NSG), MySQL Shell Migration (`util.dumpInstance`/`loadDump`), HeatWave Analytics/Lakehouse และ In-DB AutoML + GenAI RAG",
      "เรียนรู้เฉพาะการติดตั้ง MySQL 5.1 บน Windows XP",
      "เลิกใช้ SQL ทั้งหมดแล้วหันไปเขียนไฟล์ Text แทนฐานข้อมูล",
      "โฟกัสเฉพาะการถอดประกอบเซิร์ฟเวอร์"
    ],
    answer: [0],
    explanation: "การต่อยอดจาก MySQL พื้นฐานสู่ Cloud & AI บน HeatWave เน้นที่การเชื่อมต่ออย่างปลอดภัยใน VCN, Migration ด้วย `mysqlsh`, การใช้ Lakehouse และฟีเจอร์ AutoML/GenAI ผ่าน SQL",
    wrongWhy: [
      "ถูกต้อง — ครบวงจรทั้ง Cloud Networking, Migration, Analytics และ AI/RAG",
      "ผิด เทคโนโลยีล้าสมัยและไม่รองรับ HeatWave",
      "ผิด SQL ยังเป็นหัวใจของ HeatWave ทั้ง Analytics, AutoML และ GenAI",
      "ผิด บน Cloud ไม่ต้องดูแลฮาร์ดแวร์เอง"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-118", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "หากผู้เรียนต้องการทบทวนฝึกปฏิบัติคำสั่ง `mysqlsh`, `ML_TRAIN` และ `ML_RAG` ด้วยตนเองบน OCI โดยเสียค่าใช้จ่ายน้อยที่สุด ควรใช้สิทธิ์หรือสภาพแวดล้อมใดของ Oracle?",
    options: [
      "OCI Free Tier / Cloud Trial Credits หรือ MyLearn Hands-on Labs ที่จัดเตรียมไว้ในหลักสูตร",
      "ต้องซื้อเครื่อง Exadata Cloud@Customer ตู้ละหลายล้านบาทเท่านั้น",
      "ดาวน์โหลดซอร์สโค้ด Oracle Database 23ai มาคอมไพล์เอง",
      "ไม่สามารถทดลองใช้งานได้เลยหากไม่มีสัญญา Enterprise 5 ปี"
    ],
    answer: [0],
    explanation: "ผู้เรียนสามารถเริ่มต้นผ่าน Oracle Cloud Free Tier / Trial Credits และห้องปฏิบัติการ (Hands-on Labs) ใน Oracle MyLearn (หมายเหตุ: HeatWave Node ไม่ได้อยู่ใน Always Free แต่ใช้ Trial Credits ทดลองได้)",
    wrongWhy: [
      "ถูกต้อง — Free Trial Credits และ MyLearn Labs ช่วยให้ฝึกปฏิบัติได้จริง",
      "ผิด Exadata Cloud@Customer เป็นของ Oracle Database สำหรับองค์กรใหญ่",
      "ผิด ไม่ใช่ซอร์สโค้ดเปิดและไม่ใช่ MySQL HeatWave",
      "ผิด OCI เปิดให้ใช้งานแบบ Pay-as-you-go และมี Free Trial Credits"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-119", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "สายอาชีพ 'MySQL HeatWave Cloud DBA' แตกต่างจาก On-Premises MySQL DBA แบบดั้งเดิมในเรื่องใดมากที่สุด?",
    options: [
      "ลดงาน Hardware/OS Patching/Manual Replication Setup ลง แล้วเปลี่ยนไปโฟกัสที่ IAM Security, VCN Architecture, FinOps/Shape Sizing, Backup/DR Policy และ Tuning Workload Analytics/ML",
      "ต้องเดินสาย LAN และเปลี่ยนฮาร์ดดิสก์ที่ Data Center ด้วยตนเองมากขึ้น",
      "ไม่ต้องรู้เรื่อง SQL, Indexing หรือ User Privileges อีกต่อไป",
      "ห้ามใช้เครื่องมืออย่าง MySQL Shell หรือ Workbench โดยเด็ดขาด"
    ],
    answer: [0],
    explanation: "Managed Service รับงาน Infrastructure & OS/Patching ไปดูแล Cloud DBA จึงยกระดับไปออกแบบ Cloud Network/Security, Cost Optimization, HA/DR Strategy และปลดล็อกคุณค่าข้อมูลด้วย HeatWave",
    wrongWhy: [
      "ถูกต้อง — บทบาทเปลี่ยนจากดูแล Infra/OS สู่ Cloud Architecture, Security และ Data Value",
      "ผิด งานฮาร์ดแวร์เป็นของ Cloud Provider",
      "ผิด SQL, Schema, Indexing และ Privileges ยังสำคัญมาก",
      "ผิด `mysqlsh` และ Workbench ยิ่งเป็นเครื่องมือหลักบน Cloud"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" },

  { id: "HW-120", domain: "5", objective: "5.3", type: "single", difficulty: "recall",
    question: "สำหรับผู้ที่ต้องการใบรับรองสาย MySQL เพิ่มเติมจาก `1Z0-915-1` (MySQL HeatWave Implementation Associate) Oracle University มีใบรับรองสายหลักใดของ MySQL อีกบ้าง?",
    options: [
      "MySQL Database Administrator (เช่น 1Z0-908) และ MySQL Developer Certifications",
      "Java SE Swing Desktop Certification เท่านั้น",
      "Cisco CCNA Routing and Switching",
      "Adobe Photoshop Specialist"
    ],
    answer: [0],
    explanation: "Oracle University มีเส้นทางรับรอง MySQL ครบทั้ง MySQL Explorer (เริ่มต้น), MySQL HeatWave Implementation Associate (`1Z0-915-1`), MySQL Database Administrator (`1Z0-908`) และ MySQL Developer",
    wrongWhy: [
      "ถูกต้อง — เป็นกลุ่มใบรับรองทางการของตระกูล Oracle MySQL",
      "ผิด เป็นสายภาษา Java Desktop",
      "ผิด เป็นใบรับรองของ Cisco",
      "ผิด เป็นใบรับรองของ Adobe"
    ],
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html" }

];
