/* Oracle Multicloud Foundations (1Z0-1144-26) — Quiz bank (150 ข้อ เขียนขึ้นใหม่ทั้งหมดเพื่อการเรียนรู้ ไม่ใช่ข้อสอบจริง)
   โครงสร้าง: {id, domain, objective, type, difficulty, question, options, answer, explanation, wrongWhy, refLink}
   สัดส่วน: D1=15, D2=30, D3=30, D4=30, D5=23, D6=22 (รวม 150 ข้อ; single=125, multi=25; recall=40, understand=65, scenario=45) */
window.QUIZ_DATA = [

  /* ================= DOMAIN 1 — Explaining Oracle's Multicloud Solutions (15) ================= */

  { id: "mc-d1-001", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "Which architectural principle primarily drives enterprises to run Oracle databases directly inside Azure, AWS, or Google Cloud data centers rather than over the public internet?",
    options: [
      "Data Gravity — keeping high-volume mission-critical databases physically adjacent to applications and AI services to minimize latency and egress cost",
      "Mandatory deprecation of all Oracle Cloud Infrastructure (OCI) public regions",
      "Eliminating the need for SQL or PL/SQL compatibility in modern cloud applications",
      "Requiring every customer to rewrite Oracle stored procedures into JavaScript"
    ],
    answer: [0],
    explanation: "หลักการ Data Gravity (แรงดึงดูดของข้อมูล) ชี้ว่าชุดข้อมูลขนาดใหญ่และระบบฐานข้อมูลหลักย้ายข้ามเน็ตเวิร์กไปมาได้ยากและช้า การนำ Oracle AI Database ไปวางในศูนย์ข้อมูลเดียวกับแอปและบริการ AI บน Azure/AWS/GCP จึงลดความหน่วง (Sub-2ms) และตัดค่าโอนถ่ายข้อมูลข้ามคลาวด์",
    wrongWhy: "OCI Public Regions ยังคงเป็นแกนหลัก · SQL และ PL/SQL ยังคงเข้ากันได้เต็มรูปแบบ · ไม่ต้องเขียน Stored Procedures ใหม่ (Zero-Rewrite)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-002", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "How does Oracle's Multicloud model (such as Oracle AI Database@Azure, @AWS, and @Google Cloud) differ from OCI Dedicated Region Cloud@Customer?",
    options: [
      "Multicloud deploys OCI-managed Oracle database infrastructure inside a hyperscaler partner's data center, whereas Dedicated Region Cloud@Customer deploys a full OCI region inside the customer's own data center",
      "Dedicated Region Cloud@Customer runs only on AWS hardware, whereas Multicloud runs only on-premises",
      "Multicloud provides only object storage, whereas Dedicated Region provides only autonomous databases",
      "Dedicated Region Cloud@Customer requires zero network connectivity while Multicloud requires public internet routing for every SQL query"
    ],
    answer: [0],
    explanation: "ใน OCI Distributed Cloud นั้น Multicloud (Oracle Database@CSP) คือการนำฮาร์ดแวร์และ Control Plane ที่ OCI บริหารไปตั้งในศูนย์ข้อมูลของ Hyperscaler (Azure/AWS/GCP) ส่วน Dedicated Region Cloud@Customer คือการนำ OCI Region เต็มรูปแบบไปติดตั้งในศูนย์ข้อมูลของลูกค้าเอง",
    wrongWhy: "Cloud@Customer ตั้งใน DC ลูกค้า ไม่ใช่บน AWS · Multicloud เน้น Exadata/Autonomous DB และต่อผ่าน Private backbone ไม่ใช่ออกอินเทอร์เน็ต",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-003", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "Within Oracle's Distributed Cloud portfolio, what is Oracle Alloy?",
    options: [
      "A complete cloud infrastructure platform that enables partners and service providers to operate their own branded cloud services powered by OCI",
      "A cross-cloud billing reconciliation API exclusively for Google Cloud BigQuery",
      "A network firewall appliance deployed inside AWS Transit Gateway",
      "An automated SQL dialect translator from PostgreSQL to MySQL"
    ],
    answer: [0],
    explanation: "Oracle Alloy เป็นหนึ่งในรูปแบบของ OCI Distributed Cloud ที่เปิดให้พันธมิตรหรือผู้ให้บริการคลาวด์สามารถนำแพลตฟอร์ม OCI ไปให้บริการในแบรนด์ของตนเอง พร้อมปรับแต่งบริการและการปฏิบัติตามข้อกำหนดระดับประเทศได้",
    wrongWhy: "ไม่เกี่ยวกับการคิดเงิน BigQuery, ไฟร์วอลล์บน AWS Transit Gateway หรือตัวแปลง SQL",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-004", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "Which statement accurately describes application compatibility when migrating an on-premises Oracle Enterprise Edition workload to Oracle Database@AWS or Oracle Database@Azure?",
    options: [
      "Applications retain full Oracle SQL, PL/SQL, RAC, and Exadata compatibility without code rewrites (Zero-Rewrite)",
      "All PL/SQL packages must be converted into AWS Lambda or Azure Functions before deployment",
      "Oracle RAC is disabled and replaced with single-node PostgreSQL replication",
      "Existing Oracle Database Enterprise Edition features such as Partitioning cannot be used"
    ],
    answer: [0],
    explanation: "จุดเด่นสำคัญของ Oracle Multicloud คือ Zero-Rewrite Application Compatibility — แอปพลิเคชันเดิมที่ใช้ Oracle SQL, PL/SQL, Real Application Clusters (RAC) และฟีเจอร์ Exadata สามารถย้ายมาใช้งานได้ทันทีโดยไม่ต้องแก้โค้ดฐานข้อมูล",
    wrongWhy: "ไม่จำเป็นต้องแปลง PL/SQL เป็น Serverless Functions · รองรับทั้ง RAC และฟีเจอร์ Enterprise Edition / Exadata เต็มรูปแบบ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d1-005", domain: "1", objective: "1.1", type: "multi", difficulty: "understand",
    question: "Which two business drivers explain why organizations adopt Oracle's Multicloud database offerings? (Choose two)",
    options: [
      "Combining Oracle's mission-critical database performance (Exadata and Autonomous AI Database) with best-of-breed hyperscaler app and AI services",
      "Consolidating committed cloud spend and existing Oracle licenses (BYOL) without maintaining duplicate data pipelines",
      "Forcing every Azure and AWS application to migrate their compute VMs into OCI Amsterdam",
      "Replacing hyperscaler native IAM entirely with manual local database passwords",
      "Eliminating the need for any database backup or disaster recovery planning"
    ],
    answer: [0, 1],
    explanation: "องค์กรเลือก Oracle Multicloud เพื่อ 1) ผสานจุดแข็งของฐานข้อมูล Oracle (Exadata/Autonomous) เข้ากับบริการแอปและ AI ชั้นนำของแต่ละ Hyperscaler และ 2) ใช้ประโยชน์จาก Committed Spend ของ CSP ร่วมกับ License เดิม (BYOL) ได้อย่างคุ้มค่าโดยไม่ต้องทำ ETL ซ้ำซ้อน",
    wrongWhy: "ไม่ต้องย้าย Compute VMs กลับ OCI · ยังใช้การผูกตัวตน IAM Federation และยังต้องออกแบบ Backup/DR ตามเป้าหมาย RTO/RPO",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-006", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "A global bank runs its core settlement application on Azure Kubernetes Service (AKS) and must keep its 80 TB Oracle RAC database on Exadata with sub-2ms latency to AKS, while preserving Azure billing. Which Oracle Distributed Cloud model fits best?",
    options: [
      "Oracle Database@Azure",
      "OCI Public Region linked via public internet VPN",
      "Oracle Alloy hosted by a third-party telecom carrier",
      "Moving AKS workloads out of Azure into OCI Dedicated Region"
    ],
    answer: [0],
    explanation: "Oracle Database@Azure ติดตั้ง Exadata Infrastructure ของ OCI ไว้ภายในศูนย์ข้อมูลของ Azure เอง ทำให้เชื่อมต่อกับ AKS ด้วยความหน่วงต่ำกว่า 2ms และจัดซื้อ/ตัดยอดผ่าน Azure Marketplace ได้ตรงตามโจทย์",
    wrongWhy: "VPN ข้ามอินเทอร์เน็ตมีความหน่วงสูงกว่ามาก · Alloy ไม่ใช่บริการใน Azure · โจทย์ต้องการคงแอปไว้บน AKS และใช้บิลของ Azure",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d1-007", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "What does Oracle's 'Best-of-Breed' multicloud approach enable for enterprise architecture teams?",
    options: [
      "Running each tier on the cloud provider that excels at that capability—such as Oracle for mission-critical/AI data and Azure, AWS, or Google Cloud for application/AI ecosystems",
      "Mandating that all workloads must use only open-source databases across every cloud",
      "Requiring identical proprietary hypervisors across Oracle, Microsoft, Amazon, and Google",
      "Automatically duplicating every VM across three clouds simultaneously for single-click failover"
    ],
    answer: [0],
    explanation: "แนวทาง Best-of-Breed เปิดทางให้องค์กรเลือกบริการที่ดีที่สุดจากแต่ละคลาวด์มาทำงานร่วมกัน เช่น ใช้ Oracle Exadata/Autonomous AI Database สำหรับข้อมูลหลัก และใช้บริการ App, Analytics หรือ Generative AI ของ Azure/AWS/GCP",
    wrongWhy: "ไม่ได้บังคับใช้แค่ Open-source DB · ไม่ได้บังคับ Hypervisor เดียวกัน · ไม่ได้ทำ Auto-duplicate VM ข้าม 3 คลาวด์โดยอัตโนมัติ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-008", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "Which four deployment models compose the OCI Distributed Cloud strategy?",
    options: [
      "Public Cloud Regions, Dedicated Region Cloud@Customer, Oracle Alloy, and Multicloud (Oracle Database@CSP / Interconnect)",
      "Public Cloud, Private Tape Vault, Edge Satellites, and Desktop Virtualization",
      "Azure Only, AWS Only, On-Premises RAC, and Bare Metal Tape",
      "Serverless Functions, Kubernetes Only, SaaS ERP, and Mainframe Emulation"
    ],
    answer: [0],
    explanation: "OCI Distributed Cloud ประกอบด้วย 4 เสาหลัก ได้แก่ Public Cloud Regions, Dedicated Region Cloud@Customer (รวม Exadata Cloud@Customer), Oracle Alloy (สำหรับพาร์ตเนอร์) และ Multicloud (เช่น Oracle Database@Azure/@AWS/@Google Cloud และ Interconnect)",
    wrongWhy: "ตัวเลือกอื่นไม่ใช่หมวดหมู่ทางการของ OCI Distributed Cloud",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-009", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "How does Oracle AI Database 23ai/26ai AI Vector Search benefit multicloud AI and RAG architectures on Azure, AWS, and Google Cloud?",
    options: [
      "It stores business data and vector embeddings together in one converged database so semantic similarity searches combine directly with relational filters without duplicating data to a separate vector store",
      "It requires exporting every relational table to CSV files before Azure OpenAI or Bedrock can query it",
      "It replaces Large Language Models (LLMs) so no foundation model in Azure, AWS, or GCP is needed",
      "It disables ACID transactions whenever vector indexes are created"
    ],
    answer: [0],
    explanation: "AI Vector Search ใน Oracle AI Database 23ai/26ai เก็บ Vector Embeddings ร่วมกับข้อมูล Relational/JSON ในฐานข้อมูลเดียว ทำให้แอป AI บน Azure OpenAI, Amazon Bedrock หรือ Google Vertex AI ค้นหาเชิงความหมายร่วมกับเงื่อนไขธุรกิจได้ทันทีโดยยังคง ACID และ Security ของ Oracle ครบถ้วน",
    wrongWhy: "ไม่ต้องส่งออก CSV · ไม่ได้มาแทนที่ LLM แต่เสริม RAG ให้ LLM บน Hyperscaler · ยังคงคุณสมบัติ ACID เต็มรูปแบบ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-010", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "A retail company builds an enterprise GenAI assistant on Google Cloud Vertex AI and Gemini models, while customer order histories reside in an Oracle Autonomous AI Database. What is the recommended multicloud use-case pattern?",
    options: [
      "Deploy Oracle Autonomous AI Database@Google Cloud colocated in the same Google Cloud region and perform RAG queries directly against AI Vector Search over private VPC connectivity",
      "Replicate all sensitive customer tables into public Google Cloud Storage buckets with anonymous read access",
      "Manually export daily SQL dumps over public SSH to Vertex AI notebooks",
      "Rewrite the order management system from Oracle SQL into static JSON files"
    ],
    answer: [0],
    explanation: "การวาง Autonomous AI Database@Google Cloud ไว้ใน Region เดียวกันกับ Vertex AI/Gemini ช่วยให้เชื่อมต่อแบบ Private latency ต่ำ และทำ Retrieval-Augmented Generation (RAG) ผ่าน AI Vector Search ได้โดยไม่ต้องคัดลอกข้อมูลสำคัญออกไปเก็บซ้ำซ้อน",
    wrongWhy: "Public Bucket เสี่ยงข้อมูลรั่วไหล · การส่ง SQL dump รายวันไม่ Real-time · ไม่จำเป็นต้องแปลงระบบเป็น JSON ไฟล์นิ่ง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-011", domain: "1", objective: "1.2", type: "multi", difficulty: "recall",
    question: "Which three hyperscalers host natively integrated Oracle AI Database@Cloud offerings directly inside their data centers? (Choose three)",
    options: [
      "Microsoft Azure (Oracle Database@Azure)",
      "Amazon Web Services (Oracle Database@AWS)",
      "Google Cloud (Oracle Database@Google Cloud)",
      "DigitalOcean Droplets",
      "Cloudflare Workers KV"
    ],
    answer: [0, 1, 2],
    explanation: "Oracle มีความร่วมมือเชิงลึกแบบ Colocated Database Services กับ 3 Hyperscalers หลัก ได้แก่ Microsoft Azure, Amazon Web Services (AWS) และ Google Cloud โดยติดตั้งโครงสร้างพื้นฐาน Exadata/Autonomous ของ OCI ไว้ในศูนย์ข้อมูลของทั้ง 3 รายโดยตรง",
    wrongWhy: "DigitalOcean และ Cloudflare ไม่ได้อยู่ในกลุ่มความร่วมมือติดตั้ง Oracle Database@Cloud ภายในศูนย์ข้อมูล",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-012", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "A manufacturing enterprise runs SAP/ERP custom extensions on Amazon EC2 and uses Amazon Bedrock for predictive maintenance. Their core Oracle ERP database requires Exadata performance and minimal operational effort. Which use case does this represent?",
    options: [
      "ERP and core enterprise database modernization colocated next to hyperscaler application and AI tiers",
      "Cold archival tape storage replacement using AWS Glacier Deep Archive",
      "Static marketing website hosting via Amazon S3",
      "Peer-to-peer blockchain mining across multicloud GPUs"
    ],
    answer: [0],
    explanation: "กรณีนี้เป็น Use Case ยอดนิยมของ Multicloud: การย้าย/ปรับปรุงฐานข้อมูล ERP/OLTP หลัก (Exadata/Autonomous) มาวางข้างแอปพลิเคชันบน EC2 และระบบ AI อย่าง Amazon Bedrock โดยไม่กระทบสถาปัตยกรรมแอปเดิม",
    wrongWhy: "ไม่ใช่ระบบเก็บไฟล์เย็น เว็บไซต์ Static หรือ GPU mining",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-013", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "When an analytics team uses Azure Fabric or Google BigQuery alongside Oracle Autonomous AI Database@Cloud, what advantage does colocated multicloud architecture provide?",
    options: [
      "Low-latency, zero-egress private data access and live integration without shipping petabytes over the public internet",
      "Automatic conversion of Oracle RAC into BigQuery SQL tables with zero storage footprint",
      "Elimination of all IAM authentication requirements between analytics and database layers",
      "Free unlimited Azure compute VMs included with every Autonomous Database"
    ],
    answer: [0],
    explanation: "การที่ฐานข้อมูลตั้งอยู่ร่วมในศูนย์ข้อมูลเดียวกันกับบริการ Analytics (เช่น Fabric, Redshift, BigQuery) ช่วยให้ดึงหรือเชื่อมข้อมูลแบบ Private ด้วย Bandwidth สูง ความหน่วงต่ำ และไม่มีค่า Data Egress จากฝั่ง DB ไปยังแอปใน Region เดียวกัน",
    wrongWhy: "ไม่ได้แปลง RAC เป็น BigQuery โดยอัตโนมัติ · ยังคงต้องคุมสิทธิ์ IAM/RBAC · ไม่ได้แถม Compute VMs ของ Hyperscaler ฟรี",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d1-014", domain: "1", objective: "1.2", type: "multi", difficulty: "recall",
    question: "Which two hyperscaler generative AI services are commonly paired with Oracle AI Database@Cloud for enterprise RAG workflows? (Choose two)",
    options: [
      "Azure OpenAI Service (paired with Oracle AI Database@Azure)",
      "Amazon Bedrock (paired with Oracle AI Database@AWS)",
      "Windows XP Local Paint Brush",
      "OCI Classic Tape Archive",
      "Unencrypted FTP Directory Listing"
    ],
    answer: [0, 1],
    explanation: "ในงาน RAG ระดับองค์กร นิยมจับคู่ AI Vector Search ของ Oracle AI Database@Cloud เข้ากับบริการ GenAI ประจำคลาวด์ เช่น Azure OpenAI Service บน Azure หรือ Amazon Bedrock บน AWS (และ Vertex AI / Gemini บน Google Cloud)",
    wrongWhy: "Paint Brush, Tape Archive และ FTP ไม่ใช่บริการ Generative AI สำหรับทำ RAG",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d1-015", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "A healthcare provider needs to modernize a latency-sensitive Oracle clinical database while keeping its patient portal on Microsoft Azure and analytics pipelines on Azure Synapse/Fabric. Why should they choose Oracle Database@Azure over hosting the database in a separate OCI region connected via site-to-site IPSec VPN?",
    options: [
      "Oracle Database@Azure provides colocated sub-2ms latency inside Azure data centers and avoids internet VPN jitter and cross-cloud egress fees",
      "IPSec VPN does not support TCP port 1521 traffic",
      "Oracle Database@Azure automatically anonymizes all patient names without configuration",
      "Hosting in OCI region forbids using Oracle Data Guard"
    ],
    answer: [0],
    explanation: "การเชื่อมต่อผ่าน IPSec VPN บนอินเทอร์เน็ตไปยัง OCI อีก Region มีความหน่วงและ Jitter สูงกว่ามาก รวมถึงอาจมีค่า Egress แต่ Oracle Database@Azure วางเครื่อง Exadata ไว้ใน Azure DC เดียวกันจึงได้ Latency ระดับ Sub-2ms และเชื่อมต่อ Private เสถียร",
    wrongWhy: "IPSec VPN ส่งทราฟฟิกพอร์ต 1521 ได้ตามปกติ · การทำ Masking/Anonymization ต้องตั้งค่า (เช่น Data Safe) · OCI Region รองรับ Data Guard เต็มรูปแบบ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  /* ================= DOMAIN 2 — Understanding Multicloud Architecture (30) ================= */

  { id: "mc-d2-001", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "In Oracle AI Database@Azure, @AWS, and @Google Cloud, where is the physical Exadata or Autonomous database infrastructure actually located?",
    options: [
      "Physically colocated inside the hyperscaler partner's (Azure, AWS, or Google Cloud) data centers",
      "Inside an on-premises customer server closet linked by public DSL",
      "Strictly inside Oracle's Ashburn or Frankfurt public regions only",
      "Hosted exclusively inside Docker containers on developer laptops"
    ],
    answer: [0],
    explanation: "สถาปัตยกรรม Colocated หมายถึงการติดตั้งตู้เซิร์ฟเวอร์และโครงสร้างพื้นฐาน OCI (Exadata/Autonomous) ลงไปในศูนย์ข้อมูล (Availability Zones) ของ Azure, AWS หรือ Google Cloud โดยตรง เพื่อให้แอปและฐานข้อมูลอยู่ใกล้กันที่สุด",
    wrongWhy: "ไม่ได้อยู่บนโครงสร้างพื้นฐานของลูกค้า (นั่นคือ Cloud@Customer) และไม่ได้วิ่งกลับไปศูนย์ข้อมูล OCI ระยะไกลสำหรับ Data Plane",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d2-002", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "What typical network round-trip latency is achieved between application compute instances and colocated Oracle AI Database@CSP resources in the same availability zone/region?",
    options: [
      "Sub-2 milliseconds (often < 1–2 ms)",
      "Approximately 45–80 milliseconds",
      "Between 250 and 500 milliseconds",
      "Latency depends exclusively on public ISP BGP peering"
    ],
    answer: [0],
    explanation: "เพราะฮาร์ดแวร์ฐานข้อมูลวางอยู่ในศูนย์ข้อมูลเดียวกับ Compute ของ Hyperscaler และเชื่อมผ่านเครือข่ายความเร็วสูงภายใน จึงให้ความหน่วงต่ำระดับ Sub-2 milliseconds เทียบเท่าบริการ Native ของคลาวด์นั้นเอง",
    wrongWhy: "45–500 ms เป็นค่าความหน่วงของการข้ามภูมิภาคหรือผ่านอินเทอร์เน็ต · Data plane ภายใน DC เดียวกันไม่ได้ผ่าน public ISP",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d2-003", domain: "2", objective: "2.1", type: "multi", difficulty: "scenario",
    question: "An enterprise is preparing an operational RACI for Oracle Database@Google Cloud and must explain who maintains the colocated Exadata layer. Which two operational duties are handled directly by Oracle? (Choose two)",
    options: [
      "Operating and replacing faulty Exadata storage/compute hardware components inside the hyperscaler cage",
      "Managing the OCI hypervisor, Exadata storage server firmware, and control-plane lifecycle automation",
      "Dispatching customer employees into the Google Cloud data center floor to swap NVMe drives",
      "Writing the customer's proprietary SQL business logic and application React frontend",
      "Leaving Exadata firmware unpatched permanently after deployment"
    ],
    answer: [0, 1],
    explanation: "แม้ตู้ Exadata จะตั้งอยู่ในศูนย์ข้อมูลของ Google Cloud, Azure หรือ AWS แต่ Oracle ยังเป็นผู้ดูแลฮาร์ดแวร์ Exadata, Hypervisor, Storage Server Firmware และระบบอัตโนมัติของ OCI Control Plane ทั้งหมด",
    wrongWhy: "ลูกค้าไม่เข้า DC ของ Hyperscaler เอง · โค้ด SQL/แอปเป็นหน้าที่ของลูกค้า · Oracle แพตช์และบำรุงรักษาต่อเนื่อง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-004", domain: "2", objective: "2.1", type: "multi", difficulty: "understand",
    question: "Which two characteristics distinguish colocated Oracle AI Database@CSP deployments from connecting a CSP application to an OCI Public Region over FastConnect? (Choose two)",
    options: [
      "Database instances reside inside the hyperscaler's own data center Availability Zones, delivering sub-2ms latency",
      "Zero data egress charges for database traffic flowing between the colocated database and compute in the same hyperscaler region/VNet/VPC",
      "Customers receive native OCI Compute GPU bare-metal shapes inside the same Exadata rack",
      "Databases can be managed without ever creating an OCI Tenancy or Multicloud Link",
      "SQL connections travel exclusively over public HTTPS port 443"
    ],
    answer: [0, 1],
    explanation: "ข้อแตกต่างสำคัญของ Colocated @CSP คือ 1) ตัวฐานข้อมูลตั้งอยู่ภายใน Availability Zone ของ Hyperscaler เอง (Latency < 2ms) และ 2) ไม่มีค่า Cross-cloud Data Egress สำหรับทราฟฟิกระหว่าง DB กับแอปใน Region เดียวกัน (เทียบกับ FastConnect ข้าม Region/DC)",
    wrongWhy: "Exadata rack ไม่ได้ให้ OCI Compute GPU แก่ลูกค้า · ยังคงต้องมี OCI Tenancy/Multicloud Link เชื่อม Control Plane · แอปต่อ DB ผ่าน TCP/TCPS (เช่น 1521/2484) บน Private network",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-005", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "What is the Oracle Multicloud Hub inside the OCI Console?",
    options: [
      "A centralized single-pane-of-glass view inside OCI Console to monitor, manage, and inspect multicloud database links and resources across Azure, AWS, and Google Cloud",
      "A physical Ethernet switch shipped to customer offices",
      "A consumer cloud drive similar to Google Drive",
      "A billing portal only for Oracle Linux on-premises licenses"
    ],
    answer: [0],
    explanation: "Oracle Multicloud Hub ใน OCI Console เป็นหน้าจอกลางสำหรับดูสถานะ การเชื่อมต่อ (Multicloud Links) และบริหารทรัพยากรฐานข้อมูลที่กระจายอยู่ใน Azure, AWS และ Google Cloud จากจุดเดียว",
    wrongWhy: "ไม่ใช่ฮาร์ดแวร์สวิตช์ ไม่ใช่พื้นที่เก็บไฟล์ทั่วไป และไม่ใช่พอร์ทัลเฉพาะ Oracle Linux",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-006", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "Why can developers provision and manage Oracle Database@Azure using Azure Portal, Azure CLI, ARM templates, or Terraform AzureRM providers?",
    options: [
      "Oracle and Microsoft built native control-plane integration exposing Oracle.Database resource types directly inside Azure Resource Manager (ARM)",
      "Azure Portal opens an insecure remote desktop window directly into an OCI Linux VM",
      "Microsoft purchased Oracle Database source code and rewrote it in C#",
      "Terraform bypasses authentication entirely when provisioning databases"
    ],
    answer: [0],
    explanation: "Oracle Database@Azure ผนวกรวม Resource Provider (`Oracle.Database`) เข้ากับ Azure Resource Manager (ARM) โดยตรง ทำให้ใช้ Azure Portal, Azure CLI, Bicep, ARM และ Terraform ได้เหมือนทรัพยากร Azure แท้ ๆ",
    wrongWhy: "ไม่ได้เปิด RDP เข้า Linux · ไม่ได้เขียน Oracle DB ใหม่เป็น C# · Terraform ยังต้องผ่านการยืนยันตัวตน Azure RBAC / OCI IAM",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d2-007", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "An e-commerce platform running on AWS EKS requires 0.8 ms database response time during flash sales, with zero cross-cloud egress fees between EKS pods and the Oracle database. Which architecture meets these constraints?",
    options: [
      "Oracle Database@AWS deployed in the same AWS Availability Zone as the EKS cluster",
      "Oracle Exadata in OCI Tokyo connected to AWS us-east-1 over IPSec VPN",
      "Oracle Autonomous Database in OCI London connected via public internet REST APIs",
      "A self-managed Oracle DB running over S3 Glacier storage"
    ],
    answer: [0],
    explanation: "การวาง Oracle Database@AWS ใน AWS Availability Zone เดียวกับคลัสเตอร์ EKS ทำให้ทราฟฟิกวิ่งบนเครือข่ายภายใน AZ เดียวกัน ได้ Latency ระดับ Sub-millisecond และไม่เสียค่าข้ามคลาวด์",
    wrongWhy: "การข้ามทวีปผ่าน VPN หรือ Public Internet มีความหน่วงหลายสิบถึงร้อย ms · S3 Glacier ไม่ใช่ Storage สำหรับรัน OLTP DB",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-008", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "Which two core Oracle database services are available across Oracle Database@Azure, Oracle Database@AWS, and Oracle Database@Google Cloud?",
    options: [
      "Oracle Exadata Database Service and Oracle Autonomous AI Database",
      "Oracle MySQL HeatWave and Oracle NoSQL Cloud only",
      "Oracle Coherence Cache and Oracle Berkeley DB only",
      "Microsoft SQL Server and Amazon Aurora"
    ],
    answer: [0],
    explanation: "บริการหลักที่วางให้บริการแบบ Colocated ข้ามทั้ง 3 Hyperscaler (Azure, AWS, Google Cloud) คือ Oracle Exadata Database Service (รวม Dedicated และ Exascale) และ Oracle Autonomous AI Database (และขยายสู่ Base Database Service ในรุ่นที่รองรับ)",
    wrongWhy: "MySQL HeatWave / NoSQL / Coherence ไม่ใช่บริการหลักของชุด Database@CSP · SQL Server และ Aurora เป็นบริการของ Microsoft และ AWS",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-009", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "In Oracle Database@Google Cloud, how does Google Cloud represent the network boundary connecting customer VPCs to the OCI-managed database hardware?",
    options: [
      "Through an Oracle Database Network (ODB Network) integrated with Google Cloud VPC connectivity (Private Service Connect / VPC Peering)",
      "Through a public Google Cloud Load Balancer exposed on 0.0.0.0/0",
      "Through a consumer Gmail SMTP relay",
      "Through Google Cloud Storage FUSE mounts"
    ],
    answer: [0],
    explanation: "ใน Oracle Database@Google Cloud (และ @AWS) มีแนวคิดของ ODB Network เป็นเลเยอร์เครือข่ายฝั่งฐานข้อมูลที่เชื่อมต่อเข้ากับ Google Cloud VPC ของลูกค้าผ่าน Private VPC Peering หรือ Private Service Connect แบบส่วนตัว",
    wrongWhy: "ไม่เปิด Load Balancer สาธารณะสำหรับ DB · ไม่ใช้ SMTP หรือ GCS FUSE สำหรับการเชื่อมต่อฐานข้อมูล",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-010", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "A financial firm operates workloads in an Azure region where Oracle Database@Azure is not yet deployed, and they already run an Exadata cluster in a nearby OCI public region. Which connectivity approach should they use until local colocation launches?",
    options: [
      "Connect the Azure VNet to the OCI VCN using OCI-Azure Interconnect (ExpressRoute + FastConnect) for low-latency private connectivity",
      "Expose the Exadata SCAN listener directly to a Public IP without encryption",
      "Copy database data files manually onto USB drives daily",
      "Use Oracle Database@AWS to bridge Azure workloads without any network peering"
    ],
    answer: [0],
    explanation: "เมื่อยังไม่มี Colocated Database@Azure ใน Region นั้น ทางเลือกสถาปัตยกรรมที่เป็นทางการคือการใช้ OCI-Azure Interconnect (จับคู่ Azure ExpressRoute กับ OCI FastConnect) เพื่อเชื่อม VNet กับ VCN บน Private backbone ความหน่วงต่ำ",
    wrongWhy: "ห้ามเปิด SCAN IP สู่สาธารณะ · USB ไม่ตอบโจทย์ระบบออนไลน์ · @AWS ไม่ได้เป็นสะพานเชื่อม VNet ของ Azure โดยตรง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-011", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "In Oracle Database@Azure, which Azure Virtual Network feature allows OCI-managed Exadata VM clusters or Autonomous Databases to receive private IP addresses directly inside your Azure VNet?",
    options: [
      "A Delegated Subnet (delegated to Oracle.Database/networkAttachments)",
      "Azure Bastion Public IP Pool",
      "Azure Front Door Anycast Edge",
      "Azure Traffic Manager DNS CNAME"
    ],
    answer: [0],
    explanation: "Oracle Database@Azure ใช้ Delegated Subnet ใน Azure VNet โดยกำหนดสิทธิ์ Delegation ให้แก่ `Oracle.Database/networkAttachments` เพื่อให้ Cluster ฐานข้อมูลสามารถสร้าง Network Interfaces และรับ Private IP จาก VNet ของลูกค้าได้โดยตรง",
    wrongWhy: "Azure Bastion, Front Door และ Traffic Manager ไม่ใช่กลไกจัดสรร Private IP ให้ฐานข้อมูลใน VNet",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d2-012", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "In Oracle Database@AWS, what networking construct isolates the OCI-managed database infrastructure before connecting to your Amazon VPC via peering?",
    options: [
      "ODB Network (Oracle Database Network)",
      "Amazon CloudFront Origin Access Control",
      "AWS Elastic Beanstalk Environment",
      "Amazon Route 53 Public Hosted Zone"
    ],
    answer: [0],
    explanation: "ใน Oracle Database@AWS คุณต้องสร้าง ODB Network (กำหนด Client CIDR และ Backup CIDR) จากนั้นจึงสร้าง ODB Peering connection เพื่อเชื่อมเข้ากับ Amazon VPC ที่มีแอปพลิเคชันรันอยู่",
    wrongWhy: "CloudFront, Elastic Beanstalk และ Route 53 Public Zone ไม่ใช่เลเยอร์เครือข่ายส่วนตัวของ Oracle Database@AWS",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-013", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "Why must the CIDR blocks assigned to an Azure Delegated Subnet or an AWS/GCP ODB Network NOT overlap with your existing application subnets or on-premises networks?",
    options: [
      "Non-overlapping CIDRs are required for deterministic IP routing across peered VNet/VPC networks, Transit Gateways, and hybrid VPN/Direct Connect/ExpressRoute links",
      "Overlapping CIDRs automatically double the Exadata CPU count",
      "Oracle SQL requires all private subnets to use 8.8.8.8/32",
      "Cloud providers allow identical overlapping IP ranges to communicate natively without NAT"
    ],
    answer: [0],
    explanation: "การเชื่อมต่อแบบ Private Peering, Transit Routing และ Hybrid Link (VPN/ExpressRoute/Direct Connect) ต้องอาศัย IP Routing ที่ไม่ซ้ำซ้อน หาก Client/Backup CIDR ของฐานข้อมูลชนกับแอปหรือ On-prem จะไม่สามารถ Routing ข้ามเครือข่ายได้",
    wrongWhy: "CIDR ไม่ได้เพิ่มจำนวน CPU · 8.8.8.8 เป็น Public DNS · Peering มาตรฐานไม่สามารถ Routing ช่วง IP ที่ซ้ำกันโดยไม่ทำ NAT",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-014", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "In a multicloud Exadata VM Cluster network design, what is the purpose of separating the Client Subnet from the Backup Subnet?",
    options: [
      "To isolate SQL/application client traffic from high-throughput RMAN/Autonomous Recovery backup and Data Guard redo traffic so backups do not saturate application latency",
      "To force all database clients to authenticate over public internet gateways",
      "To allow two conflicting IP addresses on the same database listener",
      "To route client queries through AWS S3 before reaching the database"
    ],
    answer: [0],
    explanation: "การแยก Client Subnet ออกจาก Backup Subnet (และใช้ Network Interface แยกกัน) ช่วยแยกทราฟฟิกการเชื่อมต่อ SQL ของแอปพลิเคชันออกจากทราฟฟิกสำรองข้อมูลและ Redo Log ป้องกันไม่ให้งาน Backup แย่ง Bandwidth จนกระทบ Latency ของแอป",
    wrongWhy: "ทั้ง Client และ Backup Subnet เป็นเครือข่ายส่วนตัว ไม่ใช่ออกเน็ต และไม่ใช้ S3 เป็นทางผ่าน SQL",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d2-015", domain: "2", objective: "2.2", type: "multi", difficulty: "understand",
    question: "Which two statements accurately compare OCI-Azure Interconnect / OCI-GCP Interconnect with colocated Oracle AI Database@CSP networking? (Choose two)",
    options: [
      "OCI Interconnect links a separate OCI VCN (via FastConnect) to an Azure ExpressRoute or Google Cloud Interconnect circuit across partner facilities, whereas Database@CSP connects directly inside the hyperscaler's data center",
      "Colocated Database@CSP avoids cross-cloud interconnect port fees and achieves lower latency than traversing between separate cloud data centers",
      "OCI-Azure Interconnect requires no FastConnect or ExpressRoute circuits",
      "Colocated Database@CSP forces every packet through the public internet",
      "Both models prohibit using private IP addressing"
    ],
    answer: [0, 1],
    explanation: "OCI Interconnect เป็นวงจรสายเฉพาะระดับ Region เชื่อม VCN ในศูนย์ข้อมูล OCI กับ VNet/VPC ในศูนย์ข้อมูล CSP (ผ่าน FastConnect + ExpressRoute/Cloud Interconnect) ส่วน Colocated Database@CSP วางเครื่อง DB ในศูนย์ข้อมูล CSP เลย จึงความหน่วงต่ำกว่าและไม่ต้องจ่ายค่าวงจร Interconnect ระหว่าง DC สำหรับ SQL Traffic หลัก",
    wrongWhy: "OCI Interconnect ต้องใช้วงจร FastConnect และ ExpressRoute/Cloud Interconnect · Colocated วิ่งบน Private network และใช้ Private IP ทั้งคู่",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-016", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "A network engineer is designing Oracle Database@AWS in us-east-1. Application EC2 instances sit in VPC-App (10.10.0.0/16), and on-premises users connect via AWS Direct Connect using 192.168.0.0/16. Which CIDR choice is valid for the ODB Network's Client and Backup subnets?",
    options: [
      "Client CIDR 10.20.1.0/24 and Backup CIDR 10.20.2.0/24 (non-overlapping RFC 1918 space)",
      "Client CIDR 10.10.0.0/24 and Backup CIDR 192.168.1.0/24",
      "Client CIDR 0.0.0.0/0 and Backup CIDR 10.10.0.0/16",
      "Using the exact same /24 subnet for both Client and Backup inside VPC-App"
    ],
    answer: [0],
    explanation: "Client CIDR และ Backup CIDR ใน ODB Network ต้องไม่ซ้อนทับกันเอง และไม่ซ้อนทับกับ VPC-App (10.10.0.0/16) หรือเครือข่าย On-prem (192.168.0.0/16) ดังนั้น `10.20.1.0/24` และ `10.20.2.0/24` จึงถูกต้องและ Peer ได้โดยไม่ชน",
    wrongWhy: "10.10.x.x ชนกับ VPC-App และ 192.168.x.x ชนกับ On-prem · 0.0.0.0/0 ใช้เป็น Subnet CIDR ไม่ได้ · Client กับ Backup ต้องแยกช่วง CIDR กัน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-017", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "Which protocol and mechanism allow Oracle Database@Google Cloud to connect customer Google Cloud VPCs privately to Autonomous AI Database or Exadata without public IPs?",
    options: [
      "Google Cloud VPC Network Peering / Private Service Connect (PSC) integrated with the ODB Network",
      "Public Google Cloud NAT with port forwarding on TCP 80",
      "Cloud CDN Edge Caching",
      "Unencrypted FTP passive mode"
    ],
    answer: [0],
    explanation: "ใน Google Cloud การเชื่อมต่อสู่ Oracle Database@Google Cloud ทำผ่าน ODB Network ร่วมกับ Google Cloud VPC Network Peering หรือ Private Service Connect (PSC) เพื่อให้แอปใน VPC เข้าถึงด้วย Private IP โดยไม่ออกอินเทอร์เน็ต",
    wrongWhy: "ไม่ใช้ Cloud NAT เปิด Port สาธารณะ, CDN หรือ FTP",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-018", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "When an enterprise needs to connect a colocated Oracle Database@AWS deployment back to an OCI VCN in a public OCI region (for example, to replicate data via Active Data Guard to OCI), which OCI and AWS components work together?",
    options: [
      "OCI FastConnect paired with AWS Direct Connect (or Partner Interconnect / IPSec VPN over DRG) linking the OCI DRG and AWS VPC/ODB topology",
      "Replacing the OCI DRG with an Azure Resource Group",
      "Sharing a single public S3 bucket as a network router",
      "Attaching a local USB bridge between AWS and OCI regions"
    ],
    answer: [0],
    explanation: "เมื่อต้องการเชื่อมเครือข่ายส่วนตัวระหว่าง Oracle Database@AWS กับ OCI Public Region (เช่น ทำ Cross-Cloud DR หรือ Migration) จะเชื่อมต่อผ่านวงจรความเร็วสูงระหว่าง OCI FastConnect (ที่ DRG) กับ AWS Direct Connect (หรือ VPN/Partner interconnect)",
    wrongWhy: "Azure Resource Group ไม่ได้เชื่อม AWS-OCI · S3 และ USB ไม่ใช่อุปกรณ์ Routing",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-019", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "An Azure architect deploys an application subnet (10.1.1.0/24) and creates a Delegated Subnet (10.1.2.0/24) in the same VNet for Oracle Database@Azure, but forgets to add Network Security Group (NSG) rules permitting TCP 1521/2484 from the app subnet. What happens?",
    options: [
      "Database provisioning succeeds, but application SQL connections time out until NSG rules allow TCP 1521/2484 between the app subnet and the database endpoints",
      "Azure automatically deletes the entire VNet",
      "Oracle Database@Azure bypasses all Azure NSGs by default",
      "The database converts TCP 1521 traffic into ICMP ping packets"
    ],
    answer: [0],
    explanation: "Delegated Subnet อยู่ใน VNet ของ Azure จึงยังคงอยู่ภายใต้กฎการกรองทราฟฟิกของ Azure NSG และ Firewall หาก NSG บล็อกพอร์ต SQL Listener (1521 หรือ 2484 สำหรับ TCPS/mTLS) การเชื่อมต่อจากแอปจะ Timeout จนกว่าจะเปิดกฎให้ถูกต้อง",
    wrongWhy: "Azure ไม่ลบ VNet · DB ไม่ได้ข้ามกฎ NSG ของลูกค้า · ไม่มีการแปลง SQL เป็น ICMP",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d2-020", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "What is the key networking difference between Oracle Database@Azure's subnet model and Oracle Database@AWS's ODB Network model?",
    options: [
      "Azure places database endpoints directly into a Delegated Subnet inside the customer's VNet, whereas AWS provisions them inside an OCI-managed ODB Network that peers with customer VPCs",
      "Azure requires public IPs for every PDB, whereas AWS forbids IPv4",
      "AWS connects only over wireless 5G, whereas Azure uses ExpressRoute for every intra-AZ packet",
      "There is no difference; AWS uses Azure Resource Manager VNets directly"
    ],
    answer: [0],
    explanation: "ด้านสถาปัตยกรรมเครือข่าย Azure ใช้ Delegated Subnet ภายใน VNet ของลูกค้าโดยตรง (`Oracle.Database/networkAttachments`) ขณะที่ AWS ใช้ ODB Network ที่บริหารแยกแล้วทำ ODB Peering เข้ากับ Amazon VPC ของลูกค้า",
    wrongWhy: "ทั้งคู่ใช้ Private IPv4 ภายในศูนย์ข้อมูลเดียวกัน ไม่ได้บังคับ Public IP หรือใช้ 5G",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-021", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "In Oracle Multicloud architecture, how are the Control Plane and Data Plane divided?",
    options: [
      "The Control Plane spans the CSP Portal/API and a linked OCI Region for lifecycle orchestration, while the Data Plane runs locally inside the hyperscaler data center where client SQL queries execute",
      "Both the Control Plane and Data Plane run exclusively on the customer's laptop",
      "Every SQL SELECT query (Data Plane) is routed from the hyperscaler back to the OCI Home Region and returned",
      "The Control Plane operates only when the customer opens an Oracle Support ticket"
    ],
    answer: [0],
    explanation: "การแยก Control Plane กับ Data Plane เป็นหัวใจของ Multicloud: Control Plane (การสร้าง ปรับขนาด แพตช์ สถานะ) เชื่อมระหว่างพอร์ทัลของ CSP กับ OCI Region ส่วน Data Plane (ข้อมูลจริงและทราฟฟิก SQL) ประมวลผลอยู่ภายในศูนย์ข้อมูลของ Hyperscaler โดยไม่ย้อนกลับ OCI Region",
    wrongWhy: "ทราฟฟิก Data Plane ไม่วิ่งย้อนกลับ OCI Region (มิฉะนั้น Latency จะไม่ต่ำกว่า 2ms) และ Control Plane ทำงานแบบ API อัตโนมัติตลอดเวลา",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-022", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "A security compliance officer asks whether customer credit card transactions (Data Plane) in Oracle Database@Azure travel across the OCI Public Region WAN when queried by an Azure Web App in East US. How should the architect respond?",
    options: [
      "No—application SQL queries stay entirely inside the Azure East US data center on the private VNet data plane; only control-plane metadata and OCI telemetry traverse the OCI link",
      "Yes—every row returned by SELECT must pass through OCI Ashburn for decryption",
      "Yes—unless the database uses MySQL instead of Oracle",
      "Yes—Data Plane traffic traverses the public internet unless ExpressRoute is purchased separately for every table"
    ],
    answer: [0],
    explanation: "ทราฟฟิก Data Plane ระหว่างแอปบน Azure กับฐานข้อมูลที่ Colocated ใน Azure East US วิ่งภายในศูนย์ข้อมูล Azure East US เท่านั้น ไม่ได้ส่งออกไปผ่าน OCI Public Region; ส่วนที่สื่อสารกับ OCI Region มีเพียง Control Plane/Management และ Telemetry",
    wrongWhy: "ข้อมูลตารางไม่ถูกส่งออกไป OCI Ashburn เพื่อถอดรหัส และไม่ต้องซื้อ ExpressRoute แยกสำหรับการคุยใน VNet เดียวกัน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d2-023", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "What establishes the secure administrative and identity bridge between a customer's Azure subscription, AWS account, or Google Cloud project and their OCI tenancy?",
    options: [
      "The Multicloud Link (account/subscription/project linking established during onboarding) paired with Identity Federation",
      "A shared root database password stored in plain text inside GitHub",
      "Disabling IAM policies across both clouds",
      "A public DNS TXT record containing OCI API private keys"
    ],
    answer: [0],
    explanation: "Multicloud Link คือการเชื่อมโยง Subscription/Account/Project ของ CSP เข้ากับ OCI Tenancy (และ Identity Federation) เพื่อซิงก์สิทธิ์และการจัดการทรัพยากรข้ามคลาวด์อย่างปลอดภัย",
    wrongWhy: "ห้ามเก็บรหัสผ่านหรือ Private Key แบบเปิดเผย และห้ามปิด IAM Policies",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-024", domain: "2", objective: "2.3", type: "multi", difficulty: "understand",
    question: "Which three identity providers can be federated with OCI Identity Domains to provide unified Single Sign-On (SSO) and role mapping across multicloud environments? (Choose three)",
    options: [
      "Microsoft Entra ID (formerly Azure Active Directory)",
      "AWS IAM Identity Center / SAML 2.0 or OIDC Identity Providers",
      "Google Cloud Identity / Google Workspace (SAML 2.0 / OIDC)",
      "Local browser cookies without cryptographic tokens",
      "Anonymous FTP user directories"
    ],
    answer: [0, 1, 2],
    explanation: "OCI Identity Domains รองรับการทำ Identity Federation ผ่านมาตรฐาน SAML 2.0, OIDC และ SCIM กับ IdP ของ Hyperscaler ทั้ง 3 ราย ได้แก่ Microsoft Entra ID, AWS IAM Identity Center และ Google Cloud Identity",
    wrongWhy: "Cookie ธรรมดาที่ไม่มีการยืนยันตัวตนหรือ FTP directory ไม่ใช่ระบบ Identity Federation ที่รองรับ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/home.htm" },

  { id: "mc-d2-025", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "What benefit does SCIM (System for Cross-domain Identity Management) provide alongside SAML/OIDC federation in a multicloud setup?",
    options: [
      "Automated provisioning, group membership sync, and deprovisioning of users from the corporate IdP (such as Microsoft Entra ID) into OCI Identity Domains",
      "Real-time replication of Oracle redo logs across clouds",
      "Automatic BGP route advertisement for ODB Networks",
      "Compression of Exadata flash cache storage"
    ],
    answer: [0],
    explanation: "SAML/OIDC ดูแลเรื่อง Authentication (SSO) ขณะที่ SCIM ช่วยซิงก์ User และ Group Lifecycle อัตโนมัติ เมื่อพนักงานเข้าใหม่ เปลี่ยนทีม หรือลาออกใน IdP หลัก (เช่น Entra ID) สิทธิ์ใน OCI Identity Domain จะอัปเดตตามทันที",
    wrongWhy: "SCIM เป็นมาตรฐานด้าน Identity Lifecycle ไม่เกี่ยวกับ Redo Log, BGP หรือ Storage Compression",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/home.htm" },

  { id: "mc-d2-026", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "How does unified telemetry work across Oracle AI Database@CSP deployments?",
    options: [
      "Database metrics, events, and logs generated by OCI-managed database resources are streamed both to OCI Monitoring/Logging and natively into CSP observability tools (Azure Monitor, CloudWatch, or Cloud Monitoring)",
      "Metrics are stored only on local Exadata disks and cannot be viewed in any cloud console",
      "Admins must manually SSH into every storage cell every hour to read CPU usage",
      "Telemetry works only when databases are shut down"
    ],
    answer: [0],
    explanation: "Unified Telemetry ช่วยให้ทีมปฏิบัติการดูตัวชี้วัดและ Event ของฐานข้อมูลได้ทั้งบนหน้าจอ OCI Console (OCI Monitoring/Database Management) และในเครื่องมือ Native ของ Hyperscaler (Azure Monitor, AWS CloudWatch, Google Cloud Monitoring) แบบอัตโนมัติ",
    wrongWhy: "ไม่ต้อง SSH เข้า Storage Cell เอง (และ Storage Cell ของ Exadata ไม่ให้สิทธิ์ SSH แก่ลูกค้า) และ Telemetry ทำงานขณะฐานข้อมูลรันอยู่",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-027", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "A cloud platform team wants DBAs who sign into the Azure Portal using Microsoft Entra ID to seamlessly inspect deep database performance views in OCI Console without managing separate OCI passwords. What should the architect configure?",
    options: [
      "Configure SAML 2.0 / OIDC Federation (plus SCIM if automated sync is desired) between Microsoft Entra ID and the linked OCI Identity Domain, mapping Entra ID groups to OCI IAM groups",
      "Create identical local OCI passwords matching every user's Entra ID password manually",
      "Grant Azure Global Administrator access to an unauthenticated OCI compartment",
      "Disable MFA on both Microsoft Entra ID and OCI"
    ],
    answer: [0],
    explanation: "การทำ Federation ระหว่าง Microsoft Entra ID กับ OCI Identity Domain (และ Map กลุ่ม Entra เข้ากับ OCI Groups) ทำให้ DBA ใช้บัญชีเดิมล็อกอินข้ามไปดูเครื่องมือขั้นสูงใน OCI Console ได้แบบ SSO โดยไม่ต้องจำรหัสผ่านแยก",
    wrongWhy: "การสร้างรหัสผ่านซ้ำซ้อนดูแลยากและผิดหลัก Security · ไม่ควรปิด MFA หรือเปิดสิทธิ์แบบไม่ยืนยันตัวตน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/home.htm" },

  { id: "mc-d2-028", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "If a temporary control-plane maintenance window delays console updates between an OCI Region and a CSP Portal, what happens to active SQL connections on the colocated Data Plane?",
    options: [
      "Active Data Plane SQL workloads inside the hyperscaler data center continue running uninterrupted because Data Plane execution is local",
      "All active database sessions immediately terminate and all storage volumes unmount",
      "Every SQL query is queued in the OCI Console browser tab",
      "The hyperscaler shuts down all application VMs in the region"
    ],
    answer: [0],
    explanation: "เนื่องจาก Control Plane และ Data Plane แยกจากกันอย่างชัดเจน การเชื่อมต่อ SQL และการประมวลผลธุรกรรม (Data Plane) ภายในศูนย์ข้อมูล Hyperscaler ยังคงทำงานได้ต่อเนื่องไม่สะดุดแม้มีการอัปเดตหรือชะลอฝั่ง Control Plane",
    wrongWhy: "Active SQL sessions ไม่ถูกตัดขาด และแอปพลิเคชันยังคุยกับฐานข้อมูลบนเครือข่ายภายใน DC เดิมได้ตามปกติ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-029", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "When provisioning an Oracle Database@CSP resource from the hyperscaler console (such as Azure Portal or AWS Console), how does the OCI Compartment structure participate?",
    options: [
      "The linked OCI Tenancy still tracks the underlying OCI database resource inside a designated Compartment governed by OCI IAM policies",
      "OCI Compartments are deleted permanently during multicloud onboarding",
      "All multicloud databases from every Oracle customer worldwide share one public compartment",
      "Compartments only exist on Google Cloud and not on Azure or AWS"
    ],
    answer: [0],
    explanation: "ทรัพยากรฐานข้อมูลที่สร้างผ่านพอร์ทัลของ CSP จะมี Object ฝั่ง OCI ผูกอยู่ภายใต้ Compartment ที่กำหนดไว้ใน OCI Tenancy ของลูกค้า เพื่อให้จัดระเบียบสิทธิ์ OCI IAM, Telemetry และ Lifecycle ได้สอดคล้องกัน",
    wrongWhy: "Compartment เป็นโครงสร้างพื้นฐานของ OCI Tenancy ทุกแห่ง ไม่ได้ถูกลบและไม่ได้แชร์ข้ามลูกค้า",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d2-030", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "An architect must explain where DNS resolution happens for a private Oracle Autonomous AI Database@Azure endpoint inside an Azure VNet. Which statement is correct?",
    options: [
      "Azure Private DNS Zones resolve the database's private endpoint FQDN to its private IP inside the Delegated Subnet on the local Data Plane",
      "All database hostnames must resolve through public 1.1.1.1 DNS servers to a public IP",
      "Clients must hardcode OCI Console HTTPS URLs in tnsnames.ora",
      "DNS is unsupported for Oracle multicloud databases"
    ],
    answer: [0],
    explanation: "ใน Oracle Database@Azure การแปลงชื่อโฮสต์ของ Private Endpoint หรือ SCAN จะใช้ Azure Private DNS Zones ภายใน VNet เพื่อชี้ไปยัง Private IP บน Delegated Subnet ให้ทราฟฟิกอยู่บน Data Plane ส่วนตัวทั้งหมด",
    wrongWhy: "ไม่ใช้ Public DNS ชี้ Public IP และไม่ใส่ URL ของ OCI Console ใน tnsnames.ora",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  /* ================= DOMAIN 3 — Onboarding Foundations for Oracle AI Database@CSP (30) ================= */

  { id: "mc-d3-001", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "Before provisioning Oracle AI Database@Azure, @AWS, or @Google Cloud, which two cloud accounts must be linked?",
    options: [
      "The customer's Hyperscaler account (Azure Subscription, AWS Account, or GCP Project) and an OCI Tenancy",
      "Only a free GitHub account and a personal Gmail address",
      "An AWS root account linked directly to a Google Cloud Billing account without any OCI Tenancy",
      "An on-premises Active Directory domain controller without any cloud accounts"
    ],
    answer: [0],
    explanation: "การทำ Multicloud Onboarding จำเป็นต้องเชื่อมโยงบัญชีของ Hyperscaler (Azure Subscription / AWS Account / Google Cloud Project) เข้ากับ OCI Tenancy (สร้างใหม่ระหว่างขั้นตอนหรือเชื่อมกับ Tenancy ที่มีอยู่แล้ว)",
    wrongWhy: "ไม่สามารถใช้งาน Oracle Database@CSP โดยไม่มี OCI Tenancy เชื่อมโยงเป็น Control Plane ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-002", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "During Oracle Database@Azure onboarding, what must be registered in the Azure Subscription before deploying Exadata Infrastructure or Autonomous Database?",
    options: [
      "The `Oracle.Database` Azure Resource Provider",
      "The `Microsoft.Quantum` hardware provider",
      "A Windows Server 2008 KMS activation server",
      "An Azure Classic Cloud Service legacy certificate"
    ],
    answer: [0],
    explanation: "ในขั้นตอน Prerequisite ของ Oracle Database@Azure ต้องลงทะเบียน Resource Provider ชื่อ `Oracle.Database` บน Azure Subscription เป้าหมายก่อน จึงจะสามารถสร้างทรัพยากร Oracle Exadata/Autonomous ใน ARM ได้",
    wrongWhy: "ตัวเลือกอื่นไม่เกี่ยวข้องกับการลงทะเบียน Resource Provider ของ Oracle ใน Azure",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d3-003", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "A global enterprise plans to launch Oracle Exadata Database Service@AWS in a recently opened AWS region next month. Why must the onboarding team verify Regional Availability and request Quota/Capacity limits early?",
    options: [
      "Oracle Database@CSP services roll out per specific hyperscaler regions/AZs, and dedicated Exadata racks/shapes require approved service limits and physical capacity allocation",
      "Regional availability automatically expands to every city on Earth instantaneously without physical hardware",
      "Quota requests are only needed if the customer uses Free Tier Always-Free Autonomous Database",
      "Checking regional availability disables billing permanently"
    ],
    answer: [0],
    explanation: "โครงสร้างพื้นฐาน Exadata ต้องมีตู้ฮาร์ดแวร์ติดตั้งจริงใน Region/Availability Zone ของ Hyperscaler นั้น ๆ และจำกัดด้วย OCI Service Limits/Quota ทีมงานจึงต้องตรวจสอบ Region ที่เปิดให้บริการและขอเพิ่ม Quota ล่วงหน้าก่อน Deploy",
    wrongWhy: "Exadata ต้องใช้ฮาร์ดแวร์จริงใน DC ไม่ได้มีทุกเมืองทันที และไม่ใช่ Always-Free",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-004", domain: "3", objective: "3.1", type: "multi", difficulty: "understand",
    question: "Which two options are valid regarding the OCI Tenancy used when onboarding to Oracle AI Database@CSP via a hyperscaler marketplace? (Choose two)",
    options: [
      "Provision a brand-new OCI Tenancy automatically during the marketplace onboarding flow",
      "Link to an existing OCI Tenancy that your organization already operates",
      "Share a single OCI Tenancy belonging to an unrelated competitor company",
      "Run Oracle Database@CSP permanently with zero OCI Tenancy",
      "Migrate the OCI Tenancy root compartment into an S3 bucket"
    ],
    answer: [0, 1],
    explanation: "ระหว่าง Onboarding ผ่าน Marketplace ลูกค้าเลือกได้ 2 ทาง: 1) สร้าง OCI Tenancy ใหม่ที่ผูกกับองค์กรอัตโนมัติ หรือ 2) เชื่อมโยง (Link) เข้ากับ OCI Tenancy เดิมที่องค์กรใช้งานอยู่แล้ว",
    wrongWhy: "ห้ามใช้ Tenancy ร่วมกับองค์กรอื่น · จำเป็นต้องมี OCI Tenancy · Tenancy ไม่สามารถย้ายไปเก็บใน S3 bucket ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-005", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "An organization already operates an OCI Tenancy in Ashburn with existing Compartments and Identity Domains, and now wants to onboard Oracle Database@AWS in AWS us-east-1. What should the architect ensure during onboarding?",
    options: [
      "Link the AWS account to the existing OCI Tenancy (rather than creating a duplicate orphaned tenancy) and verify matching region availability and OCI service limits",
      "Delete the existing OCI Tenancy before subscribing in AWS Marketplace",
      "Create 10 separate unrelated OCI tenancies for each PDB",
      "Disable AWS IAM and OCI Identity Domains before linking"
    ],
    answer: [0],
    explanation: "การเชื่อม AWS Account เข้ากับ OCI Tenancy เดิมที่มีอยู่ช่วยให้รวมศูนย์ Governance, Identity Domain, Compartments และการจัดการ Multicloud Link ไว้ในที่เดียว ไม่เกิด Tenancy กระจัดกระจาย (Tenant Sprawl)",
    wrongWhy: "ไม่ควรลบ Tenancy เดิมหรือสร้าง Tenancy แยกต่อทุก PDB และห้ามปิดระบบ IAM",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-006", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "In Oracle Database@AWS onboarding, which AWS mechanism facilitates cross-account resource sharing and service-linked permissions with the OCI-managed database layer?",
    options: [
      "AWS RAM (Resource Access Manager) / AWS IAM Service-Linked Roles and ODB onboarding integration",
      "AWS Snowcone physical courier shipping",
      "Amazon Mechanical Turk worker pools",
      "AWS Cloud9 desktop IDE sessions"
    ],
    answer: [0],
    explanation: "การ Onboarding บน AWS อาศัย AWS IAM Roles/Service-Linked Roles และ AWS Resource Access Manager (RAM) ร่วมกับการเชื่อม Subscription ผ่าน AWS Marketplace เพื่อแชร์/เชื่อมต่อ ODB Network และสิทธิ์ควบคุมข้ามบัญชีอย่างปลอดภัย",
    wrongWhy: "Snowcone, Mechanical Turk และ Cloud9 ไม่ใช่กลไกสิทธิ์ Onboarding ของ @AWS",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-007", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "What happens if you attempt to provision an Oracle Exadata Database Service@Azure cluster in an Azure Availability Zone that is not mapped to an active OCI Multicloud pod?",
    options: [
      "The deployment fails or the zone is unavailable for selection; you must deploy in a supported Azure region and mapped Availability Zone",
      "Azure automatically moves your entire enterprise tenant to another continent",
      "Oracle deploys the database on Azure Blob Storage without Exadata servers",
      "The system silently converts the request into an Azure SQL Database"
    ],
    answer: [0],
    explanation: "แต่ละ Region ที่รองรับจะมีการจับคู่ (Mapping) ระหว่าง Availability Zone ของ Hyperscaler กับจุดติดตั้ง Exadata ของ OCI ไว้เฉพาะ หากเลือก Zone ที่ไม่มีโครงสร้างพื้นฐานรองรับ การสร้างจะไม่สำเร็จ ต้องเลือก Region/AZ ที่รองรับเท่านั้น",
    wrongWhy: "Azure ไม่ย้าย Tenant ข้ามทวีปเอง · ไม่สามารถรัน Exadata บน Blob Storage หรือแปลงเป็น Azure SQL อัตโนมัติ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d3-008", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "During Oracle Database@Google Cloud onboarding, a cloud engineer enables the Oracle Database API in a Google Cloud project and attempts to link the OCI tenancy, but the quota check reports 0 available Exadata base systems. What is the correct next step?",
    options: [
      "Submit a service limit/quota increase request (and capacity reservation/check if needed) for the target Exadata shape in the linked OCI Tenancy before provisioning",
      "Switch the GCP project to a personal billing card to bypass OCI quotas",
      "Create a second Google Cloud VPC with overlapping 10.0.0.0/8 CIDR",
      "Wait 5 minutes without submitting any quota request because limits automatically become infinite"
    ],
    answer: [0],
    explanation: "เมื่อเพดาน Service Limit/Quota ฝั่ง OCI Tenancy เป็น 0 สำหรับ Shape หรือบริการนั้น ต้องยื่นคำขอเพิ่ม Service Limit (Quota Request) ใน OCI Tenancy ที่เชื่อมไว้ให้ได้รับอนุมัติก่อนจึงจะสร้าง Exadata ได้",
    wrongWhy: "บัตรเครดิตส่วนตัวไม่ปลดล็อก OCI Service Limits · การเพิ่ม VPC ซ้อนไม่แก้ปัญหา Quota · Limits ไม่ขยายเป็นอนันต์เอง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-009", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "Which verification step happens when linking an existing OCI Tenancy during Oracle Database@CSP onboarding?",
    options: [
      "An OCI Tenancy Administrator signs in and authorizes the Multicloud Link / account association between the CSP subscription/account/project and the OCI Tenancy",
      "An unauthenticated guest clicks an email link without logging into either cloud",
      "The customer exports their private SSH host keys to a public forum",
      "The CSP deletes all existing OCI compartments first"
    ],
    answer: [0],
    explanation: "การเชื่อม Tenancy ที่มีอยู่แล้วต้องให้ผู้ดูแลระดับ Tenancy Administrator ของ OCI ยืนยันตัวตนและอนุมัติการจับคู่ Multicloud Link เพื่อป้องกันการเชื่อมบัญชีข้ามองค์กรโดยไม่ได้รับอนุญาต",
    wrongWhy: "ไม่ทำแบบไม่ต้องล็อกอิน ไม่เปิดเผย SSH key และไม่ลบ Compartment เดิม",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-010", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "Which prerequisite must be ready inside the target Azure VNet, AWS VPC, or Google Cloud VPC prior to creating the first VM Cluster or Autonomous Database endpoint?",
    options: [
      "An appropriately sized, non-overlapping subnet (or ODB Network CIDR) with required network delegation/peering and DNS/routing configuration",
      "At least 100 running Windows Server Domain Controllers inside the database subnet",
      "An Internet Gateway attached directly to the database backup subnet",
      "Disabling all private IP routing across the entire cloud organization"
    ],
    answer: [0],
    explanation: "ก่อนสร้างฐานข้อมูล ต้องเตรียมโครงสร้างเครือข่ายส่วนตัวที่ขนาด CIDR เพียงพอและไม่ซ้อนทับ เช่น Delegated Subnet บน Azure หรือ ODB Network + Peering บน AWS/GCP พร้อม Routing/DNS ให้พร้อม",
    wrongWhy: "ไม่จำเป็นต้องมี Windows Domain Controllers ในซับเน็ตฐานข้อมูล และห้ามต่อ Internet Gateway เข้าซับเน็ต Backup",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-011", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "In a governed enterprise multicloud environment, how are administrative responsibilities typically separated between Hyperscaler IAM/RBAC and OCI IAM?",
    options: [
      "CSP IAM/RBAC governs hyperscaler-side resources (VNets/VPCs, delegated subnets, CSP portal provisioning), while OCI IAM Compartments and Policies govern OCI-side tenancy boundaries, Vault keys, and database lifecycle permissions",
      "OCI IAM completely disables Azure RBAC, AWS IAM, and GCP IAM across all VMs",
      "Every developer is given Tenancy Administrator and Azure Owner simultaneously",
      "Database access is controlled solely by IPv4 MAC addresses"
    ],
    answer: [0],
    explanation: "หลักการ Governance ที่ดีคือการแบ่งหน้าที่ข้ามคลาวด์: ใช้ Azure RBAC / AWS IAM / GCP IAM คุมทรัพยากรเครือข่ายและการ Provision บนฝั่ง CSP และใช้ OCI Compartments, Groups, Policies คุมสิทธิ์เชิงลึกฝั่ง OCI (เช่น Key Vault, DB Management, Cross-Region DR)",
    wrongWhy: "OCI IAM ไม่ได้ปิด IAM ของ Hyperscaler · การแจกสิทธิ์ Owner/Admin ให้ทุกคนขัดหลัก Least Privilege · MAC Address ไม่ใช้คุมสิทธิ์คลาวด์",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-012", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "An organization wants Cloud Network Engineers to manage Azure VNets and Delegated Subnets, while DBAs can create and patch PDBs inside the VM Cluster without modifying VNet routing or deleting Exadata infrastructure. How should permissions be structured?",
    options: [
      "Assign Network Contributor/VPC Admin roles to Network Engineers on the CSP side, and restrict DBAs to database-level roles/OCI compartment policies rather than full infrastructure delete or network admin rights",
      "Put both Network Engineers and DBAs into the Azure Subscription Owner role",
      "Share a single root OCI API key among all engineers and DBAs",
      "Grant DBAs full permission to delete Virtual Networks and Direct Connect circuits"
    ],
    answer: [0],
    explanation: "การแยกบทบาท (Separation of Duties) ตามหลัก Least Privilege ช่วยลดความเสี่ยง: ทีม Network คุม VNet/VPC/Delegated Subnet/ODB Peering ส่วนทีม DBA ได้สิทธิ์บริหาร CDB/PDB/Backup/Patching โดยไม่แตะโครงสร้างเครือข่ายหลักหรือลบตู้ Exadata โดยพลการ",
    wrongWhy: "การให้สิทธิ์ Owner/Root key ร่วมกันทำให้แยกความรับผิดชอบและ Audit ไม่ได้ และเสี่ยงต่อการลบเครือข่ายโดยไม่ตั้งใจ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-013", domain: "3", objective: "3.2", type: "multi", difficulty: "understand",
    question: "Which two governance tools help enforce consistent multicloud guardrails across OCI and hyperscaler environments? (Choose two)",
    options: [
      "OCI Compartments and IAM Policies paired with CSP Subscriptions/Accounts/Projects (e.g., AWS Organizations SCPs, Azure Management Groups/Policy, GCP Folders)",
      "Official OCI Multicloud Landing Zone Terraform modules encoding least-privilege IAM, network isolation, and tagging",
      "Hardcoding root credentials inside application container images",
      "Turning off audit logging across both clouds to improve dashboard speed",
      "Putting production and sandbox databases in the root compartment with `manage all-resources` for everyone"
    ],
    answer: [0, 1],
    explanation: "การกำกับดูแลที่แข็งแกร่งใช้ 1) โครงสร้างแบ่งขอบเขต (OCI Compartments + Azure Management Groups / AWS Organizations SCPs / GCP Folders) และ 2) OCI Multicloud Landing Zone (Terraform) ที่กำหนดมาตรฐาน Least-Privilege IAM, Network และ Tagging อัตโนมัติ",
    wrongWhy: "ห้ามฝัง Root credentials ใน Container, ห้ามปิด Audit Log และห้ามปล่อยสิทธิ์ `manage all-resources` ใน Root Compartment",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-014", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "What is the role of AWS Organizations Service Control Policies (SCPs) or Azure Policy in a multicloud database deployment?",
    options: [
      "Establishing preventive guardrails on the hyperscaler side—such as restricting allowed regions, enforcing tags, or preventing unauthorized deletion of peered network resources",
      "Replacing Oracle SQL Optimizer execution plans inside the PDB",
      "Performing automated RMAN block recovery",
      "Converting OCI ECPUs into AWS Lambda memory units"
    ],
    answer: [0],
    explanation: "SCPs บน AWS และ Azure Policy ทำหน้าที่เป็น Preventive Guardrails ฝั่ง Hyperscaler เช่น จำกัด Region ที่สร้างทรัพยากรได้ บังคับ Tagging หรือห้ามลบเครือข่ายสำคัญที่ผูกกับฐานข้อมูล",
    wrongWhy: "ไม่เกี่ยวกับ SQL Optimizer, RMAN หรือการแปลง ECPU เป็น Lambda",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-015", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "Why is it considered a best practice to dedicate specific OCI Compartments for multicloud resources rather than placing everything in the Root Compartment?",
    options: [
      "Compartments isolate IAM permissions, simplify FinOps cost tracking/budgets, and prevent unintended cross-environment changes between Prod and Non-Prod multicloud databases",
      "OCI refuses to boot any Exadata database placed inside a child compartment",
      "Root compartment resources cannot be encrypted with TDE",
      "Dedicated compartments eliminate the need for any subnet planning"
    ],
    answer: [0],
    explanation: "การแยก Compartment เช่น `mc-prod` และ `mc-nonprod` ช่วยควบคุม Policy Inheritance, จำกัดสิทธิ์ DBA/App Team, ติดตามงบประมาณและ Tagging ได้ชัดเจน ไม่ปะปนกับ Workload อื่นใน Root Compartment",
    wrongWhy: "Root compartment ไม่ได้ห้าม TDE และ Compartment ไม่ได้ทดแทนการออกแบบ Subnet CIDR",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/managingcompartments.htm" },

  { id: "mc-d3-016", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "A company must prevent developers in AWS Sandbox accounts from spinning up expensive Exadata Dedicated Infrastructure while allowing them to provision small Autonomous AI Databases for testing. How should this be controlled?",
    options: [
      "Combine AWS IAM/SCP restrictions on Exadata provisioning actions with OCI Compartment Quotas (e.g., zeroing Exadata infrastructure quotas in the Sandbox compartment while permitting bounded Autonomous ECPU quotas)",
      "Email developers once a month asking them politely not to click the Exadata button",
      "Delete all AWS IAM roles for developers across the organization",
      "Disable AWS CloudTrail and OCI Audit logs"
    ],
    answer: [0],
    explanation: "การผสาน AWS IAM/SCP เพื่อจำกัด Action สร้าง Exadata ร่วมกับ OCI Compartment Quotas (ตั้ง `zero` กับ Exadata ใน Compartment Sandbox แต่เปิดโควตา Autonomous แบบจำกัดจำนวน ECPU) เป็นการคุมเชิงป้องกัน (Preventive) ที่แม่นยำ",
    wrongWhy: "การส่งอีเมลไม่ได้บล็อกเชิงเทคนิค · การลบทุก IAM role ทำให้ทำงานไม่ได้ · การปิด Audit log ลดความปลอดภัย",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/resourcequotas.htm" },

  { id: "mc-d3-017", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "In Google Cloud, which IAM level typically isolates production Oracle Database@Google Cloud resources from development environments?",
    options: [
      "Google Cloud Folders and separate Projects paired with project-level IAM roles and corresponding OCI Compartments",
      "A single shared Google Docs spreadsheet",
      "Public Cloud Storage bucket ACLs",
      "Local Linux `/etc/hosts` files"
    ],
    answer: [0],
    explanation: "บน Google Cloud ใช้โครงสร้าง Resource Hierarchy แบบ Organization -> Folders -> Projects เพื่อแยก Prod กับ Dev แล้วจับคู่เข้ากับ OCI Compartments และ Policy ให้ตรงกัน",
    wrongWhy: "ตัวเลือกอื่นไม่ใช่โครงสร้าง Identity และ Resource Isolation ของ GCP",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-018", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "In an OCI IAM Policy, how do you grant a DBA group permission to manage Autonomous Databases inside the `Multicloud-Prod` compartment without granting them permission to alter tenancy-wide IAM users?",
    options: [
      "Scope the Allow policy statement specifically to `autonomous-database-family` (or `database-family`) `in compartment Multicloud-Prod`",
      "Grant `Allow group DBAs to manage all-resources in tenancy`",
      "Add the DBAs to the `Administrators` group in the Root compartment",
      "Use Free-form tags to enforce IAM permissions"
    ],
    answer: [0],
    explanation: "หลัก Least Privilege ใน OCI IAM คือระบุ Resource-type เฉพาะ (เช่น `autonomous-database-family` หรือ `database-family`) และจำกัดขอบเขตที่ `in compartment Multicloud-Prod` จึงไม่ลามไปแก้ไข Users/Groups ระดับ Tenancy",
    wrongWhy: "`manage all-resources in tenancy` และกลุ่ม `Administrators` ให้สิทธิ์สูงสุดทั้ง Tenancy · Free-form tags ใช้เขียน IAM policy ไม่ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policies.htm" },

  { id: "mc-d3-019", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "An auditor checks who initiated a scale-up of an Exadata VM Cluster in Oracle Database@Azure. Where can the security team verify both the Azure control-plane action and the corresponding OCI API event?",
    options: [
      "Azure Activity Log (for the Azure Resource Manager call) correlated with OCI Audit Logs in the linked OCI Tenancy",
      "Only in local browser history on the DBA's workstation",
      "Azure Activity Log automatically deletes OCI Audit Logs after 1 minute",
      "Nowhere; scale-up actions are never logged in multicloud deployments"
    ],
    answer: [0],
    explanation: "เหตุการณ์ฝั่ง Control Plane จะถูกบันทึกทั้งสองฝั่ง: Azure Activity Log เก็บคำสั่งที่ส่งผ่าน ARM ส่วน OCI Audit Logs (เก็บเริ่มต้น 365 วัน) เก็บ API Call ฝั่ง OCI Tenancy ทำให้ตรวจสอบย้อนหลังได้ครบวงจร",
    wrongWhy: "ไม่ได้เก็บแค่ใน Browser history · ไม่มีระบบลบ Log อัตโนมัติหลัง 1 นาที · กิจกรรม Control plane ถูก Audit เสมอ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Audit/Concepts/auditoverview.htm" },

  { id: "mc-d3-020", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "Why do OCI Multicloud Landing Zones recommend standardizing Defined Tags across both OCI and the partner hyperscaler?",
    options: [
      "Consistent tags (CostCenter, Env, Owner) enable cross-cloud FinOps chargeback, Tag-Based Access Control (TBAC), and automated governance reporting",
      "Tags physically speed up NVMe disk RPM inside Exadata storage servers",
      "Defined tags replace the need for VNet/VPC subnets",
      "Tags automatically convert Oracle Enterprise Edition into Standard Edition"
    ],
    answer: [0],
    explanation: "Defined Tags ช่วยทำ FinOps แยกต้นทุนตามแผนก/สภาพแวดล้อม (Cost-tracking) ทำ Tag-Based Access Control (TBAC) และสอดคล้องกับการ Tag บน Azure/AWS/GCP เพื่อทำรายงานข้ามคลาวด์",
    wrongWhy: "Tag เป็น Metadata สำหรับบริหารจัดการ ไม่ได้เพิ่มความเร็ว NVMe, ไม่ได้แทน Subnet และไม่ได้เปลี่ยน Edition ของฐานข้อมูล",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Tagging/Concepts/taggingoverview.htm" },

  { id: "mc-d3-021", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "In hyperscaler marketplaces (Azure Marketplace, AWS Marketplace, Google Cloud Marketplace), what is the difference between a Public Offer and a Private Offer for Oracle Database@CSP?",
    options: [
      "A Public Offer uses standard Pay-As-You-Go (PAYG) list pricing available to any customer, whereas a Private Offer provides custom negotiated pricing, committed spend, and tailored contract terms between Oracle and a specific customer",
      "A Public Offer exposes the database data to the public internet, whereas a Private Offer enables encryption",
      "A Private Offer is free forever with unlimited Exadata capacity",
      "A Public Offer works only on-premises and never in the cloud"
    ],
    answer: [0],
    explanation: "Public Offer คือราคาและเงื่อนไขมาตรฐานแบบ Pay-As-You-Go บน Marketplace ส่วน Private Offer คือข้อเสนอเฉพาะรายที่ Oracle เจรจาส่วนลด ระยะเวลาสัญญา และยอด Committed Spend ให้เหมาะกับองค์กรนั้น ๆ",
    wrongWhy: "Public/Private Offer เป็นรูปแบบเชิงพาณิชย์และการจัดซื้อ ไม่ได้หมายถึงการเปิดข้อมูลสาธารณะหรือให้ใช้ฟรีไม่จำกัด",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-022", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "How does purchasing Oracle Database@Azure through Azure Marketplace benefit an organization that already has a Microsoft Azure Consumption Commitment (MACC)?",
    options: [
      "Eligible Oracle Database@Azure spend flows onto the customer's unified Azure invoice and counts toward retiring their MACC commitment",
      "It forces the customer to pay twice: once to Microsoft and once separately to OCI for the same compute hours",
      "It cancels the MACC agreement and forfeits all Azure enterprise discounts",
      "MACC applies only to physical on-premises keyboards"
    ],
    answer: [0],
    explanation: "จุดเด่นทางการเงินของ Oracle Database@Azure คือยอดใช้จ่ายที่จัดซื้อผ่าน Azure Marketplace (ทั้ง Public/Private Offer) จะรวมอยู่ในใบแจ้งหนี้ของ Microsoft Azure และนำไปตัดยอด MACC (Microsoft Azure Consumption Commitment) ได้",
    wrongWhy: "ไม่ได้จ่ายซ้ำซ้อนสองต่อสำหรับชั่วโมงการใช้งานเดียวกัน และไม่ได้ยกเลิกสิทธิ์ส่วนลด MACC",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d3-023", domain: "3", objective: "3.3", type: "multi", difficulty: "recall",
    question: "Which three hyperscaler enterprise committed-spend programs can draw down when purchasing Oracle AI Database@CSP via each provider's marketplace? (Choose three)",
    options: [
      "Microsoft Azure Consumption Commitment (MACC)",
      "AWS Enterprise Discount Program (EDP)",
      "Google Cloud Commit",
      "Oracle University Free Exam Voucher Pool",
      "Local ISP Residential Fiber Plan"
    ],
    answer: [0, 1, 2],
    explanation: "การจัดซื้อผ่าน Marketplace ของแต่ละ Hyperscaler ช่วยให้นำยอดใช้จ่าย Oracle Database@CSP ไปตัดยอดสัญญาการใช้จ่ายล่วงหน้าของคลาวด์นั้น ๆ ได้แก่ Azure MACC, AWS EDP และ Google Cloud Commit",
    wrongWhy: "Vouchers ของ Oracle University และแผนอินเทอร์เน็ตบ้านไม่เกี่ยวข้องกับ Marketplace Committed Spend",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-024", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "How does the Bring Your Own License (BYOL) model work in Oracle AI Database@CSP compared with License Included?",
    options: [
      "BYOL lets customers apply existing eligible on-premises Oracle Database licenses (plus active Support) to significantly lower cloud subscription rates, whereas License Included bundles the Oracle DB license fee into the hourly/monthly cloud charge",
      "BYOL allows running unlicensed software permanently for free without any Oracle agreement",
      "License Included prohibits using Oracle SQL and forces PostgreSQL syntax",
      "BYOL is available only for AWS EC2 Windows instances and not for Oracle Exadata"
    ],
    answer: [0],
    explanation: "BYOL ช่วยให้องค์กรนำไลเซนส์ Oracle Database เดิม (ที่มี Support ยังใช้งานอยู่) มาใช้บนคลาวด์เพื่อลดค่าบริการรายชั่วโมง เหลือจ่ายเฉพาะส่วนโครงสร้างพื้นฐาน/คลาวด์ ส่วน License Included รวมค่าไลเซนส์ฐานข้อมูลไว้ในราคาคลาวด์แล้ว เหมาะกับ Workload ใหม่หรือการขยายชั่วคราว",
    wrongWhy: "BYOL ต้องมี License ถูกต้องตามกฎ Oracle · License Included ใช้ Oracle DB เต็มรูปแบบ และ BYOL ใช้ได้ทั้ง Autonomous และ Exadata",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-025", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "How does Oracle's Joint Collaborative Support model work across Oracle, Microsoft Azure, AWS, and Google Cloud?",
    options: [
      "Customers can open a support ticket with either Oracle or the hyperscaler, and both support organizations collaborate behind the scenes with unified telemetry to resolve cross-cloud issues without ping-ponging the customer",
      "Customers must fix hardware and networking bugs themselves because neither Oracle nor the CSP provides support",
      "Oracle Support refuses all tickets opened for databases running inside Azure or AWS",
      "Customers must terminate the database and recreate it from scratch for every support inquiry"
    ],
    answer: [0],
    explanation: "โมเดล Joint Collaborative Support ออกแบบมาเพื่อแก้ปัญหาการโยนความรับผิดชอบข้ามค่าย: ลูกค้าเปิด Ticket จากฝั่งใดก็ได้ (Oracle หรือ CSP) แล้วทีม Support ของทั้งสองบริษัทจะประสานงานและดู Log ร่วมกันเบื้องหลังจนปิดเคสได้",
    wrongWhy: "ทั้ง Oracle และ CSP มีระบบสนับสนุนร่วมกันอย่างเป็นทางการ ไม่ปล่อยให้ลูกค้าแก้เองหรือต้องลบ DB ทิ้ง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-026", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "A CFO wants to migrate Oracle workloads to AWS while drawing down an existing $5M AWS Enterprise Discount Program (EDP) commitment and receiving one consolidated AWS bill, while applying the company's existing Oracle Enterprise Edition licenses. Which purchasing configuration satisfies all requirements?",
    options: [
      "Procure Oracle Database@AWS via an AWS Marketplace Private Offer configured for BYOL billing",
      "Purchase standalone OCI Universal Credits directly outside AWS and connect over public internet",
      "Buy physical servers for an on-premises office basement",
      "Select AWS Marketplace Public Offer PAYG with License Included and ignore existing licenses"
    ],
    answer: [0],
    explanation: "การซื้อ Oracle Database@AWS ผ่าน AWS Marketplace Private Offer แบบ BYOL ตอบโจทย์ครบทั้ง 3 ข้อ: 1) เจรจาราคา/เทอมแบบองค์กร 2) ออกบิลรวมในใบแจ้งหนี้ AWS และช่วยตัดยอด AWS EDP และ 3) นำไลเซนส์ Enterprise Edition เดิมมาลดต้นทุนได้",
    wrongWhy: "การซื้อ OCI Universal Credits แยกนอก AWS Marketplace ไม่ตัดยอด AWS EDP และไม่ได้รวมบิล AWS · License Included ไม่ได้ใช้ประโยชน์จากไลเซนส์เดิมที่มีอยู่",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-027", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "What is the key difference between billing via Oracle Universal Credits (UCC) directly in OCI versus billing via a Hyperscaler Marketplace Offer?",
    options: [
      "OCI Universal Credits are contracted and billed directly by Oracle across OCI services, whereas Hyperscaler Marketplace Offers are billed on the partner CSP's invoice and draw down that CSP's cloud commitment (MACC/EDP/Google Commit)",
      "Oracle Universal Credits cannot be used in any OCI public region",
      "Hyperscaler Marketplace Offers prohibit enterprise private pricing",
      "UCC automatically pays for AWS EC2 and Azure AKS compute VMs"
    ],
    answer: [0],
    explanation: "Oracle Universal Credits (UCC) ใช้จ่ายและออกบิลตรงกับ Oracle สำหรับบริการใน OCI ส่วน CSP Marketplace Offer ออกบิลรวมในบัญชีของ Azure/AWS/Google Cloud เพื่อตัดยอด Commit ของคลาวด์นั้น ๆ",
    wrongWhy: "UCC ใช้ได้ทุก OCI Region · Marketplace รองรับ Private Offer · UCC ไม่ได้ใช้จ่ายค่า AWS EC2 หรือ Azure AKS VMs",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d3-028", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "When using Autonomous AI Database@CSP or Exadata Database Service@CSP, how are compute resources metered and scaled?",
    options: [
      "Per ECPU (with OCPU legacy compatibility on older infrastructure) billed hourly/per-second based on allocated/auto-scaled compute capacity",
      "Flat annual fee per SQL SELECT statement executed",
      "Only by the number of tables created in the schema",
      "By counting the number of Azure Portal browser refreshes"
    ],
    answer: [0],
    explanation: "การคิดค่าประมวลผลของฐานข้อมูล Oracle ยุคใหม่ (Autonomous และ Exadata บน Cloud) ใช้หน่วย ECPU (Elastic CPU) ซึ่งปรับขนาดขึ้น-ลงได้ละเอียดและคิดตามชั่วโมง/วินาทีการใช้งาน (และมี OCPU ในรุ่นเดิม)",
    wrongWhy: "ไม่ได้คิดค่าใช้จ่ายต่อจำนวน SELECT statement, จำนวนตาราง หรือการรีเฟรชหน้าเว็บ",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d3-029", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "An engineering team experiences an intermittent packet-drop issue between an Azure AKS pod and an Oracle Exadata VM Cluster in Oracle Database@Azure. Under Joint Collaborative Support, how should they initiate troubleshooting?",
    options: [
      "Open a support request in either Azure Support or Oracle My Oracle Support (MOS), providing the resource IDs/OCIDs so Microsoft and Oracle engineers investigate jointly",
      "Wait until the next annual hardware renewal cycle before reporting the issue",
      "Open two disconnected consumer forum threads without mentioning either cloud ID",
      "Manually reboot physical servers inside the Microsoft data center"
    ],
    answer: [0],
    explanation: "ภายใต้ Joint Collaborative Support ทีมงานสามารถเปิดเคสผ่านช่องทาง Azure Support หรือ Oracle MOS ได้ทันที พร้อมระบุ Azure Resource ID และ OCI OCID เพื่อให้ทั้งสองฝ่ายส่งต่อบริบทและวิเคราะห์ข้ามคลาวด์ร่วมกัน",
    wrongWhy: "ไม่ควรรอหรือโพสต์ฟอรัมสาธารณะที่ไม่มีสิทธิ์เข้าถึง Telemetry และไม่สามารถเข้าไปรีบูตเครื่องจริงใน DC ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d3-030", domain: "3", objective: "3.3", type: "multi", difficulty: "understand",
    question: "Which two statements about Oracle Database@CSP Marketplace Private Offers are true? (Choose two)",
    options: [
      "They allow enterprises to negotiate custom pricing, duration, and committed spend terms directly with Oracle and transact through the hyperscaler marketplace",
      "They support both BYOL and License Included commercial models depending on the agreed offer",
      "They bypass all hyperscaler billing engines and send paper checks only",
      "They force every customer to use identical list pricing with zero discounts",
      "They automatically disable OCI Identity Domains"
    ],
    answer: [0, 1],
    explanation: "Marketplace Private Offers เปิดให้องค์กรเจรจาเงื่อนไขราคา ระยะเวลา และ Commitment กับ Oracle แล้วดำเนินการสั่งซื้อผ่านระบบ Marketplace ของ Azure/AWS/GCP โดยรองรับทั้ง BYOL และ License Included ตามข้อตกลง",
    wrongWhy: "Private Offer ใช้ระบบบิลของ Hyperscaler Marketplace, เปิดให้ต่อรองส่วนลดได้ และไม่กระทบ OCI Identity Domains",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  /* ================= DOMAIN 4 — Describing Database Services & Lifecycle Management (30) ================= */

  { id: "mc-d4-001", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "Which Oracle database service in multicloud deployments provides fully automated provisioning, tuning, scaling, and patching without customer access to the underlying OS or Grid Infrastructure?",
    options: [
      "Oracle Autonomous AI Database (Serverless or Dedicated)",
      "Self-managed Oracle Database installed manually on an Azure Linux VM",
      "Oracle Exadata Database Service on Dedicated Infrastructure with root SSH access",
      "Base Database Service Single-Node VM"
    ],
    answer: [0],
    explanation: "Oracle Autonomous AI Database (ทั้งแบบ Serverless และ Dedicated) เป็นบริการ Self-driving, Self-securing, Self-repairing ที่จัดการทั้ง OS, Grid, Patching และการปรับจูนอัตโนมัติ โดยไม่ให้สิทธิ์เข้าถึงระดับ OS แก่ลูกค้า",
    wrongWhy: "Exadata Database Service และ Base Database Service ยังให้ลูกค้าเข้าถึง/ควบคุมระดับ VM OS และ Grid/DB Configuration ได้มากกว่า Autonomous",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-002", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "A regulated bank is evaluating Autonomous AI Database options in Oracle Database@Azure: one team wants rapid elastic scaling for microservices while compliance requires isolated single-tenant hardware and custom maintenance schedules for core ledgers. What distinguishes Serverless from Dedicated Exadata Infrastructure?",
    options: [
      "Serverless shares elastic multi-tenant Exadata capacity with instant per-second ECPU auto-scaling and rapid startup, whereas Dedicated isolates the customer onto private dedicated Exadata hardware with customizable maintenance and Fleet/CDB governance",
      "Serverless disables SQL queries and allows only NoSQL key lookups",
      "Dedicated runs only on developer laptops outside cloud data centers",
      "Serverless requires customers to manually install Linux patches via SSH"
    ],
    answer: [0],
    explanation: "Autonomous Serverless แชร์โครงสร้างพื้นฐาน Exadata แบบ Elastic เพื่อความคล่องตัวสูงสุดและจ่ายตามใช้งานจริง (รวมถึง Auto-scaling) ส่วน Dedicated มอบตู้ Exadata แยกเดี่ยวระดับ Tenant สำหรับองค์กรที่ต้องการ Hardware Isolation และการคุมหน้าต่าง Maintenance เอง",
    wrongWhy: "ทั้งคู่รองรับ SQL/AI Vector Search เต็มรูปแบบ รันในศูนย์ข้อมูลคลาวด์ และเป็นระบบ Automated Patching ทั้งคู่",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-003", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "Which workload types are supported by Oracle Autonomous AI Database?",
    options: [
      "Autonomous Transaction Processing (ATP), Autonomous Data Warehouse (ADW), Autonomous JSON Database (AJD), and APEX",
      "Only static HTML file hosting",
      "Only Windows Active Directory DNS records",
      "Only raw block storage snapshots"
    ],
    answer: [0],
    explanation: "Autonomous AI Database รองรับ Workload หลายแบบในแพลตฟอร์มเดียว ได้แก่ ATP (งาน OLTP/Mixed), ADW (งาน Analytics/Data Warehouse), AJD (งาน JSON/Document API) และ APEX (Low-code Web Apps)",
    wrongWhy: "ตัวเลือกอื่นไม่ใช่ Workload types ของ Autonomous AI Database",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-004", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "What architectural advantage does Oracle Exadata Database Service on Exascale Infrastructure bring to multicloud environments compared with Dedicated Exadata Infrastructure?",
    options: [
      "Exascale decouples compute VM clusters from pooled Exadata RDMA/intelligent storage so teams can start small with hyper-elastic pay-as-you-go Exadata Smart Scan performance without provisioning a full minimum rack",
      "Exascale removes Smart Scan and runs exclusively on magnetic tape drives",
      "Exascale prohibits Real Application Clusters (RAC)",
      "Exascale forces every PDB to run on Microsoft Access format"
    ],
    answer: [0],
    explanation: "Exadata Exascale แยกชั้น Compute VM และ Intelligent Storage Pool ออกจากกัน ทำให้องค์กรเริ่มใช้งานคุณสมบัติระดับ Exadata (Smart Scan, RDMA, Thin Clones) ด้วยขนาดเริ่มต้นและงบประมาณที่ยืดหยุ่นแบบ Pay-per-use ไม่ต้องจองทั้ง Rack",
    wrongWhy: "Exascale ยังคงใช้ Smart Scan, รองรับ RAC และทำงานบน NVMe/RDMA Storage Pool ประสิทธิภาพสูง",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-005", domain: "4", objective: "4.1", type: "multi", difficulty: "understand",
    question: "Which two Exadata features explain why Oracle Exadata Database Service achieves substantially higher I/O throughput and lower latency than generic cloud VMs? (Choose two)",
    options: [
      "Smart Scan offloading, which pushes SQL column projection and predicate filtering down to intelligent Exadata storage servers",
      "RDMA over Converged Ethernet (RoCE) fabric and Exadata Smart Flash Cache / XRMEM",
      "Routing every SQL block read across public internet HTTPS proxies",
      "Disabling database indexes and forcing full client-side CSV parsing",
      "Running single-threaded SQLite on ephemeral swap partitions"
    ],
    answer: [0, 1],
    explanation: "จุดแข็งเฉพาะของ Exadata คือ 1) Smart Scan ที่ผลักงานกรองข้อมูล (Predicate/Column Filtering) ลงไปทำใน Storage Server ลดทราฟฟิกเข้า Compute และ 2) เครือข่ายความหน่วงต่ำ RoCE ร่วมกับ Flash Cache / XRMEM",
    wrongWhy: "ไม่ได้วิ่งผ่าน Proxy อินเทอร์เน็ต ไม่ได้บังคับปิด Index หรือใช้ SQLite",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-006", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "When should a multicloud team choose Oracle Base Database Service (VM DB) instead of Exadata Database Service?",
    options: [
      "For departmental, mid-tier, or dev/test Oracle workloads that need managed Oracle DB (1-node or 2-node RAC) with OS/SSH control at lower cost without Exadata-scale IOPS requirements",
      "When an organization requires multi-rack Exadata Smart Scan and XRMEM for 100 TB financial OLTP",
      "When the team wants zero OS administration and self-driving SQL tuning (Autonomous Serverless)",
      "When deploying a non-relational Apache Kafka broker"
    ],
    answer: [0],
    explanation: "Base Database Service (VM DB) ออกแบบมาสำหรับ Workload ขนาดกลาง แผนก หรือ Dev/Test ที่ต้องการ Oracle Database แบบ Managed (รองรับ 1-node และ 2-node RAC) พร้อมสิทธิ์ SSH เข้า VM OS ในต้นทุนที่ประหยัดกว่า Exadata",
    wrongWhy: "งาน 100 TB OLTP ที่ต้องใช้ Smart Scan ควรเลือก Exadata · งานที่ไม่อยากแตะ OS เลยควรเลือก Autonomous AI Database",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/index.html" },

  { id: "mc-d4-007", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "A legacy core banking application requires root-level OS agents for third-party compliance monitoring, custom `init.ora` kernel parameters, 2-node RAC, and Exadata Smart Scan on Oracle Database@Azure. Which service matches these requirements?",
    options: [
      "Oracle Exadata Database Service on Dedicated Infrastructure@Azure",
      "Oracle Autonomous AI Database Serverless@Azure",
      "Azure Blob Storage static website",
      "Oracle NoSQL Cloud Table"
    ],
    answer: [0],
    explanation: "เมื่อระบบต้องการทั้ง RAC, Exadata Smart Scan และสิทธิ์ระดับ OS/VM สำหรับติดตั้ง Compliance Agent หรือปรับแต่งพารามิเตอร์เชิงลึก ต้องเลือก Oracle Exadata Database Service (ไม่ใช่ Autonomous Serverless ซึ่งไม่เปิดสิทธิ์เข้า OS)",
    wrongWhy: "Autonomous Serverless ไม่ให้สิทธิ์เข้าถึง OS หรือติดตั้ง Agent ภายนอก · Blob Storage และ NoSQL ไม่ใช่ Oracle RAC DB",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d4-008", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "A retail startup on AWS needs a rapidly provisioned, zero-administration Oracle AI Database for a new GenAI microservice with unpredictable bursty traffic and built-in AI Vector Search. Which service is ideal?",
    options: [
      "Oracle Autonomous AI Database Serverless",
      "Manual Oracle 11g installation on bare metal EC2",
      "Full-rack Exadata Dedicated Infrastructure with manual OS patching",
      "AWS Glacier Vault Lock"
    ],
    answer: [0],
    explanation: "Autonomous AI Database Serverless เหมาะกับ Microservice และ GenAI ยุคใหม่ที่ต้องการความเร็วในการ Provision ไม่ต้องดูแล OS/Patching รองรับ Auto-scaling ตามโหลดที่พุ่งขึ้นลง และมี AI Vector Search พร้อมใช้ทันที",
    wrongWhy: "Oracle 11g หมดระยะสนับสนุนและไม่มี AI Vector Search · Full-rack Exadata ใหญ่เกินความจำเป็นสำหรับ Startup microservice",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-009", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "What does Oracle Real Application Clusters (RAC) provide inside Exadata Database Service and 2-node Base Database Service?",
    options: [
      "Active-Active database clustering where multiple compute nodes concurrently access shared database storage, delivering high availability and horizontal scaling",
      "An external CSS grid layout tool for web browsers",
      "Cold offline backup to magnetic cassettes",
      "Single-node storage virtualization with no failover capability"
    ],
    answer: [0],
    explanation: "Oracle RAC เป็นสถาปัตยกรรม Active-Active ที่หลาย DB Nodes ทำงานพร้อมกันบน Shared Storage เดียวกัน หาก Node หนึ่งล่ม Node อื่นยังรับ Session ทำงานต่อได้ทันทีและช่วยกระจายโหลดประมวลผล",
    wrongWhy: "ไม่ใช่เครื่องมือ CSS, เทปสำรอง หรือระบบ Single-node ที่ไม่มี Failover",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-010", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "How does Exadata Database Service support consolidating dozens of separate enterprise databases onto one multicloud cluster?",
    options: [
      "Using Oracle Multitenant architecture (Container Database / CDB hosting multiple isolated Pluggable Databases / PDBs) on shared Exadata resources",
      "Installing 50 separate Linux operating systems inside one single PDB",
      "Storing every database inside a single flat CSV file",
      "Disabling memory isolation between applications"
    ],
    answer: [0],
    explanation: "สถาปัตยกรรม Oracle Multitenant (CDB + หลาย PDB) บน Exadata ช่วยรวมศูนย์หลายฐานข้อมูลไว้บนคลัสเตอร์เดียวกันอย่างปลอดภัย แยก Metadata/Resource Manager ต่อ PDB และบริหารแพตช์ร่วมกันง่ายขึ้น",
    wrongWhy: "ไม่ต้องติดตั้ง OS แยกต่อทุก DB · ไม่ใช่ CSV · Multitenant แยกสิทธิ์และ Resource Isolation ระดับ PDB ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-011", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "What is the correct hierarchical provisioning sequence for Oracle Exadata Database Service on Dedicated Infrastructure in a multicloud deployment?",
    options: [
      "Create Exadata Infrastructure -> Create Cloud VM Cluster (assigning client/backup networks and SSH keys) -> Create Container Databases (CDBs) and Pluggable Databases (PDBs)",
      "Create PDB -> Create CDB -> Create VNet/VPC -> Create Exadata Infrastructure",
      "Create VM Cluster -> Skip Infrastructure -> Install Oracle binaries from public FTP",
      "Deploy Azure Function -> Provision Object Storage -> Auto-convert to Exadata"
    ],
    answer: [0],
    explanation: "ลำดับการสร้าง Exadata Database Service มี 3 ชั้นจากล่างขึ้นบน: 1) Exadata Infrastructure (ฮาร์ดแวร์/Storage) -> 2) Cloud VM Cluster (เครือข่าย Client/Backup, SSH, Grid/OS) -> 3) Container Database (CDB) และ Pluggable Database (PDB)",
    wrongWhy: "ไม่สามารถสร้าง PDB ก่อน Infrastructure หรือ VM Cluster ได้ และไม่ใช้ FTP ภายนอกมาติดตั้งเอง",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-012", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "How does provisioning Oracle Autonomous AI Database Serverless differ from provisioning Exadata Database Service Dedicated Infrastructure?",
    options: [
      "Autonomous Serverless provisions the database directly in minutes by specifying workload type, ECPUs, storage, and private endpoint networking—skipping infrastructure and VM cluster setup",
      "Autonomous Serverless requires manually configuring ASM diskgroups and Grid Infrastructure VIPs first",
      "Autonomous Serverless takes 3 weeks of physical rack cabling per PDB",
      "Exadata Dedicated requires zero network configuration while Autonomous requires BGP ASN ownership"
    ],
    answer: [0],
    explanation: "Autonomous Serverless ข้ามขั้นตอนสร้าง Exadata Infrastructure และ VM Cluster ไปได้เลย คุณแค่เลือก Workload (ATP/ADW), กำหนด ECPU/Storage และ Private Endpoint ก็พร้อมใช้งานภายในไม่กี่นาที",
    wrongWhy: "Autonomous จัดการ ASM/Grid/Hardware ให้อัตโนมัติทั้งหมด ไม่ต้องจูน VIP เองและไม่รอรื้อสายแลน 3 สัปดาห์",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-013", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "In Exadata RAC VM Clusters, what does the Single Client Access Name (SCAN) provide to application connection strings?",
    options: [
      "A single logical cluster hostname/VIP pool that automatically load-balances and routes client connections across active RAC nodes without hardcoding node IPs",
      "A mandatory public IPv4 address exposed on the open internet",
      "An antivirus scanner that runs only on client browsers",
      "A replacement for TLS encryption certificates"
    ],
    answer: [0],
    explanation: "SCAN (Single Client Access Name) ทำหน้าที่เป็นจุดเชื่อมต่อกลางของ RAC Cluster (ประกอบด้วย SCAN IPs + SCAN Listeners) ทำให้แอปใช้ Connection String เดียวแล้วกระจายโหลด/สลับ Node อัตโนมัติเมื่อมีการ Scale หรือ Node ล่ม",
    wrongWhy: "SCAN ใน Multicloud ใช้ Private IP ใน VNet/VPC ไม่ใช่ออกเน็ต และไม่ใช่อันติไวรัสหรือตัวแทน TLS",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-014", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "How do mTLS (Mutual TLS) and 1-way TLS differ when connecting applications to Oracle Autonomous AI Database in a private multicloud network?",
    options: [
      "mTLS requires both the server certificate and a client Oracle Wallet for mutual authentication, whereas 1-way TLS (available with Private Endpoint/ACL restrictions) authenticates the server via standard TLS certificates without requiring a client wallet",
      "1-way TLS disables all network encryption and sends database passwords in plain text",
      "mTLS works only over HTTP port 80",
      "1-way TLS cannot be used from Java or Python drivers"
    ],
    answer: [0],
    explanation: "mTLS ใช้ Client Wallet เพื่อยืนยันตัวตนทั้งฝั่งเซิร์ฟเวอร์และไคลเอนต์ (ปลอดภัยสูงสุด) ส่วน 1-way TLS (เมื่อใช้ Private Endpoint หรือ ACL จำกัด IP) เข้ารหัสช่องทาง TLS มาตรฐานโดยไม่ต้องแจกไฟล์ Wallet ให้แอป ลดความยุ่งยากในการเชื่อมต่อจาก Azure/AWS/GCP",
    wrongWhy: "1-way TLS ยังคงเข้ารหัสทราฟฟิก TLS เต็มรูปแบบ (ไม่ได้ส่ง Plain text) และรองรับ Java/Python/Node/OCI drivers ทั่วไป",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-015", domain: "4", objective: "4.2", type: "multi", difficulty: "understand",
    question: "Which two lifecycle operations can be performed online with minimal or zero application downtime on Exadata Database Service VM Clusters? (Choose two)",
    options: [
      "Dynamic compute ECPU/OCPU scaling up or down on running VM cluster nodes",
      "Rolling automated patching across RAC cluster nodes one node at a time",
      "Formatting all ASM storage diskgroups while preserving live table rows",
      "Replacing a Linux kernel via cold unplug of power cables simultaneously on all nodes",
      "Deleting the entire VNet/VPC while active SQL sessions stay open"
    ],
    answer: [0, 1],
    explanation: "Exadata VM Cluster รองรับทั้ง 1) Dynamic Compute Scaling เพิ่มลด ECPU/OCPU ออนไลน์ตามโหลด และ 2) Rolling Patching ที่สลับอัปเดตแพตช์ทีละ Node ใน RAC เพื่อไม่ให้ระบบฐานข้อมูลหยุดทำงาน",
    wrongWhy: "การ Format ASM หรือถอดปลั๊กทุก Node พร้อมกันทำให้ระบบล่มและข้อมูลหาย · การลบ VNet ตัดขาดเครือข่ายทันที",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-016", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "A QA team needs an exact copy of a 12 TB production PDB on the same Exadata cluster for UAT regression testing within 15 minutes without doubling storage consumption. Which lifecycle feature should they use?",
    options: [
      "Exadata thin cloning (or Autonomous/PDB sparse cloning) to create a space-efficient copy-on-write PDB clone",
      "Full unindexed CSV export over the network and manual INSERT row-by-row",
      "Rebuilding every table schema by hand using SQL Developer",
      "Shutting down production for 12 hours to copy raw physical disks"
    ],
    answer: [0],
    explanation: "Thin Cloning (หรือ Sparse/Copy-on-Write Clone) บน Exadata/Exascale/Autonomous สร้างสำเนาฐานข้อมูลขนาดใหญ่ได้รวดเร็วมากโดยใช้พื้นที่ Storage เพิ่มเฉพาะส่วนที่แก้ไขใหม่ (Copy-on-Write) ไม่เปลืองความจุ 100% และไม่กระทบ Production",
    wrongWhy: "CSV export/import ใช้เวลานานมากกับ 12 TB · การปิด Production 12 ชม. ไม่ตอบโจทย์ SLA",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-017", domain: "4", objective: "4.2", type: "multi", difficulty: "scenario",
    question: "A financial operations team mandates minimal downtime and instant rollback readiness during quarterly patching on Oracle Exadata Database Service@AWS. Which two advantages make Out-of-place patching preferable to In-place patching? (Choose two)",
    options: [
      "Installing and preparing the new Oracle Home alongside the running home minimizes lock/cutover downtime",
      "Retaining the previous Oracle Home enables rapid rollback if post-patch regression checks fail",
      "Out-of-place patching permanently deletes all CDB and PDB data before installing binaries",
      "Out-of-place patching eliminates the need for any database backups or testing",
      "In-place patching automatically moves the database into Google Cloud"
    ],
    answer: [0, 1],
    explanation: "Out-of-place Patching สร้าง Oracle Home ใหม่ขนานไปกับของเดิม จึงลด Downtime ช่วงสลับ Home ได้มาก และยังคง Oracle Home เดิมไว้สำหรับ Rollback กลับทันทีหากพบปัญหาหลังแพตช์",
    wrongWhy: "Out-of-place ไม่ลบข้อมูล ไม่ได้ยกเว้นการทดสอบ/สำรองข้อมูล และ In-place ไม่ได้ย้ายข้ามคลาวด์",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-018", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "An Autonomous AI Database@AWS handles steady daytime load at 8 ECPUs, but month-end payroll triggers CPU spikes requiring up to 24 ECPUs for two hours. How should the team configure compute without overpaying 24/7?",
    options: [
      "Set base compute to 8 ECPUs and enable Compute Auto Scaling so the database dynamically scales up to 3x (24 ECPUs) during spikes and bills only for the extra ECPUs consumed during those hours",
      "Provision 24 ECPUs permanently and leave 16 ECPUs idle 95% of the month",
      "Manually terminate and recreate the database every evening",
      "Turn off database backups during payroll processing"
    ],
    answer: [0],
    explanation: "Autonomous AI Database มีฟีเจอร์ Compute Auto Scaling ที่ขยายกำลังประมวลผลได้สูงสุดถึง 3 เท่าของ Base ECPU (จาก 8 เป็น 24 ECPUs) โดยอัตโนมัติตามโหลดจริงและคิดเงินเพิ่มเฉพาะช่วงที่ Burst เท่านั้น",
    wrongWhy: "การจอง 24 ECPUs ตลอดเดือนแพงเกินจำเป็น · ห้ามลบ DB หรือปิด Backup",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-019", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "What are the two fundamental sizing metrics used to scale Exadata Database Service compute and storage independently?",
    options: [
      "ECPUs (or legacy OCPUs) for compute nodes and TB/GB capacity for Exadata storage / Autonomous storage",
      "Azure Blob page counts and DNS TTL seconds",
      "Number of IAM users and TLS key length",
      "Only total network router hops"
    ],
    answer: [0],
    explanation: "การปรับขนาด Exadata/Autonomous แยกอิสระระหว่างชั้นประมวลผล (ECPU / OCPU) และชั้นจัดเก็บข้อมูล (Storage GB/TB) ทำให้ Scale ตามคอขวดจริงของระบบได้",
    wrongWhy: "DNS TTL, IAM user count และ Router hops ไม่ใช่หน่วยวัดปรับขนาด Database",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d4-020", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "In Autonomous AI Database, what happens to Storage Auto Scaling when enabled?",
    options: [
      "Allocated storage automatically expands (up to 3x the base storage allocation) as data grows, preventing sudden out-of-space application outages",
      "Storage automatically shrinks to zero every midnight, deleting all tables",
      "It doubles CPU pricing even when storage is unused",
      "It converts block storage into public S3 HTML pages"
    ],
    answer: [0],
    explanation: "Storage Auto Scaling บน Autonomous AI Database จะขยายพื้นที่จัดเก็บให้อัตโนมัติ (สูงสุด 3 เท่าของค่าตั้งต้น) เมื่อข้อมูลใกล้เต็ม ลดความเสี่ยงระบบล่มจากพื้นที่เต็ม",
    wrongWhy: "ไม่ลบข้อมูลตอนเที่ยงคืน ไม่คิดเงิน CPU ซ้ำ และไม่แปลงเป็นหน้า HTML",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d4-021", domain: "4", objective: "4.3", type: "multi", difficulty: "recall",
    question: "Which three hyperscaler-native observability platforms receive metrics, events, and logs directly from Oracle AI Database@CSP deployments? (Choose three)",
    options: [
      "Azure Monitor / Log Analytics (for Oracle Database@Azure)",
      "Amazon CloudWatch / AWS EventBridge (for Oracle Database@AWS)",
      "Google Cloud Monitoring / Cloud Logging (for Oracle Database@Google Cloud)",
      "Windows 95 Event Viewer floppy export",
      "Oracle Forms 6i local desktop printer log"
    ],
    answer: [0, 1, 2],
    explanation: "Oracle Database@CSP ส่ง Metrics, Events และ Logs เข้าสู่ระบบ Observability พื้นเมืองของแต่ละคลาวด์โดยตรง ได้แก่ Azure Monitor/Log Analytics, Amazon CloudWatch/EventBridge และ Google Cloud Monitoring/Logging",
    wrongWhy: "Windows 95 และ Oracle Forms 6i ไม่ใช่แพลตฟอร์ม Cloud Observability",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d4-022", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "Why do multicloud operations teams use BOTH native CSP observability (e.g., CloudWatch/Azure Monitor) AND OCI Database Management / Performance Hub?",
    options: [
      "CSP tools unify database alerts with application/VM/network dashboards, while OCI Database Management provides deep Oracle-specific internals such as AWR, ADDM, Active Session History (ASH), and SQL Tuning Advisor",
      "CSP tools only display SQL syntax errors while OCI Monitoring only displays power voltage",
      "OCI Database Management replaces Azure Monitor for AKS container CPU usage",
      "Both tools show zero metrics unless the database is stopped"
    ],
    answer: [0],
    explanation: "การใช้ทั้งสองฝั่งเสริมกันสมบูรณ์แบบ: เครื่องมือฝั่ง CSP (CloudWatch/Azure Monitor/Cloud Monitoring) รวม Alert ของแอป เครือข่าย และ DB ไว้ที่เดียว ส่วน OCI Database Management & Performance Hub เจาะลึกภายใน Oracle เช่น ASH, AWR, ADDM, Blocking Sessions และ SQL Tuning",
    wrongWhy: "เครื่องมือทั้งคู่ทำงานตอน DB รันอยู่ และ OCI Database Management โฟกัสเฉพาะชั้น Database/SQL internals ไม่ใช่แทน Azure Monitor สำหรับ AKS",
    refLink: "https://docs.oracle.com/en-us/iaas/database-management/index.html" },

  { id: "mc-d4-023", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "An Azure SRE team wants a single alert dashboard in Azure Monitor that fires a PagerDuty webhook whenever AKS pod latency rises or Oracle Exadata@Azure CPU utilization exceeds 85%. What enables this?",
    options: [
      "Native OCI-to-Azure telemetry integration emitting Oracle Database@Azure metrics directly into Azure Monitor Metrics/Log Analytics where standard Azure Alert Rules trigger webhooks",
      "Writing a custom cron script on an engineer's laptop that scrapes screenshots from OCI Console",
      "Disabling all Azure Monitor workspaces and reading PDF bills monthly",
      "Moving the AKS cluster inside an Exadata storage cell"
    ],
    answer: [0],
    explanation: "Oracle Database@Azure ส่ง Metrics และ Logs เข้า Azure Monitor และ Log Analytics โดยตรง ทำให้ทีม SRE เขียน Azure Monitor Alert Rules ผสมกับ Metric ของ AKS แล้วส่งเข้า Action Group / Webhook (เช่น PagerDuty) ได้ทันที",
    wrongWhy: "ไม่ต้องใช้สคริปต์ดึงภาพหน้าจอ ไม่ต้องรออ่านบิลรายเดือน และรัน AKS ใน Storage Cell ไม่ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d4-024", domain: "4", objective: "4.3", type: "single", difficulty: "recall",
    question: "Which OCI observability service provides long-term SQL performance trend analysis, capacity forecasting, and fleet-wide AWR Hub analytics across multicloud and on-premises Oracle databases?",
    options: [
      "OCI Operations Insights (OPSI)",
      "OCI Internet Gateway",
      "OCI Pre-Authenticated Request (PAR)",
      "AWS Route 53 Resolver"
    ],
    answer: [0],
    explanation: "OCI Operations Insights (OPSI) รวบรวมข้อมูล AWR/Resource ย้อนหลังระยะยาว (นานกว่า Retention ปกติใน DB) เพื่อทำ Capacity Planning, วิเคราะห์ SQL Warehouse ระดับ Fleet และพยากรณ์การใช้ CPU/Storage ล่วงหน้า",
    wrongWhy: "Internet Gateway, PAR และ Route 53 เป็นเรื่อง Network/Storage ไม่ใช่ระบบวิเคราะห์ SQL และ Capacity Planning",
    refLink: "https://docs.oracle.com/en-us/iaas/operations-insights/index.html" },

  { id: "mc-d4-025", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "How does AWS EventBridge integrate with Oracle Database@AWS lifecycle events (such as backup completion, scaling finished, or maintenance notifications)?",
    options: [
      "Database lifecycle events are published natively to Amazon EventBridge, allowing event-driven automation with AWS Lambda, SNS, or Step Functions",
      "AWS EventBridge only tracks Amazon S3 Glacier physical tape barcodes",
      "DBAs must poll the AWS Console manually every 30 seconds",
      "Events are printed only to local console serial ports"
    ],
    answer: [0],
    explanation: "Oracle Database@AWS ส่ง Lifecycle Events เข้าสู่ Amazon EventBridge โดยตรง เพื่อให้สร้าง Rule สั่งงานอัตโนมัติต่อด้วย AWS Lambda, Amazon SNS (แจ้งเตือน Slack/Email) หรือ Step Functions ได้แบบ Event-driven",
    wrongWhy: "EventBridge รองรับ Event ข้ามบริการ รวมถึง Database@AWS ไม่ใช่แค่ Glacier และไม่ต้องคอยกดรีเฟรชหน้าจอ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d4-026", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "A DBA notices sudden slowness on an Oracle Database@Google Cloud PDB. Google Cloud Monitoring shows CPU at 45%, but query response times tripled. Which tool gives immediate visibility into Oracle wait events, top SQL statements, and blocking locks?",
    options: [
      "OCI Performance Hub / OCI Database Management",
      "Google Cloud Billing CSV invoice",
      "VPC Peering subnet mask calculator",
      "Google Cloud DNS PTR lookup"
    ],
    answer: [0],
    explanation: "เมื่อกราฟ CPU รวมยังดูปกติ (45%) แต่ Query ช้าลง แสดงว่ามีปัญหาคอขวดระดับ Wait Events, Lock Contention หรือ Execution Plan ซึ่ง OCI Performance Hub และ OCI Database Management (ASH, ADDM, Top SQL) สามารถระบุ SQL ต้นเหตุได้ทันที",
    wrongWhy: "Billing CSV, Subnet calculator และ DNS lookup ไม่สามารถวิเคราะห์ SQL Wait Events หรือ Database Locks ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/database-management/index.html" },

  { id: "mc-d4-027", domain: "4", objective: "4.3", type: "multi", difficulty: "understand",
    question: "Which two capabilities are provided by OCI Database Management for Oracle AI Database@CSP? (Choose two)",
    options: [
      "Real-time SQL Monitoring, Performance Hub (ASH analytics), and Automatic Database Diagnostic Monitor (ADDM)",
      "Tablespace/storage diagnostics, SQL Tuning Advisor, and unified fleet health monitoring",
      "Automatic replacement of Azure Virtual Network Peering with Wi-Fi",
      "Editing application React frontend CSS stylesheets",
      "Bypassing TLS certificates for external internet traffic"
    ],
    answer: [0, 1],
    explanation: "OCI Database Management มอบชุดเครื่องมือบริหาร DB เชิงลึกครบวงจร: Performance Hub / ASH, ADDM, SQL Tuning Advisor, Tablespace monitoring และการดูสุขภาพ Fleet ของฐานข้อมูล Oracle ทุกคลาวด์",
    wrongWhy: "ไม่เกี่ยวข้องกับ Wi-Fi, React CSS หรือการข้าม TLS",
    refLink: "https://docs.oracle.com/en-us/iaas/database-management/index.html" },

  { id: "mc-d4-028", domain: "4", objective: "4.3", type: "single", difficulty: "recall",
    question: "Which Google Cloud services capture Oracle Database@Google Cloud metrics and diagnostic/audit logs natively?",
    options: [
      "Google Cloud Monitoring and Google Cloud Logging",
      "Google Photos and Google Docs",
      "Azure Application Insights and AWS CloudTrail",
      "Only local `/var/log` inside Google Compute Engine VMs"
    ],
    answer: [0],
    explanation: "บน Google Cloud ข้อมูล Metrics และ Logs ของ Oracle Database@Google Cloud จะถูกส่งเข้าสู่ Google Cloud Monitoring และ Google Cloud Logging โดยตรง",
    wrongWhy: "Azure Application Insights และ AWS CloudTrail เป็นของ Azure และ AWS · Google Photos ไม่ใช่บริการ Observability",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d4-029", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "An organization runs Oracle databases in Azure, AWS, and OCI Public Regions simultaneously and wants a single centralized pane of glass for database fleet SQL tuning and capacity forecasting across all three clouds. Which combination should they enable?",
    options: [
      "OCI Database Management and OCI Operations Insights connected to the multicloud databases via Private Endpoints / Management Agents",
      "Three separate manual Excel spreadsheets emailed every Friday",
      "Turning off telemetry in every cloud to reduce network traffic",
      "Installing Windows Task Manager on the Exadata Storage Cells"
    ],
    answer: [0],
    explanation: "OCI Database Management และ OCI Operations Insights รองรับการติดตามและวิเคราะห์ประสิทธิภาพฐานข้อมูล Oracle ข้ามหลายคลาวด์ (OCI, @Azure, @AWS, @GCP และ On-prem) จากศูนย์กลางเดียว",
    wrongWhy: "Excel ไม่ Real-time · การปิด Telemetry ทำให้มองไม่เห็นปัญหา · ติดตั้ง Windows Task Manager บน Storage Cell ไม่ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/operations-insights/index.html" },

  { id: "mc-d4-030", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "In OCI Monitoring, what query language is used to build custom alert thresholds and dashboards on database metrics?",
    options: [
      "Monitoring Query Language (MQL)",
      "COBOL-85 Batch Query",
      "HTML5 Canvas Markup",
      "BGP ASN Routing Script"
    ],
    answer: [0],
    explanation: "OCI Monitoring ใช้ Monitoring Query Language (MQL) สำหรับเขียน Expression ของ Metric, การรวมค่า (Aggregation) และกำหนด Alarm Thresholds เช่น `CpuUtilization[1m].mean() > 85`",
    wrongWhy: "COBOL, HTML5 และ BGP ไม่ใช่ภาษา Query ของ OCI Monitoring",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Monitoring/home.htm" },

  /* ================= DOMAIN 5 — Explaining Data Resilience & High Availability (23) ================= */

  { id: "mc-d5-001", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "Which managed Oracle service provides Zero Data Loss real-time redo protection and automated incremental-forever backups for Oracle databases across OCI and multicloud deployments?",
    options: [
      "Oracle Database Autonomous Recovery Service",
      "Azure Static Web Apps",
      "AWS Elastic Load Balancing",
      "OCI Internet Gateway"
    ],
    answer: [0],
    explanation: "Oracle Database Autonomous Recovery Service (Zero Data Loss Autonomous Recovery Service) เป็นบริการสำรองข้อมูลอัตโนมัติระดับองค์กร รองรับ Real-Time Redo Transport, Incremental-Forever, Automated Validation และ Immutability",
    wrongWhy: "ตัวเลือกอื่นเป็นบริการ Hosting เว็บ, Load Balancer และ Gateway เครือข่าย ไม่ใช่ระบบ Backup ฐานข้อมูล",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-002", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "A real-time payments team running Exadata@Azure must meet a strict sub-second RPO SLA and evaluates Autonomous Recovery Service versus hourly Object Storage archived redo backups. How does Autonomous Recovery Service satisfy this requirement?",
    options: [
      "It enables Real-Time Data Protection by continuously streaming redo changes as transactions commit, rather than waiting for periodic archived log backup intervals",
      "It prevents users from executing INSERT or UPDATE commands",
      "It stores unencrypted plain text copies on every client browser",
      "It runs only once per month on Sunday nights"
    ],
    answer: [0],
    explanation: "ระบบ Object Storage Backup แบบเดิมจะส่ง Archived Redo Log เป็นรอบเวลา (เช่น ทุกชั่วโมง) ทำให้เสี่ยงเสียข้อมูลช่วงท้ายก่อนระบบล่ม แต่ Autonomous Recovery Service เปิด Real-Time Redo Transport ส่ง Redo ต่อเนื่องแทบจะทันทีที่ Commit จึงได้ RPO ระดับต่ำกว่า 1 วินาที",
    wrongWhy: "ไม่ได้บล็อก DML (INSERT/UPDATE), ไม่เก็บในเบราว์เซอร์ และทำงานต่อเนื่องแบบ Real-time ไม่ใช่เดือนละครั้ง",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-003", domain: "5", objective: "5.1", type: "multi", difficulty: "understand",
    question: "Which three advantages does Oracle Database Autonomous Recovery Service provide over manual Object Storage RMAN backups? (Choose three)",
    options: [
      "Incremental-forever backup strategy that eliminates repeated full weekly Level 0 backups over the network",
      "Automated backup validation and virtual full assembly to verify recoverability without taxing the production database",
      "Ransomware immutability / protected retention lock preventing premature deletion even by privileged database users",
      "Allowing public anonymous internet downloads of backup sets without IAM",
      "Eliminating the need for any database recovery testing strategy across the company"
    ],
    answer: [0, 1, 2],
    explanation: "ข้อดีเด่นของ Autonomous Recovery Service คือ 1) Incremental-Forever ส่งเฉพาะบล็อกที่เปลี่ยนหลังจากครั้งแรก ลดโหลดเครือข่าย/I/O, 2) ตรวจความสมบูรณ์ของ Backup อัตโนมัติฝั่ง Recovery Service และ 3) Immutability ป้องกัน Ransomware ลบหรือแก้ไข Backup",
    wrongWhy: "Backup ไม่เปิดให้ดาวน์โหลดสาธารณะ · องค์กรยังควรฝึกซ้อม Restore/DR Drill ตามมาตรฐาน Governance",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-004", domain: "5", objective: "5.1", type: "multi", difficulty: "scenario",
    question: "After an accidental `DROP TABLE` occurs at 14:12 UTC on an Oracle Exadata@AWS PDB, a DBA must execute Point-in-Time Recovery (PITR) back to 14:10 UTC. Which two backup artifacts are required to restore accurately to that exact timestamp or SCN? (Choose two)",
    options: [
      "A baseline physical backup (Full/Incremental backup set prior to 14:10 UTC)",
      "Continuous Archived / Real-Time Redo Logs spanning up to 14:10 UTC",
      "A screenshot of the SQL Developer schema tree taken last month",
      "Deleted Azure VNet route tables from another cloud",
      "An unencrypted client browser cookie cache"
    ],
    answer: [0, 1],
    explanation: "การทำ Point-in-Time Recovery (PITR) ต้องอาศัย 1) ชุด Backup พื้นฐาน (Full/Incremental) ที่เก่ากว่าเวลาเป้าหมาย และ 2) Archived หรือ Real-Time Redo Logs เพื่อนำ Transaction มา Apply ต่อจนถึงวินาที (14:10 UTC) หรือ SCN ก่อนเกิดเหตุการณ์",
    wrongWhy: "ภาพหน้าจอ, Route table และ Browser cookie ไม่สามารถ Replay Redo กลับไปยัง SCN เป้าหมายได้",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-005", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "A financial regulator mandates immutable 7-year retention of monthly end-of-quarter database backups and sub-second data loss protection for daily OLTP operations on Oracle Database@Azure. What backup architecture should be selected?",
    options: [
      "Configure Oracle Database Autonomous Recovery Service with Real-Time Data Protection enabled, backup retention lock/immutability, and long-term backup retention policies",
      "Store unencrypted SQL dumps on a developer's Azure VM local temporary disk",
      "Disable automated backups and rely on manual screenshots of key tables",
      "Keep only a 24-hour local flash recovery area without off-cluster storage"
    ],
    answer: [0],
    explanation: "Autonomous Recovery Service รองรับทั้ง Real-Time Protection (RPO < 1 วินาที), Protection Policy ที่ล็อกห้ามลบ (Immutability/Retention Lock) และ Long-term Backup Retention สำหรับเก็บระยะยาวหลายปีเพื่อ Compliance",
    wrongWhy: "Local temp disk หายเมื่อ VM รีบูต · Flash Recovery Area เก็บแค่ 24 ชม. ไม่พอ 7 ปีและไม่แยกจากคลัสเตอร์",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-006", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "Why does Autonomous Recovery Service offload backup validation and synthetic full creation away from the production Exadata/VM Cluster?",
    options: [
      "To preserve production database CPU, memory, and I/O exclusively for business transactions while ensuring backups remain verified and fast to restore",
      "Because production databases cannot read their own tablespaces",
      "To move production SQL traffic into backup storage nodes",
      "Because validation requires shutting down the database for 6 hours"
    ],
    answer: [0],
    explanation: "การที่ Recovery Service รับภาระตรวจสอบความถูกต้องของ Block/Redo และรวม Synthetic Full เองบนฝั่ง Recovery Infrastructure ช่วยลดผลกระทบต่อ CPU และ I/O ของระบบ Production ขณะยังมั่นใจว่าไฟล์ Backup กู้คืนได้จริง",
    wrongWhy: "ไม่ได้ปิด Production และไม่ได้โอน SQL Traffic ไปรันบน Backup Storage",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-007", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "In a multicloud deployment (such as Oracle Database@Azure or @Google Cloud), where does Autonomous Recovery Service keep database backups isolated from the production database cluster?",
    options: [
      "In a cloud-isolated, Oracle-managed recovery vault/service storage outside the primary VM Cluster so a compromised or failed database host cannot tamper with backups",
      "Inside the exact same `/u01` OS filesystem partition on node 1",
      "On an unencrypted public FTP server",
      "Inside the application client's browser localStorage"
    ],
    answer: [0],
    explanation: "Autonomous Recovery Service แยกพื้นที่จัดเก็บ Backup (Cloud Isolation) ออกจาก Compute/OS ของ VM Cluster โดยสิ้นเชิง เพื่อป้องกันทั้งกรณี Hardware Failure และภัยคุกคามระดับ OS/Ransomware ที่อาจพยายามลบ Backup",
    wrongWhy: "ห้ามเก็บ Backup ไว้เฉพาะพาร์ติชันเดียวกับ OS และห้ามใช้ Public FTP หรือ Browser storage",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-008", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "An organization runs Oracle Autonomous AI Database@AWS. How are daily automated backups handled by default, and what can the team add for strict audit retention?",
    options: [
      "Autonomous AI Database takes automated daily incremental backups (with 60-day default retention on Serverless) automatically, and long-term backups can be retained up to 10 years for compliance",
      "Admins must manually run `tar -czf` over SSH every night",
      "Backups are disabled by default and deleted after 5 minutes",
      "Backups only capture schema DDL without any table rows"
    ],
    answer: [0],
    explanation: "Autonomous AI Database สำรองข้อมูลรายวันอัตโนมัติ (Serverless เก็บค่าเริ่มต้น 60 วัน และทำ PITR ย้อนหลังได้) และสามารถสร้าง Long-Term Backup เก็บได้นาน 90 วันถึง 10 ปีเพื่อตอบโจทย์ Audit/Compliance",
    wrongWhy: "ไม่มี SSH ใน Autonomous · Backup เปิดให้อัตโนมัติและเก็บครบทั้งโครงสร้างและข้อมูลจริง (Full + Incremental + Redo)",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d5-009", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "When configuring backup policies in OCI / Autonomous Recovery Service, what does the Retention Lock (Immutability) option guarantee?",
    options: [
      "Neither malicious insiders, ransomware, nor even privileged administrators can shorten the retention period or delete protected backups before the locked expiration date",
      "Anyone on the public internet can read the backup tables without authentication",
      "Backups are automatically deleted after 1 hour to save disk space",
      "The production database becomes read-only permanently"
    ],
    answer: [0],
    explanation: "Retention Lock (Immutability) ป้องกันการแก้ไขลดอายุหรือลบ Backup ก่อนเวลาที่ล็อกไว้ แม้ผู้โจมตีจะได้สิทธิ์ Admin หรือเกิด Ransomware ขึ้นก็ไม่สามารถทำลายจุดกู้คืนได้",
    wrongWhy: "ไม่ได้เปิด Backup ให้คนนอกอ่าน, ไม่ได้ลบทิ้งหลัง 1 ชม. และไม่ได้ทำให้ Production กลายเป็น Read-only",
    refLink: "https://docs.oracle.com/en-us/iaas/recovery-service/index.html" },

  { id: "mc-d5-010", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "During a Backup Subnet outage test, backups fail to reach the recovery destination even though application SQL queries continue working normally. Why?",
    options: [
      "Backup traffic and Client SQL traffic are isolated onto separate subnets/network paths; fixing the Backup Subnet routing/NSG restores backup flow without ever impacting SQL client availability",
      "Because SQL queries always stop whenever a backup runs",
      "Because Autonomous Recovery Service deletes the client subnet automatically",
      "Because backups travel over the application's public web load balancer"
    ],
    answer: [0],
    explanation: "เนื่องจากสถาปัตยกรรมแยก Client Subnet และ Backup Subnet ออกจากกัน หากเกิดปัญหา Routing/NSG เฉพาะฝั่ง Backup Subnet งาน Backup เท่านั้นที่สะดุด ขณะที่ทราฟฟิก SQL ฝั่งแอปยังคงวิ่งบน Client Subnet ได้ตามปกติ",
    wrongWhy: "SQL และ Backup แยกทางเดินกัน ไม่ใช้ Load Balancer หน้าเว็บและไม่ลบ Client Subnet",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-011", domain: "5", objective: "5.1", type: "multi", difficulty: "recall",
    question: "Which two backup destination options are commonly supported for Exadata Database Service@CSP deployments? (Choose two)",
    options: [
      "Oracle Database Autonomous Recovery Service (recommended for real-time protection and centralized management)",
      "OCI Object Storage (or cloud-integrated backup buckets per platform support)",
      "Local browser IndexedDB storage",
      "Public GitHub repositories",
      "Unformatted RAM disks inside client workstations"
    ],
    answer: [0, 1],
    explanation: "Exadata Database Service รองรับปลายทางสำรองข้อมูลหลักคือ Oracle Database Autonomous Recovery Service (แนะนำสูงสุดเพื่อ Zero Data Loss) และ OCI Object Storage (หรือ Object Store ตามแพลตฟอร์มที่รองรับ)",
    wrongWhy: "Browser IndexedDB, GitHub และ RAM disk ไม่ใช่ปลายทาง Backup ของฐานข้อมูลองค์กร",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-012", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "Which Oracle Maximum Availability Architecture (MAA) tier adds cross-region Disaster Recovery with Active Data Guard on top of RAC high availability?",
    options: [
      "Gold tier",
      "Bronze tier",
      "Silver tier",
      "Copper tier"
    ],
    answer: [0],
    explanation: "ระดับ Oracle MAA แบ่งเป็น 4 ขั้น: Bronze (Single instance + Backup/Restart), Silver (HA ด้วย RAC), Gold (HA + DR ข้ามภูมิภาคด้วย Active Data Guard) และ Platinum (Zero Downtime / Zero Data Loss ด้วย Active-Active GoldenGate + Data Guard)",
    wrongWhy: "Bronze ไม่มี RAC/DR · Silver มีแค่ HA (RAC) ใน Region เดียว · ไม่มีระดับ Copper",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d5-013", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "Which Oracle MAA tier delivers continuous zero-downtime availability across regions and zero data loss during both planned maintenance and unplanned site disasters using GoldenGate active-active replication alongside Data Guard?",
    options: [
      "Platinum tier",
      "Bronze tier",
      "Silver tier",
      "Standard tier"
    ],
    answer: [0],
    explanation: "Platinum Tier เป็นระดับสูงสุดของ Oracle MAA ที่ผสาน RAC, Active Data Guard และ Oracle GoldenGate Active-Active Replication เพื่อให้แอปสลับทำงานระหว่าง Region ได้แทบไร้ Downtime (Zero Downtime) และไม่เสียข้อมูล",
    wrongWhy: "Bronze และ Silver ไม่รองรับ Multi-region Active-Active · Standard tier ไม่มีในชื่อทางการของ MAA 4 ระดับ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d5-014", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "What key capability distinguishes Oracle Active Data Guard from basic Data Guard?",
    options: [
      "Active Data Guard allows the physical standby database to remain open Read-Only while continuously applying redo in real time, enabling read-scale offloading and Automatic Block Repair",
      "Basic Data Guard requires no network connection between Primary and Standby",
      "Active Data Guard converts Oracle databases into MongoDB collections",
      "Basic Data Guard automatically deletes the Primary database after every commit"
    ],
    answer: [0],
    explanation: "Active Data Guard เปิด Standby Database ในโหมด Read-Only พร้อมรับส่ง Redo ตลอดเวลา จึงช่วยรับงาน Query รายงาน (Read Offload), ใช้ทำ Fast Incremental Backup ที่ Standby และซ่อม Corrupt Data Block อัตโนมัติระหว่าง Primary กับ Standby",
    wrongWhy: "Data Guard ต้องเชื่อมเครือข่ายส่ง Redo เสมอ ไม่ได้แปลงเป็น MongoDB และไม่ลบ Primary",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-015", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "When comparing a Data Guard Switchover versus a Failover, which statement is accurate?",
    options: [
      "A Switchover is a planned, reversible role reversal with zero data loss (RPO = 0), whereas a Failover is an unplanned emergency transition when the Primary fails",
      "A Failover is always slower and requires rebuilding the entire database from tape",
      "A Switchover permanently destroys the old Primary database",
      "Neither operation changes which database accepts read-write transactions"
    ],
    answer: [0],
    explanation: "Switchover คือการสลับบทบาท Primary <-> Standby แบบวางแผนล่วงหน้า (Planned) โดย Sync Redo ครบถ้วนจึงไม่เสียข้อมูล (RPO = 0) และสลับกลับได้ง่าย ส่วน Failover คือการย้ายไป Standby แบบฉุกเฉิน (Unplanned) เมื่อ Primary ล่มกะทันหัน",
    wrongWhy: "Switchover ไม่ทำลาย Primary เดิม (กลายเป็น Standby แทน) และทั้งสองแบบเปลี่ยน Database ที่รับงาน Read-Write",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-016", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "How do Synchronous (Max Availability / Max Protection) and Asynchronous (Max Performance) Data Guard transport modes trade off RPO versus application latency?",
    options: [
      "Synchronous guarantees zero data loss (RPO = 0) by waiting for Standby redo acknowledgment before commit (sensitive to distance latency), whereas Asynchronous avoids commit wait latency across distant regions with near-zero RPO",
      "Asynchronous guarantees RPO = 0 even if the network cable is unplugged for 2 hours",
      "Synchronous disables redo logging completely",
      "Both modes produce identical round-trip commit latency across continents"
    ],
    answer: [0],
    explanation: "Sync Transport รอการยืนยันการเขียน Redo จาก Standby ก่อน Commit จึงรับประกัน RPO = 0 (เหมาะกับระยะใกล้/ข้าม AZ หรือ Far Sync) ส่วน Async Transport ไม่บล็อก Commit ฝั่ง Primary จึงเหมาะกับ Cross-Region ระยะไกลเพื่อไม่เพิ่ม Latency ให้แอป",
    wrongWhy: "Async อาจเสีย Redo ช่วงเสี้ยววินาทีที่ยังส่งไม่ถึงถ้าเกิดเหตุฉุกเฉิน · Sync ยังใช้ Redo logging เต็มที่ และ Latency ข้ามทวีปต่างกันชัดเจน",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-017", domain: "5", objective: "5.2", type: "multi", difficulty: "understand",
    question: "Which two disaster recovery topologies are supported for Oracle Autonomous AI Database and Exadata Database Service in multicloud deployments? (Choose two)",
    options: [
      "Cross-Region Disaster Recovery between two hyperscaler regions (e.g., Azure East US to Azure West US, or AWS us-east-1 to us-west-2) using Autonomous Data Guard / Active Data Guard",
      "Cross-Cloud Disaster Recovery replicating between Oracle Database@CSP and an OCI Public Region over private interconnect (e.g., FastConnect + Direct Connect/ExpressRoute)",
      "Storing standby copies exclusively in browser cookies",
      "Sharing a single non-redundant disk drive across two continents via USB",
      "Disabling Data Guard and relying solely on manual developer memory"
    ],
    answer: [0, 1],
    explanation: "Oracle Multicloud รองรับทั้ง 1) Cross-Region DR ภายใน Hyperscaler เดียวกัน (เช่น East US <-> West US) และ 2) Cross-Cloud DR เชื่อม Standby ไปยัง OCI Public Region หรือระหว่างคลาวด์ผ่านเครือข่ายส่วนตัวความเร็วสูง",
    wrongWhy: "Browser cookies, USB และความจำคนไม่ใช่สถาปัตยกรรม DR",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d5-018", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "A logistics firm runs Oracle Exadata Database Service@AWS in us-east-1 with a 2-node RAC VM Cluster. They want protection against a single compute node crash (RTO < 1 min, RPO = 0) AND protection against a full AWS region outage (RTO < 15 min, RPO < 5 sec). Which MAA pattern satisfies both goals?",
    options: [
      "MAA Gold: Keep 2-node RAC for instant local HA plus Cross-Region Active Data Guard (Async) to a standby Exadata VM Cluster in us-west-2",
      "MAA Bronze: Single-instance VM with daily Object Storage backup only",
      "Turn off RAC and run a single node with no standby database",
      "Manual weekly Data Pump export to an S3 bucket in the same region"
    ],
    answer: [0],
    explanation: "MAA Gold ตอบโจทย์ทั้งคู่: RAC จัดการ Compute Node Failover ภายในคลัสเตอร์ให้ RPO = 0 / RTO รวดเร็ว (Application Continuity ช่วยซ่อนการสะดุด) และ Cross-Region Active Data Guard (Async ข้ามทวีปฝั่งตะวันออก-ตะวันตก) ช่วยกู้ระดับ Region ให้ RTO < 15 นาทีและ RPO ต่ำมาก",
    wrongWhy: "Bronze / Weekly Data Pump มี RTO เป็นชั่วโมงและ RPO เป็นวัน/สัปดาห์ ไม่ผ่านเกณฑ์ < 15 นาที และ < 5 วินาที",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-019", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "A retail bank on Oracle Database@Azure reports heavy analytical BI queries slowing down checkout transactions on the Primary Exadata cluster. They already run MAA Gold with Cross-Region Active Data Guard (or Local Standby). How can they offload read-only reporting with minimal cost and zero ETL lag?",
    options: [
      "Route read-only BI queries to the Active Data Guard Standby database, which stays open Read-Only while continuously applying real-time redo",
      "Shut down checkout transactions during business hours so BI reports can run",
      "Delete all primary keys on the checkout tables",
      "Export tables to email attachments every 15 minutes"
    ],
    answer: [0],
    explanation: "Active Data Guard ออกแบบมาเพื่อ Read-Only Offload โดยเฉพาะ: แอปพลิเคชัน BI/Reporting สามารถต่ออ่านข้อมูลที่อัปเดตแบบ Real-time จากฝั่ง Standby ได้ทันทีโดยไม่แย่ง CPU/I/O ของงาน Checkout บน Primary",
    wrongWhy: "ไม่ควรปิดระบบ Checkout, ไม่ควรลบ Primary key และไม่ต้องส่งไฟล์ทางอีเมล",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-020", domain: "5", objective: "5.2", type: "single", difficulty: "recall",
    question: "What is the role of Oracle Application Continuity (AC) / Transparent Application Continuity (TAC) in an MAA RAC or Data Guard environment?",
    options: [
      "Masking planned maintenance or unplanned node/instance outages from end users by safely replaying in-flight, uncommitted database transactions on surviving nodes or the new Primary",
      "Automatically rewriting Java code into Python",
      "Encrypting Azure Portal passwords in CSS",
      "Compressing video files stored in Object Storage"
    ],
    answer: [0],
    explanation: "Application Continuity (AC) และ Transparent Application Continuity (TAC) ทำงานร่วมกับ RAC และ Data Guard เพื่อซ่อนการสะดุดเมื่อเกิด Node crash หรือ Switchover โดยจัดคิวและ Replay ธุรกรรมที่ยังไม่ Commit ให้เสร็จสมบูรณ์บน Node ที่รอดหรือ Primary ใหม่โดยที่ผู้ใช้ไม่เห็น Error",
    wrongWhy: "ไม่เกี่ยวกับการแปลงภาษาโปรแกรม, CSS หรือการบีบอัดวิดีโอ",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/index.html" },

  { id: "mc-d5-021", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "An organization must ensure its Oracle Autonomous AI Database@Google Cloud can survive a complete single-zone failure automatically, AND have a regional Disaster Recovery copy in another Google Cloud region. Which built-in features cover both?",
    options: [
      "Autonomous AI Database's underlying triple-mirrored/RAC fault tolerance combined with Cross-Region Autonomous Data Guard",
      "Manual Data Pump exports run once per quarter",
      "Moving the database onto a single developer laptop",
      "Disabling Autonomous Data Guard to save storage"
    ],
    answer: [0],
    explanation: "Autonomous AI Database บนโครงสร้าง Exadata มี High Availability ระดับโครงสร้าง (Triple-mirrored storage + RAC) ในตัวอยู่แล้ว และเมื่อเปิด Cross-Region Autonomous Data Guard จะสร้าง Standby ข้าม Region พร้อม Switchover/Failover อัตโนมัติ",
    wrongWhy: "Data Pump รายไตรมาสมี RPO สูงเกินไป · แล็ปท็อปและการปิด Data Guard ไม่รองรับการอยู่รอดระดับ Region",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/index.html" },

  { id: "mc-d5-022", domain: "5", objective: "5.2", type: "multi", difficulty: "understand",
    question: "Which two statements correctly contrast RPO (Recovery Point Objective) and RTO (Recovery Time Objective) in multicloud resilience planning? (Choose two)",
    options: [
      "RPO defines the maximum tolerable amount of recent data loss measured in time (driven by backup redo frequency or Data Guard Sync vs Async mode)",
      "RTO defines the maximum tolerable downtime before the database and applications resume service (driven by RAC failover, Data Guard switchover/failover, or restore speed)",
      "RPO measures how many CPU cores are licensed on Exadata",
      "RTO is always zero even when restoring 100 TB cold backups from Archive Storage",
      "RPO and RTO are billing discount programs equivalent to Azure MACC"
    ],
    answer: [0, 1],
    explanation: "RPO (จุดกู้คืนข้อมูล) วัดเป็นเวลาของข้อมูลล่าสุดที่ยอมให้สูญเสียได้สูงสุด ส่วน RTO (ระยะเวลากู้คืนระบบ) วัดระยะเวลาสูงสุดที่ระบบหยุดชะงักได้ก่อนกลับมาให้บริการได้ปกติ",
    wrongWhy: "ไม่เกี่ยวกับจำนวน CPU, การกู้ Archive 100 TB ย่อมมี RTO หลายชั่วโมง (ไม่เป็นศูนย์) และไม่ใช่โปรแกรมส่วนลด MACC",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d5-023", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "How does OCI Full Stack Disaster Recovery (Full Stack DR) complement database-level Data Guard in complex enterprise multicloud applications?",
    options: [
      "Full Stack DR orchestrates end-to-end DR plans across all layers—database Data Guard switchover/failover, DNS updates, load balancers, compute tiers, and custom pre/post scripts—with one-click DR drills",
      "Full Stack DR replaces Oracle Data Guard redo shipping completely with static HTML redirects",
      "Full Stack DR works only for deleting backups permanently",
      "Full Stack DR only monitors CPU temperature without executing recovery steps"
    ],
    answer: [0],
    explanation: "Data Guard กู้คืนเฉพาะชั้นฐานข้อมูล แต่แอปพลิเคชันจริงต้องสลับ Compute, Storage, Load Balancer, DNS และสคริปต์ต่าง ๆ ด้วย — OCI Full Stack DR ทำหน้าที่ประสาน DR Plan ทั้งสแต็กแบบอัตโนมัติพร้อมทดสอบ DR Drill ได้ง่าย",
    wrongWhy: "ไม่ได้แทนที่การส่ง Redo ของ Data Guard, ไม่ได้ลบ Backup และทำ Action กู้ระบบจริง ไม่ใช่แค่ดูอุณหภูมิ",
    refLink: "https://docs.oracle.com/en-us/iaas/disaster-recovery/index.html" },

  /* ================= DOMAIN 6 — Migration & Security (22) ================= */

  { id: "mc-d6-001", domain: "6", objective: "6.1", type: "single", difficulty: "recall",
    question: "Which Oracle pre-migration utility analyzes an existing source database for schema incompatibilities, deprecated parameters, and Autonomous/Cloud readiness before migrating to Oracle AI Database@CSP?",
    options: [
      "Cloud Premigration Advisor Tool (CPAT)",
      "Azure Cost Management Export",
      "AWS CloudFront Invalidation CLI",
      "Linux `ping` command"
    ],
    answer: [0],
    explanation: "Cloud Premigration Advisor Tool (CPAT) เป็นเครื่องมือตรวจสุขภาพและความพร้อมก่อนย้ายฐานข้อมูล (Pre-migration Assessment) เพื่อค้นหา Feature ที่ไม่รองรับ พารามิเตอร์ที่ต้องปรับ และปัญหา Character Set ก่อนเริ่ม Migration จริง",
    wrongWhy: "ตัวเลือกอื่นไม่ใช่อุปกรณ์ตรวจสอบความเข้ากันได้ของ Oracle Database",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-002", domain: "6", objective: "6.1", type: "single", difficulty: "understand",
    question: "In Oracle Zero Downtime Migration (ZDM), when should you choose a Physical Online migration workflow instead of a Logical Online workflow?",
    options: [
      "When migrating to a compatible platform/architecture (homogeneous OS/endianness, e.g., on-prem Linux Exadata to Exadata Database Service@CSP) using RMAN + Data Guard for minimal cutover downtime",
      "When migrating from an older big-endian AIX/Solaris system directly into Autonomous Database Serverless",
      "When only a single small 50 MB lookup table needs to be copied",
      "When no network connectivity exists at all between source and target"
    ],
    answer: [0],
    explanation: "ZDM Physical Online ใช้ RMAN ร่วมกับ Data Guard เพื่อ Sync ระดับ Physical Block จึงเร็วมากกับฐานข้อมูลขนาดใหญ่เมื่อต้นทางและปลายทางเข้ากันได้ (เช่น Linux x86-64 สู่ Exadata Database Service@CSP) และได้ Downtime ต่ำสุดตอน Switchover",
    wrongWhy: "ถ้าข้าม Endian (AIX/Solaris -> Linux) หรือย้ายเข้า Autonomous Serverless ต้องใช้ ZDM Logical (Data Pump + GoldenGate) · ตารางเล็ก 50 MB ใช้ Data Pump ตรงได้เลย",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-003", domain: "6", objective: "6.1", type: "single", difficulty: "understand",
    question: "Which ZDM migration method combines Oracle Data Pump with Oracle GoldenGate to achieve near-zero downtime across different OS endianness, major version jumps, or migrations into Autonomous AI Database Serverless?",
    options: [
      "ZDM Logical Online migration",
      "ZDM Physical Offline cold restore",
      "Manual `scp` of unmounted OS root volumes",
      "SQL*Plus SPOOL to text files"
    ],
    answer: [0],
    explanation: "ZDM Logical Online ผสาน Data Pump (ย้ายข้อมูลตั้งต้น) เข้ากับ Oracle GoldenGate (ดักจับการเปลี่ยนแปลง CDC แบบ Real-time ระหว่างย้าย) ทำให้ย้ายข้าม Endian (เช่น AIX -> Linux), ข้ามหลายเวอร์ชัน หรือย้ายเข้า Autonomous Serverless ได้โดยมี Downtime เพียงไม่กี่นาที",
    wrongWhy: "Physical Offline ต้องหยุดระบบนาน · `scp` ของ OS volume ย้ายข้าม Endian ไม่ได้ · SPOOL ไม่รองรับงาน Production ระดับองค์กร",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-004", domain: "6", objective: "6.1", type: "single", difficulty: "scenario",
    question: "A university runs a 15 TB Oracle 19c database on IBM AIX (Big Endian) and must migrate to Oracle Autonomous AI Database@Azure with less than 10 minutes of cutover downtime. Which ZDM path is required?",
    options: [
      "ZDM Logical Online migration (Data Pump initial load + Oracle GoldenGate real-time replication)",
      "ZDM Physical Online migration using Data Guard directly",
      "Physical disk snapshot export from AIX LVM to Azure Managed Disks",
      "RMAN Physical Offline restore without conversion"
    ],
    answer: [0],
    explanation: "IBM AIX เป็น Big Endian และเป้าหมายเป็น Autonomous AI Database (ซึ่งไม่รับ Physical Data Guard จาก On-prem/AIX โดยตรง) ดังนั้นจึงต้องใช้ ZDM Logical Online (Data Pump + GoldenGate) เพื่อแปลงระดับ Logical ข้ามแพลตฟอร์มและคุม Downtime < 10 นาที",
    wrongWhy: "Data Guard Physical Standby ไม่สามารถ Sync ข้าม Big Endian (AIX) กับ Little Endian (Linux x86) ได้โดยตรง · Autonomous ไม่รับ Raw AIX disk snapshot",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-005", domain: "6", objective: "6.1", type: "single", difficulty: "recall",
    question: "What is OCI Database Migration (DMS)?",
    options: [
      "A fully managed, cloud-native OCI service that automates migration assessment (CPAT) and execution using Data Pump and GoldenGate without customers installing and maintaining a dedicated ZDM server",
      "An AWS billing spreadsheet macro",
      "A DNS domain registrar service",
      "A hardware tape library driver"
    ],
    answer: [0],
    explanation: "OCI Database Migration (DMS) เป็นบริการ Fully Managed บนคลาวด์ที่รวม CPAT, Data Pump และ GoldenGate ไว้ให้กดทำ Workflow ผ่าน OCI Console/API ได้เลย โดยไม่ต้องตั้งและดูแล ZDM Service Host เอง",
    wrongWhy: "ไม่เกี่ยวกับมาโคร Excel, DNS Registrar หรือเทปไดรฟ์",
    refLink: "https://docs.oracle.com/en-us/iaas/database-migration/index.html" },

  { id: "mc-d6-006", domain: "6", objective: "6.1", type: "multi", difficulty: "understand",
    question: "When should an architect select Oracle GoldenGate as part of a multicloud migration or integration strategy? (Choose two)",
    options: [
      "When migrating across heterogeneous platforms, different endianness, or major database versions with near-zero cutover downtime",
      "When requiring continuous real-time bidirectional replication or fallback synchronization after cutover",
      "When migrating a 200 MB non-critical dev database that can afford a 4-hour weekend outage",
      "When replacing all SQL primary keys with random filenames",
      "When network connectivity between source and target is permanently air-gapped with zero transfer media"
    ],
    answer: [0, 1],
    explanation: "Oracle GoldenGate โดดเด่นเมื่อ 1) ต้องย้ายข้ามแพลตฟอร์ม/Endian/Version แบบ Downtime ต่ำมาก และ 2) ต้องการ Continuous CDC Replication แบบ Real-time หรือ Reverse-replication เพื่อเตรียมแผน Fallback กลับระบบเดิมหลัง Cutover",
    wrongWhy: "DB Dev 200 MB ที่ปิดระบบได้ 4 ชม. ใช้ Data Pump (Logical Offline) ง่ายและประหยัดกว่ามาก · GoldenGate ต้องใช้เครือข่ายส่ง Trail files",
    refLink: "https://docs.oracle.com/en-us/iaas/goldengate/index.html" },

  { id: "mc-d6-007", domain: "6", objective: "6.1", type: "single", difficulty: "scenario",
    question: "A company needs to migrate a 300 GB Oracle database for an internal HR reporting app to Oracle Base Database Service@AWS. The business approves a full 6-hour Sunday maintenance window and wants the simplest tool with zero extra GoldenGate licensing cost. Which tool should they choose?",
    options: [
      "Oracle Data Pump (`expdp`/`impdp`) or ZDM Logical Offline workflow",
      "Platinum MAA GoldenGate Active-Active bidirectional mesh",
      "Physical courier shipment of raw server RAM sticks",
      "Manual row-by-row copy-paste in SQL*Plus"
    ],
    answer: [0],
    explanation: "เมื่อขนาดฐานข้อมูลไม่ใหญ่มาก (300 GB) และมีหน้าต่างหยุดระบบเพียงพอ (6 ชม.) การใช้ Oracle Data Pump (`expdp`/`impdp`) หรือ ZDM Logical Offline เรียบง่ายที่สุด รวดเร็ว และไม่ต้องลงทุนซอฟต์แวร์ CDC ซับซ้อน",
    wrongWhy: "GoldenGate Active-Active เกินความจำเป็นสำหรับระบบที่มี Maintenance window 6 ชม. และเพิ่มต้นทุนโดยไม่จำเป็น",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-008", domain: "6", objective: "6.1", type: "multi", difficulty: "scenario",
    question: "An enterprise is migrating an unencrypted on-premises Oracle 19c database into Oracle Database@Azure using Zero Downtime Migration (ZDM). Which two encryption behaviors apply? (Choose two)",
    options: [
      "ZDM integrates with target TDE keystore/Vault configuration so migrated tablespaces on the cloud target are encrypted by default",
      "Network transport during migration can use encrypted SSH/TLS/Data Guard channels over private connectivity",
      "ZDM permanently disables TDE across the entire target Exadata VM Cluster",
      "ZDM publishes TDE master encryption keys inside public Azure DNS TXT records",
      "Unencrypted source databases cannot ever be migrated to Oracle Database@Azure"
    ],
    answer: [0, 1],
    explanation: "เมื่อย้ายฐานข้อมูลที่ไม่เข้ารหัสขึ้นสู่ Oracle Database@Azure ด้วย ZDM ระบบจะ 1) ผนวกรวม TDE Keystore/Vault เพื่อเข้ารหัสข้อมูลบนปลายทางตามมาตรฐานบังคับของ Oracle Cloud และ 2) ส่งข้อมูลผ่านท่อเข้ารหัส SSH/TLS/Private link อย่างปลอดภัย",
    wrongWhy: "ห้ามปิด TDE บน Cloud, ไม่เปิดเผย Master key ใน DNS และต้นทางที่ไม่เข้ารหัสสามารถย้ายเข้า Cloud แบบเข้ารหัสได้เต็มที่",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-009", domain: "6", objective: "6.1", type: "single", difficulty: "scenario",
    question: "Before moving a 40 TB Linux x86-64 Oracle 19c RAC database from on-premises to Exadata Database Service@Google Cloud, an architect must decide between ZDM Physical Online and Data Pump Offline. The business allows only a 5-minute cutover outage. Which should they pick?",
    options: [
      "ZDM Physical Online (via RMAN + Data Guard over FastConnect/Cloud Interconnect) followed by a brief Data Guard switchover",
      "Data Pump Offline export over a 10 Mbps residential DSL line during the 5-minute window",
      "Re-creating 40 TB manually via SQL INSERT statements",
      "Shutting down the database for 3 days during business hours"
    ],
    answer: [0],
    explanation: "ด้วยขนาด 40 TB และเงื่อนไขหยุดระบบได้ไม่เกิน 5 นาที Data Pump Offline ย้ายไม่ทันแน่นอน แต่ต้นทางเป็น Linux x86-64 19c ที่ตรงกับ Exadata@GCP จึงใช้ ZDM Physical Online (RMAN + Data Guard sync ล่วงหน้า) แล้วทำ Switchover ภายในไม่กี่นาทีได้ลงตัว",
    wrongWhy: "Data Pump Offline ย้าย 40 TB ภายใน 5 นาทีไม่ได้ · 10 Mbps DSL ช้าเกินไป · การปิดระบบ 3 วันผิดเงื่อนไข 5 นาที",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-010", domain: "6", objective: "6.1", type: "single", difficulty: "recall",
    question: "Which tool executes RMAN backup/restore and Data Guard orchestration from a dedicated migration host to automate fleet-scale Oracle migrations?",
    options: [
      "Oracle Zero Downtime Migration (ZDM)",
      "Azure Cost Calculator",
      "AWS Route 53 Traffic Flow",
      "Google Cloud Run YAML parser"
    ],
    answer: [0],
    explanation: "Oracle Zero Downtime Migration (ZDM) ติดตั้งบน ZDM Service Host และใช้ RMAN, Data Guard, Data Pump และ GoldenGate อัตโนมัติเพื่อบริหารการย้ายฐานข้อมูลระดับองค์กร (รวมถึง Fleet migration)",
    wrongWhy: "ตัวเลือกอื่นไม่ใช่อุปกรณ์ Migration ของ Oracle Database",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-011", domain: "6", objective: "6.1", type: "single", difficulty: "scenario",
    question: "A healthcare IT team plans to migrate 25 legacy Oracle databases into Oracle Autonomous AI Database@Google Cloud next quarter. Why should they run CPAT (Cloud Premigration Advisor Tool) during planning?",
    options: [
      "To surface blockers early—such as unsupported features, invalid objects, timezone/charset mismatches, or wallet issues—before committing to a production cutover window",
      "To convert Oracle tables automatically into PowerPoint slides",
      "To bypass IAM authentication during Data Pump import",
      "To delete old on-premises backups prior to migrating"
    ],
    answer: [0],
    explanation: "การรัน CPAT ล่วงหน้าช่วยตรวจพบข้อติดขัด เช่น Incompatible parameters, Invalid objects, Character set หรือความพร้อมของ Autonomous/Exadata ก่อนวัน Cutover จริง ช่วยลดโอกาส Migration ล้มเหลวหน้างาน",
    wrongWhy: "CPAT ไม่แปลงเป็น PowerPoint, ไม่ข้าม IAM และไม่ลบ Backup ต้นทาง",
    refLink: "https://docs.oracle.com/en/engineered-systems/zero-downtime-migration/index.html" },

  { id: "mc-d6-012", domain: "6", objective: "6.2", type: "single", difficulty: "understand",
    question: "In the 3-Party Multicloud Shared Responsibility Model (Oracle, Hyperscaler CSP, and Customer), what is the Hyperscaler CSP (Azure, AWS, or Google Cloud) primarily responsible for?",
    options: [
      "Physical data center security, power, cooling, CSP network fabric, and the CSP's cloud portal/IAM infrastructure hosting the colocated environment",
      "Writing custom SQL indexes and purging stale application rows inside customer PDBs",
      "Managing customer database user passwords and application role permissions",
      "Patching internal Oracle RDBMS binaries inside Exadata CDBs"
    ],
    answer: [0],
    explanation: "ในโมเดลความรับผิดชอบร่วม 3 ฝ่าย: Hyperscaler CSP ดูแลศูนย์ข้อมูลกายภาพ ไฟฟ้า ระบบทำความเย็น โครงข่าย Fabric และแพลตฟอร์ม Portal/IAM ของตนเอง · Oracle ดูแลฮาร์ดแวร์ Exadata, Hypervisor และซอฟต์แวร์ระบบฐานข้อมูล · Customer ดูแลข้อมูล Schema สิทธิ์ผู้ใช้ กฎ Firewall/NSG และนโยบาย Key/Data security",
    wrongWhy: "CSP ไม่มายุ่งกับ SQL Index/ข้อมูลภายใน PDB ของลูกค้า และไม่ได้แพตช์ Oracle RDBMS binaries เอง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d6-013", domain: "6", objective: "6.2", type: "multi", difficulty: "understand",
    question: "Under the 3-Party Multicloud Shared Responsibility Model, which three security responsibilities belong to the CUSTOMER? (Choose three)",
    options: [
      "Configuring VNet/VPC Network Security Groups (NSGs / Security Groups) and private network isolation rules",
      "Managing database users, roles, least-privilege IAM policies, and data classification/masking (e.g., via Oracle Data Safe)",
      "Selecting encryption key strategy (Oracle-managed vs Customer-Managed Keys in OCI Vault / Azure Key Vault / AWS KMS / GCP KMS) and rotating CMKs",
      "Replacing physical power supply units inside the hyperscaler's data center cages",
      "Operating Exadata storage cell firmware hypervisors"
    ],
    answer: [0, 1, 2],
    explanation: "ลูกค้ายังคงรับผิดชอบด้าน Security *in* the Cloud เสมอ ได้แก่ 1) กฎไฟร์วอลล์เครือข่าย (NSG/Security Group), 2) ผู้ใช้ สิทธิ์ DB/IAM การจำแนกและ Mask ข้อมูล (Data Safe) และ 3) การเลือก/หมุนเวียนกุญแจเข้ารหัส CMK",
    wrongWhy: "การเปลี่ยน Power Supply ใน DC เป็นหน้าที่ของ CSP/Oracle และ Exadata Storage Cell firmware เป็นหน้าที่ของ Oracle",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d6-014", domain: "6", objective: "6.2", type: "single", difficulty: "recall",
    question: "Which encryption technology protects Oracle AI Database data at rest by default across OCI and Oracle Database@CSP deployments?",
    options: [
      "Transparent Data Encryption (TDE)",
      "ROT13 substitution cipher",
      "Unencrypted cleartext NTFS compression",
      "Base64 encoding in DNS records"
    ],
    answer: [0],
    explanation: "ฐานข้อมูล Oracle บนคลาวด์และ Multicloud บังคับเปิดใช้ Transparent Data Encryption (TDE) สำหรับเข้ารหัสข้อมูลบนดิสก์และ Backup ที่ Rest เสมอ เพื่อความปลอดภัยระดับบล็อกข้อมูลโดยโปร่งใสต่อแอปพลิเคชัน",
    wrongWhy: "ROT13 และ Base64 ไม่ใช่มาตรฐานการเข้ารหัสข้อมูลระดับองค์กร",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d6-015", domain: "6", objective: "6.2", type: "multi", difficulty: "recall",
    question: "Which four key management services can store Customer-Managed Keys (CMKs) for TDE master encryption keys across Oracle Multicloud environments? (Choose four)",
    options: [
      "OCI Vault",
      "Azure Key Vault",
      "AWS Key Management Service (AWS KMS)",
      "Google Cloud KMS",
      "Plain-text GitHub Gist"
    ],
    answer: [0, 1, 2, 3],
    explanation: "Oracle Multicloud รองรับการจัดการ TDE Master Encryption Key แบบ Customer-Managed Keys (CMK) ผ่าน KMS ประจำแต่ละคลาวด์ตามบริบทการ Deploy ได้แก่ OCI Vault, Azure Key Vault, AWS KMS และ Google Cloud KMS",
    wrongWhy: "ห้ามเก็บ Master Encryption Key ใน GitHub Gist หรือไฟล์ Plain-text เด็ดขาด",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d6-016", domain: "6", objective: "6.2", type: "single", difficulty: "scenario",
    question: "A European bank deploying Oracle Database@Azure has a strict internal policy that all TDE Master Encryption Keys must remain in the bank's existing Azure Key Vault HSMs so security officers can revoke access directly from Azure. What should the architect configure?",
    options: [
      "Configure Customer-Managed Keys (CMK) integrated with Azure Key Vault using Managed Identity / RBAC authorization for the Oracle database resource",
      "Store the TDE master key inside an unencrypted database comment field",
      "Disable TDE encryption across all tablespaces",
      "Share one static password across every DBA's sticky note"
    ],
    answer: [0],
    explanation: "Oracle Database@Azure รองรับการผูก TDE Master Encryption Key เข้ากับ Azure Key Vault (CMK) เพื่อให้ทีม Security ของธนาคารควบคุม Key Lifecycle, Audit และการเพิกถอนสิทธิ์ (Revoke) ได้จาก Azure Key Vault โดยตรง",
    wrongWhy: "ไม่สามารถปิด TDE บน Oracle Cloud ได้ และห้ามเก็บ Key ใน Comment หรือ Sticky note",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/database-at-azure/overview.htm" },

  { id: "mc-d6-017", domain: "6", objective: "6.2", type: "single", difficulty: "recall",
    question: "Which Oracle unified database security control center helps multicloud teams assess configuration risks, audit user privileges, discover sensitive PII data, and mask non-production clones?",
    options: [
      "Oracle Data Safe",
      "Oracle VirtualBox Guest Additions",
      "Azure Static IP Prefix",
      "AWS Elastic Beanstalk CLI"
    ],
    answer: [0],
    explanation: "Oracle Data Safe เป็นศูนย์ควบคุมความปลอดภัยฐานข้อมูลครบวงจร มี 5 ความสามารถหลัก: Security Assessment, User Assessment, Data Discovery, Data Masking (ก่อนทำ Dev/Test) และ Activity Auditing",
    wrongWhy: "VirtualBox, Static IP และ Elastic Beanstalk ไม่ใช่บริการรักษาความปลอดภัยฐานข้อมูลของ Oracle",
    refLink: "https://docs.oracle.com/en-us/iaas/data-safe/index.html" },

  { id: "mc-d6-018", domain: "6", objective: "6.2", type: "single", difficulty: "scenario",
    question: "Before cloning a production HR database for UAT developers in Oracle Database@AWS, compliance requires scrambling national IDs, salaries, and email addresses so real employee PII never appears in UAT. Which Oracle service automates this discovery and masking?",
    options: [
      "Oracle Data Safe (Sensitive Data Discovery + Data Masking)",
      "AWS Route 53 DNS Health Checks",
      "Exadata Smart Scan compression",
      "Disabling TDE before cloning"
    ],
    answer: [0],
    explanation: "Oracle Data Safe มีฟีเจอร์ Data Discovery เพื่อค้นหาคอลัมน์ข้อมูลส่วนบุคคล (PII) อัตโนมัติ และ Data Masking เพื่อแทนที่ข้อมูลจริงด้วยค่าจำลองที่สมจริงและสอดคล้องทางสถิติก่อนส่งมอบให้ทีม UAT/Dev",
    wrongWhy: "Route 53, Smart Scan และ TDE ไม่ได้ทำหน้าที่ Mask ข้อมูล PII ภายในคอลัมน์ของแอปพลิเคชัน",
    refLink: "https://docs.oracle.com/en-us/iaas/data-safe/index.html" },

  { id: "mc-d6-019", domain: "6", objective: "6.2", type: "single", difficulty: "understand",
    question: "What happens immediately to a database if a security administrator revokes or disables the Customer-Managed Key (CMK) in Azure Key Vault, AWS KMS, or OCI Vault?",
    options: [
      "Data-at-rest and new key decryptions become inaccessible once cached keys expire or the database restarts, providing cryptographic kill-switch control to the customer",
      "Oracle automatically switches the database to public unencrypted storage without notifying anyone",
      "The hyperscaler generates a random anonymous key and emails it to the public",
      "Nothing happens; CMKs are purely decorative labels"
    ],
    answer: [0],
    explanation: "การควบคุม CMK มอบอำนาจการเข้าถึงทางคริปโตให้ลูกค้า: เมื่อลูกค้าปิดหรือเพิกถอนสิทธิ์ CMK ใน KMS/Vault ของตน ระบบฐานข้อมูลจะไม่สามารถอ่านกุญแจถอดรหัสได้เมื่อรีสตาร์ตหรือหมดเวลา Cache ช่วยให้มี Kill-switch ตามข้อกำหนดองค์กร",
    wrongWhy: "Oracle ไม่สามารถเปลี่ยนไปเก็บแบบไม่เข้ารหัสได้ และ CMK มีผลจริงเชิงคริปโต ไม่ใช่แค่ป้ายชื่อ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d6-020", domain: "6", objective: "6.2", type: "single", difficulty: "understand",
    question: "How is Network Isolation enforced for Oracle AI Database@CSP deployments?",
    options: [
      "Databases deploy strictly with private endpoints/IPs inside delegated VNet subnets or isolated ODB Networks—with zero public internet IPs—guarded by NSGs/Security Groups and private DNS",
      "Every database receives an automatic public IPv4 address reachable from any IP on Earth",
      "Network isolation relies solely on renaming the PDB to `secret_db`",
      "Databases communicate only over unencrypted Telnet port 23"
    ],
    answer: [0],
    explanation: "Network Isolation ใน Oracle Multicloud ใช้ Private Endpoints / Delegated Subnets / ODB Networks โดยไม่มี Public IP บน Database Node พร้อมกำหนด NSG/Security Group อนุญาตเฉพาะ App Subnet ที่ได้รับสิทธิ์และใช้ Private DNS",
    wrongWhy: "ไม่แจก Public IP ให้อัตโนมัติ ไม่ใช้ Security-by-obscurity (การตั้งชื่อ) และไม่ใช้ Telnet",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" },

  { id: "mc-d6-021", domain: "6", objective: "6.2", type: "single", difficulty: "scenario",
    question: "An organization must maintain strict separation of duties between DBAs and Security Auditors across Oracle Database@Google Cloud: DBAs must NOT be able to alter or delete database audit trails. Which control meets this requirement?",
    options: [
      "Stream database audit records externally to Oracle Data Safe / OCI Audit / Google Cloud Logging where DBAs lack delete permissions on the centralized audit repository",
      "Store audit logs solely inside a table owned by the DBA `SYS` user with full DELETE access",
      "Turn off Unified Auditing inside the database",
      "Allow every DBA to disable Cloud Logging sinks whenever running maintenance"
    ],
    answer: [0],
    explanation: "การส่ง Audit Trails ออกไปเก็บยังระบบรวมศูนย์ภายนอก (Oracle Data Safe Activity Auditing, OCI Audit Logs หรือ Google Cloud Logging) ที่จำกัดสิทธิ์ IAM แยกไม่ให้ DBA แก้ไขหรือลบได้ จะรับประกันความถูกต้องของหลักฐานตรวจสอบ (Tamper-evident Separation of Duties)",
    wrongWhy: "หากเก็บเฉพาะในตารางที่ DBA ลบได้หรือปิด Auditing จะไม่ผ่านมาตรฐาน Compliance",
    refLink: "https://docs.oracle.com/en-us/iaas/data-safe/index.html" },

  { id: "mc-d6-022", domain: "6", objective: "6.2", type: "single", difficulty: "understand",
    question: "In the 3-Party Multicloud Shared Responsibility Model, who is responsible for patching the Oracle Database software, Exadata Storage Server firmware, and hypervisor OS?",
    options: [
      "Oracle (with customers scheduling or approving maintenance windows where applicable on Dedicated/VM Cluster deployments)",
      "The customer's front-end React web developers",
      "Only the hyperscaler's physical building security guards",
      "Nobody; firmware and database software are never patched in multicloud"
    ],
    answer: [0],
    explanation: "Oracle รับผิดชอบการสร้าง ดูแล และอัปเดตแพตช์ทั้งระดับ Hypervisor, Exadata Storage Server firmware และซอฟต์แวร์ Oracle Database (โดยบน Autonomous แพตช์ให้อัตโนมัติเต็มรูปแบบ ส่วน Exadata Dedicated/Base DB ลูกค้าเป็นผู้กำหนดหน้าต่าง Maintenance และสั่ง/กำหนดตาราง Patch ได้อย่างควบคุม)",
    wrongWhy: "นักพัฒนาเว็บและ รปภ. อาคารไม่ได้ดูแล Firmware/RDBMS และระบบคลาวด์มีการแพตช์ความปลอดภัยสม่ำเสมอ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/multicloud/home.htm" }
];
