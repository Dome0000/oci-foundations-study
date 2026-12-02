# NOTES.md — ข้อควรทราบและการตรวจสอบก่อนสอบ (MYSQL-EXPLORER)

## 1) การตรวจสอบโครงสร้างการประเมิน MySQL Explorer
- โครงสร้างการประเมินในคู่มือนี้จัดทำตามหลักสูตร **MySQL Explorer** (Oracle University Explorer Badge Assessment) โดยกำหนดรูปแบบซ้อมสอบ **~20 ข้อ / 30 นาที / เกณฑ์ซ้อมผ่าน 80%** และแบ่งเนื้อหาออกเป็น 5 โดเมน (13 Objectives):
  - D1 · Overview & Client/Server Model (20%)
  - D2 · MySQL Command-Line Tool & Workbench (20%)
  - D3 · Basic Queries in MySQL (20%)
  - D4 · Complex Queries in MySQL (25%)
  - D5 · Troubleshooting & DBA/Dev Path (15%)
- กรุณาตรวจสอบเงื่อนไขการรับ Badge และเกณฑ์คะแนนล่าสุดบน Oracle University / Oracle MyLearn ก่อนสอบจริงเสมอ

## 2) จุดเน้นเฉพาะของ MySQL ที่ต่างจาก RDBMS อื่น
- ตัวอย่างคำสั่งในคู่มือนี้ใช้ชุดข้อมูลมาตรฐานของ MySQL คือ **`world`** (`country`, `city`, `countrylanguage`) และ **`sakila`** (`film`, `actor`, `rental`, `customer`, `payment`)
- พฤติกรรมสำคัญของ MySQL 8.x ที่มักออกสอบ:
  - **Pluggable Storage Engines:** `InnoDB` เป็น Default Storage Engine ตั้งแต่ MySQL 5.5+ รองรับ ACID, Foreign Keys และ Row-level locking ส่วน `MyISAM` ใช้ Table-level locking (ไม่รองรับ FK/Transactions) และ `MEMORY` เก็บใน RAM (ข้อมูลหายเมื่อรีสตาร์ท)
  - **NULL-Safe Equal (`<=>`):** `NULL <=> NULL` คืน `1` (TRUE) ในขณะที่ `NULL = NULL` คืน `NULL`
  - **String Concatenation:** ใน MySQL มาตรฐาน (`ANSI_QUOTES` ปิด) การต่อสตริงใช้ `CONCAT()` หรือ `CONCAT_WS()` (ไม่ใช่ `||` ซึ่งใน MySQL Default คือ Logical OR!)
  - **`ONLY_FULL_GROUP_BY`:** เปิดเป็น Default ใน MySQL 5.7+ / 8.x — ทุกคอลัมน์ใน `SELECT` ที่ไม่อยู่ใน Aggregate Function ต้องอยู่ใน `GROUP BY` (หรือขึ้นตรงเชิงฟังก์ชันกับ PK ที่อยู่ใน `GROUP BY`)
  - **DDL กับ Transaction:** คำสั่ง DDL เช่น `CREATE`, `ALTER`, `DROP`, `TRUNCATE` ทำ Implicit Commit อัตโนมัติ (Rollback ไม่ได้)

## 3) การเก็บข้อมูลและความเป็นส่วนตัว (Local-Only Architecture)
- ทุกหน้าใน `mysql-explorer/` ทำงานแบบ Static 100% ใช้งานได้ทั้งบน `file://` (เปิดจากเครื่องโดยตรง) และ GitHub Pages โดยไม่มีการโหลด External CSS/JS/Fonts จาก CDN ภายนอก
- ความคืบหน้าของผู้เรียนเก็บแยกจากหลักสูตรอื่นโดยใช้ key prefix `oci-mysql-*`:
  - `oci-mysql-progress-v1` (Objectives 13 ข้อ, Bookmarks, Quiz stats, Exam history)
  - `oci-mysql-leitner-v1` (Leitner Flashcard boxes 1–5)
  - `oci-mysql-wrong-ids` (ข้อสอบที่ตอบผิดใน Quiz)
  - `oci-mysql-exam-session-v1` (Auto-save เซสชันจำลองสอบ 20 ข้อ / Extended 40 ข้อ)
  - `oci_mysql_mock_session_v1` (เซสชันสำหรับ Mock Exam JSON Simulator)
  - Shared keys กับ Hub และหลักสูตรอื่น: `oci-study-theme`, `oci-study-font-scale`, `oci-study-streak-v1`

## 4) การบำรุงรักษาข้อมูลและ Search Index
- หากมีการเพิ่มหรือแก้ไขหัวข้อ `<h2 id="...">` ในหน้า HTML ให้รัน `python mysql-explorer/tools/build_search_index.py` เพื่อสร้าง `assets/js/search-index.js` ใหม่
- ตรวจสอบความถูกต้องของคลังข้อสอบและลิงก์ภายในด้วย `python mysql-explorer/tools/validate_data.py` และ `python mysql-explorer/tools/check_links.py`
