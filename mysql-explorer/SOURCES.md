# SOURCES.md — แหล่งอ้างอิงเอกสารทางการสำหรับ MySQL Explorer (MYSQL-EXPLORER)

เนื้อหา คำศัพท์ ตัวอย่างคำสั่ง SQL บนฐานข้อมูล `world` / `sakila` และคลังข้อสอบฝึกหัดทั้งหมดในหลักสูตร `mysql-explorer/` เรียบเรียงขึ้นใหม่จากเอกสารสาธารณะทางการของ MySQL (`dev.mysql.com`) และ Oracle University MySQL Explorer Learning Path โดยไม่ได้คัดลอกหรือดัดแปลงจากข้อสอบจริงหรือ Braindump ใด ๆ

## แหล่งอ้างอิงหลัก (MySQL & Oracle University Documentation)
- MySQL 8.0 / 8.4 Reference Manual — https://dev.mysql.com/doc/refman/8.4/en/
- Oracle University Learning Path: MySQL Explorer — https://mylearn.oracle.com/
- MySQL Sample Databases (`world`, `sakila`) — https://dev.mysql.com/doc/index-other.html

## Domain 1 — Overview & Client/Server Model
- What is MySQL & Editions (Community, Enterprise, HeatWave) — https://dev.mysql.com/doc/refman/8.4/en/what-is-mysql.html
- MySQL Architecture & Pluggable Storage Engines (`InnoDB`, `MyISAM`, `MEMORY`) — https://dev.mysql.com/doc/refman/8.4/en/storage-engines.html
- InnoDB Storage Engine (ACID, Row-Level Locking, Foreign Keys) — https://dev.mysql.com/doc/refman/8.4/en/innodb-storage-engine.html

## Domain 2 — MySQL Command-Line Tool & Workbench
- `mysql` — The MySQL Command-Line Client (`\G`, `\c`, `\s`, `source`) — https://dev.mysql.com/doc/refman/8.4/en/mysql.html
- MySQL Shell (`mysqlsh`) Documentation — https://dev.mysql.com/doc/mysql-shell/8.4/en/
- MySQL Workbench Manual (SQL Editor, EER Modeling, Visual Explain) — https://dev.mysql.com/doc/workbench/en/
- Access Control and Account Management (`'user'@'host'`, `caching_sha2_password`, `CREATE USER`, `GRANT`) — https://dev.mysql.com/doc/refman/8.4/en/access-control.html

## Domain 3 — Basic Queries in MySQL
- Data Types (`INT`, `DECIMAL`, `VARCHAR`, `DATETIME`, `TIMESTAMP`, `JSON`, `ENUM`) — https://dev.mysql.com/doc/refman/8.4/en/data-types.html
- `SELECT` Syntax, `WHERE`, `ORDER BY`, `LIMIT` & Comparison Operators (`<=>`, `REGEXP`) — https://dev.mysql.com/doc/refman/8.4/en/select.html
- Data Manipulation Statements (`INSERT`, `UPDATE`, `DELETE`) & Transactions (`START TRANSACTION`, `COMMIT`, `ROLLBACK`) — https://dev.mysql.com/doc/refman/8.4/en/sql-transactional-statements.html

## Domain 4 — Complex Queries in MySQL
- Built-In Functions and Operators (String, Numeric, Date/Time, Control Flow) — https://dev.mysql.com/doc/refman/8.4/en/functions.html
- `JOIN` Clause & `UNION` Clause — https://dev.mysql.com/doc/refman/8.4/en/join.html
- Aggregate Functions (`GROUP_CONCAT`), `GROUP BY` Handling (`ONLY_FULL_GROUP_BY`) & Common Table Expressions (`WITH`) — https://dev.mysql.com/doc/refman/8.4/en/group-by-handling.html

## Domain 5 — Troubleshooting & DBA/Developer Path
- MySQL Server Logs (Error Log, Slow Query Log, General Query Log) — https://dev.mysql.com/doc/refman/8.4/en/server-logs.html
- Optimizing Queries with `EXPLAIN` & `SHOW PROCESSLIST` — https://dev.mysql.com/doc/refman/8.4/en/using-explain.html
- MySQL Error Reference (`1045`, `2002`, `2003`, `1064`, `1062`, Deadlocks) — https://dev.mysql.com/doc/mysql-errors/8.4/en/
- `mysqldump` & MySQL Shell Dump Utilities (`util.dumpInstance()`) — https://dev.mysql.com/doc/refman/8.4/en/mysqldump.html
