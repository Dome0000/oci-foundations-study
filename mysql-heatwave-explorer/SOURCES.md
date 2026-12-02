# SOURCES.md — แหล่งอ้างอิงเอกสารทางการสำหรับ MySQL HeatWave Explorer (HEATWAVE-EXPLORER)

เนื้อหา คำศัพท์ สถาปัตยกรรม และแนวทางการใช้งานทั้งหมดในหลักสูตร `mysql-heatwave-explorer/` เรียบเรียงขึ้นใหม่จากเอกสารสาธารณะทางการของ Oracle (`docs.oracle.com`, `dev.mysql.com`, `education.oracle.com`) โดยไม่ได้คัดลอกหรือดัดแปลงจากข้อสอบจริงหรือ Braindump ใด ๆ

## Domain 1 — MySQL HeatWave Database Service Overview
- OCI MySQL HeatWave Overview — https://docs.oracle.com/en-us/iaas/mysql-database/doc/overview-mysql-heatwave.html
- MySQL HeatWave User Guide: Introduction — https://dev.mysql.com/doc/heatwave/en/mys-hw-overview.html
- Supported Cloud Environments (OCI, AWS, Azure) — https://docs.oracle.com/en-us/iaas/mysql-database/doc/supported-cloud-environments.html

## Domain 2 — MySQL DB System Features, HA & Security
- High Availability (3-Node Group Replication) — https://docs.oracle.com/en-us/iaas/mysql-database/doc/high-availability.html
- Read Replicas & Load Balancer — https://docs.oracle.com/en-us/iaas/mysql-database/doc/read-replicas.html
- Backups, Point-in-Time Recovery (PITR) & Storage Auto-Expansion — https://docs.oracle.com/en-us/iaas/mysql-database/doc/backups-and-restores.html
- Security, Encryption, OCI Vault CMK & Enterprise Features — https://docs.oracle.com/en-us/iaas/mysql-database/doc/security.html

## Domain 3 — Connecting to a MySQL HeatWave DB System
- Connecting to a DB System (VCN, NSG, Jump Host, OCI Bastion, VPN/FastConnect) — https://docs.oracle.com/en-us/iaas/mysql-database/doc/connecting-db-system.html
- MySQL Shell Utilities (`util.dumpInstance()`, `util.loadDump()`) — https://dev.mysql.com/doc/mysql-shell/8.4/en/mysql-shell-utilities-dump-instance-schema.html
- OCI Database Management for MySQL HeatWave — https://docs.oracle.com/en-us/iaas/mysql-database/doc/database-management.html

## Domain 4 — HeatWave In-Memory Cluster, Autopilot & Lakehouse
- HeatWave Cluster Architecture & Hybrid Columnar — https://dev.mysql.com/doc/heatwave/en/mys-hw-architecture.html
- MySQL Autopilot ML Automation — https://dev.mysql.com/doc/heatwave/en/mys-hw-autopilot.html
- HeatWave Lakehouse (OCI Object Storage & AWS S3) — https://dev.mysql.com/doc/heatwave/en/mys-hw-lakehouse.html

## Domain 5 — HeatWave AutoML, GenAI & Career Path
- HeatWave AutoML (`ML_TRAIN`, `ML_PREDICT_*`, `ML_EXPLAIN`, `ML_SCORE`) — https://dev.mysql.com/doc/heatwave/en/mys-hw-automl.html
- HeatWave GenAI (In-Database LLMs, Automated Vector Store, RAG, HeatWave Chat) — https://dev.mysql.com/doc/heatwave/en/mys-hw-genai.html
- Oracle University — MySQL HeatWave Implementation Associate (`1Z0-915-1`) — https://education.oracle.com/mysql-heatwave-implementation-associate/pexam_1Z0-915-1
