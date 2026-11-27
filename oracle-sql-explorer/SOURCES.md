# SOURCES.md — แหล่งอ้างอิงเอกสารทางการสำหรับ Oracle SQL Explorer (SQL-EXPLORER)

เนื้อหา คำศัพท์ ตัวอย่างคำสั่ง SQL บนตาราง HR Schema และคลังข้อสอบฝึกหัดทั้งหมดในหลักสูตร `oracle-sql-explorer/` เรียบเรียงขึ้นใหม่จากเอกสารสาธารณะทางการของ Oracle (`docs.oracle.com`) และโครงสร้างหลักสูตร Oracle SQL Explorer โดยไม่ได้คัดลอกหรือดัดแปลงจากข้อสอบจริงหรือ Braindump ใด ๆ

## แหล่งอ้างอิงหลัก (Oracle Database & SQL Documentation)
- Oracle Database SQL Language Reference — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/index.html
- Oracle University Learning Path: Oracle SQL Explorer — https://mylearn.oracle.com/

## Domain 1 — SQL & RDBMS Intro & HR Schema
- Relational Database Concepts & Constraints — https://docs.oracle.com/en/database/oracle/oracle-database/23/cncpt/tables-and-table-clusters.html
- Oracle Database Sample Schemas (HR Schema) — https://docs.oracle.com/en/database/oracle/oracle-database/23/comsc/human-resources-schema.html
- Oracle Data Types (`VARCHAR2`, `CHAR`, `NUMBER`, `DATE`, `TIMESTAMP`, `CLOB`) — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Data-Types.html

## Domain 2 — Basic SELECT & Expressions
- `SELECT` Statement & Queries — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/SELECT.html
- Arithmetic Operators, Precedence & `NULL`s — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Nulls.html
- Text Literals & Alternative Quoting Mechanism (`q'[]'`) — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Literals.html

## Domain 3 — Filtering & Sorting
- Comparison, `BETWEEN`, `IN`, `LIKE` (`ESCAPE`), `IS NULL` Conditions — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Conditions.html
- Logical Conditions (`NOT`, `AND`, `OR`) & Precedence — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Logical-Conditions.html
- `ORDER BY` Clause (`NULLS FIRST`/`LAST`) & `row_limiting_clause` (`FETCH FIRST` / `OFFSET`) — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/SELECT.html

## Domain 4 — Single-Row Functions, Conversion & Conditional Expressions
- Single-Row Functions (Character, Number, Date) & `DUAL` Table — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Functions.html
- Conversion Functions (`TO_CHAR`, `TO_DATE`, `TO_NUMBER`) & Format Models — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Format-Models.html
- `NULL`-Related Functions (`NVL`, `NVL2`, `NULLIF`, `COALESCE`) — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/NVL.html
- `CASE` Expressions & `DECODE` Function — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/CASE-Expressions.html

## Domain 5 — ANSI Joins, Aggregation, Subqueries & DML/TCL/DDL
- Joins (`INNER`, `LEFT`/`RIGHT`/`FULL OUTER`, `USING`, `NATURAL`, `CROSS`) — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Joins.html
- Aggregate Functions, `GROUP BY` & `HAVING` — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Aggregate-Functions.html
- Subqueries — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Using-Subqueries.html
- DML (`INSERT`, `UPDATE`, `DELETE`), TCL (`COMMIT`, `ROLLBACK`, `SAVEPOINT`) & DDL (`CREATE TABLE`) — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Data-Manipulation-Language-DML-Statements.html
