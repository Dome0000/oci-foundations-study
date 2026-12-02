# NOTES.md — ข้อควรทราบและการตรวจสอบก่อนสอบ (MySQL HeatWave Explorer)

## 1) การตรวจสอบรายละเอียดแบบประเมินบน Oracle University
- โครงสร้างหลักสูตรในคู่มือนี้จัดทำตามแนวทาง **MySQL HeatWave Explorer** สำหรับรับ Explorer Badge บน Oracle University โดยรูปแบบแบบประเมินมาตรฐานคือ **~20 ข้อ / 30 นาที / เกณฑ์ซ้อมผ่าน 80%** *(หมายเหตุ: เกณฑ์ผ่านทางการบน Oracle MyLearn อาจกำหนดอยู่ที่ 75%–80% กรุณาตรวจสอบรายละเอียดล่าสุดบน Oracle University ก่อนทำแบบทดสอบจริงเสมอ)*
- ครอบคลุม 5 โดเมน (14 Objectives):
  - D1 · MySQL HeatWave Database Service Overview (20%)
  - D2 · MySQL DB System Features, HA & Security (20%)
  - D3 · Connecting to a MySQL HeatWave DB System (20%)
  - D4 · HeatWave In-Memory Cluster, Autopilot & Lakehouse (20%)
  - D5 · HeatWave AutoML, GenAI & Career Path (20%)

## 2) การเก็บข้อมูลและความเป็นส่วนตัว (Local-Only Architecture)
- ทุกหน้าใน `mysql-heatwave-explorer/` ทำงานแบบ Static 100% ใช้งานได้ทั้งบน `file://` และ GitHub Pages โดยไม่มีการโหลด External CSS/JS/Fonts จาก CDN ภายนอก
- ความคืบหน้าของผู้เรียนเก็บแยกจากหลักสูตรอื่นโดยใช้ key prefix `oci-hw-*`:
  - `oci-hw-progress-v1` (Objectives 14 ข้อ, Bookmarks, Quiz stats, Exam history)
  - `oci-hw-leitner-v1` (Leitner Flashcard boxes 1–5)
  - `oci-hw-wrong-ids` (ข้อสอบที่ตอบผิดใน Quiz)
  - `oci-hw-exam-session-v1` (Auto-save เซสชันจำลองสอบ 20 ข้อ / Extended 40 ข้อ)
  - `oci_hw_mock_session_v1` (เซสชันสำหรับ Mock Exam JSON Simulator)
  - Shared keys กับ Hub และหลักสูตรอื่น: `oci-study-theme`, `oci-study-font-scale`, `oci-study-streak-v1`

## 3) การบำรุงรักษาข้อมูลและ Search Index
- หากมีการเพิ่มหรือแก้ไขหัวข้อ `<h2 id="...">` ในหน้า HTML ให้รัน `python mysql-heatwave-explorer/tools/build_search_index.py` เพื่อสร้าง `assets/js/search-index.js` ใหม่
- ตรวจสอบความถูกต้องของคลังข้อสอบและลิงก์ภายในด้วย `python mysql-heatwave-explorer/tools/validate_data.py` และ `python mysql-heatwave-explorer/tools/check_links.py`
