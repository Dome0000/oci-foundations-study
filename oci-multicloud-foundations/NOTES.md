# NOTES.md — ข้อควรทราบและการตรวจสอบก่อนสอบ (1Z0-1144-26)

## 1) การตรวจสอบ Blueprint ทางการบน Oracle University
- โครงสร้างข้อสอบในคู่มือนี้จัดทำตามข้อมูลหลักสูตร **Oracle Multicloud Foundations Associate (1Z0-1144-26)** โดยกำหนดรูปแบบ **40 ข้อ / 60 นาที / เกณฑ์ผ่าน 65%** และสัดส่วน 6 โดเมน:
  - D1 · Explaining Oracle's Multicloud Solutions (10%)
  - D2 · Understanding Multicloud Architecture (20%)
  - D3 · Onboarding Foundations for Oracle AI Database@CSP (20%)
  - D4 · Describing Database Services & Lifecycle Management (20%)
  - D5 · Explaining Data Resilience & High Availability (15%)
  - D6 · Migration & Security (15%)
- ก่อนลงทะเบียนสอบจริงกับ Oracle University กรุณาตรวจสอบรหัสสอบล่าสุด จำนวนข้อ เวลา และ Exam Topics อย่างเป็นทางการบนเว็บไซต์ Oracle University เสมอ

## 2) ความพร้อมใช้งานราย Region และการอัปเดตบริการ Multicloud
- บริการ Oracle AI Database@Azure, Oracle AI Database@AWS และ Oracle AI Database@Google Cloud มีการขยาย Region และประเภทฐานข้อมูลย่อย (เช่น Exadata Dedicated, Exadata on Exascale, Autonomous AI Database Serverless/Dedicated, Base Database Service) เพิ่มขึ้นอย่างต่อเนื่อง กรุณาตรวจสอบตาราง Regional Availability ล่าสุดบน `docs.oracle.com`
- แนวคิดหลักที่เป็นหัวใจของข้อสอบ ได้แก่: Colocated Architecture (Latency < 2 ms, Zero Data Egress), Delegated Subnets (@Azure) vs ODB Network (@AWS/@GCP), Private vs Public Marketplace Offers + Commitment Draw-down (MACC/EDP/Commit), Autonomous Recovery Service (Real-Time Redo, Incremental-Forever, Retention Lock), MAA 4 ระดับ (Bronze–Platinum), ZDM Physical vs Logical + CPAT และ 3-Party Shared Security + CMK

## 3) การเก็บข้อมูลและความเป็นส่วนตัว (Local-Only Architecture)
- ทุกหน้าใน `oci-multicloud-foundations/` ทำงานแบบ Static 100% ใช้งานได้ทั้งบน `file://` (เปิดจากเครื่องโดยตรง) และ GitHub Pages โดยไม่มีการโหลด External CSS/JS/Fonts จาก CDN ภายนอก
- ความคืบหน้าของผู้เรียนเก็บแยกจากหลักสูตร Foundations และ Architect โดยใช้ key prefix `oci-mc-*`:
  - `oci-mc-progress-v1` (Objectives 15 ข้อ, Bookmarks, Quiz stats, Exam history)
  - `oci-mc-leitner-v1` (Leitner Flashcard boxes 1–5)
  - `oci-mc-wrong-ids` (ข้อสอบที่ตอบผิดใน Quiz)
  - `oci-mc-exam-session-v1` (Auto-save เซสชันจำลองสอบ 40 ข้อ / Quick Sprint 20 ข้อ)
  - `oci_multicloud_mock_session_v1` (เซสชันสำหรับ Mock Exam JSON Simulator)
  - Shared keys กับ Hub, Foundations และ Architect: `oci-study-theme`, `oci-study-font-scale`, `oci-study-streak-v1`

## 4) การบำรุงรักษาข้อมูลและ Search Index
- หากมีการเพิ่มหรือแก้ไขหัวข้อ `<h2 id="...">` ในหน้า HTML ให้รัน `python oci-multicloud-foundations/tools/build_search_index.py` เพื่อสร้าง `assets/js/search-index.js` ใหม่
- ตรวจสอบความถูกต้องของคลังข้อสอบและลิงก์ภายในด้วย `python oci-multicloud-foundations/tools/validate_data.py` และ `python oci-multicloud-foundations/tools/check_links.py`
