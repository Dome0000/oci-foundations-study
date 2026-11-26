# NOTES.md — ข้อควรทราบและการตรวจสอบก่อนสอบ (1Z0-1072-26)

## 1) การตรวจสอบ Blueprint ทางการบน Oracle University
- โครงสร้างข้อสอบในคู่มือนี้ใช้ข้อมูลหลักสูตร **OCI 2026 Architect Associate (1Z0-1072-26 / 1Z0-1072-25)** ที่ประมาณ **50 ข้อ / 90 นาที / เกณฑ์ผ่าน 68%** และสัดส่วน 5 โดเมน (D1 IAM & Governance 15% · D2 Networking 30% · D3 Compute & HA 20% · D4 Storage 20% · D5 Database, HA/DR & Observability 15%)
- ก่อนลงทะเบียนสอบจริงกับ Oracle University / Pearson VUE กรุณาตรวจสอบรหัสสอบล่าสุด, จำนวนข้อ, เวลาทำข้อสอบ, คะแนนผ่าน และหัวข้อ Blueprint ทางการบนเว็บไซต์ Oracle University เสมอ

## 2) ค่าพารามิเตอร์และ Service Limits ที่อาจเปลี่ยนแปลงได้
- ขีดจำกัดบางอย่างของ OCI (เช่น จำนวน VNIC สูงสุดต่อ Shape, จำนวน Mount Targets ต่อ Subnet, Bandwidth ceiling ของ Shape รุ่นใหม่ หรือจำนวน Concurrent Functions) อาจมีการขยายเพิ่มตามรุ่นฮาร์ดแวร์และ Region ใหม่ ให้ยึดเอกสาร `docs.oracle.com` เป็นหลักหากมีการอัปเดตล่าสุด
- ตัวเลขเชิงสถาปัตยกรรมที่คงที่และสำคัญต่อการทำข้อสอบ ได้แก่: 3 Fault Domains/AD, Compartment ซ้อนสูงสุด 6 ระดับ, VCN IPv4 `/16`–`/30`, IPv6 `/56` (VCN) และ `/64` (Subnet), Block Volume 0/10/20/30–120 VPU, FSS NFSv3 ports (TCP 111, 2048–2050 และ UDP 111, 2048)

## 3) การเก็บข้อมูลและความเป็นส่วนตัว (Local-Only Architecture)
- ทุกหน้าใน `oci-architect-associate/` ทำงานแบบ Static 100% ใช้งานได้ทั้งบน `file://` (เปิดจากเครื่องโดยตรง) และ GitHub Pages โดยไม่มีการโหลด External CSS/JS/Fonts จาก CDN ภายนอก
- ความคืบหน้าของผู้เรียนเก็บแยกจากหลักสูตร Foundations โดยใช้ key prefix `oci-arch-*`:
  - `oci-arch-progress-v1` (Objectives, Bookmarks, Quiz stats, Exam history)
  - `oci-arch-leitner-v1` (Leitner Flashcard boxes 1–5)
  - `oci-arch-wrong-ids` (ข้อสอบที่ตอบผิดใน Quiz)
  - `oci-arch-exam-session-v1` (Auto-save เซสชันจำลองสอบ 50 ข้อ)
  - `oci_architect_mock_session_v1` (เซสชันสำหรับ Mock Exam JSON Simulator)
  - Shared keys กับ Hub & Foundations: `oci-study-theme`, `oci-study-font-scale`, `oci-study-streak-v1`

## 4) การบำรุงรักษาข้อมูลและ Search Index
- หากมีการเพิ่มหรือแก้ไขหัวข้อ `<h2 id="...">` ในหน้า HTML ให้รัน `python oci-architect-associate/tools/build_search_index.py` เพื่อสร้าง `assets/js/search-index.js` ใหม่
- ตรวจสอบความถูกต้องของคลังข้อสอบและลิงก์ภายในด้วย `python oci-architect-associate/tools/validate_data.py` และ `python oci-architect-associate/tools/check_links.py`
