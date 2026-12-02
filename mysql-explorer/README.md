# MySQL Explorer — MYSQL-EXPLORER (เตรียมสอบภาษาไทย)

คู่มือเตรียมสอบ **MySQL Explorer (MYSQL-EXPLORER)** ภาษาไทย (คำสั่ง SQL, ศัพท์เทคนิค และตัวอย่างฐานข้อมูล `world` / `sakila` ใช้ภาษาอังกฤษตามมาตรฐาน MySQL พร้อมคำอธิบายภาษาไทย) — ใช้งานได้ทั้งแบบออฟไลน์ผ่าน `file://` และออนไลน์ผ่าน GitHub Pages โดยไม่ต้องใช้ Backend, Node.js หรือ External CDN

> **สื่อการเรียนที่ไม่เป็นทางการ (Unofficial Study Guide)** — ไม่มีส่วนเกี่ยวข้องหรือได้รับการรับรองจาก Oracle Corporation · กรุณาตรวจสอบรายละเอียด Explorer Badge Assessment ล่าสุดบน Oracle University ก่อนสอบจริง (ดูรายละเอียดใน `SOURCES.md` และ `NOTES.md`)

## ภาพรวมโครงสร้างหลักสูตร (5 Domains · 13 Objectives)
- **D1 · Overview & Client/Server Model (20%)** — MySQL Open-Source RDBMS, Editions (Community, Enterprise, MySQL HeatWave), Dual Licensing, Sample DBs (`world`, `sakila`), Client/Server Model (`mysqld`, Connection/SQL Layers, Pluggable Storage Engines `InnoDB` vs `MyISAM` vs `MEMORY`, Port `3306`/`33060`) (`d1-mysql-overview-architecture.html`)
- **D2 · MySQL CLI & Workbench (20%)** — `mysql` CLI & `mysqlsh` (`-h -P -u -p -D`, `\G`, `\c`, `\s`, `source`, `SHOW`, `DESCRIBE`), MySQL Workbench (Connections, SQL Editor, Schema Inspector, EER, Visual Explain, Server Status/Logs), User Accounts (`'user'@'host'`, `caching_sha2_password`, `CREATE USER`, `GRANT`/`REVOKE`, `SHOW GRANTS`) (`d2-mysql-cli-workbench.html`)
- **D3 · Basic Queries in MySQL (20%)** — MySQL Data Types (`INT`/`BIGINT`, `DECIMAL` vs `FLOAT`, `VARCHAR`/`TEXT`, `DATE`/`DATETIME`/`TIMESTAMP`, `JSON`, `ENUM`), `SELECT`/Aliases/`DISTINCT`/`NULL`, `WHERE` (`<=>`, `BETWEEN`, `IN`, `LIKE`, `REGEXP`, `IS NULL`, Precedence), `ORDER BY`, `LIMIT/OFFSET`, Basic DML (`INSERT`, `UPDATE`, `DELETE`) & Transactions (`START TRANSACTION`, `COMMIT`, `ROLLBACK`, `autocommit`) (`d3-mysql-basic-queries.html`)
- **D4 · Complex Queries in MySQL (25%)** — Built-in Functions (`CONCAT`, `CONCAT_WS`, `SUBSTRING`, `TRIM`, `REPLACE`, `CHAR_LENGTH`, `ROUND`/`CEIL`/`FLOOR`/`MOD`, `NOW`/`CURDATE`/`DATE_FORMAT`/`DATEDIFF`/`DATE_ADD`, `IF`/`IFNULL`/`COALESCE`/`CASE`), Joins (`INNER`, `LEFT`/`RIGHT`, `SELF`, `CROSS`, `ON`/`USING`) & `UNION`/`UNION ALL`, Aggregation (`COUNT`/`SUM`/`AVG`/`MIN`/`MAX`/`GROUP_CONCAT`), `GROUP BY`/`HAVING` (`ONLY_FULL_GROUP_BY`), Subqueries (`IN`, `EXISTS`, Derived Tables) & CTE (`WITH`) (`d4-mysql-complex-queries.html`)
- **D5 · Troubleshooting & DBA/Dev Path (15%)** — Error/Slow/General Logs, `SHOW WARNINGS`/`SHOW ERRORS`, `SHOW PROCESSLIST`, `EXPLAIN`, Error Codes (`1045`, `2002`/`2003`, `1064`, `1062`, Deadlock), Logical Backups (`mysqldump`, `util.dumpInstance()`) & MySQL DBA/Developer Career Path (`d5-mysql-troubleshooting-path.html`)

## เครื่องมือฝึกและทบทวน
- `quiz.html` — แบบฝึกหัด 120 ข้อ กรองตามโดเมน D1–D5 / Objective / ระดับความยาก พร้อมโหมดทบทวนข้อที่ผิดและ Bookmark
- `exam.html` — จำลองสอบ 20 ข้อ / 30 นาที (เกณฑ์ซ้อมผ่าน 80%) + โหมด Extended 40 ข้อ / 60 นาที พร้อมบันทึกเซสชันอัตโนมัติ, Filter ข้อปักธง, Review tabs และ Export CSV/JSON
- `mock_exam/index.html` — Mock Exam JSON Simulator พร้อมชุดข้อสอบ MySQL Explorer Set 001 (20 ข้อ) & Set 002 (40 ข้อ) แบบ 1-Click Load
- `flashcards.html` — การ์ดความจำ 150 ใบ ครบ 5 โดเมน พร้อมระบบ Leitner 5 กล่อง
- `cheatsheet.html` — สรุป 2 คอลัมน์พิมพ์ A4 สำหรับทบทวนคืนก่อนสอบ
- `glossary.html` — คลังคำศัพท์ MySQL RDBMS & SQL A–Z กว่า 105 คำ ค้นหาได้ทันที

## คีย์ลัดการใช้งาน
- `/` หรือ `Ctrl+K` / `Cmd+K` — เปิดค้นหาทั้งเว็บ (รวมหัวข้อ HTML และ Glossary)
- `?` — เปิดหน้าต่างสรุปคีย์ลัด
- `Esc` — ปิดหน้าต่างค้นหา, คีย์ลัด หรือเมนูบนมือถือ
- Quiz / Exam / Flashcards — รองรับปุ่มตัวเลข `1–6`, `Enter`, `B` (Bookmark), `F` (Flag), `ArrowLeft` / `ArrowRight`

## การตรวจสอบและสร้าง Index ด้วย Python 3.12
```bash
python mysql-explorer/tools/validate_data.py
python mysql-explorer/tools/build_search_index.py
python mysql-explorer/tools/check_links.py
```
