# NOTES.md — ข้อควรทราบและการตรวจสอบก่อนสอบ (Oracle Database Explorer)

## 1) การตรวจสอบรายละเอียดแบบประเมินบน Oracle University
- โครงสร้างหลักสูตรในคู่มือนี้จัดทำตามแนวทาง **Oracle Database Explorer** สำหรับรับ Explorer Badge บน Oracle University โดยรูปแบบแบบประเมินมาตรฐานคือ **~20 ข้อ / 30 นาที / เกณฑ์ผ่าน 80%** ครอบคลุม 5 โดเมน (13 Objectives):
  - D1 · Oracle Database Overview & Deployment (20%)
  - D2 · Introduction to Oracle Database Architecture (25%)
  - D3 · Accessing an Oracle Database (20%)
  - D4 · Creating an Oracle Database Using DBCA (15%)
  - D5 · Starting Up & Shutting Down a Database Instance (20%)
- กรุณาตรวจสอบรายละเอียดล่าสุดบน Oracle University ก่อนทำแบบทดสอบจริงเสมอ

## 2) การเก็บข้อมูลและความเป็นส่วนตัว (Local-Only Architecture)
- ทุกหน้าใน `oracle-database-explorer/` ทำงานแบบ Static 100% ใช้งานได้ทั้งบน `file://` และ GitHub Pages โดยไม่มีการโหลด External CSS/JS/Fonts จาก CDN ภายนอก
- ความคืบหน้าของผู้เรียนเก็บแยกจากหลักสูตรอื่นโดยใช้ key prefix `oci-db-*`:
  - `oci-db-progress-v1` (Objectives 13 ข้อ, Bookmarks, Quiz stats, Exam history)
  - `oci-db-leitner-v1` (Leitner Flashcard boxes 1–5)
  - `oci-db-wrong-ids` (ข้อสอบที่ตอบผิดใน Quiz)
  - `oci-db-exam-session-v1` (Auto-save เซสชันจำลองสอบ 20 ข้อ / Extended 40 ข้อ)
  - `oci_db_mock_session_v1` (เซสชันสำหรับ Mock Exam JSON Simulator)
  - Shared keys กับ Hub และหลักสูตรอื่น: `oci-study-theme`, `oci-study-font-scale`, `oci-study-streak-v1`

## 3) การบำรุงรักษาข้อมูลและ Search Index
- หากมีการเพิ่มหรือแก้ไขหัวข้อ `<h2 id="...">` ในหน้า HTML ให้รัน `python oracle-database-explorer/tools/build_search_index.py` เพื่อสร้าง `assets/js/search-index.js` ใหม่
- ตรวจสอบความถูกต้องของคลังข้อสอบและลิงก์ภายในด้วย `python oracle-database-explorer/tools/validate_data.py` และ `python oracle-database-explorer/tools/check_links.py`
