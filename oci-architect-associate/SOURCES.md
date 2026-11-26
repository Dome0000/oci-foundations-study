# SOURCES.md — แหล่งอ้างอิงเอกสารทางการสำหรับ OCI Architect Associate (1Z0-1072-26)

เนื้อหา คำศัพท์ ค่าพารามิเตอร์เชิงสถาปัตยกรรม และข้อสอบฝึกหัดทั้งหมดในหลักสูตร `oci-architect-associate/` เรียบเรียงขึ้นใหม่จากเอกสารสาธารณะทางการของ Oracle (`docs.oracle.com`) โดยไม่ได้คัดลอกหรือดัดแปลงจากข้อสอบจริงหรือ Braindump ใด ๆ

## แหล่งอ้างอิงหลัก (OCI Documentation Library)
- OCI Documentation Home — https://docs.oracle.com/en-us/iaas/
- OCI Regions, Availability Domains & Fault Domains — https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm

## Domain 1 — IAM & Governance (15%)
- Identity and Access Management (with Identity Domains) — https://docs.oracle.com/en-us/iaas/Content/Identity/home.htm
- Compartments & Hierarchy — https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/compartments.htm
- How Policies Work & Policy Reference — https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policies.htm · https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policyreference.htm
- Dynamic Groups & Instance Principals — https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/managingDynamicGroups.htm · https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/instance-principal.htm
- Tagging (Free-form, Defined, Cost-tracking, Tag-based Access Control) — https://docs.oracle.com/en-us/iaas/Content/Tagging/home.htm
- Quotas, Service Limits & Budgets — https://docs.oracle.com/en-us/iaas/Content/Quotas/home.htm · https://docs.oracle.com/en-us/iaas/Content/Budgets/home.htm
- Vault (Key Management & Secrets) — https://docs.oracle.com/en-us/iaas/Content/KeyManagement/home.htm
- Cloud Guard & Security Zones — https://docs.oracle.com/en-us/iaas/Content/cloud-guard/home.htm · https://docs.oracle.com/en-us/iaas/Content/security-zones/home.htm
- OCI Bastion — https://docs.oracle.com/en-us/iaas/Content/Bastion/home.htm

## Domain 2 — Networking & Connectivity (30%)
- VCN & Subnets Overview — https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/overview.htm · https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/vcn.htm
- VNICs, Secondary Private IPs & Public IPs — https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/vnics.htm
- Route Tables & Gateways (IGW, NAT, SGW, LPG) — https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingroutetables.htm
- Security Rules (Security Lists vs NSGs, Stateful vs Stateless) — https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm
- Dynamic Routing Gateway (DRG v2) & Transit Routing — https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingDRGs.htm
- Site-to-Site VPN & FastConnect — https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/site-to-site-vpn.htm · https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/fastconnect.htm
- Flexible Load Balancer & Network Load Balancer — https://docs.oracle.com/en-us/iaas/Content/Balance/home.htm · https://docs.oracle.com/en-us/iaas/Content/NetworkLoadBalancer/home.htm
- OCI DNS, Private Resolvers & Traffic Management — https://docs.oracle.com/en-us/iaas/Content/DNS/home.htm
- Network Path Analyzer, VCN Flow Logs & VTAP — https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/network_path_analyzer.htm

## Domain 3 — Compute & High Availability (20%)
- OCI Compute & Shapes (VM, Bare Metal, DVH, Flex, DenseIO, GPU) — https://docs.oracle.com/en-us/iaas/Content/Compute/home.htm · https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm
- Capacity Reservations, Preemptible & Burstable Instances — https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/capacity-reservations.htm · https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/preemptible.htm
- Custom Images, Launch Modes (Paravirtualized vs Emulated) & Boot Volumes — https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/managingcustomimages.htm
- Instance Configurations, Pools & Autoscaling — https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/autoscaling.htm
- Live Migration & Infrastructure Maintenance — https://docs.oracle.com/en-us/iaas/Content/Compute/References/infrastructure-maintenance.htm
- OS Management Hub — https://docs.oracle.com/en-us/iaas/osmh/index.htm
- OKE, Container Instances, OCI Functions & API Gateway — https://docs.oracle.com/en-us/iaas/Content/ContEng/home.htm · https://docs.oracle.com/en-us/iaas/Content/Functions/home.htm · https://docs.oracle.com/en-us/iaas/Content/APIGateway/home.htm

## Domain 4 — Storage Solutions (20%)
- Block Volume & Performance (VPU 0–120, Auto-Tune, Multi-Attach, Online Resize) — https://docs.oracle.com/en-us/iaas/Content/Block/home.htm · https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/blockvolumeperformance.htm
- Volume Groups & Cross-Region Replication — https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/volumegroups.htm
- Object Storage (Tiers, Auto-Tiering, Lifecycle, Versioning, Replication, Retention WORM, PAR) — https://docs.oracle.com/en-us/iaas/Content/Object/home.htm · https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingretentionrules.htm
- File Storage Service (FSS, Mount Targets, Security Ports, Snapshots, Replication) — https://docs.oracle.com/en-us/iaas/Content/File/home.htm · https://docs.oracle.com/en-us/iaas/Content/File/Tasks/configuringVCNsecurityrules.htm
- Data Transfer Service — https://docs.oracle.com/en-us/iaas/Content/DataTransfer/home.htm

## Domain 5 — Database, HA/DR & Observability (15%)
- Autonomous Database (Serverless & Dedicated) — https://docs.oracle.com/en/cloud/paas/autonomous-database/index.html
- Base Database Service & Exadata Database Service — https://docs.oracle.com/en-us/iaas/dbcs/doc/overview-base-database-service.html · https://docs.oracle.com/en-us/iaas/exadata/index.html
- MySQL HeatWave & OCI NoSQL Database — https://docs.oracle.com/en-us/iaas/mysql-database/index.html · https://docs.oracle.com/en-us/iaas/nosql-database/index.html
- Oracle Data Guard & Full Stack Disaster Recovery — https://docs.oracle.com/en/database/oracle/oracle-database/19/sbydb/index.html · https://docs.oracle.com/en-us/iaas/Content/disaster-recovery/home.htm
- Monitoring (MQL/Alarms), Logging, Service Connector Hub, Events & Cloud Advisor — https://docs.oracle.com/en-us/iaas/Content/Monitoring/home.htm · https://docs.oracle.com/en-us/iaas/Content/Logging/home.htm · https://docs.oracle.com/en-us/iaas/Content/connector-hub/home.htm · https://docs.oracle.com/en-us/iaas/Content/Events/home.htm · https://docs.oracle.com/en-us/iaas/Content/CloudAdvisor/home.htm
