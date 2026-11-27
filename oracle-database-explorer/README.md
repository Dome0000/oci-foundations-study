# Oracle Database Explorer — DB-EXPLORER (เตรียมสอบภาษาไทย)

คู่มือเตรียมสอบ **Oracle Database Explorer** ภาษาไทย (ศัพท์เทคนิคและคำสั่ง Oracle Database ใช้ภาษาอังกฤษตามข้อสอบจริง พร้อมคำอธิบายภาษาไทย) — ใช้งานได้ทั้งแบบออฟไลน์ผ่าน `file://` และออนไลน์ผ่าน GitHub Pages โดยไม่ต้องใช้ Backend, Node.js หรือ External CDN

> **สื่อการเรียนที่ไม่เป็นทางการ (Unofficial Study Guide)** — ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Oracle Corporation · กรุณาตรวจสอบรายละเอียดล่าสุดบน Oracle University ก่อนทำแบบทดสอบจริง (ดูรายละเอียดใน `SOURCES.md` และ `NOTES.md`)

## ภาพรวมโครงสร้างหลักสูตร (5 Domains · 13 Objectives)
- **D1 · Oracle Database Overview & Deployment (20%)** — Converged Database, Multi-Model (Relational, JSON, Graph, Spatial, Vector), Multitenant (`CDB`, `CDB$ROOT`, `PDB$SEED`, `PDB`) และ Deployment Options (`d1-db-overview-deployment.html`)
- **D2 · Introduction to Oracle Database Architecture (25%)** — SGA & PGA, Background Processes (`PMON`, `SMON`, `DBWn`, `LGWR`, `CKPT`, `ARCn`, `MMON`, `LREG`), Physical & Logical Storage Hierarchy (`d2-database-architecture.html`)
- **D3 · Accessing an Oracle Database (20%)** — Oracle Net Services (`Listener`, `listener.ora`, `tnsnames.ora`, `sqlnet.ora`, Easy Connect, Dedicated vs Shared Server), Tools (`SQL*Plus`, `SQLcl`, `SQL Developer`, `EM Express`, `EM Cloud Control`), Users, Schemas, Privileges, Roles & `SYSDBA`/`SYSOPER` (`d3-accessing-database.html`)
- **D4 · Creating an Oracle Database Using DBCA (15%)** — DBCA Interactive GUI vs Silent CLI Response File, Templates, Global DB Name/`SID`, `AL32UTF8`, ASMM/AMM, ASM/OMF & Post-Creation Checks (`d4-creating-db-dbca.html`)
- **D5 · Starting Up & Shutting Down a Database Instance (20%)** — Startup Stages (`SHUTDOWN` → `NOMOUNT` → `MOUNT` → `OPEN`), Shutdown Modes (`NORMAL`, `TRANSACTIONAL`, `IMMEDIATE`, `ABORT`), Alert Log, ADR & Instance Recovery by `SMON` (`d5-startup-shutdown.html`)

## เครื่องมือฝึกและทบทวน
- `quiz.html` — แบบฝึกหัด 120 ข้อ กรองตามโดเมน D1–D5 / Objective / ระดับความยาก พร้อมโหมดทบทวนข้อที่ผิดและ Bookmark
- `exam.html` — จำลองสอบ Official Explorer Assessment 20 ข้อ / 30 นาที (เกณฑ์ผ่าน 80%) + โหมด Extended 40 ข้อ / 60 นาที
- `mock_exam/index.html` — Mock Exam JSON Simulator พร้อมชุดข้อสอบ Set 001 (20 ข้อ) & Set 002 (40 ข้อ) แบบ 1-Click Load
- `flashcards.html` — การ์ดความจำ 150 ใบ ครบ 5 โดเมน พร้อมระบบ Leitner 5 กล่อง
- `cheatsheet.html` — สรุป 2 คอลัมน์พิมพ์ A4 สำหรับทบทวนคืนก่อนสอบ
- `glossary.html` — คลังคำศัพท์ Oracle Database & DBA A–Z กว่า 105 คำ ค้นหาได้ทันที

## การตรวจสอบและสร้าง Index ด้วย Python
```bash
python oracle-database-explorer/tools/validate_data.py
python oracle-database-explorer/tools/build_search_index.py
python oracle-database-explorer/tools/check_links.py
```
