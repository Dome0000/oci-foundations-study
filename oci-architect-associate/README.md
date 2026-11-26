# OCI Architect Study — 1Z0-1072-26 (เตรียมสอบภาษาไทย)

คู่มือเตรียมสอบ **Oracle Cloud Infrastructure 2026 Architect Associate (1Z0-1072-26)** ภาษาไทย (ศัพท์เทคนิคและบริการ OCI ใช้ภาษาอังกฤษตามข้อสอบจริง พร้อมคำอธิบายภาษาไทย) — ใช้งานได้ทั้งแบบออฟไลน์ผ่าน `file://` และออนไลน์ผ่าน GitHub Pages โดยไม่ต้องใช้ Backend, Node.js หรือ External CDN

> **สื่อการเรียนที่ไม่เป็นทางการ (Unofficial Study Guide)** — ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Oracle Corporation · กรุณาตรวจสอบ Blueprint ล่าสุดบน Oracle University ก่อนสอบจริง (ดูรายละเอียดใน `SOURCES.md` และ `NOTES.md`)

## ภาพรวมโครงสร้างหลักสูตร (5 Domains · 16 Objectives)
- **D1 · IAM & Governance (15%)** — Identity Domains, Compartments, Tagging, Quotas/Budgets, IAM Policies/TBAC, Dynamic Groups, Principals, Federation, Vault, Cloud Guard, Security Zones & Bastion (`d1-iam-governance.html`)
- **D2A · VCN, Routing & Security (30% Part A)** — CIDR Planning, Secondary VNICs/IPs, Gateways, Route Tables, Security Lists vs NSGs & Stateless Rules (`d2a-vcn-routing-security.html`)
- **D2B · Hybrid Connectivity, LB & DNS (30% Part B)** — DRG v2 Hub-and-Spoke/Transit, LPG vs RPC, Site-to-Site VPN, FastConnect, L7 Load Balancer vs NLB, Private DNS & Network Troubleshooting (`d2b-hybrid-connectivity-lb-dns.html`)
- **D3 · Compute & High Availability (20%)** — VM/BM/DVH, Flex Shapes, Capacity Types, Boot Volumes, Custom Images, cloud-init, Instance Pools, Autoscaling, Multi-AD/3-FD HA, Live Migration, OSMH & Cloud Native Matrix (`d3-compute-ha.html`)
- **D4 · Storage Solutions (20%)** — Block Volumes (VPU 0–120, Auto-Tune, Multi-Attach, Volume Groups), Object Storage (Tiers, Auto-Tiering, Lifecycle, WORM, PAR, Replication), File Storage (NFSv3, Ports 111/2048–2050, Replication) & Data Transfer (`d4-storage.html`)
- **D5 · Database, HA/DR & Observability (15%)** — Autonomous DB (Serverless/Dedicated), Base DB, Exadata, MySQL HeatWave, NoSQL, RAC, Data Guard vs Active Data Guard, Full Stack DR, Monitoring/MQL, Logging, Service Connector Hub, Events & Cloud Advisor (`d5-database-observability.html`)

## เครื่องมือฝึกและทบทวน
- `quiz.html` — แบบฝึกหัด 150 ข้อ กรองตามโดเมน/Objective/ระดับความยาก พร้อมโหมดทบทวนข้อที่ผิดและ Bookmark
- `exam.html` — จำลองสอบ 50 ข้อ / 90 นาที (เกณฑ์ผ่าน 68%) พร้อมบันทึกเซสชันอัตโนมัติ, Filter ข้อปักธง, Review tabs และ Export CSV/JSON
- `mock_exam/index.html` — Mock Exam JSON Simulator พร้อมชุดข้อสอบ Architect Set 001 & Set 002 (100 ข้อ) แบบ 1-Click Load
- `flashcards.html` — การ์ดความจำ 200 ใบ พร้อมระบบ Leitner 5 กล่อง
- `cheatsheet.html` — สรุป 2 คอลัมน์พิมพ์ A4 สำหรับทบทวนคืนก่อนสอบ
- `glossary.html` — คลังคำศัพท์ OCI Architect A–Z ค้นหาได้ทันที

## คีย์ลัดการใช้งาน
- `/` หรือ `Ctrl+K` / `Cmd+K` — เปิดค้นหาทั้งเว็บ (รวมหัวข้อ HTML และ Glossary)
- `?` — เปิดหน้าต่างสรุปคีย์ลัด
- `Esc` — ปิดหน้าต่างค้นหา, คีย์ลัด หรือเมนูบนมือถือ
- Quiz / Exam / Flashcards — รองรับปุ่มตัวเลข `1–6`, `Enter`, `B` (Bookmark), `F` (Flag), `ArrowLeft` / `ArrowRight`

## การตรวจสอบและสร้าง Index ด้วย Python 3.12
```bash
python oci-architect-associate/tools/validate_data.py
python oci-architect-associate/tools/build_search_index.py
python oci-architect-associate/tools/check_links.py
```
