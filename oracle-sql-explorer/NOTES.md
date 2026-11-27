# NOTES.md — ข้อควรทราบและการตรวจสอบก่อนสอบ (SQL-EXPLORER)

## 1) การตรวจสอบโครงสร้างการประเมิน Oracle SQL Explorer
- โครงสร้างการประเมินในคู่มือนี้จัดทำตามหลักสูตร **Oracle SQL Explorer** (Oracle University Explorer Badge Assessment) โดยกำหนดรูปแบบ **~20 ข้อ / 30 นาที / เกณฑ์ผ่าน 80%** และแบ่งเนื้อหาออกเป็น 5 โดเมน (13 Objectives):
  - D1 · SQL & RDBMS Intro (15%)
  - D2 · Basic SELECT & Expressions (25%)
  - D3 · Filtering & Sorting (20%)
  - D4 · Functions & Conversion (20%)
  - D5 · Joins, Aggregation & DML (20%)
- กรุณาตรวจสอบเงื่อนไขการรับ Badge ล่าสุดบน Oracle University / Oracle MyLearn เสมอ

## 2) จุดเน้นสำคัญของ Oracle SQL (Oracle-Specific Behavior)
- ตัวอย่างคำสั่ง SQL ในคู่มือนี้อ้างอิงตารางมาตรฐาน **HR Schema** (`EMPLOYEES`, `DEPARTMENTS`, `JOBS`, `LOCATIONS`, `COUNTRIES`, `REGIONS`)
- จุดที่แตกต่างจากฐานข้อมูลอื่นและออกสอบบ่อยใน Oracle SQL:
  - `SELECT` ที่ไม่ใช้ตารางต้องระบุ `FROM DUAL`
  - Empty string `''` ใน Oracle `VARCHAR2` ถูกตีความเป็น `NULL` (ต้องตรวจด้วย `IS NULL` ไม่ใช่ `= NULL`)
  - ใน `ORDER BY` ของ Oracle ค่า `NULL` ถือว่า **มากที่สุด** (เรียง `ASC` อยู่ท้ายสุด, `DESC` อยู่บนสุด เว้นแต่ระบุ `NULLS FIRST` / `NULLS LAST`)
  - Alternative Quote Operator `q'[...]'` ใช้ลดความซับซ้อนของการ escape เครื่องหมาย `'` ในสตริง
  - `FETCH FIRST n ROWS ONLY` / `WITH TIES` / `OFFSET m ROWS` (ตั้งแต่ Oracle 12c+)

## 3) การเก็บข้อมูลและความเป็นส่วนตัว (Local-Only Architecture)
- ทุกหน้าใน `oracle-sql-explorer/` ทำงานแบบ Static 100% ใช้งานได้ทั้งบน `file://` (เปิดจากเครื่องโดยตรง) และ GitHub Pages โดยไม่มีการโหลด External CSS/JS/Fonts จาก CDN ภายนอก
- ความคืบหน้าของผู้เรียนเก็บแยกจากหลักสูตรอื่นโดยใช้ key prefix `oci-sql-*`:
  - `oci-sql-progress-v1` (Objectives 13 ข้อ, Bookmarks, Quiz stats, Exam history)
  - `oci-sql-leitner-v1` (Leitner Flashcard boxes 1–5)
  - `oci-sql-wrong-ids` (ข้อสอบที่ตอบผิดใน Quiz)
  - `oci-sql-exam-session-v1` (Auto-save เซสชันจำลองสอบ 20 ข้อ / Extended 40 ข้อ)
  - `oci_sql_mock_session_v1` (เซสชันสำหรับ Mock Exam JSON Simulator)
  - Shared keys กับ Hub และหลักสูตรอื่น: `oci-study-theme`, `oci-study-font-scale`, `oci-study-streak-v1`

## 4) การบำรุงรักษาข้อมูลและ Search Index
- หากมีการเพิ่มหรือแก้ไขหัวข้อ `<h2 id="...">` ในหน้า HTML ให้รัน `python oracle-sql-explorer/tools/build_search_index.py` เพื่อสร้าง `assets/js/search-index.js` ใหม่
- ตรวจสอบความถูกต้องของคลังข้อสอบและลิงก์ภายในด้วย `python oracle-sql-explorer/tools/validate_data.py` และ `python oracle-sql-explorer/tools/check_links.py`
