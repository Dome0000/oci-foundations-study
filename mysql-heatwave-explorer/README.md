# MySQL HeatWave Explorer — HEATWAVE-EXPLORER (เตรียมสอบภาษาไทย)

คู่มือเตรียมสอบ **MySQL HeatWave Explorer** ภาษาไทย (ศัพท์เทคนิคและคำสั่ง MySQL HeatWave ใช้ภาษาอังกฤษตามเอกสารทางการ พร้อมคำอธิบายภาษาไทย) — ใช้งานได้ทั้งแบบออฟไลน์ผ่าน `file://` และออนไลน์ผ่าน GitHub Pages โดยไม่ต้องใช้ Backend, Node.js หรือ External CDN

> **สื่อการเรียนที่ไม่เป็นทางการ (Unofficial Study Guide)** — ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Oracle Corporation · กรุณาตรวจสอบรายละเอียดล่าสุดบน Oracle University ก่อนทำแบบทดสอบจริง (ดูรายละเอียดใน `SOURCES.md` และ `NOTES.md`)

## ภาพรวมโครงสร้างหลักสูตร (5 Domains · 14 Objectives)
- **D1 · MySQL HeatWave Database Service Overview (20%)** — Single Fully Managed Cloud Service (OLTP + Analytics OLAP + Lakehouse + AutoML + GenAI แบบ Zero ETL), Multicloud (`OCI`, `AWS`, `Azure`), Enterprise Capabilities Included & Resources (`d1-heatwave-overview.html`)
- **D2 · MySQL DB System Features, HA & Security (20%)** — Standalone vs High Availability (3-Node Group Replication &lt; 60s) vs Read Replicas &amp; Load Balancer, Compute Shapes, Storage Auto-Expansion, Backups &amp; PITR, Inbound Replication, Private Subnet Default, TLS, OCI Vault CMK, Masking/Firewall/Audit (`d2-db-system-features.html`)
- **D3 · Connecting to a MySQL HeatWave DB System (20%)** — VCN, Private Subnet, NSG/Security List (Ports `3306` / `33060`), OCI Compute Jump Host, OCI Bastion SSH Port Forwarding, Site-to-Site VPN &amp; FastConnect, `mysql` CLI, `mysqlsh` (`util.dumpInstance()`/`util.loadDump()` via Object Storage), Workbench, Router, Database Management, Read/Write vs Read-Only Endpoints (`d3-connecting-heatwave.html`)
- **D4 · HeatWave In-Memory Cluster, Autopilot & Lakehouse (20%)** — Scale-Out In-Memory Query Accelerator, Hybrid Columnar Format, Query Offload &amp; Real-Time Change Propagation, MySQL Autopilot (8+ ML Routines), HeatWave Lakehouse over Object Storage / AWS S3 (`CSV`, `Parquet`, `Avro`, `JSON`) (`d4-heatwave-cluster-autopilot.html`)
- **D5 · HeatWave AutoML, GenAI & Career Path (20%)** — HeatWave AutoML (`ML_TRAIN`, `ML_PREDICT_ROW`, `ML_PREDICT_TABLE`, `ML_EXPLAIN`, `ML_SCORE`), HeatWave GenAI (In-DB LLMs, Automated Vector Store `VECTOR`, RAG, HeatWave Chat) &amp; Career Path (`MySQL HeatWave Implementation Associate 1Z0-915-1`) (`d5-automl-genai-career.html`)

## เครื่องมือฝึกและทบทวน
- `quiz.html` — แบบฝึกหัด 120 ข้อ กรองตามโดเมน D1–D5 / Objective / ระดับความยาก พร้อมโหมดทบทวนข้อที่ผิดและ Bookmark
- `exam.html` — จำลองสอบ Official Explorer Assessment 20 ข้อ / 30 นาที (เกณฑ์ซ้อมผ่าน 80%) + โหมด Extended 40 ข้อ / 60 นาที
- `mock_exam/index.html` — Mock Exam JSON Simulator พร้อมชุดข้อสอบ Set 001 (20 ข้อ) &amp; Set 002 (40 ข้อ) แบบ 1-Click Load
- `flashcards.html` — การ์ดความจำ 150 ใบ ครบ 5 โดเมน พร้อมระบบ Leitner 5 กล่อง
- `cheatsheet.html` — สรุป 2 คอลัมน์พิมพ์ A4 สำหรับทบทวนคืนก่อนสอบ
- `glossary.html` — คลังคำศัพท์ MySQL HeatWave A–Z กว่า 105 คำ ค้นหาได้ทันที

## การตรวจสอบและสร้าง Index ด้วย Python
```bash
python mysql-heatwave-explorer/tools/validate_data.py
python mysql-heatwave-explorer/tools/build_search_index.py
python mysql-heatwave-explorer/tools/check_links.py
```
