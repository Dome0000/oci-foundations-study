# OCI Multicloud Study — 1Z0-1144-26 (เตรียมสอบภาษาไทย)

คู่มือเตรียมสอบ **Oracle Multicloud Foundations Associate (1Z0-1144-26)** ภาษาไทย (ศัพท์เทคนิคและบริการ OCI / Hyperscaler ใช้ภาษาอังกฤษตามข้อสอบจริง พร้อมคำอธิบายภาษาไทย) — ใช้งานได้ทั้งแบบออฟไลน์ผ่าน `file://` และออนไลน์ผ่าน GitHub Pages โดยไม่ต้องใช้ Backend, Node.js หรือ External CDN

> **สื่อการเรียนที่ไม่เป็นทางการ (Unofficial Study Guide)** — ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Oracle Corporation, Microsoft, AWS หรือ Google Cloud · กรุณาตรวจสอบ Blueprint ล่าสุดบน Oracle University ก่อนสอบจริง (ดูรายละเอียดใน `SOURCES.md` และ `NOTES.md`)

## ภาพรวมโครงสร้างหลักสูตร (6 Domains · 15 Objectives)
- **D1 · Explaining Oracle's Multicloud Solutions (10%)** — Multicloud Strategy, Data Gravity, Distributed Cloud vs Multicloud, Use Cases (AI Vector Search + Azure OpenAI / Bedrock / Vertex AI) & Hyperscaler Partnerships (`d1-multicloud-solutions.html`)
- **D2 · Understanding Multicloud Architecture (20%)** — Colocated Oracle AI Database@Azure / @AWS / @Google Cloud, Delegated Subnets, ODB Network, VPC Peering, Interconnects, Control Plane vs Data Plane & Identity Federation (`d2-multicloud-architecture.html`)
- **D3 · Onboarding Foundations for Oracle AI Database@CSP (20%)** — Onboarding Workflows, Tenancy Linking, Cross-Cloud RBAC/IAM Separation, Marketplace Private vs Public Offers, MACC/EDP/Commit Draw-down & Joint Support (`d3-onboarding-billing.html`)
- **D4 · Describing Database Services & Lifecycle Management (20%)** — Autonomous AI Database (Serverless/Dedicated), Exadata Database Service (Dedicated & Exascale), Base DB, Provisioning, SCAN/Private Endpoints/Wallets (mTLS vs TLS), ECPU Scaling, Patching & Native CSP Observability (`d4-database-lifecycle.html`)
- **D5 · Explaining Data Resilience & High Availability (15%)** — Backups, PITR, Oracle Database Autonomous Recovery Service (Real-Time Redo, Incremental-Forever, Retention Lock), Oracle MAA Tiers (Bronze–Platinum), RAC, Active Data Guard & Cross-Region/Cross-Cloud DR (`d5-resilience-ha.html`)
- **D6 · Migration & Security (15%)** — CPAT, Zero Downtime Migration (ZDM Physical vs Logical), OCI DMS, GoldenGate, Data Pump/RMAN, 3-Party Shared Responsibility, TDE/CMK (OCI Vault, Azure Key Vault, AWS KMS, GCP Cloud KMS) & Oracle Data Safe (`d6-migration-security.html`)

## เครื่องมือฝึกและทบทวน
- `quiz.html` — แบบฝึกหัด 150 ข้อ กรองตามโดเมน D1–D6 / Objective / ระดับความยาก พร้อมโหมดทบทวนข้อที่ผิดและ Bookmark
- `exam.html` — จำลองสอบ 40 ข้อ / 60 นาที (เกณฑ์ผ่าน 65%) + โหมด Quick Sprint 20 ข้อ พร้อมบันทึกเซสชันอัตโนมัติ, Filter ข้อปักธง, Review tabs และ Export CSV/JSON
- `mock_exam/index.html` — Mock Exam JSON Simulator พร้อมชุดข้อสอบ Multicloud Set 001 & Set 002 (80 ข้อ) แบบ 1-Click Load
- `flashcards.html` — การ์ดความจำ 200 ใบ ครบ 6 โดเมน พร้อมระบบ Leitner 5 กล่อง
- `cheatsheet.html` — สรุป 2 คอลัมน์พิมพ์ A4 สำหรับทบทวนคืนก่อนสอบ
- `glossary.html` — คลังคำศัพท์ Multicloud & OCI A–Z กว่า 100 คำ ค้นหาได้ทันที

## คีย์ลัดการใช้งาน
- `/` หรือ `Ctrl+K` / `Cmd+K` — เปิดค้นหาทั้งเว็บ (รวมหัวข้อ HTML และ Glossary)
- `?` — เปิดหน้าต่างสรุปคีย์ลัด
- `Esc` — ปิดหน้าต่างค้นหา, คีย์ลัด หรือเมนูบนมือถือ
- Quiz / Exam / Flashcards — รองรับปุ่มตัวเลข `1–6`, `Enter`, `B` (Bookmark), `F` (Flag), `ArrowLeft` / `ArrowRight`

## การตรวจสอบและสร้าง Index ด้วย Python 3.12
```bash
python oci-multicloud-foundations/tools/validate_data.py
python oci-multicloud-foundations/tools/build_search_index.py
python oci-multicloud-foundations/tools/check_links.py
```
