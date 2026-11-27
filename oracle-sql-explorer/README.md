# Oracle SQL Explorer — SQL-EXPLORER (เตรียมสอบภาษาไทย)

คู่มือเตรียมสอบ **Oracle SQL Explorer (SQL-EXPLORER)** ภาษาไทย (คำสั่ง SQL, ศัพท์เทคนิค และตัวอย่างตาราง HR Schema ใช้ภาษาอังกฤษตามมาตรฐาน Oracle พร้อมคำอธิบายภาษาไทย) — ใช้งานได้ทั้งแบบออฟไลน์ผ่าน `file://` และออนไลน์ผ่าน GitHub Pages โดยไม่ต้องใช้ Backend, Node.js หรือ External CDN

> **สื่อการเรียนที่ไม่เป็นทางการ (Unofficial Study Guide)** — ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Oracle Corporation · กรุณาตรวจสอบรายละเอียด Explorer Badge Assessment ล่าสุดบน Oracle University ก่อนสอบจริง (ดูรายละเอียดใน `SOURCES.md` และ `NOTES.md`)

## ภาพรวมโครงสร้างหลักสูตร (5 Domains · 13 Objectives)
- **D1 · SQL & RDBMS Intro (15%)** — แนวคิด RDBMS, PK/FK/Constraints, หมวดคำสั่ง SQL (`DQL`, `DML`, `DDL`, `DCL`, `TCL`), ตาราง HR Schema (`EMPLOYEES`, `DEPARTMENTS`, `JOBS`, `LOCATIONS`, `COUNTRIES`, `REGIONS`) และ Oracle Data Types (`d1-sql-rdbms-intro.html`)
- **D2 · Basic SELECT & Expressions (25%)** — โครงสร้าง `SELECT`, Projection/Selection, `DESCRIBE`, นิพจน์คณิตศาสตร์และ Precedence, กับดัก `NULL` Propagation, Column Aliases, Concatenation (`||`), `q'[]'`, `DISTINCT` และลำดับการทำงานของ `SELECT` (`d2-basic-select-expressions.html`)
- **D3 · Filtering & Sorting (20%)** — `WHERE`, Comparison Operators, `BETWEEN ... AND ...`, `IN`, `LIKE` (`%`, `_`, `ESCAPE`), `IS NULL`, Logical Operators (`NOT`/`AND`/`OR`) Precedence, `ORDER BY` (`NULLS FIRST`/`LAST`) และ `FETCH FIRST` / `WITH TIES` / `OFFSET` (`d3-filtering-sorting.html`)
- **D4 · Functions & Conversion (20%)** — Single-Row Character, Number, Date Functions, `DUAL` table, Conversion Functions (`TO_CHAR`, `TO_DATE`, `TO_NUMBER` + Format Models), `NVL`/`NVL2`/`NULLIF`/`COALESCE` และ `CASE` vs `DECODE` (`d4-functions-conversion.html`)
- **D5 · Joins, Aggregation & DML (20%)** — ANSI Joins (`INNER`, `USING`, `NATURAL`, `LEFT`/`RIGHT`/`FULL OUTER`, `SELF`, `CROSS`), Group Functions, `GROUP BY` & `HAVING` vs `WHERE`, Subqueries และภาพรวม `INSERT`/`UPDATE`/`DELETE`/`COMMIT`/`ROLLBACK`/`SAVEPOINT`/`CREATE TABLE` (`d5-joins-aggregation-dml.html`)

## เครื่องมือฝึกและทบทวน
- `quiz.html` — แบบฝึกหัด 120 ข้อ กรองตามโดเมน D1–D5 / Objective / ระดับความยาก พร้อมโหมดทบทวนข้อที่ผิดและ Bookmark
- `exam.html` — จำลองสอบ 20 ข้อ / 30 นาที (เกณฑ์ผ่าน 80%) + โหมด Extended 40 ข้อ / 60 นาที พร้อมบันทึกเซสชันอัตโนมัติ, Filter ข้อปักธง, Review tabs และ Export CSV/JSON
- `mock_exam/index.html` — Mock Exam JSON Simulator พร้อมชุดข้อสอบ SQL Set 001 (20 ข้อ) & Set 002 (40 ข้อ) แบบ 1-Click Load
- `flashcards.html` — การ์ดความจำ 150 ใบ ครบ 5 โดเมน พร้อมระบบ Leitner 5 กล่อง
- `cheatsheet.html` — สรุป 2 คอลัมน์พิมพ์ A4 สำหรับทบทวนคืนก่อนสอบ
- `glossary.html` — คลังคำศัพท์ Oracle SQL & RDBMS A–Z กว่า 105 คำ ค้นหาได้ทันที

## คีย์ลัดการใช้งาน
- `/` หรือ `Ctrl+K` / `Cmd+K` — เปิดค้นหาทั้งเว็บ (รวมหัวข้อ HTML และ Glossary)
- `?` — เปิดหน้าต่างสรุปคีย์ลัด
- `Esc` — ปิดหน้าต่างค้นหา, คีย์ลัด หรือเมนูบนมือถือ
- Quiz / Exam / Flashcards — รองรับปุ่มตัวเลข `1–6`, `Enter`, `B` (Bookmark), `F` (Flag), `ArrowLeft` / `ArrowRight`

## การตรวจสอบและสร้าง Index ด้วย Python 3.12
```bash
python oracle-sql-explorer/tools/validate_data.py
python oracle-sql-explorer/tools/build_search_index.py
python oracle-sql-explorer/tools/check_links.py
```
