/* OCI Architect Associate 1Z0-1072-26 — Quiz bank (150 ข้อ เขียนขึ้นใหม่ทั้งหมดเพื่อการเรียนรู้ ไม่ใช่ข้อสอบจริง)
   โครงสร้าง: {id, domain, objective, type, difficulty, question, options, answer, explanation, wrongWhy, refLink}
   สัดส่วน: D1=23, D2=45, D3=30, D4=30, D5=22 (รวม 150 ข้อ; single=120, multi=30) */
window.QUIZ_DATA = [

  /* ================= DOMAIN 1 — IAM & Governance (23) ================= */

  { id: "arch-d1-001", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "An enterprise structures OCI compartments 6 levels deep: Root -> Division -> BU -> App -> Env -> Microservice. A security architect tries to create a 7th nested compartment under Microservice. What happens?",
    options: [
      "OCI rejects the request because compartments support a maximum nesting depth of 6 levels below the root compartment",
      "OCI allows up to 10 levels only if the tenancy uses Paid Identity Domains",
      "OCI automatically flattens the 7th level into the parent Env compartment",
      "OCI allows unlimited compartment depth, but policies stop inheriting after level 6"
    ],
    answer: [0],
    explanation: "OCI กำหนดขีดจำกัดความลึกของ Compartment ซ้อนกันได้สูงสุด 6 ระดับใต้ Root Compartment (Tenancy) เสมอ เพื่อควบคุมการคำนวณ Policy Inheritance และโครงสร้าง Governance",
    wrongWhy: "ไม่มีการขยายเป็น 10 ระดับใน Paid Identity Domain · ไม่มีการ flatten อัตโนมัติ · ไม่ได้อนุญาตไม่จำกัดชั้นแล้วหยุดสืบทอดสิทธิ์",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/managingcompartments.htm" },

  { id: "arch-d1-002", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "A company moves a production VCN (containing subnets, route tables, and security lists) from Compartment-Staging to Compartment-Prod. Which statement accurately describes the post-move behavior?",
    options: [
      "Policies attached to Compartment-Prod now govern the VCN, and existing OCIDs remain unchanged while policies referencing Compartment-Staging no longer apply",
      "All VNICs in the VCN receive new private IPs and new OCIDs during the move",
      "Subnets stay in Compartment-Staging unless each subnet is moved individually before the VCN",
      "The VCN cannot be moved while compute instances are attached to its subnets"
    ],
    answer: [0],
    explanation: "เมื่อย้ายทรัพยากรข้าม Compartment OCID ของทรัพยากรจะคงเดิม แต่สิทธิ์การเข้าถึงจะเปลี่ยนไปตาม Policy ที่ผูกอยู่กับ Compartment ปลายทาง (Compartment-Prod) ทันทีโดยไม่กระทบ Data Plane",
    wrongWhy: "OCID และ Private IP ไม่เปลี่ยนแปลง · Subnets และ Child resources สามารถย้ายได้โดยไม่ต้องลบ Instance · สามารถย้าย VCN ขณะมี Workload รันอยู่ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/managingcompartments.htm" },

  { id: "arch-d1-003", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "A FinOps team mandates that every newly provisioned Compute instance or Block Volume in the 'Prod' compartment automatically receives a 'CostCenter=Ops' tag, and users must not be able to create resources without a valid 'Environment' tag from a predefined list. Which combination achieves this?",
    options: [
      "Configure a Tag Default on the Prod compartment for CostCenter=Ops and use a Defined Tag with predefined values enforced via IAM/Tagging constraints",
      "Create Free-form Tags with a bash script running in Cloud Shell every hour",
      "Enable Budgets with Alert Rules that reject untagged resource API calls",
      "Assign Compartments Quotas to block any resource lacking CostCenter tags"
    ],
    answer: [0],
    explanation: "Tag Defaults บน Compartment จะเติม Defined Tag อัตโนมัติตอนสร้างทรัพยากรใหม่ทุกครั้ง และ Defined Tag Namespace สามารถกำหนดชุดค่า (List of Values) เพื่อบังคับความถูกต้องของค่า Tag ได้",
    wrongWhy: "Free-form Tags ไม่รองรับ Tag Defaults หรือ List of Values · Budgets ใช้แจ้งเตือน/ติดตามค่าใช้จ่าย ไม่ได้บล็อก API สร้างทรัพยากร · Quotas จำกัดจำนวนทรัพยากร ไม่ได้ตรวจ Tag",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Tagging/Tasks/managingtagdefaults.htm" },

  { id: "arch-d1-004", domain: "1", objective: "1.1", type: "multi", difficulty: "understand",
    question: "Which two statements accurately distinguish Compartment Quotas from Service Limits in OCI? (Choose two)",
    options: [
      "Service Limits are set by Oracle per region/AD at the tenancy level, while Compartment Quotas are defined by tenancy administrators per compartment",
      "Compartment Quotas can restrict specific shapes or resource families inside a compartment using set/unset/zero statements",
      "Service Limits automatically create Billing Budgets when usage exceeds 80%",
      "Compartment Quotas override Oracle Service Limits to allow exceeding tenancy capacity without a support request",
      "Service Limits are enforced only in the Home Region"
    ],
    answer: [0, 1],
    explanation: "Service Limits คือเพดานที่ Oracle กำหนดต่อ Tenancy/Region ส่วน Compartment Quotas ให้ผู้ดูแลระบบเขียนนโยบาย (set, unset, zero) เพื่อจำกัดการใช้ทรัพยากรในแต่ละ Compartment ไม่ให้เกินงบหรือแย่งโควตา",
    wrongWhy: "Service Limits ไม่สร้าง Budget อัตโนมัติ · Compartment Quotas ไม่มีทางเกิน Service Limits ของ Tenancy ได้ · Service Limits บังคับใช้ทุก Region ที่เปิดใช้งาน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/resourcequotas.htm" },

  { id: "arch-d1-005", domain: "1", objective: "1.1", type: "single", difficulty: "recall",
    question: "Which OCI Identity Domain type is included by default at no additional charge and provides core IAM features such as MFA, SSO for up to a limited number of apps, and user lifecycle management?",
    options: [
      "Free Identity Domain",
      "Oracle Apps Premium Identity Domain",
      "External User Identity Domain",
      "Enterprise Federation Only Domain"
    ],
    answer: [0],
    explanation: "Free Identity Domain เป็นประเภทมาตรฐานที่แถมมากับทุก OCI Tenancy โดยไม่มีค่าใช้จ่าย รองรับ MFA, SAML/OIDC Federation และ Basic SSO",
    wrongWhy: "Oracle Apps Premium และ External User เป็น Tier ที่มีเงื่อนไข/ค่าใช้จ่ายเฉพาะสำหรับแอป Oracle หรือ B2C External Users · Enterprise Federation Only ไม่มีชื่อ Tier นี้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/domains/to-overview.htm" },

  { id: "arch-d1-006", domain: "1", objective: "1.1", type: "single", difficulty: "scenario",
    question: "An organization creates a Compartment Quota policy 'zero compute-core quotas in compartment Sandbox' and 'set compute-core quota standard-e4-core-count to 8 in compartment Dev'. What is the effective quota in Sandbox and Dev?",
    options: [
      "Sandbox cannot provision any compute cores; Dev is capped at 8 E4 OCPUs",
      "Sandbox inherits Dev's 8 OCPUs if they share the same parent",
      "Both Sandbox and Dev are limited to 8 OCPUs total",
      "The zero statement is invalid syntax because minimum quota is 1"
    ],
    answer: [0],
    explanation: "คำสั่ง 'zero' ปิดการใช้ทรัพยากรในตระกูลนั้นใน Compartment เป้าหมายทั้งหมด (0 หน่วย) ส่วน 'set' กำหนดเพดานสูงสุดตามจำนวนที่ระบุใน Compartment นั้น",
    wrongWhy: "Quota ระหว่าง Compartment ที่อยู่ระดับเดียวกันไม่สืบทอดหากัน · ไม่ได้รวมโควตาข้าม Compartment · คำสั่ง zero เป็น syntax มาตรฐานของ OCI Quota",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/resourcequotas.htm" },

  { id: "arch-d1-007", domain: "1", objective: "1.1", type: "single", difficulty: "understand",
    question: "Which statement is true regarding Cost-Tracking Tags and Budgets in OCI?",
    options: [
      "A Defined Tag must be marked as cost-tracking (up to 10 active keys per tenancy) to appear as a filter/dimension in Cost Analysis and Budgets",
      "All Free-form Tags automatically act as Cost-Tracking Tags in Usage Reports",
      "Budgets automatically terminate running compute instances when actual spend reaches 100% of the budget threshold",
      "Budgets can only scope to the Root compartment and cannot target specific Defined Tags"
    ],
    answer: [0],
    explanation: "Defined Tags ที่เปิดใช้งาน 'Cost-tracking' เท่านั้นจึงจะถูกส่งเข้าสู่ระบบ Cost Analysis, Usage Reports และ Budgets สำหรับแยกต้นทุนตามมิติธุรกิจ (จำกัดจำนวน active cost-tracking tag keys ต่อ Tenancy)",
    wrongWhy: "Free-form Tags ไม่รองรับการติดตามต้นทุนแบบ Cost-Tracking · Budgets ส่งการแจ้งเตือน (Alert) ผ่าน Email/Notifications ไม่ได้สั่งลบหรือปิด Instance โดยตรง · Budgets รองรับ Target ทั้ง Compartment และ Cost-tracking Tag",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm" },

  { id: "arch-d1-008", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "How does OCI IAM evaluate multiple policy statements that apply to the same user and resource?",
    options: [
      "Default deny; permissions are the union of all matching Allow statements, and explicit Deny statements do not exist in OCI IAM policies",
      "Last policy written wins, similar to firewall ACL top-down evaluation",
      "An explicit Deny statement in a child compartment overrides an Allow statement in the Root compartment",
      "Only policies attached directly to the leaf compartment are evaluated; parent policies are ignored"
    ],
    answer: [0],
    explanation: "โมเดล IAM ของ OCI เป็น Least Privilege แบบ Default Deny และรวมสิทธิ์ด้วย Union ของ Allow Statements ทั้งหมดที่ตรงเงื่อนไข ไม่มีคำสั่ง Deny ใน Policy Syntax (หากต้องการห้ามใช้ Verb ต่ำลงหรือแยก Compartment/Where clause)",
    wrongWhy: "OCI ไม่ใช้ลำดับก่อน-หลังแบบ Firewall · ไม่มีคำสั่ง Deny ใน IAM Policy · Policy ใน Parent Compartment สืบทอดลงมาที่ Child เสมอ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policies.htm" },

  { id: "arch-d1-009", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "A policy states: 'Allow group StorageAdmins to manage volumes in compartment AppProd where target.volume.sizeInGBs <= 500'. What else must be granted if StorageAdmins also need to attach those Block Volumes to Compute instances?",
    options: [
      "Permissions to use instance-family (or inspect/use instances and volume-attachments) in the compartment where the compute instances reside",
      "Nothing else; 'manage volumes' automatically grants permission to attach volumes to any instance in the tenancy",
      "Only 'inspect compartments' in the Root compartment",
      "Assign the user to the NetworkAdmins group as well"
    ],
    answer: [0],
    explanation: "การ Attach Block Volume เข้ากับ Compute Instance เป็นการกระทำที่เกี่ยวข้องกับทั้ง Volume และ Instance (resource types: volume-attachments, instances, volumes) จึงต้องมีสิทธิ์ 'use instance-family' หรือ 'use instances' ร่วมด้วย",
    wrongWhy: "manage volumes ครอบคลุมแค่ตัว Volume แต่ไม่สามารถแก้/เชื่อม Attachment บน Instance ได้ · inspect compartments ไม่ให้สิทธิ์แก้ไข Instance · ไม่จำเป็นต้องเป็น NetworkAdmins ยกเว้นเชื่อม iSCSI/VNIC พิเศษที่ระบุต่างหาก",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Reference/corepolicyreference.htm" },

  { id: "arch-d1-010", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "A security architect wants to grant a group 'NetOps' permission to manage all networking resources in compartment 'NetworkHub', EXCEPT they must NOT be able to delete any Security Lists or Route Tables. Which policy pattern accomplishes this?",
    options: [
      "Allow group NetOps to manage virtual-network-family in compartment NetworkHub where all {request.permission != 'SECURITY_LIST_DELETE', request.permission != 'ROUTE_TABLE_DELETE'}",
      "Allow group NetOps to manage virtual-network-family in compartment NetworkHub; Deny group NetOps to delete security-lists, route-tables in compartment NetworkHub",
      "Allow group NetOps to use virtual-network-family in compartment NetworkHub",
      "Allow group NetOps to read virtual-network-family in compartment NetworkHub where request.operation = 'CREATE'"
    ],
    answer: [0],
    explanation: "เนื่องจาก OCI ไม่มีคำสั่ง Deny วิธีที่ถูกต้องตามหลัก Architect คือใช้ Allow ระดับ Family ร่วมกับเงื่อนไข `where all {request.permission != '...', ...}` เพื่อยกเว้น API permission เฉพาะสำหรับการลบ",
    wrongWhy: "ไม่มี keyword Deny ใน OCI IAM Policy · Verb 'use' ไม่สามารถสร้าง/แก้ไข Subnets หรือ Security List ใหม่ได้ · Verb 'read' เป็น Read-only แม้ใส่ where ก็เขียน/สร้างไม่ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policygettingstarted.htm" },

  { id: "arch-d1-011", domain: "1", objective: "1.2", type: "single", difficulty: "understand",
    question: "Which IAM verb progression correctly orders OCI permissions from least to most privileged?",
    options: [
      "inspect -> read -> use -> manage",
      "read -> inspect -> use -> manage",
      "inspect -> use -> read -> manage",
      "view -> read -> modify -> admin"
    ],
    answer: [0],
    explanation: "ลำดับ Verb ใน OCI IAM จากน้อยไปมากคือ inspect (ดู metadata/list) -> read (+ดูเนื้อหา/config เต็ม) -> use (+ใช้งาน/update บางส่วนแต่สร้าง/ลบไม่ได้) -> manage (ทำได้ทุกอย่างรวมสร้างและลบ)",
    wrongWhy: "read มีสิทธิ์มากกว่า inspect · use มีสิทธิ์มากกว่า read · view/modify/admin ไม่ใช่ Verb ของ OCI IAM",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policygettingstarted.htm" },

  { id: "arch-d1-012", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "An architect implements Tag-Based Access Control (TBAC) so any group tagged with 'Access.Project=Alpha' can manage instances tagged with 'Access.Project=Alpha' inside Compartment 'SharedApps'. Which condition should be used in the policy?",
    options: [
      "where target.resource.tag.Access.Project = request.principal.group.tag.Access.Project",
      "where target.compartment.name = 'SharedApps' and request.user.freeformTag = 'Alpha'",
      "where target.instance.tag = 'Alpha'",
      "Allow tag Access.Project=Alpha to manage all-resources in tenancy"
    ],
    answer: [0],
    explanation: "TBAC ใน OCI IAM เปรียบเทียบ Defined Tag ของ Principal/Group (`request.principal.group.tag.<ns>.<key>`) กับ Defined Tag บนทรัพยากรปลายทาง (`target.resource.tag.<ns>.<key>`) เพื่อลดจำนวน Policy ที่ต้องเขียนแยกทีละกลุ่ม",
    wrongWhy: "Free-form tags ใช้ใน TBAC policy conditions ไม่ได้ · Syntax ของ Target/Tag ต้องระบุ Namespace และ Key ที่ถูกต้อง · Subject ของ Policy ต้องเป็น group, dynamic-group, any-user หรือ service ไม่ใช่ tag",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/tagbasedaccesscontrol.htm" },

  { id: "arch-d1-013", domain: "1", objective: "1.2", type: "multi", difficulty: "understand",
    question: "Which two statements are true about Cross-Tenancy IAM policies in OCI? (Choose two)",
    options: [
      "The Endorsing tenancy (source/consumer) must write an 'Endorse' policy naming the destination tenancy OCID",
      "The Admitting tenancy (resource owner) must write an 'Admit' policy naming the source tenancy OCID",
      "Both tenancies must define matching tenancy names and identical Compartment OCIDs",
      "A single 'Allow' statement in the Root compartment automatically grants access across linked tenancies without Admit/Endorse",
      "Cross-tenancy policies only work for Object Storage buckets and never for VCN peering"
    ],
    answer: [0, 1],
    explanation: "การให้สิทธิ์ข้าม Tenancy ต้องทำ Two-way handshake: ฝั่งต้นทางเขียน 'Define tenancy ...' + 'Endorse group ... to ... in tenancy ...' และฝั่งเจ้าของทรัพยากรเขียน 'Define tenancy ...' + 'Admit group ... of tenancy ... to ... in compartment ...'",
    wrongWhy: "OCID ของ Compartment ข้าม Tenancy ไม่มีทางเหมือนกัน · Allow ปกติทำงานใน Tenancy เดียว · Cross-tenancy Admit/Endorse ใช้ได้กับทั้ง VCN Peering (DRG/LPG/RPC), Block Volume, Object Storage ฯลฯ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policygettingstarted.htm#CrossTenancy" },

  { id: "arch-d1-014", domain: "1", objective: "1.2", type: "single", difficulty: "recall",
    question: "Where must a policy be attached if it grants permissions on tenancy-wide resources such as Users, Groups, or Tag Namespaces?",
    options: [
      "The Root compartment (in tenancy)",
      "Any child compartment owned by the Security team",
      "The Identity Domain's local compartment",
      "Inside the Cloud Guard target configuration"
    ],
    answer: [0],
    explanation: "ทรัพยากรระดับ Tenancy เช่น Users, Groups, Policies ระดับ Tenancy, Tag Namespaces และ Compartments ระดับบน ต้องอ้างอิงขอบเขต 'in tenancy' ซึ่งต้องผูก Policy ที่ Root Compartment",
    wrongWhy: "Child compartment ไม่มีสิทธิ์ควบคุมทรัพยากรระดับ Tenancy · ไม่มี local compartment สำหรับ Identity Domain เพื่อแทนที่ Root policy · Cloud Guard ไม่ได้เก็บ IAM Policy",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Concepts/policies.htm" },

  { id: "arch-d1-015", domain: "1", objective: "1.2", type: "single", difficulty: "scenario",
    question: "You want to allow OCI Block Storage service to use a Customer-Managed Key (CMK) stored in OCI Vault inside Compartment 'Security' to encrypt volumes in Compartment 'AppProd'. Which policy statement is required?",
    options: [
      "Allow service blockstorage to use keys in compartment Security",
      "Allow any-user to manage vaults in compartment Security",
      "Allow group BlockAdmins to read secret-family in tenancy",
      "Allow dynamic-group AllInstances to use key-delegates in compartment AppProd"
    ],
    answer: [0],
    explanation: "บริการของ OCI (Service Principal เช่น `blockstorage`, `objectstorage`, `oke`) ต้องได้รับสิทธิ์ `use keys` บน Compartment ที่เก็บ Vault/Key เพื่อเข้ารหัสและถอดรหัส Volume แทนผู้ใช้งาน",
    wrongWhy: "ห้ามให้ any-user จัดการ Vault · secret-family ใช้กับ Vault Secrets ไม่ใช่ Master Encryption Keys · Volume encryption ดำเนินการโดย Service Principal `blockstorage` ไม่ใช่ Dynamic Group ของ Instance",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/KeyManagement/Concepts/keyoverview.htm" },

  { id: "arch-d1-016", domain: "1", objective: "1.3", type: "single", difficulty: "scenario",
    question: "An application running on OCI Compute instances needs to read objects from an Object Storage bucket without storing API keys or Auth Tokens on the filesystem. Which steps implement this securely?",
    options: [
      "Create a Dynamic Group matching the instances (e.g., by compartment ID or tag), write a policy allowing that Dynamic Group to read objects in the bucket's compartment, and configure the OCI SDK to use Instance Principals",
      "Create a service user account, generate a 2048-bit API signing key, and bake it into the Custom Image",
      "Attach a Service Gateway to the VCN, which automatically grants all instances read access to all buckets in the tenancy",
      "Use a Pre-Authenticated Request (PAR) embedded in the application environment variables with no expiration"
    ],
    answer: [0],
    explanation: "Instance Principals ใช้ Dynamic Group เพื่อระบุตัวตนของ Compute Instances (ผ่าน Matching Rule เช่น `instance.compartment.id` หรือ Tag) ร่วมกับ IAM Policy ทำให้โค้ดขอ Short-lived token จาก Instance Metadata Service โดยไม่ต้องเก็บ Key ถาวร",
    wrongWhy: "การฝัง API key ลงใน Custom Image เสี่ยง Key รั่วไหล · Service Gateway เป็นเส้นทาง Network เท่านั้น ไม่ได้ให้สิทธิ์ IAM · PAR ไม่มีวันหมดอายุขัดต่อ Security Best Practices",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/callingservicesfrominstances.htm" },

  { id: "arch-d1-017", domain: "1", objective: "1.3", type: "single", difficulty: "understand",
    question: "A Dynamic Group matching rule is written as: `ANY { ALL {instance.compartment.id = 'ocid1.compartment.oc1..aaa', tag.Env.Value = 'Prod'}, instance.id = 'ocid1.instance.oc1..bbb' }`. Which instances match?",
    options: [
      "Any instance in compartment '..aaa' that ALSO has tag Env=Prod, OR the specific instance '..bbb' regardless of its compartment or tag",
      "Only instances that satisfy all three conditions simultaneously",
      "Every instance in compartment '..aaa' even without the Prod tag",
      "Only instance '..bbb' if it is inside compartment '..aaa'"
    ],
    answer: [0],
    explanation: "โครงสร้าง `ANY { ALL {A, B}, C }` หมายถึง `(A AND B) OR C` ดังนั้น Instance ที่อยู่ใน Compartment `..aaa` และมี Tag `Env=Prod` จะเข้ากลุ่ม หรือ Instance `..bbb` ตัวเดียวก็จะเข้ากลุ่มด้วยเช่นกัน",
    wrongWhy: "ไม่ได้ใช้ AND ทั้งสามตัวเพราะตัวนอกสุดเป็น ANY · ตัวแรกและตัวที่สองถูกครอบด้วย ALL จึงต้องจริงคู่กัน · ตัวที่สามอยู่นอก ALL",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/managingdynamicgroups.htm" },

  { id: "arch-d1-018", domain: "1", objective: "1.3", type: "single", difficulty: "understand",
    question: "How does Resource Principal authentication differ from Instance Principal authentication in OCI?",
    options: [
      "Resource Principals let non-compute PaaS/serverless resources (such as OCI Functions or Data Flow runs) authenticate to OCI APIs using a Dynamic Group matching resource.type / resource.id, whereas Instance Principals are specifically for Compute instances",
      "Resource Principals require storing a PEM private key inside OCI Vault for every function call",
      "Instance Principals work only across regions, while Resource Principals work only inside the Home Region",
      "Resource Principals bypass IAM policy evaluation entirely"
    ],
    answer: [0],
    explanation: "Resource Principal ใช้กับบริการที่ไม่ได้รันบน Compute VM ที่คุณจัดการเอง เช่น OCI Functions (`resource.type = 'fnfunc'`), API Gateway หรือ Data Flow ส่วน Instance Principal ใช้เฉพาะ Compute Instances",
    wrongWhy: "Resource Principal ไม่ต้องเก็บ PEM key ใน Vault · ทั้งคู่ทำงานได้หลาย Region และต้องผ่านการตรวจสอบ IAM Policy ของ Dynamic Group เสมอ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Functions/Tasks/functionsaccessingociresources.htm" },

  { id: "arch-d1-019", domain: "1", objective: "1.3", type: "multi", difficulty: "understand",
    question: "When configuring OCI Vault Master Encryption Keys (MEKs), which two statements accurately compare HSM-protected keys vs Software-protected keys? (Choose two)",
    options: [
      "HSM keys are stored inside FIPS 140-2 Level 3 certified hardware security modules and cannot be exported from the HSM",
      "Software-protected keys are stored on servers, cost less, and can optionally be exported if created as exportable",
      "Software-protected keys cannot be rotated or used with Block Volume encryption",
      "HSM-protected keys automatically decrypt public Internet traffic at the Internet Gateway",
      "Both HSM and Software keys are deleted permanently without a grace period when deletion is scheduled"
    ],
    answer: [0, 1],
    explanation: "HSM Keys เก็บในฮาร์ดแวร์มาตรฐาน FIPS 140-2 Level 3 และไม่เคยออกจาก HSM ส่วน Software Keys เก็บในซอฟต์แวร์บนเซิร์ฟเวอร์ ค่าใช้จ่ายถูกกว่า และเลือก Export ได้หากกำหนดไว้ตอนสร้าง",
    wrongWhy: "Software keys หมุนเวียน (Rotate) และใช้เข้ารหัส Block/Object ได้ · IGW ไม่ถอดรหัสด้วย Vault MEK · การลบ Key ใน Vault มี Pending Deletion window (7–30 วัน)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/KeyManagement/Concepts/keyoverview.htm" },

  { id: "arch-d1-020", domain: "1", objective: "1.3", type: "single", difficulty: "scenario",
    question: "A security team wants OCI to automatically detect when an Object Storage bucket is made public and immediately remediate it back to private without human intervention. Which OCI service and components should they configure?",
    options: [
      "OCI Cloud Guard with a Target covering the compartment, a Configuration Detector Recipe for public buckets, and an enabled Responder Recipe to change bucket visibility to Private",
      "OCI Security Zones attached to the Root compartment with a read-only IAM policy",
      "OCI Bastion with a Port Forwarding session to the Object Storage endpoint",
      "OCI Budgets with an action rule calling the Object Storage API"
    ],
    answer: [0],
    explanation: "OCI Cloud Guard ทำหน้าที่ตรวจจับ (Detector Recipes) ปัญหา Misconfiguration/Threat บน Target (Compartment/Tenancy) และแก้ไขปัญหาอัตโนมัติผ่าน Responder Recipes เช่น สั่งปรับ Bucket Public ให้กลับเป็น Private",
    wrongWhy: "Security Zones ป้องกันตั้งแต่ก่อนสร้าง (Preventive) ใน Compartment นั้น ไม่ได้มาแก้ทรัพยากรที่มีอยู่เดิมในระบบทั่วไปแบบ Responder · Bastion ใช้ SSH/RDP/Tunnel · Budgets ไม่ได้แก้ Config Bucket",
    refLink: "https://docs.oracle.com/en-us/iaas/cloud-guard/using/overview.htm" },

  { id: "arch-d1-021", domain: "1", objective: "1.3", type: "single", difficulty: "understand",
    question: "What is the primary architectural difference between OCI Security Zones and OCI Cloud Guard?",
    options: [
      "Security Zones are preventive guardrails that block non-compliant operations at creation/update time, whereas Cloud Guard is detective and reactive (detects problems and optionally runs responders)",
      "Security Zones monitor network packets for DDoS, whereas Cloud Guard manages TLS certificates",
      "Cloud Guard only works in single-AD regions, while Security Zones require multi-AD regions",
      "Security Zones replace IAM policies so administrators no longer write Allow statements"
    ],
    answer: [0],
    explanation: "Security Zones ทำงานเชิงป้องกัน (Preventive) ปฏิเสธ API Call ที่ฝ่าฝืน Security Zone Recipe ตั้งแต่ก่อนสร้างทรัพยากร ส่วน Cloud Guard ทำงานเชิงตรวจจับและตอบสนอง (Detective/Reactive) หลังเกิดเหตุหรือ Misconfiguration",
    wrongWhy: "Security Zones ไม่ใช่ WAF/DDoS และ Cloud Guard ไม่ใช่ Certificate Manager · ทั้งสองบริการใช้ได้ทุก Commercial Region · Security Zones ทำงานร่วมกับ IAM ไม่ได้มาแทนที่ Allow policies",
    refLink: "https://docs.oracle.com/en-us/iaas/security-zone/using/security-zones.htm" },

  { id: "arch-d1-022", domain: "1", objective: "1.3", type: "single", difficulty: "scenario",
    question: "Engineers need to access a database running on a private subnet without deploying or patching jump-host VMs, and the database port (1521) must be tunneled over SSH with full audit logs and a 3-hour max session TTL. Which service meets all requirements?",
    options: [
      "OCI Bastion using an SSH Port Forwarding session",
      "OCI Internet Gateway with a public IP assigned temporarily to the database",
      "OCI Console Connection attached to the database subnet",
      "OCI NAT Gateway with inbound port 1521 opened in a Security List"
    ],
    answer: [0],
    explanation: "OCI Bastion เป็น Managed Service ไม่ต้องดูแล Jump Host เอง รองรับทั้ง Managed SSH, SSH Port Forwarding (ส่งผ่านพอร์ตเช่น 1521/3389) และ Dynamic Port Forwarding (SOCKS5) พร้อมกำหนด Max Session TTL (สูงสุด 3 ชม.) และ Audit Log ครบ",
    wrongWhy: "ห้ามเอา DB ออก Public IP · Console Connection เป็น Serial Console สำหรับ Compute VM กู้ชีพ ไม่ใช่ Port Forwarding เข้า DB · NAT Gateway ไม่รับ Inbound traffic จาก Internet",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Bastion/Concepts/bastionoverview.htm" },

  { id: "arch-d1-023", domain: "1", objective: "1.3", type: "single", difficulty: "understand",
    question: "When federating an external SAML 2.0 Identity Provider (such as Okta or Microsoft Entra ID) with an OCI Identity Domain, how do external users receive OCI permissions?",
    options: [
      "Map IdP groups (sent in SAML assertions) to OCI Identity Domain Groups, and write OCI IAM policies granting permissions to those OCI groups",
      "OCI automatically reads Active Directory OUs without any group mapping or IAM policies",
      "Each federated user must manually upload an API signing key before signing into the Console",
      "Federated users are automatically placed in the Administrators group by default"
    ],
    answer: [0],
    explanation: "ในการทำ Federation กลุ่มจาก IdP ภายนอกจะถูกจับคู่ (Group Mapping หรือ SCIM Sync) เข้ากับกลุ่มใน OCI Identity Domain จากนั้น OCI IAM Policy จะอ้างอิงชื่อกลุ่มใน OCI เพื่อกำหนดสิทธิ์แบบ Least Privilege",
    wrongWhy: "OCI ไม่อ่าน OU โดยตรงโดยไม่มี Mapping/SCIM · ไม่ต้องใช้ API signing key เพื่อ Login ผ่าน Browser Console · ผู้ใช้ที่ Federate เข้ามาไม่ได้สิทธิ์ Administrators อัตโนมัติ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/federating.htm" },

  /* ================= DOMAIN 2 — Networking (45) ================= */

  { id: "arch-d2-001", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "What are the minimum and maximum IPv4 CIDR block sizes supported when creating an OCI VCN?",
    options: [
      "/16 (largest, 65,536 IPs) to /30 (smallest, 4 IPs)",
      "/8 (largest) to /32 (smallest)",
      "/16 (largest) to /28 (smallest)",
      "/20 (largest) to /29 (smallest)"
    ],
    answer: [0],
    explanation: "OCI VCN รองรับขนาด IPv4 CIDR ตั้งแต่ /16 (ใหญ่สุด 65,536 IPs) จนถึง /30 (เล็กสุด 4 IPs) และสามารถเพิ่ม Secondary CIDR Blocks ได้ภายหลัง (สูงสุดตามขีดจำกัดต่อ VCN)",
    wrongWhy: "OCI ไม่รองรับ /8 หรือ /32 สำหรับ VCN · ขนาดเล็กสุดของ VCN และ Subnet คือ /30 (ไม่ใช่ /28 หรือ /29)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/overview.htm" },

  { id: "arch-d2-002", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "In every OCI subnet, how many IPv4 addresses are reserved by OCI and unavailable for workload assignment?",
    options: [
      "3 IP addresses: the network address, the default gateway address (first host IP), and the broadcast address",
      "5 IP addresses, matching AWS VPC subnet reservations",
      "2 IP addresses: only the network and broadcast addresses",
      "4 IP addresses: network, gateway, DNS, and broadcast"
    ],
    answer: [0],
    explanation: "OCI จองเพียง 3 IP ต่อ Subnet เสมอ คือ IP แรก (Network), IP ที่สอง (Default Gateway) และ IP สุดท้าย (Broadcast) ดังนั้น Subnet /30 มี 4 IP แต่ใช้ได้จริงเพียง 1 IP",
    wrongWhy: "AWS จอง 5 IP แต่ OCI จอง 3 IP · IP ที่สองถูกจองเป็น Default Gateway ด้วย จึงไม่ใช่แค่ 2 IP · DNS ใน OCI ใช้ IP 169.254.169.254 นอกช่วง Subnet CIDR จึงไม่กิน IP ใน Subnet",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/overview.htm#Address" },

  { id: "arch-d2-003", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "A VCN was created with CIDR 10.0.0.0/24 and all subnets are full. The network architect needs to expand capacity without recreating the VCN or interrupting running instances. Which action should they take?",
    options: [
      "Add a non-overlapping secondary IPv4 CIDR block (such as 10.0.1.0/24) to the existing VCN and create new subnets from it",
      "Modify the existing 10.0.0.0/24 CIDR in-place to 10.0.0.0/16 even though subnets already exist",
      "Create a second VCN with 10.0.0.0/24 and peer them via LPG",
      "Enable IPv6 on the subnet, which automatically expands IPv4 host capacity"
    ],
    answer: [0],
    explanation: "VCN สามารถเพิ่ม CIDR Block เสริม (Multiple/Secondary CIDR blocks) ได้โดยไม่กระทบ Workload เดิม ส่วนการแก้ไขขนาด CIDR เดิมในที่เดิมจะทำได้เฉพาะเมื่อไม่มี Subnet ซ้อนทับหรือขยายโดยไม่ชนข้อจำกัด",
    wrongWhy: "การขยาย CIDR เดิมทำไม่ได้หากชนหรือต้อง Recreate บางกรณี แต่เพิ่ม Secondary CIDR ทำได้ทันที · การ Peer 2 VCN ที่มี CIDR 10.0.0.0/24 ซ้ำกันทำไม่ได้ · IPv6 ไม่ได้เพิ่มจำนวน IPv4",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingVCNs.htm" },

  { id: "arch-d2-004", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "Why do OCI architects strongly prefer Regional Subnets over AD-specific Subnets for most production workloads?",
    options: [
      "A Regional Subnet spans all Availability Domains in the region, allowing instances and load balancers across ADs to share the same subnet CIDR, route table, and security lists",
      "Regional Subnets automatically replicate traffic across multiple OCI regions for DR",
      "AD-specific Subnets cannot connect to an Internet Gateway or NAT Gateway",
      "Regional Subnets do not reserve the 3 OCI internal IP addresses"
    ],
    answer: [0],
    explanation: "Regional Subnet ครอบคลุมทุก AD ใน Region นั้น ช่วยให้วาง VM หรือ Load Balancer กระจายข้าม AD ได้โดยใช้ CIDR, Route Table และ Security List ชุดเดียวกัน ลดความซับซ้อนของการแบ่ง IP ย่อยตาม AD",
    wrongWhy: "Regional Subnet อยู่ใน Region เดียว ไม่ได้ข้าม Region · AD-specific Subnet ต่อ IGW/NAT ได้ปกติ · ทั้ง Regional และ AD-specific จอง 3 IP เหมือนกัน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingVCNs.htm#Regional_Subnets" },

  { id: "arch-d2-005", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "A security team deploys a third-party Virtual Firewall Appliance (NVA) on an OCI Compute instance to inspect traffic routed between spoke subnets. Packets arrive at the NVA's VNIC destined for another subnet's IP, but the NVA drops or fails to forward them through OCI's network fabric. What setting must be enabled on the NVA's VNIC?",
    options: [
      "Skip source/destination check must be enabled on the VNIC",
      "Assign an Ephemeral Public IP to the VNIC",
      "Attach the VNIC to an AD-specific subnet instead of a regional subnet",
      "Enable Proxy ARP on the VCN's Internet Gateway"
    ],
    answer: [0],
    explanation: "โดยปกติ VNIC ของ OCI จะทำ Source/Destination check (รับส่งเฉพาะ Packet ที่ IP ตรงกับ VNIC นั้น) สำหรับ Firewall/Router Appliance ที่รับ Packet เพื่อ Forward ต่อ ต้องเปิด 'Skip source/destination check' บน VNIC",
    wrongWhy: "Public IP ไม่ได้แก้การ Forward packet ภายใน · ประเภท Subnet ไม่ใช่สาเหตุ · IGW ไม่มี Proxy ARP setting สำหรับเรื่องนี้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingVNICs.htm" },

  { id: "arch-d2-006", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "Two Linux VMs run an active/passive HA cluster in the same regional subnet using Pacemaker/Corosync. When the active node fails, the passive node must assume the cluster Virtual IP (VIP) within seconds via an OCI API call without changing DNS. How should the VIP be configured?",
    options: [
      "Create a Secondary Private IP on the active node's VNIC and reassign that Secondary Private IP to the passive node's VNIC during failover",
      "Assign a Reserved Public IP directly inside the OS loopback without OCI API registration",
      "Detach the Primary VNIC from the failed instance and attach it to the passive instance",
      "Use an Ephemeral Public IP which automatically fails over between instances in the same FD"
    ],
    answer: [0],
    explanation: "Secondary Private IP บน VNIC สามารถย้าย (Reassign) ไปยัง VNIC ของอีก Instance หนึ่งใน Subnet เดียวกันผ่าน OCI CLI/API ได้ทันที รองรับรูปแบบ Active/Passive VIP Failover",
    wrongWhy: "Primary VNIC ถอดออกจาก Instance ไม่ได้ · IP ที่ config แค่ใน OS แต่ไม่ลงทะเบียนกับ OCI VNIC จะไม่ได้รับ Traffic จาก Fabric · Ephemeral Public IP ไม่มีการ Auto-failover ข้าม Instance",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingIPaddresses.htm" },

  { id: "arch-d2-007", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "What is the key difference between an Ephemeral Public IP and a Reserved Public IP in OCI?",
    options: [
      "An Ephemeral Public IP is temporary, tied to a specific primary private IP, and released on termination; a Reserved Public IP persists independently in the compartment and can be reassigned across private IPs",
      "Ephemeral Public IPs support IPv6 while Reserved Public IPs are IPv4-only",
      "Reserved Public IPs can only be attached to Load Balancers, never Compute VNICs",
      "Ephemeral Public IPs bypass Security Lists and NSGs"
    ],
    answer: [0],
    explanation: "Ephemeral Public IP ผูกติดกับ Primary Private IP และหายไปเมื่อยกเลิก Instance ส่วน Reserved Public IP เป็น Resource แยกต่างหาก เก็บไว้ใช้ซ้ำและย้ายระหว่าง Private IP หรือ NAT Gateway ได้",
    wrongWhy: "IPv6 บน OCI เป็น Public IPv6 ตาม /64 prefix ไม่ใช่แนวคิด Ephemeral/Reserved แบบ IPv4 · Reserved Public IP ผูกได้ทั้ง Compute VNIC, NAT GW และ LB · ทั้งคู่ผ่าน Security List และ NSG เหมือนกัน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingpublicIPs.htm" },

  { id: "arch-d2-008", domain: "2", objective: "2.1", type: "single", difficulty: "recall",
    question: "When IPv6 is enabled on an OCI VCN and its subnets, what are the standard prefix lengths allocated by OCI?",
    options: [
      "/56 prefix for the VCN and /64 prefix for each IPv6-enabled subnet",
      "/48 prefix for the VCN and /56 prefix for each subnet",
      "/64 prefix for the VCN and /96 prefix for each subnet",
      "/32 prefix for the VCN and /64 prefix for each subnet"
    ],
    answer: [0],
    explanation: "เมื่อเปิด IPv6 บน VCN จะได้รับ Prefix ขนาด /56 (Oracle-allocated หรือ BYOIPv6/ULA) ซึ่งแบ่งเป็น Subnet ขนาด /64 ได้สูงสุด 256 Subnets",
    wrongWhy: "ไม่ใช่ /48, /32 หรือ /96 ตามมาตรฐาน IPv6 ของ OCI VCN",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/ipv6.htm" },

  { id: "arch-d2-009", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "A compute instance with shape VM.Standard.E4.Flex (2 OCPUs) needs to sit simultaneously in two different subnets (FrontEnd-Subnet and Mgmt-Subnet) within the same VCN to isolate administrative SSH traffic. How should you architect this?",
    options: [
      "Attach a Secondary VNIC to the instance in Mgmt-Subnet while keeping the Primary VNIC in FrontEnd-Subnet (and configure OS policy routing)",
      "Add a Secondary Private IP from Mgmt-Subnet's CIDR onto the Primary VNIC",
      "Move the instance into a Regional Subnet that overlaps both CIDRs",
      "Attach a second Boot Volume configured with the Mgmt-Subnet IP"
    ],
    answer: [0],
    explanation: "Primary VNIC อยู่ใน Subnet เดียว ถ้าต้องการให้ Instance เชื่อมต่อหลาย Subnet พร้อมกัน ต้องเพิ่ม Secondary VNIC ใน Subnet ที่สอง (จำนวน VNIC สูงสุดขึ้นกับ Shape/OCPU)",
    wrongWhy: "Secondary Private IP บน VNIC เดิมต้องอยู่ใน CIDR ของ Subnet เดียวกันเท่านั้น · Subnet ใน VCN เดียวกันห้ามมี CIDR ซ้อนทับกัน · Boot Volume ไม่ได้กำหนด Subnet attachment",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingVNICs.htm" },

  { id: "arch-d2-010", domain: "2", objective: "2.1", type: "single", difficulty: "understand",
    question: "An organization wants to bring its own publicly routable IPv4 /24 range to OCI so external partners do not need to update firewall allowlists after migration. Which feature supports this?",
    options: [
      "Bring Your Own IP (BYOIP) imported at the region level and allocated as Reserved Public IPs",
      "Creating a VCN with the public /24 CIDR and attaching a Local Peering Gateway",
      "Using OCI Private DNS Resolver to advertise public BGP prefixes to the Internet",
      "Configuring a Service Gateway with an OSN custom CIDR"
    ],
    answer: [0],
    explanation: "OCI BYOIP ให้ลูกค้านำ IPv4 (/24 หรือใหญ่กว่า) หรือ IPv6 ที่ตนเป็นเจ้าของมาตรวจสอบ RPKI/ROA และ Import เข้า OCI Region เพื่อสร้างเป็น Reserved Public IP ใช้งานได้",
    wrongWhy: "แม้ใช้ CIDR จริงใน VCN แต่ถ้าไม่ Import BYOIP OCI จะไม่ประกาศ BGP บนอินเทอร์เน็ตให้ · Private DNS Resolver ไม่ประกาศ public BGP · Service Gateway ใช้กับบริการ OCI เท่านั้น",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/byoip.htm" },

  { id: "arch-d2-011", domain: "2", objective: "2.1", type: "single", difficulty: "scenario",
    question: "An OKE cluster is planned in a VCN using VCN-Native Pod Networking alongside future DRG peering to an on-premises network using 10.0.0.0/8. Which VCN CIDR planning choice avoids future routing conflicts?",
    options: [
      "Allocate a non-overlapping RFC 1918 block (such as 172.16.0.0/16) or unused 100.64.0.0/10 space with large enough subnets for both worker nodes and pod IPs",
      "Use 10.0.0.0/16 for the VCN because DRG v2 automatically translates overlapping IPs using NAT",
      "Use 169.254.0.0/16 for the VCN CIDR so it never conflicts with on-premises",
      "Create a /30 VCN first and rely on the OSN Service Gateway to assign pod IPs"
    ],
    answer: [0],
    explanation: "การเชื่อมต่อผ่าน DRG/Peering ต้องใช้ CIDR ที่ไม่ซ้อนทับกัน (Non-overlapping) และการทำ VCN-Native Pod Networking ใช้ IP จาก Subnet ของ VCN จริง จึงต้องวางแผน CIDR ที่ไม่ชนกับ 10.0.0.0/8 และมี IP เพียงพอ",
    wrongWhy: "DRG v2 ไม่ทำ NAT แปลง IP ซ้อนทับให้อัตโนมัติ · 169.254.0.0/16 เป็น Link-local space ที่ OCI สงวนไว้ (เช่น Metadata/OSN endpoints) ห้ามใช้เป็น VCN CIDR · /30 มี IP ใช้งานได้แค่ 1 IP ไม่พอสำหรับ OKE",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/ContEng/Concepts/contengnetworkconfig.htm" },

  { id: "arch-d2-012", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "Private compute instances in a private subnet need to download OS patches from Oracle Yum repositories AND push backups to OCI Object Storage without traversing the public Internet. Which gateway and route rule are required?",
    options: [
      "Attach a Service Gateway and add a route rule for 'All <Region> Services In Oracle Services Network' -> Service Gateway",
      "Attach an Internet Gateway and add a route rule 0.0.0.0/0 -> Internet Gateway",
      "Attach a NAT Gateway and disable the subnet's Security List",
      "Attach a Local Peering Gateway pointing to Object Storage"
    ],
    answer: [0],
    explanation: "Service Gateway ช่วยให้ Private Subnet เข้าถึงบริการใน Oracle Services Network (OSN) รวมถึง Object Storage และ OCI Yum repositories บน Oracle backbone ส่วนตัวโดยไม่ออกอินเทอร์เน็ต",
    wrongWhy: "IGW ต้องมี Public IP และออกเน็ต · NAT Gateway วิ่งออกอินเทอร์เน็ตสาธารณะ (ไม่ได้อยู่ภายใน backbone ส่วนตัวเทียบเท่า Service Gateway) · LPG เชื่อมระหว่าง 2 VCN ไม่ได้เชื่อม OSN",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/servicegateway.htm" },

  { id: "arch-d2-013", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "When configuring a Service Gateway route rule, why might an architect choose 'All <Region> Services In Oracle Services Network' instead of 'OCI <Region> Object Storage'?",
    options: [
      "The 'All Services' CIDR label covers Object Storage plus Autonomous DB, Vault, Yum repos, Streaming, and other OSN endpoints through one gateway",
      "'OCI Object Storage' CIDR label blocks multipart uploads larger than 100 MB",
      "'All Services' allows inbound SSH connections from the public Internet",
      "Only 'All Services' encrypts traffic in transit"
    ],
    answer: [0],
    explanation: "Service Label 'All <Region> Services In Oracle Services Network' ครอบคลุมทุกบริการใน OSN ของ Region นั้น (Yum, Vault, Logging, Autonomous DB, Object Storage ฯลฯ) จึงเหมาะกับการใช้งานทั่วไปมากกว่าการเปิดเฉพาะ Object Storage",
    wrongWhy: "Object Storage label ไม่ได้จำกัด Multipart upload · Service Gateway ไม่รับ Inbound จาก Public Internet · การเข้ารหัสไม่ได้ขึ้นกับ Label ที่เลือก",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/servicegateway.htm" },

  { id: "arch-d2-014", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "A web tier sits in a subnet behind an OCI Load Balancer and uses a STATELESS Security List/NSG for high connection throughput. HTTPS traffic reaches the web server on TCP port 443, and the web server replies, but clients time out receiving the response. What rule is missing?",
    options: [
      "An egress rule on the web tier's stateless Security List/NSG allowing TCP traffic to the Load Balancer on ephemeral destination ports 1024–65535",
      "An ingress rule allowing ICMP type 8 from 0.0.0.0/0",
      "A route rule 0.0.0.0/0 pointing to a NAT Gateway on the Load Balancer subnet",
      "Enabling stateful mode only on the egress rule while leaving ingress stateless"
    ],
    answer: [0],
    explanation: "ในกฎแบบ Stateless จะไม่มี Connection Tracking จึงต้องเปิดทั้งขารับ (Ingress TCP 443) และขาส่งกลับ (Egress TCP 1024–65535 ไปยัง Source/LB subnet) มิฉะนั้น Packet ขาตอบกลับจะถูก Drop",
    wrongWhy: "ICMP type 8 ไม่ใช่สาเหตุของ HTTPS timeout · Load Balancer public ไม่ใช้ NAT Gateway เพื่อตอบกลับ · Stateful/Stateless กำหนดต่อแต่ละกฎได้แต่ถ้าตอบกลับถูก block ก็ยังต้องเปิด egress หรือปรับเป็น stateful",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm#stateless" },

  { id: "arch-d2-015", domain: "2", objective: "2.2", type: "multi", difficulty: "understand",
    question: "Which two capabilities are unique to Network Security Groups (NSGs) compared to Security Lists in OCI? (Choose two)",
    options: [
      "NSGs apply at the VNIC level rather than the subnet level, allowing different instances in the same subnet to have different security postures",
      "An NSG rule can reference another NSG as its source or destination instead of using CIDR blocks",
      "NSGs replace Route Tables for forwarding traffic out of an Internet Gateway",
      "NSGs are evaluated at the region level across multiple VCNs simultaneously",
      "NSG rules are always stateful and cannot be configured as stateless"
    ],
    answer: [0, 1],
    explanation: "NSG ผูกกับ VNIC โดยตรง (แยกสิทธิ์แต่ละ Instance ใน Subnet เดียวกันได้) และรองรับการอ้างอิง NSG อื่นในช่อง Source/Destination (แทน CIDR) ซึ่ง Security List ทำไม่ได้",
    wrongWhy: "NSG ไม่ใช่ Route Table · NSG อยู่ในขอบเขต VCN เดียว · NSG สามารถสร้างกฎแบบ Stateless ได้เช่นเดียวกับ Security List",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/networksecuritygroups.htm" },

  { id: "arch-d2-016", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "If a VNIC belongs to a subnet with an attached Security List AND the VNIC is also a member of two NSGs, how are the rules combined?",
    options: [
      "Traffic is allowed if it matches a rule in the Security List OR any of the attached NSGs (union of allow rules)",
      "Traffic must pass the Security List AND both NSGs simultaneously (intersection)",
      "NSG rules completely override and ignore all Security List rules on that subnet",
      "Only the first NSG in alphabetical order is evaluated"
    ],
    answer: [0],
    explanation: "Security Lists และ NSGs ที่ผูกกับ VNIC เดียวกันจะรวมกฎแบบ Union (OR) คือถ้ามีกฎอนุญาตใน Security List หรือ NSG ตัวใดตัวหนึ่ง Traffic นั้นจะผ่านได้ (ไม่มี Explicit Deny)",
    wrongWhy: "ไม่ได้เอา Intersection (AND) · NSG ไม่ได้ทับหรือยกเลิก Security List · ทุก NSG ที่ผูกกับ VNIC จะถูกนำมารวมสิทธิ์ทั้งหมด",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm" },

  { id: "arch-d2-017", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "A subnet Route Table contains three rules: 10.0.0.0/8 -> DRG, 10.20.0.0/16 -> LPG, and 0.0.0.0/0 -> NAT Gateway. Where does traffic destined for 10.20.5.10 get routed?",
    options: [
      "To the LPG, because OCI Route Tables evaluate rules using longest-prefix match (/16 beats /8 and /0)",
      "To the DRG, because 10.0.0.0/8 appears first in the list",
      "To the NAT Gateway, because 0.0.0.0/0 acts as an override",
      "Dropped because 10.20.5.10 overlaps both /8 and /16 rules"
    ],
    answer: [0],
    explanation: "Route Table ใน OCI ใช้หลักการ Longest-Prefix Match (เลือก Prefix ที่เจาะจงที่สุด) ดังนั้น /16 (10.20.0.0/16) จึงชนะ /8 และ /0 โดยไม่ขึ้นกับลำดับบรรทัด",
    wrongWhy: "OCI Route Table ไม่ได้เลือกจากลำดับแรกสุดในตาราง · 0.0.0.0/0 เป็น Default route ที่เจาะจงน้อยที่สุด · ไม่มีการ Drop จากการ Overlap ใน Route Table",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingroutetables.htm" },

  { id: "arch-d2-018", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "Why is it unnecessary to add a route rule in a subnet Route Table for traffic destined to another subnet inside the SAME VCN?",
    options: [
      "Every VCN has an implicit local route for the VCN's entire CIDR block that routes intra-VCN traffic directly between subnets",
      "Intra-VCN traffic always passes through the Local Peering Gateway automatically",
      "OCI subnets within a VCN operate as a single broadcast Layer 2 domain",
      "Security Lists automatically handle L3 routing inside the VCN"
    ],
    answer: [0],
    explanation: "OCI จัดการ Local Routing ภายใน VCN ให้อัตโนมัติ (Implicit local route สำหรับ VCN CIDR) ยกเว้นกรณีทำ Hub-and-Spoke / Transit Inspection ภายใน VCN ที่ต้องกำหนด Intra-VCN Route Rules เพื่อบังคับ Traffic ผ่าน NVA/Firewall",
    wrongWhy: "LPG ใช้เชื่อมข้าม VCN ไม่ใช่ภายใน VCN · OCI VCN ไม่ส่ง Broadcast ข้าม Subnet แบบ L2 ดั้งเดิมในส่วนเส้นทาง Route · Security List กรอง Traffic ไม่ได้ทำ Routing",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingroutetables.htm" },

  { id: "arch-d2-019", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "An architect wants all outbound traffic from a private application subnet to reach third-party SaaS APIs over the Internet via a predictable static source IP, while strictly blocking any unsolicited inbound connections from the Internet. Which gateway should be used?",
    options: [
      "NAT Gateway (with a Reserved Public IP assigned to it) and route 0.0.0.0/0 -> NAT Gateway",
      "Internet Gateway with a stateful Security List blocking all ingress",
      "Service Gateway configured with 'All Services in OSN'",
      "Dynamic Routing Gateway (DRG) with an IPSec tunnel to the Internet"
    ],
    answer: [0],
    explanation: "NAT Gateway ออกแบบมาเพื่อให้ Private Subnet ออกอินเทอร์เน็ตแบบ Outbound-only (บล็อก Unsolicited inbound โดยสถาปัตยกรรม) และสามารถผูก Reserved Public IP กับ NAT Gateway เพื่อให้ภายนอก Whitelist IP ขาออกได้",
    wrongWhy: "IGW ต้องให้ Instance มี Public IP ซึ่งขัดกับ Private Subnet · Service Gateway เข้าถึงเฉพาะบริการของ OCI (OSN) ไม่ได้ออก SaaS ทั่วไปบนเน็ต · DRG ไม่ใช่ทางออกสู่อินเทอร์เน็ตทั่วไป",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/NATgateway.htm" },

  { id: "arch-d2-020", domain: "2", objective: "2.2", type: "single", difficulty: "scenario",
    question: "A database subnet has a route rule `0.0.0.0/0 -> NAT Gateway`. Suddenly, an administrator enables 'Block Traffic' on the NAT Gateway during maintenance. What happens?",
    options: [
      "All new and existing outbound Internet connections through that NAT Gateway immediately drop, while intra-VCN and Service Gateway traffic continue working normally",
      "All traffic inside the VCN including intra-subnet DB traffic stops",
      "Traffic automatically fails over to the Internet Gateway",
      "The subnet is converted into a public subnet"
    ],
    answer: [0],
    explanation: "NAT Gateway มีปุ่ม 'Block Traffic' เพื่อระงับทราฟฟิกที่ผ่านตัว NAT Gateway ทันทีโดยไม่ต้องลบ Route Rule แต่ทราฟฟิกภายใน VCN หรือผ่าน Gateway อื่นไม่ได้รับผลกระทบ",
    wrongWhy: "ไม่กระทบ Intra-VCN traffic · ไม่มีการ Failover อัตโนมัติไป IGW · ไม่เปลี่ยนประเภท Subnet",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/NATgateway.htm" },

  { id: "arch-d2-021", domain: "2", objective: "2.2", type: "single", difficulty: "understand",
    question: "Why should stateless security rules be used with caution when asymmetric routing exists (for example, multi-homed appliances or multiple paths to on-premises)?",
    options: [
      "Stateful rules track flows per VNIC; if outbound and return packets take different VNICs, stateful tracking drops the return packet, whereas stateless rules allow both directions explicitly without state table mismatch",
      "Stateless rules do not require defining egress rules for return traffic",
      "Stateful rules are limited to 10 rules per Security List",
      "Stateless rules automatically synchronize connection state across regions"
    ],
    answer: [0],
    explanation: "เมื่อเกิด Asymmetric Routing (ขาไปออก VNIC A แต่ขากลับเข้า VNIC B) Connection Table ของกฎ Stateful บน VNIC B จะไม่พบ State จึง Drop Packet ขากลับ การใช้กฎ Stateless (เปิด Explicit Ingress+Egress) จึงแก้ปัญหานี้ได้",
    wrongWhy: "Stateless จำเป็นต้องเขียนทั้ง Ingress และ Egress เอง · Security List รองรับมากกว่า 10 rules · Stateless ไม่ได้ sync state ข้าม Region",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm" },

  { id: "arch-d2-022", domain: "2", objective: "2.2", type: "single", difficulty: "recall",
    question: "How many Route Tables can be associated with a single OCI subnet at one time?",
    options: [
      "Exactly 1 Route Table (every subnet is associated with one Route Table, defaulting to the VCN Default Route Table)",
      "Up to 5 Route Tables combined via union",
      "Up to 2 Route Tables: one for IPv4 and one for IPv6",
      "Unlimited Route Tables if NSGs are disabled"
    ],
    answer: [0],
    explanation: "1 Subnet สามารถผูกกับ Route Table ได้เพียง 1 ตารางเท่านั้น (รวมกฎทั้ง IPv4 และ IPv6 อยู่ในตารางเดียวกันได้)",
    wrongWhy: "Route Table ไม่สามารถผูกหลายตารางกับ Subnet เดียวแบบ Security List/NSG · IPv4 และ IPv6 ใช้ Route Table เดียวกันได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingroutetables.htm" },

  { id: "arch-d2-023", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "What is the key architectural advantage of OCI DRG v2 compared to legacy DRG v1 and Local Peering Gateways (LPG)?",
    options: [
      "DRG v2 supports transitive routing across multiple VCNs, FastConnect, IPSec VPN, and Remote Peering Connections via per-attachment DRG Route Tables and Import/Export Route Distributions",
      "DRG v2 allows peering two VCNs that share identical 10.0.0.0/16 CIDR blocks without NAT",
      "DRG v2 replaces Internet Gateways for public web servers",
      "DRG v2 connects VCNs only within a single Availability Domain"
    ],
    answer: [0],
    explanation: "DRG v2 เปลี่ยน DRG เป็น Hub Router เต็มรูปแบบ รองรับ Attachment หลายประเภท (VCN สูงสุดหลายร้อย VCN, VPN, FastConnect, RPC, Cross-tenancy VCN) พร้อม DRG Route Tables แยกต่อ Attachment และ Route Distributions สำหรับ Hub-and-Spoke / Transit Routing",
    wrongWhy: "DRG v2 ยังคงต้องใช้ CIDR ที่ไม่ซ้อนทับกัน · ไม่ได้แทนที่ IGW สำหรับออกเน็ต · DRG เป็นระดับ Regional และเชื่อมข้าม Region ผ่าน RPC ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingDRGs.htm" },

  { id: "arch-d2-024", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "An organization connects Spoke-VCN-A, Spoke-VCN-B, and an on-premises FastConnect circuit to a single DRG v2. They want Spoke-VCN-A and Spoke-VCN-B to communicate with on-premises, but Spoke-VCN-A and Spoke-VCN-B must NOT be able to route directly to each other. How should DRG v2 be configured?",
    options: [
      "Assign each spoke VCN attachment a DRG Route Table whose Import Route Distribution includes only the FastConnect attachment (and exclude the other VCN attachments)",
      "Delete the VCN CIDR routes from the VCN's Internet Gateway",
      "Attach both VCNs to the same Local Peering Gateway instead of the DRG",
      "Enable stateless Security Lists on the DRG attachment"
    ],
    answer: [0],
    explanation: "ด้วย DRG v2 คุณสามารถสร้าง DRG Route Table แยกให้ Spoke Attachments แล้วตั้ง Import Route Distribution (Match Type: Attachment / Attachment Type) ให้รับเฉพาะ Route จาก FastConnect/On-prem เพื่อแยก Isolation ระหว่าง Spoke VCN ได้",
    wrongWhy: "IGW ไม่เกี่ยว · LPG เป็น Point-to-Point เชื่อม FastConnect ไม่ได้ · DRG attachment ไม่ได้ใช้ Security List ในการควบคุม Route Table Isolation",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingDRGs.htm#route_distributions" },

  { id: "arch-d2-025", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "In a Hub-and-Spoke architecture using DRG v2, all traffic between Spoke-VCN-1, Spoke-VCN-2, and on-premises must pass through a Network Virtual Appliance (NVA) inside Hub-VCN. Which specialized routing configuration is required on Hub-VCN?",
    options: [
      "Attach a VCN Ingress Route Table to the Hub-VCN's DRG attachment that routes spoke and on-prem CIDRs to the NVA's private IP (with Skip Source/Dest Check enabled)",
      "Point Spoke-VCN-1's subnet route table directly to the NVA's public IP over the Internet Gateway",
      "Enable BGP directly on the NVA to replace the DRG's control plane",
      "Place the NVA inside an OCI Object Storage bucket"
    ],
    answer: [0],
    explanation: "การทำ Transit Routing ผ่าน Hub-VCN ต้องผูก Route Table กับ **DRG Attachment ของ Hub-VCN** (เรียกว่า VCN Transit/Ingress Routing) เพื่อดัก Packet ที่เข้าจาก DRG ส่งไปยัง Private IP ของ NVA ก่อนส่งออกกลับไปยัง DRG อีกครั้ง",
    wrongWhy: "Spoke VCN ส่งตรงข้าม Public IP ของ NVA ไม่ได้และไม่ปลอดภัย · NVA ไม่ได้มาแทนที่ DRG control plane · Object Storage ไม่รัน NVA",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/transitrouting.htm" },

  { id: "arch-d2-026", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "How do Local Peering Gateways (LPG) and Remote Peering Connections (RPC) differ?",
    options: [
      "LPG peers two VCNs within the same OCI region directly without a DRG; RPC peers two VCNs in different OCI regions through DRGs attached to each VCN",
      "LPG encrypts traffic while RPC sends traffic unencrypted over the public Internet",
      "RPC supports transitive peering automatically even with DRG v1, while LPG requires FastConnect",
      "LPG can connect a VCN to an on-premises data center, while RPC cannot"
    ],
    answer: [0],
    explanation: "LPG เชื่อม VCN สองตัวใน Region เดียวกันโดยตรง (และไม่ Transitive) ส่วน RPC ใช้เชื่อม VCN ข้าม Region โดยผูก RPC เข้ากับ DRG ของแต่ละ Region ซึ่งวิ่งบน Oracle private backbone ที่เข้ารหัส",
    wrongWhy: "ทราฟฟิกระหว่าง Region บน Oracle backbone เข้ารหัสอยู่แล้ว · RPC บน DRG v1 ไม่ Transitive และ LPG ไม่ใช้ FastConnect · ทั้ง LPG และ RPC ใช้เชื่อมระหว่าง VCN ไม่ได้เชื่อมตรงเข้า On-prem",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/remoteVCNpeering.htm" },

  { id: "arch-d2-027", domain: "2", objective: "2.3", type: "multi", difficulty: "understand",
    question: "Which two statements are true about OCI Site-to-Site VPN (IPSec) connections? (Choose two)",
    options: [
      "Each OCI IPSec connection provides two redundant IPSec tunnels terminating on separate OCI VPN headends",
      "Both BGP dynamic routing and Static routing are supported per IPSec tunnel",
      "Site-to-Site VPN provides guaranteed 10 Gbps dedicated SLA bandwidth bypassing the public Internet",
      "An IPSec connection terminates directly on an Internet Gateway without needing a DRG",
      "Only one tunnel per IPSec connection can carry traffic; the second tunnel is permanently disabled"
    ],
    answer: [0, 1],
    explanation: "OCI Site-to-Site VPN สร้าง 2 Tunnels ที่อยู่บน VPN Headend แยกกันเพื่อ Redundancy และรองรับทั้ง BGP (แนะนำสำหรับ Dynamic Failover) และ Static Routing ผ่าน DRG",
    wrongWhy: "IPSec VPN วิ่งบน Public Internet จึงไม่มี SLA แบนด์วิดท์ 10 Gbps แบบ FastConnect · IPSec เชื่อมกับ DRG ไม่ใช่ IGW · ทั้ง 2 Tunnels ใช้งานพร้อมกันแบบ Active/Active (ECMP ด้วย BGP) หรือ Active/Passive ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingIPsec.htm" },

  { id: "arch-d2-028", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "An enterprise requires deterministic, low-latency, private connectivity of 10 Gbps between its on-premises data center and OCI, plus access to OCI Object Storage via private IP space without traversing the public Internet. Which FastConnect virtual circuit configuration meets this?",
    options: [
      "Provision redundant FastConnect circuits with Private Peering to reach the VCN (via DRG) and/or Public Peering / Service Gateway path for OSN services such as Object Storage",
      "Provision a single 1 Gbps Site-to-Site VPN with BGP over an Internet Gateway",
      "Use FastConnect Public Peering only, which routes directly to private subnet VNICs inside the VCN",
      "Attach a Local Peering Gateway directly to the on-premises Customer Premises Equipment (CPE)"
    ],
    answer: [0],
    explanation: "FastConnect ให้วงจรส่วนตัวความเร็ว 1/10/100/400 Gbps; Private Peering เชื่อมเข้า Private IPs ใน VCN ผ่าน DRG (และเข้า Object Storage ผ่าน Service Gateway ด้วย Transit routing จาก DRG หรือใช้ Public Peering สำหรับ OSN public IPs โดยไม่ผ่านอินเทอร์เน็ตสาธารณะ)",
    wrongWhy: "VPN วิ่งบนเน็ตไม่ deterministic · Public Peering เข้าถึง Public IPs ของ OCI/OSN ไม่ได้เข้า Private IPs ของ VCN โดยตรง · LPG ใช้เชื่อมใน Region เท่านั้น ไม่เชื่อม CPE",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/fastconnect.htm" },

  { id: "arch-d2-029", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "A company has one FastConnect virtual circuit in Ashburn and wants automatic failover if the physical circuit or provider fails, without paying for a second dedicated FastConnect circuit. What is the recommended resilient design?",
    options: [
      "Configure a Site-to-Site IPSec VPN over the same DRG using BGP, preferring the FastConnect route via AS-path prepending or MED so VPN activates automatically on FastConnect failure",
      "Add a second Route Rule pointing to an Internet Gateway for private RFC 1918 traffic",
      "Configure a Remote Peering Connection (RPC) from the VCN directly to the on-premises CPE",
      "Enable VCN Flow Logs on the DRG to automatically reroute dropped packets"
    ],
    answer: [0],
    explanation: "รูปแบบ Hybrid HA ที่คุ้มค่าคือใช้ FastConnect คู่กับ Site-to-Site VPN (BGP) บน DRG เดียวกัน โดยตั้ง BGP preference (เช่น AS-path prepending ฝั่ง VPN) ให้ FastConnect เป็นเส้นทางหลักและ VPN เป็น Backup อัตโนมัติ",
    wrongWhy: "IGW ไม่ส่ง Private RFC 1918 บนอินเทอร์เน็ต · RPC เชื่อมข้าม OCI Region ไม่ใช่ On-prem CPE · VCN Flow Logs เป็นการบันทึก Log ไม่ได้ทำ Routing",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/fastconnect.htm#redundancy" },

  { id: "arch-d2-030", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "When an on-premises network connects via FastConnect Private Peering to DRG v2 and needs to reach OCI Object Storage through a VCN's Service Gateway, what must be enabled on the VCN's DRG attachment?",
    options: [
      "Attach a VCN Ingress Route Table to the DRG attachment with a rule routing 'All <Region> Services In OSN' -> Service Gateway (and allow return route from Service Gateway back to DRG)",
      "Replace the Service Gateway with a NAT Gateway",
      "Enable Public Peering on the same Private Virtual Circuit simultaneously",
      "Assign public IPs to every private subnet in the VCN"
    ],
    answer: [0],
    explanation: "การให้ On-prem วิ่งผ่าน Private FastConnect -> DRG -> Service Gateway ต้องใช้ VCN Transit Routing: ผูก Route Table ที่ DRG attachment ชี้ OSN CIDR ไปยัง Service Gateway และผูก Route Table ที่ Service Gateway ชี้ On-prem CIDR กลับไปที่ DRG",
    wrongWhy: "NAT GW ไม่ได้ส่งต่อทราฟฟิกจาก DRG เข้า OSN แบบส่วนตัว · 1 Virtual Circuit เป็นได้แบบเดียว (Private หรือ Public) ต้องสร้าง VC แยก · ไม่ต้องใช้ Public IP ใน Private Subnet",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/transitrouting.htm" },

  { id: "arch-d2-031", domain: "2", objective: "2.3", type: "single", difficulty: "recall",
    question: "What are the two FastConnect connectivity models offered by Oracle Cloud Infrastructure?",
    options: [
      "Connectivity via an Oracle FastConnect Partner (carrier/exchange) or Colocation with Oracle at an OCI FastConnect location",
      "Direct satellite uplink or IPSec-over-HTTP",
      "MPLS-over-Service-Gateway or AWS Direct Connect Bridge",
      "Single-AD circuit or Multi-Region Ethernet ring"
    ],
    answer: [0],
    explanation: "FastConnect มี 2 รูปแบบหลักคือ 1) เชื่อมผ่าน Oracle Partner (เช่น Megaport, Equinix, Telco) และ 2) Colocation ที่เชื่อมต่อ Cross-connect โดยตรงกับ Oracle ณ FastConnect location",
    wrongWhy: "ตัวเลือกอื่นไม่ใช่โมเดล FastConnect ของ OCI",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/fastconnect.htm" },

  { id: "arch-d2-032", domain: "2", objective: "2.3", type: "single", difficulty: "scenario",
    question: "In a DRG v2 Export Route Distribution, why would an architect restrict exported routes on a VCN attachment or RPC attachment?",
    options: [
      "To control which routes learned by the DRG are advertised to a remote region or external BGP peer (such as on-premises via FastConnect/IPSec)",
      "To increase the maximum MTU of the FastConnect circuit above 9000 bytes",
      "To translate IPv4 packets into IPv6 packets before exiting the DRG",
      "To bypass IAM cross-tenancy Admit/Endorse policies"
    ],
    answer: [0],
    explanation: "Import Route Distribution ควบคุมว่า DRG Route Table จะ 'รับ' Route จาก Attachment ไหนบ้าง ส่วน Export Route Distribution ควบคุมว่า DRG จะ 'โฆษณา (Advertise)' Route ไหนออกไปให้ On-prem/BGP Peer หรือ RPC ปลายทาง",
    wrongWhy: "Export Route Distribution ไม่ได้เพิ่ม MTU, ไม่แปลง IPv4/IPv6 และไม่ข้าม Cross-tenancy IAM policies",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingDRGs.htm" },

  { id: "arch-d2-033", domain: "2", objective: "2.3", type: "single", difficulty: "understand",
    question: "Which statement is true regarding Cross-Tenancy VCN Peering via DRG v2?",
    options: [
      "A DRG in Tenancy A can directly attach to a VCN in Tenancy B once IAM Admit/Endorse policies are configured, without creating a separate DRG in Tenancy B",
      "Cross-tenancy peering is only possible with LPG and never via DRG v2",
      "Cross-tenancy DRG attachments require both tenancies to be in different realms",
      "Traffic between cross-tenancy VCNs traverses the public Internet"
    ],
    answer: [0],
    explanation: "DRG v2 รองรับ Cross-Tenancy VCN Attachment ให้ VCN จากอีก Tenancy หนึ่งมาเกาะกับ DRG ของ Tenancy หลักได้โดยตรง (เมื่อมี IAM Admit/Endorse ครบ) ไม่ต้องสร้าง DRG ซ้ำซ้อน",
    wrongWhy: "DRG v2 รองรับ Cross-tenancy · Tenancy ต้องอยู่ใน Realm เดียวกัน (หากต่าง Realm เชื่อมผ่าน Private backbone ตรงไม่ได้) · วิ่งบน Oracle private backbone เสมอ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingDRGs.htm" },

  { id: "arch-d2-034", domain: "2", objective: "2.4", type: "single", difficulty: "scenario",
    question: "A latency-sensitive gaming backend uses UDP and requires the backend servers to see each client's original source IP address directly in the IP packet header (without X-Forwarded-For). Which OCI load balancing service should you choose?",
    options: [
      "OCI Network Load Balancer (NLB)",
      "OCI Flexible Application Load Balancer (L7 LB) with HTTP listener",
      "OCI API Gateway",
      "OCI Traffic Management Steering Policy only"
    ],
    answer: [0],
    explanation: "OCI Network Load Balancer (L3/L4) รองรับ TCP, UDP และ ICMP แบบ Transparent ส่งต่อ Client Source IP เดิมไปยัง Backend โดยตรง (ไม่ต้องอ่าน X-Forwarded-For) และให้ความหน่วงต่ำมาก",
    wrongWhy: "Application L7 Load Balancer รองรับ TCP/HTTP/HTTPS/gRPC แต่ไม่รองรับ UDP และเป็น Proxy ที่ใช้ X-Forwarded-For สำหรับ HTTP · API Gateway เป็น L7 HTTP/HTTPS · Traffic Management เป็น DNS-level ไม่ใช่ Packet Load Balancer",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/NetworkLoadBalancer/overview.htm" },

  { id: "arch-d2-035", domain: "2", objective: "2.4", type: "single", difficulty: "understand",
    question: "How does Flexible shape bandwidth scaling work on an OCI Application Load Balancer (L7)?",
    options: [
      "You specify a minimum bandwidth (from 10 Mbps) and a maximum bandwidth (up to 8,000 Mbps); OCI dynamically scales capacity between those bounds",
      "Bandwidth is fixed permanently at 100 Mbps and requires recreating the LB to scale",
      "Bandwidth scales only when you manually attach additional Block Volumes",
      "Minimum and maximum bandwidth must be equal at 400 Mbps"
    ],
    answer: [0],
    explanation: "Flexible Load Balancer (L7) ให้กำหนด Bandwidth ขั้นต่ำ (ตั้งแต่ 10 Mbps) และสูงสุด (ได้ถึง 8,000 Mbps = 8 Gbps) แล้ว OCI จะปรับสเกลภายในช่วงนั้นโดยอัตโนมัติตามปริมาณทราฟฟิก",
    wrongWhy: "Dynamic shape ไม่ได้ล็อกตายตัวที่ 100 หรือ 400 Mbps และไม่ได้ใช้ Block Volume ในการสเกล",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Balance/Concepts/balanceoverview.htm" },

  { id: "arch-d2-036", domain: "2", objective: "2.4", type: "single", difficulty: "understand",
    question: "Compare SSL Termination, End-to-End SSL, and SSL Tunneling on an OCI L7 Load Balancer. Which statement is accurate?",
    options: [
      "SSL Termination decrypts TLS at the LB and sends plain HTTP to backends; End-to-End SSL decrypts at the LB (to inspect L7/paths/headers) and re-encrypts to backends; SSL Tunneling passes encrypted TCP/TLS directly through without LB decryption",
      "SSL Tunneling allows the LB to inspect HTTP URL paths and inject X-Forwarded-For headers",
      "End-to-End SSL disables health checks on the backend set",
      "SSL Termination requires backends to hold the public wildcard certificate instead of the LB"
    ],
    answer: [0],
    explanation: "SSL Termination ถอดรหัสที่ LB แล้วคุย HTTP กับ Backend; End-to-End SSL ถอดรหัสที่ LB เพื่อทำ Path routing/Header rules แล้วเข้ารหัสใหม่ส่งต่อ Backend; SSL Tunneling ใช้ TCP Listener ส่ง Packet เข้ารหัสผ่านตรงโดย LB ไม่ถอดรหัส",
    wrongWhy: "SSL Tunneling ไม่สามารถอ่าน HTTP path หรือแทรก X-Forwarded-For ได้เพราะไม่ถอดรหัส · End-to-End SSL ทำ Health check ได้ปกติ · SSL Termination เก็บ Cert ที่ LB",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Balance/Tasks/managingcertificates.htm" },

  { id: "arch-d2-037", domain: "2", objective: "2.4", type: "single", difficulty: "scenario",
    question: "An e-commerce API sits behind an OCI L7 Load Balancer. Requests to `/api/orders/*` must route to OrderBackendSet, requests to `/static/*` must route to StaticBackendSet, and all other requests go to WebBackendSet. Which Load Balancer feature implements this?",
    options: [
      "Path Route Sets (or Routing Policies) attached to the HTTP/HTTPS Listener",
      "Session Persistence cookies",
      "Network Load Balancer UDP forwarding",
      "VCN Route Table longest-prefix match"
    ],
    answer: [0],
    explanation: "Path Route Sets / Routing Policies บน Listener ของ OCI L7 Load Balancer ใช้ตรวจสอบ URL Path (เช่น Exact match, Prefix match, Suffix match) เพื่อกระจายไปยัง Backend Set ที่เหมาะสม",
    wrongWhy: "Session Persistence บังคับ Client เดิมไปที่ Backend เดิม · NLB ไม่ตรวจ HTTP URL Path · VCN Route Table ทำงานระดับ IP CIDR ไม่ใช่ HTTP URL",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Balance/Tasks/managingrequest.htm" },

  { id: "arch-d2-038", domain: "2", objective: "2.4", type: "single", difficulty: "scenario",
    question: "In a hybrid cloud setup, on-premises servers must resolve `db.internal.oci.example.com` hosted in an OCI VCN Private DNS Zone, AND OCI compute instances must resolve `erp.corp.local` hosted on an on-premises Active Directory DNS server over FastConnect. Which OCI DNS components are required?",
    options: [
      "On the VCN's Private DNS Resolver, create a Listening Endpoint (for inbound queries from on-prem) and a Forwarding Endpoint + Rule for `corp.local` (for outbound queries to on-prem)",
      "Create a Public DNS Zone for `corp.local` and point an Internet Gateway to on-premises",
      "Use VCN Flow Logs to forward UDP port 53 packets across the Service Gateway",
      "Configure Traffic Management Geolocation Steering for private RFC 1918 domains"
    ],
    answer: [0],
    explanation: "OCI Private DNS Resolver รองรับ Hybrid DNS โดยใช้ **Listening Endpoint** รับ DNS Query จาก On-prem เข้ามาถาม Private Zone ใน VCN และใช้ **Forwarding Endpoint + Forward Rule** ส่ง Query สำหรับ Domain ภายในองค์กร (`corp.local`) กลับไปยัง DNS Server บน On-prem ผ่าน DRG",
    wrongWhy: "Public DNS Zone และ Traffic Management ใช้กับ Public DNS บนอินเทอร์เน็ต · Service Gateway และ Flow Logs ไม่ได้ทำ Hybrid DNS resolution",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/DNS/Concepts/privatedns.htm" },

  { id: "arch-d2-039", domain: "2", objective: "2.4", type: "single", difficulty: "scenario",
    question: "A global SaaS application runs active instances in Ashburn (US) and Frankfurt (EU). European users must resolve to the Frankfurt Load Balancer IP, North American users to Ashburn, and if Frankfurt fails its health check, EU users must automatically resolve to Ashburn. Which OCI Traffic Management Steering Policy should be used?",
    options: [
      "Geolocation Steering (combined with Health Checks / fallback pool) or Failover + Geolocation steering configuration",
      "ASN Steering only",
      "IP Prefix Steering targeting 10.0.0.0/8",
      "Round Robin Load Balancer Steering without health checks"
    ],
    answer: [0],
    explanation: "Geolocation Steering ใช้ส่งผู้ใช้ตามภูมิภาค/ประเทศไปยัง Endpoint ที่ใกล้ที่สุด (EU -> Frankfurt, NA -> Ashburn) และเมื่อผูกกับ Health Check ใน Answer Pool จะสามารถ Fallback ข้ามภูมิภาคได้เมื่อ Endpoint หลักล่ม",
    wrongWhy: "ASN Steering แยกตาม Autonomous System Number ของ ISP ไม่ใช่ทวีป/ประเทศ · IP Prefix 10.0.0.0/8 เป็น Private IP · Round Robin ไม่แยกภูมิภาคและไม่มี Health check failover",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/TrafficManagement/Concepts/trafficmanagementoverview.htm" },

  { id: "arch-d2-040", domain: "2", objective: "2.4", type: "multi", difficulty: "understand",
    question: "Which two statements accurately describe OCI Network Path Analyzer (NPA) and VCN Flow Logs? (Choose two)",
    options: [
      "Network Path Analyzer analyzes network configuration (Route Tables, Security Lists, NSGs, DRG) virtually to verify reachability without sending live probe packets",
      "VCN Flow Logs record metadata (5-tuple, action ACCEPT/REJECT, bytes/packets) for traffic flowing through VNICs to OCI Logging",
      "VCN Flow Logs capture full unencrypted application HTTP payloads by default",
      "Network Path Analyzer automatically modifies Security Lists to fix broken paths",
      "VTAP mirrors packets at Layer 3 only and cannot forward packets to an NLB"
    ],
    answer: [0, 1],
    explanation: "Network Path Analyzer จำลองและตรวจสอบเส้นทาง Configuration (Routing, Security List, NSG, DRG) แบบ Non-intrusive เพื่อหาจุดที่ Drop ส่วน VCN Flow Logs บันทึก Metadata การอนุญาต/ปฏิเสธทราฟฟิกของ VNIC",
    wrongWhy: "Flow Logs เก็บเฉพาะ Metadata ไม่เก็บ Payload (ถ้าต้องการดู Packet Payload ต้องใช้ VTAP) · NPA อ่านและวิเคราะห์อย่างเดียว ไม่แก้ Config อัตโนมัติ · VTAP ส่ง Mirrored traffic ไปยัง Network Load Balancer target ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/network_path_analyzer.htm" },

  { id: "arch-d2-041", domain: "2", objective: "2.4", type: "single", difficulty: "scenario",
    question: "A security compliance team requires deep packet inspection (full packet payload mirroring) of traffic hitting a specific database VNIC, sending copies of those packets to an IDS appliance behind a Network Load Balancer. Which OCI feature enables this?",
    options: [
      "Virtual Test Access Point (VTAP) with a Capture Filter targeting an NLB",
      "VCN Flow Logs enabled on the subnet",
      "Network Path Analyzer scheduled every 5 minutes",
      "Load Balancer Rule Sets with header logging"
    ],
    answer: [0],
    explanation: "VTAP (Virtual Test Access Point) ทำ Packet Mirroring ระดับ Payload จาก Source VNIC/LB ส่งไปยัง Target (ซึ่งเป็น Network Load Balancer หน้า IDS/Monitoring Appliance) โดยกรองด้วย Capture Filter",
    wrongWhy: "VCN Flow Logs เก็บแค่ Header metadata (ACCEPT/REJECT) ไม่ได้ Payload · NPA ตรวจ Config ไม่ได้ส่ง Packet · Rule Sets ไม่ทำ Packet mirroring",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/vtap.htm" },

  { id: "arch-d2-042", domain: "2", objective: "2.4", type: "single", difficulty: "understand",
    question: "When troubleshooting why a Public Load Balancer reports all healthy backend instances as 'CRITICAL' in its Health Check status, what are the most likely root causes?",
    options: [
      "Security rules (Security List/NSG) between the LB subnet and backend subnet block the health check port/path, or the backend web service returns a non-matching HTTP status code",
      "The backend instances lack Ephemeral Public IPs",
      "The VCN does not have a Service Gateway attached",
      "The Load Balancer's Private DNS View has expired"
    ],
    answer: [0],
    explanation: "Health Check FAIL (CRITICAL) มักเกิดจาก Security List/NSG ระหว่าง LB Subnet กับ Backend Subnet ไม่เปิดพอร์ต Health Check (ทั้ง Ingress ที่ Backend และ Egress ที่ LB) หรือ Path/Status Code (เช่น 200 OK) ที่ Backend ตอบไม่ตรงกับที่ Health Check คาดหวัง",
    wrongWhy: "Backend หลัง Load Balancer ไม่จำเป็นต้องมี Public IP · Service Gateway และ Private DNS ไม่เกี่ยวกับ LB Health Check โดยตรง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Balance/Tasks/managinghealthchecks.htm" },

  { id: "arch-d2-043", domain: "2", objective: "2.4", type: "single", difficulty: "recall",
    question: "Which OCI Load Balancer types exist and how is their High Availability provisioned in a multi-AD region vs a single-AD region?",
    options: [
      "Public L7 LB in a multi-AD region uses two subnets (or a regional subnet spanning ADs) for primary/standby across ADs; in a single-AD region, a regional subnet places primary and standby in separate Fault Domains",
      "Private Load Balancers require two separate Public Subnets across two regions",
      "Network Load Balancer does not provide High Availability in single-AD regions",
      "L7 Load Balancers require manual Pacemaker failover scripting by the customer"
    ],
    answer: [0],
    explanation: "OCI Load Balancer มีระบบ HA อัตโนมัติ (Active/Standby) ในตัว: ใน Multi-AD Region จะกระจาย Primary/Standby ข้าม AD (เมื่อใช้ Regional subnet หรือ 2 AD-specific subnets) และใน Single-AD Region จะกระจายข้าม Fault Domains",
    wrongWhy: "Private LB ใช้ Private Subnet และอยู่ใน Region เดียว · NLB ก็มี HA ในตัวทั้ง Single-AD และ Multi-AD · ลูกค้าไม่ต้องเขียน Pacemaker ให้ Managed LB",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Balance/Concepts/balanceoverview.htm" },

  { id: "arch-d2-044", domain: "2", objective: "2.4", type: "single", difficulty: "scenario",
    question: "An application hosted behind an OCI L7 Load Balancer must enforce strict security headers (`Strict-Transport-Security`, `X-Frame-Options`) on all HTTP responses without modifying legacy backend application code. How can the Load Balancer handle this?",
    options: [
      "Attach a Load Balancer Rule Set (Response Header Manipulation rule) to the Listener",
      "Switch the Listener from HTTP/HTTPS to TCP SSL Tunneling",
      "Enable Skip Source/Destination Check on the backend VNICs",
      "Use a Network Load Balancer instead of an Application Load Balancer"
    ],
    answer: [0],
    explanation: "OCI L7 Load Balancer รองรับ Rule Sets ที่สามารถเพิ่ม/แก้ไข/ลบ HTTP Request & Response Headers, Redirect HTTP -> HTTPS, และควบคุม Access Control (IP-based) ได้ที่ระดับ Listener",
    wrongWhy: "SSL Tunneling ไม่ถอดรหัสจึงแก้ HTTP Header ไม่ได้ · Skip Source/Dest Check ใช้กับ NVA · NLB ทำงานระดับ L3/L4 ไม่แก้ไข HTTP Header",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Balance/Tasks/managingrulesets.htm" },

  { id: "arch-d2-045", domain: "2", objective: "2.4", type: "single", difficulty: "understand",
    question: "When creating a private VCN DNS View/Zone, why must you NOT put custom records in the system-created default Private View if you plan to share DNS cleanly across multiple VCNs?",
    options: [
      "Custom Private Views can be explicitly attached to any Private DNS Resolver across multiple VCNs in the region, enabling clean cross-VCN split-horizon DNS sharing",
      "Default VCN Private Views automatically publish all records to the public Internet",
      "Default Private Views only support AAAA (IPv6) records",
      "Custom Private Views bypass VCN Security Lists on UDP port 53"
    ],
    answer: [0],
    explanation: "Default Private View ของ VCN ผูกกับ VCN นั้นโดยเฉพาะและเก็บ Hostname อัตโนมัติ การสร้าง Custom Private View/Zone แยกต่างหากทำให้สามารถ Attach เข้ากับ Private Resolver ของหลายๆ VCN เพื่อแชร์ Name Resolution ข้าม VCN ได้อย่างเป็นระเบียบ",
    wrongWhy: "Default Private View ไม่เผยแพร่ออก Public Internet · รองรับ A/CNAME/PTR ปกติ · Private Resolver ทำงานภายใน VCN architecture โดยไม่ต้องข้าม Security List แบบนั้น",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/DNS/Concepts/privatedns.htm" },

  /* ================= DOMAIN 3 — Compute & High Availability (30) ================= */

  { id: "arch-d3-001", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "For x86 Flexible Compute shapes (such as VM.Standard.E4.Flex or VM.Standard3.Flex), how many vCPUs correspond to 1 OCPU and what is the minimum/maximum memory ratio per OCPU?",
    options: [
      "1 OCPU = 2 vCPUs (simultaneous multithreading); memory can scale flexibly from 1 GB to 64 GB per OCPU (subject to shape total cap)",
      "1 OCPU = 1 vCPU; memory is fixed at 16 GB per OCPU",
      "1 OCPU = 4 vCPUs; memory can scale from 2 GB to 128 GB per OCPU",
      "1 OCPU = 2 vCPUs; memory can only be changed by recreating the instance"
    ],
    answer: [0],
    explanation: "ใน x86 Flex shapes 1 OCPU เท่ากับ 1 Physical Core = 2 vCPUs (Threads) และปรับ RAM ได้ตั้งแต่ 1 GB ถึง 64 GB ต่อ OCPU โดยไม่บังคับสัดส่วนตายตัว และปรับขนาด Online/Reboot ได้ภายหลัง",
    wrongWhy: "1 OCPU = 1 Thread เฉพาะ Arm Ampere A1 (A2/A4 ต่างกัน) · Flex shape ไม่ล็อก RAM ตายตัวและปรับขนาดได้โดยไม่ต้องสร้างใหม่",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm" },

  { id: "arch-d3-002", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "A legacy enterprise software vendor licenses its application per physical CPU socket and strictly prohibits running on shared multi-tenant hypervisors, yet the operations team wants to manage multiple isolated VMs using standard OCI VM shapes and Boot Volumes. Which Compute option meets both requirements?",
    options: [
      "Dedicated Virtual Machine Host (DVH)",
      "Standard multi-tenant Flexible VM with a Capacity Reservation",
      "Preemptible VM instances",
      "Burstable VM with 12.5% baseline CPU"
    ],
    answer: [0],
    explanation: "Dedicated Virtual Machine Host (DVH) ให้เซิร์ฟเวอร์จริงแบบ Single-tenant สำหรับรัน VM ของคุณโดยเฉพาะ (ไม่มี Neighbor จาก Tenancy อื่น) จึงตอบโจทย์ทั้ง Compliance/License Isolation และความยืดหยุ่นแบบ VM",
    wrongWhy: "Standard VM รันบน Multi-tenant hypervisor · Preemptible และ Burstable ก็อยู่บน Multi-tenant hardware",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/dedicatedvmhosts.htm" },

  { id: "arch-d3-003", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "How does network bandwidth scale on OCI Flexible Compute shapes (e.g., VM.Standard.E4.Flex / E5.Flex) as you adjust the number of OCPUs?",
    options: [
      "Network bandwidth scales linearly with the number of OCPUs (e.g., 1 Gbps per OCPU on E4.Flex up to the host NIC maximum)",
      "Every Flexible VM is permanently capped at 1 Gbps regardless of OCPU count",
      "Network bandwidth scales only with attached Block Volume size, not OCPUs",
      "Network bandwidth is determined exclusively by the VCN CIDR size"
    ],
    answer: [0],
    explanation: "แบนด์วิดท์เครือข่ายของ Flex VM ใน OCI แปรผันตามจำนวน OCPU ที่เลือก (เช่น 1 Gbps ต่อ OCPU บน E4.Flex จนถึงเพดาน NIC ของเครื่อง เช่น 40 Gbps) และรองรับ Virtual NIC (VNIC) เพิ่มขึ้นตาม OCPU ด้วย",
    wrongWhy: "ไม่ได้ล็อกที่ 1 Gbps · Block Volume มีผลต่อ IOPS/Throughput ของดิสก์ ไม่ใช่ Network VNIC bandwidth · VCN CIDR ไม่จำกัดแบนด์วิดท์",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm" },

  { id: "arch-d3-004", domain: "3", objective: "3.1", type: "multi", difficulty: "understand",
    question: "Compare OCI Compute Capacity Types: Which two statements about Preemptible Instances and Capacity Reservations are true? (Choose two)",
    options: [
      "Preemptible instances cost 50% less than On-Demand but can be reclaimed by OCI with a short 2-minute termination notice and do not support Live Migration",
      "Capacity Reservations reserve compute capacity in a specific Availability Domain/Fault Domain in advance so mission-critical launches or scale-outs succeed during high demand",
      "Preemptible instances guarantee 99.99% uptime SLA for stateful production databases",
      "Capacity Reservations reserve capacity at zero cost even when no instances are launched",
      "Burstable instances reserve 100% of a physical core exclusively at all times"
    ],
    answer: [0, 1],
    explanation: "Preemptible Instances ถูกกว่า On-Demand 50% สำหรับงาน Stateless/Batch/Fault-tolerant แต่ถูกเรียกคืนได้เมื่อ OCI ต้องการทรัพยากร (แจ้งล่วงหน้า ~2 นาที) ส่วน Capacity Reservations จองกำลังประมวลผลไว้ล่วงหน้าใน AD/FD เพื่อรับประกันการเปิดเครื่องหรือ Scale-out",
    wrongWhy: "Preemptible ห้ามใช้กับงาน Stateful/DB สำคัญ · Capacity Reservations คิดค่าจองตามความจุที่กันไว้ (แม้ยังไม่ใช้ส่วนที่เหลือ) · Burstable แชร์ baseline CPU (12.5% หรือ 50%) และ burst เมื่อมีเครดิต",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/capacity-reservations.htm" },

  { id: "arch-d3-005", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "A DevOps team runs build/CI worker nodes that mostly stay idle at 5% CPU for 20 hours a day and spike to 100% CPU for brief 15-minute builds. They want to minimize compute costs without configuring autoscaling pools. Which Compute feature fits best?",
    options: [
      "Burstable Instances with a 12.5% or 50% baseline OCPU utilization",
      "Bare Metal DenseIO instances",
      "Dedicated Virtual Machine Host",
      "Fixed GPU A100 instances"
    ],
    answer: [0],
    explanation: "Burstable Instances เหมาะกับงานที่ CPU ต่ำเป็นส่วนใหญ่แล้วมี Spike ชั่วคราว โดยจ่ายตาม Baseline (12.5% หรือ 50%) และ Burst ขึ้นไปเต็ม OCPU ได้เมื่อมี Load",
    wrongWhy: "Bare Metal, DVH และ GPU มีค่าใช้จ่ายสูงมากและออกแบบมาเพื่องาน Heavy continuous/Compliance/AI ไม่ใช่ CI worker ประหยัดงบ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/burstable-instances.htm" },

  { id: "arch-d3-006", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "What happens to data stored on local NVMe SSDs attached to a Bare Metal or VM DenseIO instance when the instance is terminated or experiences a host failure?",
    options: [
      "Local NVMe data is ephemeral and is permanently lost upon instance termination or underlying hardware failure; it is not backed up automatically",
      "Local NVMe data is automatically replicated across 3 Availability Domains",
      "Local NVMe drives automatically convert into persistent Block Volumes upon termination",
      "OCI snapshots local NVMe drives every 15 minutes to Object Storage"
    ],
    answer: [0],
    explanation: "Local NVMe บน DenseIO เป็นพื้นที่จัดเก็บข้อมูลชั่วคราว (Ephemeral) ที่ติดกับเครื่อง Physical โดยตรง ไม่มีการทำ Replication ข้ามเครื่อง หาก Terminate หรือฮาร์ดแวร์เสียข้อมูลจะหาย จึงเหมาะกับ Scratch/Cache หรือระบบที่มี Replication ระดับแอป (เช่น Kafka/Cassandra/RAC)",
    wrongWhy: "ไม่มีการ Replicate ข้าม AD อัตโนมัติ ไม่แปลงเป็น Block Volume และไม่มี Snapshot อัตโนมัติสำหรับ Local NVMe",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm#denseio" },

  { id: "arch-d3-007", domain: "3", objective: "3.1", type: "single", difficulty: "scenario",
    question: "A Compute instance runs on a Bare Metal shape (BM.Standard3.64) and experiences seasonal lower demand. The architect wants to scale it down in-place to 16 OCPUs via the OCI Console without terminating it. Why is this not possible?",
    options: [
      "Bare Metal shapes represent fixed physical server hardware and cannot change shapes in-place; to downsize, you must preserve/clone the boot volume or custom image and launch a VM or smaller shape",
      "BM.Standard3.64 requires disabling the Internet Gateway before resizing",
      "In-place scaling works only in single-AD regions",
      "Bare Metal instances must be converted to Preemptible first"
    ],
    answer: [0],
    explanation: "Bare Metal ใช้ Physical Server ทั้งเครื่องแบบคงที่ จึงเปลี่ยน Shape ในที่เดิมไม่ได้ (ต่างจาก VM ที่ปรับ OCPU/RAM หรือเปลี่ยน Flex shape แล้ว Reboot ได้)",
    wrongWhy: "IGW, Region type และ Preemptible ไม่ได้ทำให้ Bare Metal resize in-place ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/resizinginstances.htm" },

  { id: "arch-d3-008", domain: "3", objective: "3.1", type: "multi", difficulty: "understand",
    question: "Which two statements are true about Ampere Arm-based shapes (such as VM.Standard.A1.Flex) in OCI? (Choose two)",
    options: [
      "On VM.Standard.A1.Flex, 1 OCPU corresponds to 1 physical core and 1 thread (1 vCPU)",
      "Arm-based shapes do not support Microsoft Windows OS images",
      "Arm-based shapes cannot attach Block Volumes or use Flexible Load Balancers",
      "1 OCPU on A1.Flex equals 4 vCPUs with hyperthreading",
      "Arm-based shapes are excluded from OCI Virtual Cloud Networks"
    ],
    answer: [0, 1],
    explanation: "Ampere A1.Flex ใช้สถาปัตยกรรม ARM64 โดย 1 OCPU = 1 Core = 1 Thread (ไม่ใช้ SMT/Hyperthreading) และรองรับ Linux/Container workloads แต่ไม่รองรับ Windows OS",
    wrongWhy: "A1.Flex ต่อ Block Volume, Load Balancer และ VCN ได้ตามปกติทุกประการ และ 1 OCPU บน A1 ไม่ใช่ 4 vCPUs",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm#arm" },

  { id: "arch-d3-009", domain: "3", objective: "3.1", type: "single", difficulty: "recall",
    question: "Which OCI Compute shape family is purpose-built for AI/ML training, deep learning inference, and CUDA-accelerated HPC workloads?",
    options: [
      "GPU shapes (BM.GPU / VM.GPU series with NVIDIA A10/A100/H100 + RDMA cluster networking)",
      "VM.Standard.E2.1.Micro",
      "VM.Standard.E4.Flex with Burstable baseline 12.5%",
      "Standard3 Optimized shapes without accelerators"
    ],
    answer: [0],
    explanation: "GPU shapes (เช่น BM.GPU.H100 / A100 / VM.GPU.A10) ติดตั้งการ์ดจอ NVIDIA และรองรับ RDMA Cluster Networking สำหรับงาน AI/ML Training และ HPC",
    wrongWhy: "Micro, Burstable E4 และ Standard3 ไม่มี GPU accelerators",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm#gpu" },

  { id: "arch-d3-010", domain: "3", objective: "3.1", type: "single", difficulty: "understand",
    question: "When an architect enables Shielded Instances on an OCI Compute VM or Bare Metal host, what security protection is added?",
    options: [
      "UEFI Secure Boot, Measured Boot, and a Virtual/Hardware TPM (vTPM) verify firmware and bootloader integrity against rootkits and boot-level tampering",
      "Automatic DDoS Layer 7 rate limiting on HTTP endpoints",
      "Encryption of all Object Storage buckets in the same compartment",
      "Automatic patching of application packages every night"
    ],
    answer: [0],
    explanation: "Shielded Instances เปิดใช้ Secure Boot, Measured Boot และ vTPM/TPM เพื่อตรวจสอบความถูกต้องของ Firmware, Bootloader และ Kernel ตั้งแต่เปิดเครื่อง ป้องกัน Rootkit/Bootkit",
    wrongWhy: "DDoS L7 เป็นหน้าที่ WAF/LB · ไม่เกี่ยวกับ Object Storage · ไม่ได้ทำ OS auto-patching (อันนั้นคือ OS Management Hub)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/shielded-instances.htm" },

  { id: "arch-d3-011", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "An engineer builds a golden Custom Image in Region Ashburn (us-ashburn-1) and needs to deploy identical instances from it in Region Frankfurt (eu-frankfurt-1). What is the most direct workflow?",
    options: [
      "Export the Custom Image to an Object Storage bucket in Ashburn (generating a PAR or using cross-region copy/import), then Import the Image into Frankfurt",
      "Custom Images are global IAM resources and appear automatically in Frankfurt",
      "Copy the running Boot Volume directly across regions using an LPG",
      "Convert the Custom Image into a Public DNS Zone record"
    ],
    answer: [0],
    explanation: "Custom Image เป็นทรัพยากรระดับ Regional เมื่อต้องการย้ายข้าม Region ให้ Export Image ลง Object Storage (ซึ่งจะได้ไฟล์ QCOW2/VMDK/OCI) แล้ว Import Image ใน Region ปลายทาง (ผ่าน PAR หรือ Object Storage bucket)",
    wrongWhy: "Custom Image ไม่ใช่ Global resource · LPG ไม่ทำงานข้าม Region และไม่ได้ย้าย Image · DNS ไม่เกี่ยว",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/imageimportexport.htm" },

  { id: "arch-d3-012", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "When importing a legacy on-premises VMware VMDK/QCOW2 image into OCI, what is the difference between Paravirtualized mode and Emulated mode?",
    options: [
      "Paravirtualized mode uses virtio drivers for near-native disk and network performance (recommended for modern OSes); Emulated mode mimics legacy IDE/e1000 hardware for older OSes lacking virtio drivers at lower performance",
      "Emulated mode provides faster NVMe throughput than Paravirtualized mode",
      "Paravirtualized mode disables VNIC security lists",
      "Emulated mode is required for all Oracle Linux 8/9 platform images"
    ],
    answer: [0],
    explanation: "Paravirtualized mode (virtio) ให้ประสิทธิภาพสูงทั้ง Storage และ Network สำหรับ OS สมัยใหม่ ส่วน Emulated mode จำลองฮาร์ดแวร์เก่า (IDE/e1000) สำหรับ OS เก่ามากที่ไม่มี VirtIO driver",
    wrongWhy: "Emulated ช้ากว่า Paravirtualized · ไม่ปิด Security Lists · Oracle Linux 8/9 ใช้ Paravirtualized เป็นมาตรฐาน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/importingcustomimages.htm" },

  { id: "arch-d3-013", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "What is the correct relationship among Instance Configuration, Instance Pool, and Autoscaling Configuration in OCI?",
    options: [
      "An Instance Configuration defines the blueprint (shape, image, VCN, cloud-init); an Instance Pool launches and manages a fleet of instances across ADs/FDs from that blueprint; an Autoscaling Configuration adjusts the pool's instance count based on metrics or schedules",
      "An Autoscaling Configuration directly modifies a standalone VM's Boot Volume size without an Instance Pool",
      "An Instance Pool is required only for Bare Metal shapes and cannot be used with Flexible VMs",
      "Instance Configurations store live database backups for cross-region DR"
    ],
    answer: [0],
    explanation: "ลำดับการทำงานคือ Instance Configuration (แม่แบบ) -> Instance Pool (กลุ่ม VM ที่กระจายข้าม AD/FD และต่อ Backend Set ของ LB อัตโนมัติ) -> Autoscaling Configuration (กฎ Metric หรือ Schedule เพิ่ม/ลดจำนวนเครื่องใน Pool)",
    wrongWhy: "Autoscaling แบบ Instance Pool ทำงานบน Instance Pool เท่านั้น ไม่ได้ขยาย Boot Volume · ใช้ได้กับ Flexible VMs · ไม่ใช่ตัวเก็บ Database backup",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/autoscaling.htm" },

  { id: "arch-d3-014", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "A web application behind a Load Balancer experiences predictable traffic spikes every weekday from 08:30 to 18:00, and occasional unscheduled flash-sale spikes at night. How should OCI Autoscaling be configured on the Instance Pool?",
    options: [
      "Use Schedule-based Autoscaling to pre-warm capacity before 08:30 on weekdays, OR combine metric-based / scheduled policies appropriately (noting an Instance Pool supports either one metric-based policy or multiple schedule-based policies, so verify cooldown and min/max bounds)",
      "Configure two overlapping Metric-based Autoscaling configurations on the same Instance Pool simultaneously",
      "Terminate the Load Balancer every night at 18:00",
      "Use cloud-init to create new compartments during traffic spikes"
    ],
    answer: [0],
    explanation: "ใน OCI 1 Instance Pool รองรับ Autoscaling Configuration ได้เพียง 1 ตัว (ซึ่งอาจมีหลาย Schedule rules หรือ Metric-based threshold rule ตามประเภท) ดังนั้นกรณีทราฟฟิกตามเวลาแน่นอนใช้ Schedule-based เพื่อ Pre-warm หรือใช้ Metric-based (CPU/Memory) พร้อม Cooldown period ที่เหมาะสมเพื่อรับ Spike ที่คาดเดาไม่ได้",
    wrongWhy: "ไม่สามารถผูก 2 Metric-based Autoscaling configurations พร้อมกันบน Instance Pool เดียวได้ · ห้ามลบ LB ทุกคืน · cloud-init รันตอนบูต ไม่ใช่เครื่องมือ autoscaling",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/autoscalinginstancepools.htm" },

  { id: "arch-d3-015", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "During an Instance Pool scale-in event, a newly launched instance has not yet finished booting and initializing its application, risking premature termination or false metric triggers. Which Autoscaling parameter prevents rapid oscillation (flapping) between scale-out and scale-in?",
    options: [
      "Cooldown period (minimum wait time in seconds, e.g., 300s, between consecutive scaling actions)",
      "Fault Domain affinity locking",
      "Boot Volume VPU auto-tuning",
      "SSH Bastion session TTL"
    ],
    answer: [0],
    explanation: "Cooldown Period (เช่น 300 วินาทีขึ้นไป) บังคับให้ Autoscaling รอหลังจาก Scale-out/Scale-in ก่อนประเมิน Metric และสั่ง Scaling รอบถัดไป เพื่อไม่ให้เกิด Flapping ขณะเครื่องใหม่กำลังบูต",
    wrongWhy: "FD affinity, VPU auto-tune และ Bastion TTL ไม่ได้ควบคุมจังหวะการ Scale ของ Instance Pool",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/autoscaling.htm" },

  { id: "arch-d3-016", domain: "3", objective: "3.2", type: "single", difficulty: "scenario",
    question: "An engineer terminates a Compute VM that held critical OS configuration files on its Boot Volume, making sure NOT to check 'Permanently delete the attached boot volume'. How can they recover the exact OS disk into a new VM in the same AD?",
    options: [
      "Locate the preserved Boot Volume in the compartment and click 'Create Instance' directly from that Boot Volume (or attach it as a block volume to another VM for repair)",
      "Re-run cloud-init on a brand-new platform image, which automatically restores old files",
      "Download the Boot Volume directly from the Internet Gateway",
      "Restore it from VCN Flow Logs"
    ],
    answer: [0],
    explanation: "หากไม่ได้ติ๊กลบ Boot Volume ตอน Terminate ตัว Boot Volume จะยังคงอยู่ใน AD เดิมในสถานะ Detached และสามารถสั่ง Create Instance จาก Boot Volume นั้นได้ทันที (หรือนำไป Attach เป็น Data disk เพื่อกู้ไฟล์)",
    wrongWhy: "cloud-init สร้างใหม่ไม่กู้ไฟล์เก่า · Boot Volume ไม่โหลดผ่าน IGW · Flow Logs ไม่เก็บไฟล์ดิสก์",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/creatinginstancesfrombootvolumes.htm" },

  { id: "arch-d3-017", domain: "3", objective: "3.2", type: "multi", difficulty: "understand",
    question: "Which two statements accurately describe cloud-init user-data scripts on OCI Compute instances? (Choose two)",
    options: [
      "User-data scripts run during the instance's initial boot to install packages, configure services, and pull artifacts automatically",
      "Instance Metadata Service (169.254.169.254) exposes instance metadata and custom metadata/user-data inside the guest OS",
      "cloud-init re-runs the entire user-data script every time the instance is rebooted by default",
      "cloud-init works only on Bare Metal GPU instances and is unsupported on Flexible VMs",
      "User-data is the recommended place to store unencrypted long-term database root passwords"
    ],
    answer: [0, 1],
    explanation: "cloud-init อ่าน User-data และ Metadata จาก Instance Metadata Service (169.254.169.254) และรัน Script ในการบูตครั้งแรก (First boot) เพื่อ Automate การตั้งค่าโดยไม่ต้อง SSH เข้าไปทำเอง",
    wrongWhy: "โดยค่าเริ่มต้น cloud-init user-data scripts รันเฉพาะครั้งแรกตอน Provision ไม่รันซ้ำทุก Reboot · ใช้ได้กับ VM และ BM เกือบทุกตระกูล · ไม่ควรใส่ Secret/Password แบบ Plaintext ใน User-data (ควรใช้ Instance Principal + OCI Vault)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/managingcustomimages.htm" },

  { id: "arch-d3-018", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "An architect wants a Compute instance inside an Instance Pool to move to a different subnet or change its shape cleanly across all future scaled instances. Where must this change be made?",
    options: [
      "Create a new Instance Configuration with the updated shape/subnet and update the Instance Pool to point to the new Instance Configuration",
      "SSH into one running instance in the pool and modify `/etc/oci/shape.conf`",
      "Edit the existing Instance Configuration in-place (Instance Configurations are mutable)",
      "Delete the VCN Route Table and recreate it"
    ],
    answer: [0],
    explanation: "Instance Configuration เป็น Immutable Blueprint จึงแก้ไขในที่เดิมไม่ได้ ต้องสร้าง Instance Configuration เวอร์ชันใหม่แล้วอัปเดต Instance Pool ให้ชี้ไปยัง Configuration ใหม่นั้น",
    wrongWhy: "Instance Configuration แก้ไขในที่เดิมไม่ได้ · ไม่มีไฟล์ `/etc/oci/shape.conf` ควบคุมพูล · Route Table ไม่เกี่ยวกับ Shape",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/updatinginstancepools.htm" },

  { id: "arch-d3-019", domain: "3", objective: "3.2", type: "single", difficulty: "recall",
    question: "When an OCI Compute VM fails to boot due to a misconfigured `/etc/fstab` or firewall lockout, preventing SSH access, which tool lets an administrator access the live serial/boot prompt without needing network reachability to the VM?",
    options: [
      "Instance Console Connection (Serial Console Connection via SSH or Cloud Shell)",
      "OCI Bastion Managed SSH session to private IP",
      "VCN Flow Logs",
      "Service Gateway OSN endpoint"
    ],
    answer: [0],
    explanation: "Instance Console Connection เชื่อมต่อระดับ Serial Console เข้ากับ VM โดยตรงจาก Hypervisor จึงเข้าแก้ไข `/etc/fstab`, Grub หรือ Firewall ได้แม้ OS บูตไม่ขึ้นหรือตัดเครือข่ายตัวเองไปแล้ว",
    wrongWhy: "OCI Bastion ต้องการให้ SSH daemon และ Network ใน Guest OS ทำงานได้ · Flow Logs และ Service Gateway ไม่ให้ Shell เข้าเครื่อง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/serialconsole.htm" },

  { id: "arch-d3-020", domain: "3", objective: "3.2", type: "single", difficulty: "understand",
    question: "How is a Boot Volume sized and encrypted by default when launching an OCI Compute instance from a Platform Image?",
    options: [
      "Default minimum size is ~46.6 GB (47 GB) up to 32 TB, and it is always encrypted at rest with Oracle-managed keys (or optionally Customer-Managed Keys from OCI Vault)",
      "Default size is 10 GB and encryption is disabled unless explicitly purchased",
      "Boot Volumes are stored in Object Storage Archive tier until first boot",
      "Boot Volumes cannot be resized online after instance launch"
    ],
    answer: [0],
    explanation: "Boot Volume มีขนาดเริ่มต้น ~46.6 GB ขยายได้สูงสุดถึง 32 TB (และขยายขนาด Online ได้) พร้อมเข้ารหัส At-rest เสมอด้วย Oracle-managed key หรือ CMK จาก OCI Vault",
    wrongWhy: "ไม่ได้เริ่มที่ 10 GB และปิดการเข้ารหัสไม่ได้ · ไม่ได้อยู่ใน Archive tier · สามารถขยาย Boot Volume แบบ Online ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/bootvolumes.htm" },

  { id: "arch-d3-021", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "You are deploying a stateless 3-tier web application in a single-AD OCI region (such as Singapore or Osaka) and must eliminate single points of failure during planned host maintenance or rack hardware failures. How should the Compute and Load Balancer layers be placed?",
    options: [
      "Use a Regional Subnet and distribute Compute web/app instances across all 3 Fault Domains (FD-1, FD-2, FD-3) behind an OCI Flexible Load Balancer",
      "Place all instances in Fault Domain 1 and rely on Live Migration only",
      "Attach 3 Boot Volumes to a single Compute VM",
      "Create 3 separate VCNs in the same AD and connect them with LPGs"
    ],
    answer: [0],
    explanation: "ใน Single-AD Region ทุก AD มี 3 Fault Domains (FD-1, FD-2, FD-3) ที่แยกแร็ก ฮาร์ดแวร์ ไฟฟ้า และสวิตช์ออกจากกัน การวาง Instance กระจายครบทั้ง 3 FD หลัง Load Balancer บน Regional Subnet ให้ความทนทานระดับ HA ภายใน AD ได้ดีที่สุด",
    wrongWhy: "การวางทุกเครื่องไว้ FD เดียวเสี่ยง Rack/Maintenance outage พร้อมกัน · 3 Boot volumes บน 1 VM ไม่แก้ VM failure · แยก 3 VCN ไม่ช่วยเพิ่ม Hardware isolation",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm#About" },

  { id: "arch-d3-022", domain: "3", objective: "3.3", type: "multi", difficulty: "understand",
    question: "Which two statements accurately describe OCI Compute Live Migration during infrastructure maintenance? (Choose two)",
    options: [
      "Live Migration transparently moves a running VM to another healthy physical host in the same AD without rebooting the guest OS",
      "VMs with Local NVMe (DenseIO), GPU, or Bare Metal instances cannot be live-migrated and instead experience reboot/termination events per maintenance schedule",
      "Live Migration automatically moves instances across OCI Regions during regional outages",
      "Live Migration changes the instance's Private IP and OCID",
      "Live Migration requires shutting down the instance for 30 minutes"
    ],
    answer: [0, 1],
    explanation: "Live Migration ย้าย VM มาตรฐานที่รันอยู่ไปยังโฮสต์ใหม่โดยไม่ Reboot และคงสถานะ Memory/IP/OCID เดิม แต่ Bare Metal, GPU และ DenseIO (ที่มี Local NVMe ติดเครื่อง) ไม่รองรับ Live Migration",
    wrongWhy: "Live Migration ไม่ข้าม Region · ไม่เปลี่ยน Private IP หรือ OCID · ไม่ต้อง Shut down เครื่อง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/Concepts/infrastructuremaintenance.htm" },

  { id: "arch-d3-023", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "A company is deploying microservices on Oracle Container Engine for Kubernetes (OKE) and wants zero operational burden for patching Kubernetes worker node OSes, managing VM instances, or capacity-planning worker nodes, paying only per Pod vCPU/RAM. Which OKE node type should they select?",
    options: [
      "OKE Virtual Nodes (Serverless Kubernetes)",
      "OKE Self-Managed Nodes",
      "OKE Managed Nodes on Bare Metal GPU shapes",
      "Standalone Compute Instance Pool without Kubernetes"
    ],
    answer: [0],
    explanation: "OKE Virtual Nodes เป็น Serverless Pod runtime ใน OKE ที่ Oracle จัดการ Node OS, Patching, Scaling และ Isolation ระดับ Pod ให้ทั้งหมด โดยลูกค้าดูแลแค่ Kubernetes Pods/Manifests",
    wrongWhy: "Self-Managed Nodes ลูกค้าต้องดูแลและ Patch เองทั้งหมด · Managed Nodes ยังต้องจัดการ Node Pool/Capacity ของ VM อยู่ · Instance Pool ไม่ใช่ Kubernetes",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/ContEng/Concepts/contengvirtualnodes.htm" },

  { id: "arch-d3-024", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "Compare OCI Compute, Container Instances, OKE, and OCI Functions: When is OCI Container Instances the best architectural fit?",
    options: [
      "Running containerized workloads or microservices directly without managing VMs or Kubernetes control planes/clusters, when full Kubernetes orchestration is not needed",
      "Running a 500-node Kubernetes cluster requiring custom CRDs, Istio service mesh, and StatefulSets",
      "Running short (< 5 minutes) event-driven scripts triggered only by Object Storage uploads",
      "Running Oracle Database Enterprise Edition with RAC"
    ],
    answer: [0],
    explanation: "Container Instances เหมาะกับการรัน Container แบบ Serverless ที่ต้องการความเรียบง่ายและทำงานต่อเนื่องได้โดยไม่ต้องสร้าง/ดูแล Kubernetes Cluster (OKE) และไม่ติด Time-limit สั้นแบบ Functions",
    wrongWhy: "งาน 500-node K8s + Service Mesh/CRDs ต้องใช้ OKE · งานสั้น event-driven ไม่กี่วินาที-นาทีเหมาะกับ Functions · Oracle DB RAC ต้องใช้ Exadata/Base DB",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/container-instances/home.htm" },

  { id: "arch-d3-025", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "An architect builds a serverless API backend using OCI Functions triggered via HTTPS requests from external mobile clients, needing JWT authentication, rate limiting, and CORS handling without writing boilerplate code inside the functions. Which service sits in front of OCI Functions?",
    options: [
      "OCI API Gateway",
      "OCI Network Load Balancer",
      "OCI Service Gateway",
      "OCI Local Peering Gateway"
    ],
    answer: [0],
    explanation: "OCI API Gateway ให้ HTTPS Endpoint แบบ Managed อยู่ด้านหน้า Functions/HTTP Backends/OKE พร้อมฟีเจอร์ JWT/OAuth Validation, Rate Limiting, CORS และ Request/Response Transformation",
    wrongWhy: "NLB เป็น L3/L4 ไม่ตรวจสอบ JWT หรือ CORS · Service Gateway และ LPG ไม่ใช่ API proxy",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/APIGateway/Concepts/apigatewayoverview.htm" },

  { id: "arch-d3-026", domain: "3", objective: "3.3", type: "single", difficulty: "understand",
    question: "Why might an OKE architect choose 'VCN-Native Pod Networking' over 'Flannel Overlay' CNI when deploying production Kubernetes clusters?",
    options: [
      "VCN-Native Pod Networking assigns each Pod a real routable VCN private IP, providing lower latency, higher throughput, and direct NSG/VCN Flow Log visibility per Pod",
      "Flannel Overlay assigns public IPv4 addresses to every Pod by default",
      "VCN-Native Pod Networking requires zero IP addresses from any subnet",
      "Flannel Overlay is the only CNI supported with Load Balancers"
    ],
    answer: [0],
    explanation: "VCN-Native Pod Networking ให้ Pod แต่ละตัวได้ Private IP จริงจาก Subnet ของ VCN จึงตัด Overhead ของ VXLAN Encapsulation ออก คุยตรงกับ DB/On-prem ได้ และใช้ NSG + Flow Logs ควบคุมระดับ Pod ได้เลย",
    wrongWhy: "Flannel ไม่ได้แจก Public IP ให้ Pod · VCN-Native ใช้ IP จาก Pod Subnet ค่อนข้างมาก (จึงต้องวางแผน CIDR ดีๆ) · Load Balancer ใช้ได้กับทั้งสองแบบ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/ContEng/Concepts/contengnetworkconfig.htm" },

  { id: "arch-d3-027", domain: "3", objective: "3.3", type: "multi", difficulty: "understand",
    question: "Which two statements are true about OCI OS Management Hub? (Choose two)",
    options: [
      "It provides centralized patch management, package updates, and compliance reporting across OCI Compute instances, on-premises, and third-party cloud Linux/Windows hosts",
      "It uses Management Stations (or direct OSN access) to stage software sources and schedule automated patching windows across instance groups",
      "It replaces VCN Security Lists to block network intrusions",
      "It automatically converts Windows instances into Oracle Linux instances",
      "It is available only for Bare Metal GPU instances"
    ],
    answer: [0, 1],
    explanation: "OCI OS Management Hub (รุ่นใหม่แทน OS Management เดิม) บริหารจัดการ Patch, Software Sources, Lifecycle Stages และ Compliance แบบรวมศูนย์ทั้งบน OCI, On-prem และ Hybrid Cloud โดยจัดกลุ่มและตั้ง Scheduled Jobs ได้",
    wrongWhy: "ไม่ใช่ Firewall แทน Security List · ไม่แปลง OS · รองรับทั้ง VM และ Bare Metal รวมถึง Hybrid hosts",
    refLink: "https://docs.oracle.com/en-us/iaas/osmh/doc/overview.htm" },

  { id: "arch-d3-028", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "In an OCI Functions deployment, an application calls a function infrequently—only once every two hours—and suffers a 3–5 second 'cold start' latency on the first invocation. What is an OCI-native feature to minimize cold start latency for latency-sensitive functions?",
    options: [
      "Enable Provisioned Concurrency on the OCI Function to keep execution containers warm in memory",
      "Increase the VCN CIDR from /24 to /16",
      "Attach a 32 TB Block Volume directly to the OCI Function",
      "Switch the Function runtime to Bare Metal DenseIO"
    ],
    answer: [0],
    explanation: "OCI Functions รองรับ **Provisioned Concurrency** เพื่อสำรองจำนวน Execution Units ให้พร้อมทำงานตลอดเวลา ลดปัญหา Cold Start สำหรับฟังก์ชันที่ไวต่อความหน่วง",
    wrongWhy: "ขนาด VCN CIDR ไม่เกี่ยวกับ Cold start · Functions ไม่ต่อ Block Volume โดยตรง · Functions เป็น Serverless ไม่ได้รันบน Bare Metal ที่ลูกค้าเลือกเอง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Functions/Tasks/functionsusingprovisionedconcurrency.htm" },

  { id: "arch-d3-029", domain: "3", objective: "3.3", type: "single", difficulty: "scenario",
    question: "A multi-AD OCI region (e.g., Frankfurt) hosts a mission-critical stateful application with strict 99.99% availability requirements. How should the Compute tier be architected to survive a complete Availability Domain failure?",
    options: [
      "Deploy active compute nodes (via Instance Pool or Kubernetes nodes) across multiple Availability Domains (AD-1, AD-2, AD-3) within a Regional Subnet behind a multi-AD Load Balancer",
      "Deploy all compute nodes across 3 Fault Domains inside AD-1 only",
      "Create an Object Storage Lifecycle policy on the Boot Volumes",
      "Configure a NAT Gateway in AD-1 and an Internet Gateway in AD-2"
    ],
    answer: [0],
    explanation: "การรับมือความล้มเหลวระดับทั้ง Availability Domain (ตึก/ศูนย์ข้อมูลหนึ่งพัง) ต้องกระจาย Workload ข้ามหลาย AD (Multi-AD) ใน Region เดียวกัน โดยมี Load Balancer อยู่ด้านหน้าคอยกระจายและทำ Health Check",
    wrongWhy: "3 Fault Domains ใน AD เดียวกันป้องกัน Rack/Host failure ภายใน AD นั้น แต่ถ้าทั้ง AD ล่มจะกระทบทั้งหมด · Lifecycle policy ใช้กับ Object Storage ไม่ใช่ Compute HA · NAT/IGW เป็นระดับ Regional อยู่แล้ว",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/General/Concepts/regions.htm" },

  { id: "arch-d3-030", domain: "3", objective: "3.3", type: "single", difficulty: "recall",
    question: "What is the maximum execution timeout per single invocation of an OCI Function?",
    options: [
      "300 seconds (5 minutes)",
      "15 minutes (900 seconds)",
      "60 seconds (1 minute)",
      "Unlimited execution duration"
    ],
    answer: [0],
    explanation: "OCI Functions กำหนด Timeout สูงสุดต่อการเรียก 1 ครั้งไว้ที่ 300 วินาที (5 นาที) (ค่าเริ่มต้น 30 วินาที ปรับได้สูงสุด 300 วินาที) หากงานใช้เวลานานกว่านั้นควรใช้ Container Instances หรือ OKE",
    wrongWhy: "15 นาทีเป็นขีดจำกัดของคู่แข่งบางราย แต่ OCI Functions สูงสุด 300 วินาที",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Functions/Concepts/functionsoverview.htm" },

  /* ================= DOMAIN 4 — Storage Solutions (30) ================= */

  { id: "arch-d4-001", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "In OCI Block Volume Elastic Performance, which VPU (Volume Performance Units) per GB tiers correspond to Lower Cost, Balanced, Higher Performance, and Ultra High Performance?",
    options: [
      "0 VPU (Lower Cost), 10 VPU (Balanced - default), 20 VPU (Higher Performance), and 30–120 VPU (Ultra High Performance)",
      "1 VPU (Lower Cost), 5 VPU (Balanced), 10 VPU (Higher), 50 VPU (Ultra)",
      "10 VPU (Lower Cost), 20 VPU (Balanced), 40 VPU (Higher), 100 VPU (Ultra)",
      "0 VPU (Lower Cost), 50 VPU (Balanced), 100 VPU (Higher), 200 VPU (Ultra)"
    ],
    answer: [0],
    explanation: "OCI Block Volume ใช้หน่วย VPU/GB: 0 VPU = Lower Cost (Throughput workload), 10 VPU = Balanced (ค่าเริ่มต้น), 20 VPU = Higher Performance และ 30–120 VPU = Ultra High Performance (ต้องใช้ Multipath iSCSI หรือสเปกที่รองรับสำหรับระดับสูงสุด)",
    wrongWhy: "ตัวเลข VPU อื่นๆ ไม่ตรงตามสเปก Elastic Performance ของ OCI",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/blockvolumeperformance.htm" },

  { id: "arch-d4-002", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "A transactional database runs on a 2 TB Block Volume configured at 10 VPU/GB (Balanced) and starts hitting IOPS throttling during month-end batch processing. The DBA wants to increase IOPS/throughput immediately WITHOUT detaching the volume or rebooting the VM. What should they do?",
    options: [
      "Dynamically change the Block Volume's VPU/GB from 10 to 20 (or enable Performance Auto-Tune) online without detaching",
      "Back up the volume, create a new 2 TB volume at 20 VPU, shut down the DB, and swap attachments",
      "Enable Cross-Region Asynchronous Replication to double local IOPS",
      "Convert the Block Volume into an Object Storage Archive bucket"
    ],
    answer: [0],
    explanation: "Elastic Performance บน Block Volume รองรับการปรับ VPU/GB แบบ Online (Dynamic Performance Scaling) ได้ทันทีโดยไม่ต้อง Detach หรือ Reboot และยังมี Detached/Performance Auto-Tune ช่วยปรับ VPU อัตโนมัติตาม Demand หรือเมื่อ Detach",
    wrongWhy: "ไม่จำเป็นต้อง Downtime เพื่อสร้างใหม่ · Cross-region replication ไม่ได้เพิ่ม IOPS · Object Storage ไม่ใช่ Block storage สำหรับ Database",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/blockvolumeelasticperformance.htm" },

  { id: "arch-d4-003", domain: "4", objective: "4.1", type: "multi", difficulty: "understand",
    question: "Compare Block Volume attachment types: Which two statements accurately distinguish iSCSI vs Paravirtualized attachments? (Choose two)",
    options: [
      "iSCSI attachments offer the highest IOPS and throughput (and support Multipath for Ultra High Performance 30–120 VPU) because I/O bypasses hypervisor emulation via software iSCSI",
      "Paravirtualized attachments are simpler to configure (no guest iSCSI initiator commands needed) and work automatically upon attachment on Linux and Windows",
      "Paravirtualized attachments achieve higher maximum IOPS than Multipath iSCSI attachments",
      "iSCSI attachments do not require any OS commands inside the guest VM",
      "Only Paravirtualized attachments support Volume Encryption at rest"
    ],
    answer: [0, 1],
    explanation: "iSCSI ให้ประสิทธิภาพสูงสุด (จำเป็นสำหรับ Ultra High Performance และ Bare Metal) โดยต้องรัน `iscsiadm` ใน OS; ส่วน Paravirtualized ง่ายต่อการใช้งาน (OS เห็นดิสก์ทันทีหลัง Attach โดยไม่ต้อง config iSCSI) เหมาะกับงานทั่วไปจนถึง Balanced/Higher",
    wrongWhy: "iSCSI (โดยเฉพาะ Multipath) แรงกว่า Paravirtualized · iSCSI ต้องรันคำสั่งเชื่อม target ใน guest OS (หรือ OCI Cloud Agent ช่วย) · ทั้งสองแบบเข้ารหัสที่ Storage layer เหมือนกัน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/attachingvolumes.htm" },

  { id: "arch-d4-004", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "An architect attaches a single Block Volume simultaneously to 4 Compute instances in Read/Write Shareable mode WITHOUT deploying a cluster-aware filesystem (such as OCFS2 or GFS2), using standard ext4 instead. What will happen?",
    options: [
      "Filesystem corruption and data loss will occur because standard filesystems like ext4/XFS assume exclusive block ownership and do not coordinate concurrent writes across hosts",
      "OCI Block Storage automatically installs a distributed lock manager inside ext4",
      "The 4 instances will transparently mirror writes as Read-Only snapshots",
      "OCI refuses to attach the volume in Read/Write mode unless ext4 is formatted"
    ],
    answer: [0],
    explanation: "Multi-attach Block Volume แบบ Read/Write Shareable อนุญาตให้หลาย Instance เขียนลง Block เดียวกันพร้อมกันได้ แต่ตัว OCI ไม่ได้ล็อกระดับ Filesystem — หากใช้ ext4/XFS ธรรมดา Metadata จะชนกันและพังทันที จึงต้องใช้ Cluster-aware filesystem (เช่น OCFS2, GFS2) หรือใช้ Read-Only Shareable mode หรือเปลี่ยนไปใช้ File Storage Service (FSS)",
    wrongWhy: "OCI ไม่ใส่ Lock manager ให้ ext4 · ไม่แปลงเป็น Snapshot อัตโนมัติ · OCI อนุญาตให้ Attach ได้และเป็นความรับผิดชอบของลูกค้าเรื่อง Cluster filesystem",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/shareablevolumes.htm" },

  { id: "arch-d4-005", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "What is the key architectural difference between an OCI Block Volume Clone and a Block Volume Backup?",
    options: [
      "A Clone creates a new independent Block Volume immediately in the same AD (point-in-time copy usable right away while hydrating in the background); a Backup writes point-in-time data to Object Storage for durable retention and cross-region restore",
      "A Clone can be restored directly across OCI Regions without Volume Replication, whereas a Backup cannot",
      "A Backup can be attached directly to a Compute instance as a live disk without restoring",
      "A Clone stops the source volume for several hours during copy"
    ],
    answer: [0],
    explanation: "Clone สร้าง Volume ใหม่ทันทีใน AD เดียวกัน (ใช้งานได้เกือบทันทีแบบ Lazy hydration) เหมาะกับ Dev/Test; ส่วน Backup เก็บข้อมูลลง Object Storage แยกต่างหาก จึงทนทานและ Copy ข้าม Region ได้ แต่ต้อง Restore กลับมาเป็น Volume ก่อนจึงจะ Attach ได้",
    wrongWhy: "Clone อยู่ใน AD เดิม ไม่ข้าม Region · Backup Attach ตรงกับ VM ไม่ได้ · Clone ไม่ต้องหยุด Source Volume นาน",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/volumebackups.htm" },

  { id: "arch-d4-006", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "An ERP application runs on an instance with 1 Boot Volume and 4 Data Block Volumes. During backup or cross-region DR replication, all 5 volumes must maintain crash-consistent point-in-time state across the entire volume set. Which OCI feature solves this?",
    options: [
      "Group the Boot Volume and all 4 Block Volumes into an OCI Volume Group, then create Volume Group Backups or enable Volume Group Cross-Region Asynchronous Replication",
      "Schedule 5 separate single-volume backups 1 minute apart",
      "Put all 5 volumes inside the same Object Storage Lifecycle Policy",
      "Create a Local Peering Gateway between the Boot Volume and Block Volumes"
    ],
    answer: [0],
    explanation: "Volume Groups รวม Boot Volume และหลาย Data Block Volumes เข้าด้วยกัน เพื่อทำ Point-in-time Backup, Clone และ Cross-Region Asynchronous Replication แบบประสานเวลาเดียวกันทั้งชุด (Crash-consistent group snapshot/backup)",
    wrongWhy: "การ Backup แยกทีละก้อนมีเวลาคลาดเคลื่อนทำให้ข้อมูล ERP ไม่สอดคล้องกัน (Inconsistent) · Object Storage Lifecycle และ LPG ไม่เกี่ยวกับ Block Volume consistency",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/volumegroups.htm" },

  { id: "arch-d4-007", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "What happens after you increase the provisioned size of an attached OCI Block Volume from 500 GB to 1 TB in the OCI Console?",
    options: [
      "The block device expands online, and you must then extend the partition/filesystem inside the guest OS (e.g., `oci-growfs` or `resize2fs`/`xfs_growfs`) for the OS to use the new capacity",
      "The OS filesystem automatically shrinks by 500 GB",
      "You must reformat the volume and lose existing data",
      "Block Volumes cannot be expanded online and can only be shrunk"
    ],
    answer: [0],
    explanation: "Block Volume สามารถขยายขนาด (Online Resize) ได้โดยไม่ต้อง Unmount แต่ต้องสั่ง Rescan/Extend Partition และ Filesystem ภายใน OS (เช่น ใช้ `oci-growfs`) และ Block Volume ไม่รองรับการย่อขนาด (Shrink)",
    wrongWhy: "ไม่สูญเสียข้อมูล · ไม่ย่อขนาดได้ (ขยายได้อย่างเดียว)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm" },

  { id: "arch-d4-008", domain: "4", objective: "4.1", type: "single", difficulty: "recall",
    question: "What is the maximum size of a single OCI Block Volume and how many Block Volumes can typically be attached to a single Compute instance (depending on shape)?",
    options: [
      "50 GB minimum to 32 TB maximum per volume; up to 32 volumes per instance",
      "1 GB minimum to 16 TB maximum per volume; up to 8 volumes per instance",
      "100 GB minimum to 64 TB maximum per volume; up to 64 volumes per instance",
      "50 GB minimum to 4 TB maximum per volume; up to 16 volumes per instance"
    ],
    answer: [0],
    explanation: "Block Volume 1 ก้อนมีขนาดตั้งแต่ 50 GB ถึง 32 TB และ 1 Compute Instance สามารถต่อ Block Volume ได้สูงสุด 32 ก้อน (รวมความจุสูงสุดถึง 1 PB ต่อ Instance)",
    wrongWhy: "ตัวเลข 16 TB / 64 TB / 4 TB ไม่ตรงกับสเปกของ OCI Block Volume",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/overview.htm" },

  { id: "arch-d4-009", domain: "4", objective: "4.1", type: "single", difficulty: "scenario",
    question: "A company requires low-RPO disaster recovery for critical Block Volumes across OCI regions (e.g., Tokyo to Osaka) without running manual backup/copy scripts every hour. Which Block Storage feature automates continuous block-level replication across regions?",
    options: [
      "Block Volume / Volume Group Cross-Region Asynchronous Replication",
      "Paravirtualized Volume Attachment across regions",
      "Block Volume Ephemeral Auto-Tune",
      "VCN Remote Peering Connection attached directly to the iSCSI portal"
    ],
    answer: [0],
    explanation: "Cross-Region Asynchronous Replication บน Block Volume / Volume Group จะซิงค์การเปลี่ยนแปลงข้อมูลระดับ Block ข้าม Region ให้ต่อเนื่องอัตโนมัติ (RPO มักอยู่ในหลักนาที) และสามารถ Activate Replica ใน Region ปลายทางเมื่อเกิด DR",
    wrongWhy: "Paravirtualized attach ข้าม Region ไม่ได้ · Auto-Tune ปรับ VPU ไม่ได้ทำ DR · RPC เชื่อม VCN ไม่ใช่ Block replication service",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/volumereplication.htm" },

  { id: "arch-d4-010", domain: "4", objective: "4.1", type: "single", difficulty: "understand",
    question: "What is the difference between Block Volume 'Detached Volume Auto-Tune' and 'Performance-Based Auto-Tune'?",
    options: [
      "Detached Volume Auto-Tune drops VPU to 0 when unattached to save cost and restores the original VPU upon re-attachment; Performance-Based Auto-Tune dynamically raises/lowers VPU between configured bounds based on live workload demand",
      "Detached Volume Auto-Tune deletes unattached volumes after 7 days",
      "Performance-Based Auto-Tune only works on Archive Object Storage buckets",
      "Both features permanently lock the volume at 120 VPU"
    ],
    answer: [0],
    explanation: "Detached Auto-Tune ช่วยประหยัดเงินโดยปรับ Volume ที่ไม่ได้ Attach ลดลงเหลือ 0 VPU ชั่วคราวแล้วคืนค่าเดิมตอน Attach กลับ ส่วน Performance-Based Auto-Tune ปรับ VPU ขึ้น-ลงอัตโนมัติตาม Load จริงขณะกำลังใช้งาน",
    wrongWhy: "ไม่ลบ Volume · ใช้กับ Block Volume ไม่ใช่ Object Storage · ไม่ได้ล็อกที่ 120 VPU",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Block/Concepts/blockvolumeautotune.htm" },

  { id: "arch-d4-011", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "How do OCI Object Storage storage tiers (Standard, Infrequent Access, Archive) and Auto-Tiering work?",
    options: [
      "Standard is hot with immediate retrieval; Infrequent Access is cheaper storage with immediate retrieval + retrieval fee and minimum retention period (31 days); Archive is lowest-cost cold storage requiring a restore operation (up to ~1 hour) and minimum 90-day retention; Auto-Tiering automatically moves objects between Standard and IA based on access patterns without retrieval fees",
      "Archive tier provides instant millisecond reads without restoring",
      "Infrequent Access objects are deleted automatically after 31 days",
      "Auto-Tiering moves objects directly into Block Volumes"
    ],
    answer: [0],
    explanation: "Standard = Hot (ไม่เสียค่าดึง, ไม่มีขั้นต่ำ); Infrequent Access = เก็บถูกกว่า โหลดทันทีได้ (มีค่าดึงข้อมูล + ขั้นต่ำ 31 วัน); Archive = เย็นสุด ถูกสุด ต้องสั่ง Restore ก่อนอ่านและขั้นต่ำ 90 วัน; Auto-Tiering ย้ายระหว่าง Standard <-> IA อัตโนมัติตามการใช้งานและยกเว้นค่า Retrieval fee",
    wrongWhy: "Archive อ่านทันทีไม่ได้ต้อง Restore ก่อน · 31 วันคือ Minimum retention (คิดค่าเก็บขั้นต่ำแม้ลบก่อน) ไม่ใช่การลบทิ้งอัตโนมัติ · Auto-Tiering อยู่ใน Object Storage เอง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Concepts/understandingstoragetiers.htm" },

  { id: "arch-d4-012", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "Financial regulatory compliance mandates that audit logs written to an OCI Object Storage bucket MUST NOT be modified or deleted by ANY user—including Tenancy Administrators—for 7 years (WORM: Write Once, Read Many). Which feature enforces this?",
    options: [
      "Object Storage Time-Bound Retention Rules locked permanently (Retention Rule Lock)",
      "Object Versioning alone without Retention Rules",
      "An IAM policy omitting DELETE permissions for standard groups",
      "Cross-Region Replication to a second bucket"
    ],
    answer: [0],
    explanation: "Retention Rules แบบ Time-bound ที่สั่ง **Lock** แล้วจะบังคับ WORM อย่างสมบูรณ์: ห้ามลบ ห้ามเขียนทับ และห้ามย่อระยะเวลา Retention แม้กระทั่ง Tenancy Administrator ก็แก้หรือลบ Rule ไม่ได้จนกว่าจะครบ 7 ปี",
    wrongWhy: "Object Versioning เก็บประวัติเวอร์ชัน แต่ Admin ยังลบเวอร์ชันได้ · IAM Policy สามารถถูกแก้กลับโดย Tenancy Admin · Replication ช่วยสำเนาข้าม Region ไม่ได้ห้ามลบที่ต้นทาง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingretentionrules.htm" },

  { id: "arch-d4-013", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "An external vendor needs to upload a 25 GB dataset file directly into a private OCI Object Storage bucket over HTTPS for the next 24 hours, without creating an OCI IAM user or sharing API keys. How should this be implemented?",
    options: [
      "Create a Pre-Authenticated Request (PAR) scoped to the target bucket or object prefix with Write permission and a 24-hour expiration",
      "Make the entire bucket Public (Read/Write) for 24 hours",
      "Create a Dynamic Group for the vendor's external laptop IP address",
      "Share the Tenancy Administrator's Auth Token"
    ],
    answer: [0],
    explanation: "Pre-Authenticated Request (PAR) สร้าง URL เฉพาะที่มีวันหมดอายุและขอบเขตสิทธิ์ (Read, Write, Read/Write, List) ให้บุคคลภายนอกอัปโหลด/ดาวน์โหลดไฟล์ได้อย่างปลอดภัยโดยไม่ต้องเปิด Bucket เป็น Public หรือสร้าง IAM User",
    wrongWhy: "ห้ามเปิด Bucket Public · Dynamic Group ใช้ระบุตัวตนทรัพยากรภายใน OCI ไม่ใช่เครื่องภายนอก · ห้ามแชร์ Admin Auth Token",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests.htm" },

  { id: "arch-d4-014", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "What is the maximum single-object upload size in OCI Object Storage, and why should Multipart Upload be used for objects larger than 100 MB?",
    options: [
      "Maximum object size is 10 TiB; Multipart Upload splits large files into parallel parts (up to 10,000 parts) for higher throughput and automatic retry of failed parts without restarting the entire upload",
      "Maximum object size is 5 GB; Multipart Upload converts objects into NFS mounts",
      "Maximum object size is 1 TiB; Multipart Upload bypasses IAM authentication",
      "Multipart Upload is required only for objects smaller than 1 MB"
    ],
    answer: [0],
    explanation: "OCI Object Storage เก็บ 1 Object ได้ใหญ่สุดถึง 10 TiB การทำ Multipart Upload แบ่งอัปโหลดเป็นหลาย Part พร้อมกันแบบ Parallel ทำให้เร็วขึ้นและ Resume/Retry เฉพาะ Part ที่ตกหล่นได้",
    wrongWhy: "ไม่ใช่ 5 GB หรือ 1 TiB · Multipart ไม่แปลงเป็น NFS และยังต้องผ่าน IAM/PAR ปกติ · ใช้กับไฟล์ใหญ่ (แนะนำ >100 MB, บังคับสำหรับ Single PUT ที่เกิน 50 GiB)",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingmultipartuploads.htm" },

  { id: "arch-d4-015", domain: "4", objective: "4.2", type: "multi", difficulty: "understand",
    question: "Which two statements accurately describe Object Storage Cross-Region Replication and Object Lifecycle Management? (Choose two)",
    options: [
      "Object Storage Replication is asynchronous from a source bucket to a destination bucket (same or different region) and requires an IAM policy authorizing the Object Storage service in that region to manage objects",
      "Object Lifecycle Management rules can transition objects to Infrequent Access or Archive tiers, or delete objects/uncommitted multipart uploads automatically after a specified age",
      "Replication synchronizes deletions immediately in synchronous lock-step before returning HTTP 200 to the client",
      "A single destination bucket can accept active replication streams from multiple source buckets simultaneously",
      "Lifecycle rules can transition objects from Archive directly back to Standard automatically without restore"
    ],
    answer: [0, 1],
    explanation: "Object Storage Replication เป็น Asynchronous ต้องให้ IAM Policy (`Allow service objectstorage-<region> to manage object-family`) และ 1 Destination bucket รับ Replication ได้จาก 1 Source (One-way) ส่วน Lifecycle Management ย้าย Tier หรือลบ Object/Multipart ที่ค้างตามอายุ",
    wrongWhy: "Replication เป็น Async ไม่ใช่ Sync lock-step · ปลายทาง 1 Bucket รับได้ 1 Replication policy (ไม่รองรับ Many-to-One หรือ Bidirectional loop) · Archive ต้อง Restore เพื่ออ่าน ไม่ใช่ Lifecycle ย้อนกลับไป Standard อัตโนมัติ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingreplication.htm" },

  { id: "arch-d4-016", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "A security team notices that an Object Storage bucket has high storage charges even though `oci os object list` shows only 50 GB of active files. Inspecting the bucket reveals thousands of old overwritten files and aborted large transfers. Which two features explain and resolve this?",
    options: [
      "Object Versioning retained previous versions and uncommitted Multipart Uploads accumulated; add a Lifecycle Management rule to delete previous object versions and abort uncommitted multipart uploads after X days",
      "Block Volume Snapshots are being billed inside the Object Storage bucket",
      "The bucket's Namespace changed unexpectedly",
      "The VCN Service Gateway duplicated every object 10 times"
    ],
    answer: [0],
    explanation: "เมื่อเปิด Object Versioning ไฟล์เก่าที่ถูกเขียนทับ/ลบจะยังอยู่เป็น Previous Versions และคิดค่า Storage รวมถึง Multipart Upload ที่ค้างไม่จบ (Uncommitted) ก็กินพื้นที่เช่นกัน ต้องตั้ง Lifecycle Policy ลบ Previous Versions และ Abort Uncommitted Multipart Uploads ตามอายุ",
    wrongWhy: "Block snapshots ไม่ปนใน list bucket ส่วนตัวของลูกค้าแบบนี้ · Namespace เปลี่ยนไม่ได้ · Service Gateway ไม่ทำไฟล์ซ้ำ",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usinglifecyclepolicies.htm" },

  { id: "arch-d4-017", domain: "4", objective: "4.2", type: "single", difficulty: "recall",
    question: "Which statement is true about an OCI Object Storage Namespace?",
    options: [
      "It is a system-generated, globally unique, immutable identifier assigned per tenancy across all regions",
      "It can be renamed freely whenever a new bucket is created",
      "Every compartment has its own separate Object Storage Namespace",
      "Bucket names must be globally unique across all OCI customers without a namespace"
    ],
    answer: [0],
    explanation: "Object Storage Namespace ถูกสร้างให้อัตโนมัติแบบ Unique ระดับโลกต่อ 1 Tenancy (ใช้เหมือนกันทุก Region) และแก้ไขไม่ได้ ส่วนชื่อ Bucket ต้อง Unique ภายใน Namespace+Compartment/Region ของคุณ",
    wrongWhy: "เปลี่ยนชื่อ Namespace ไม่ได้ · ไม่แยกตาม Compartment · ชื่อ Bucket ไม่จำเป็นต้องซ้ำไม่ได้กับลูกค้าคนอื่นเพราะมี Namespace คั่นอยู่",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Concepts/understandingnamespaces.htm" },

  { id: "arch-d4-018", domain: "4", objective: "4.2", type: "single", difficulty: "scenario",
    question: "An application hosted in AWS S3 wants to migrate 20 TB of data into OCI Object Storage using existing S3 SDK tooling with minimal code changes. Which OCI Object Storage capability supports this?",
    options: [
      "OCI Object Storage Amazon S3 Compatibility API using a designated S3-compatible bucket/compartment and Customer Secret Keys",
      "Mount the Object Storage bucket directly over NFSv3",
      "Attach the Object Storage bucket as an iSCSI Block Volume",
      "Use OCI Bastion SOCKS5 proxy as an S3 translator"
    ],
    answer: [0],
    explanation: "OCI Object Storage มี S3 Compatibility API Endpoint ประจำ Region ให้ใช้ร่วมกับ Customer Secret Keys ทำให้เครื่องมือหรือ SDK ที่คุย S3 สามารถย้าย/เขียนลง OCI Bucket ได้ทันที",
    wrongWhy: "Object Storage ไม่ใช่ NFS หรือ Block iSCSI · Bastion ไม่ได้แปลงโปรโตคอล S3",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/s3compatibleapi.htm" },

  { id: "arch-d4-019", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "When an Object Storage bucket is configured to emit Object Events, what automation workflow can react immediately whenever a new CSV file is uploaded?",
    options: [
      "Create an OCI Events rule matching `com.oraclecloud.objectstorage.createobject` (filtered by bucket name) to trigger an OCI Function or Notification",
      "Configure a VCN Route Table to push HTTP POST notifications",
      "Enable Retention Rules to execute Python code",
      "Attach an Instance Pool directly to the bucket"
    ],
    answer: [0],
    explanation: "เมื่อเปิด 'Emit Object Events' บน Bucket บริการ OCI Events Service จะจับ Event การสร้าง/อัปเดต/ลบ Object และสั่ง Trigger OCI Functions, Streaming หรือ Notifications ได้แบบ Event-driven ทันที",
    wrongWhy: "Route Table, Retention Rules และ Instance Pool ไม่รันโค้ดจาก Object Events",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/managingbuckets.htm" },

  { id: "arch-d4-020", domain: "4", objective: "4.2", type: "single", difficulty: "understand",
    question: "If you want to restore an object from the OCI Object Storage Archive tier so clients can download it, how long can the restore take and how long does the restored copy remain readable?",
    options: [
      "Restore completes within up to 1 hour, and the restored copy stays readable for the configured duration (default 24 hours, configurable from 1 to 240 hours)",
      "Restore takes 24 hours minimum and makes the object permanently Standard tier",
      "Restore happens in 10 milliseconds automatically on GET request",
      "Restored objects stay readable for only 5 minutes"
    ],
    answer: [0],
    explanation: "การสั่ง Restore จาก Archive ใช้เวลาสูงสุดประมาณไม่เกิน 1 ชั่วโมง (และยังคงเก็บต้นฉบับใน Archive) โดยกำหนดระยะเวลาที่เปิดให้อ่านได้ (Restore hours) ตั้งแต่ 1 ถึง 240 ชั่วโมง (ค่าเริ่มต้น 24 ชม.)",
    wrongWhy: "ไม่ได้ย้ายกลับเป็น Standard ถาวร (ยกเว้นสั่งเปลี่ยน Tier แยกหลัง Restore) · ไม่ได้อ่านทันทีใน 10 ms · ไม่ใช่แค่ 5 นาที",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/restoringobjects.htm" },

  { id: "arch-d4-021", domain: "4", objective: "4.3", type: "multi", difficulty: "recall",
    question: "Compute instances in Subnet A need to mount an OCI File Storage Service (FSS) Mount Target located in Subnet B over NFSv3. Which two sets of network security ports must be allowed in Security Lists or NSGs between the clients and the Mount Target? (Choose two)",
    options: [
      "TCP ports 111 and 2048–2050 (ingress to Mount Target, plus stateless egress if applicable)",
      "UDP ports 111 and 2048 (ingress to Mount Target, plus stateless egress if applicable)",
      "TCP port 445 only (SMB)",
      "TCP port 3260 only (iSCSI)",
      "TCP port 1521 (Oracle Net)"
    ],
    answer: [0, 1],
    explanation: "OCI File Storage (NFSv3 + NLM + Mountd + Portmapper) ต้องเปิด Security List/NSG สำหรับ **TCP 111, 2048, 2049, 2050** และ **UDP 111, 2048** (Stateful หรือเปิด Egress กลับด้วยหากใช้ Stateless)",
    wrongWhy: "พอร์ต 445 คือ SMB, 3260 คือ iSCSI (Block Volume), 1521 คือ Oracle Database Listener",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Tasks/configuringVCN.htm" },

  { id: "arch-d4-022", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "A 20-node application tier across 3 Availability Domains in Ashburn needs simultaneous shared Read/Write POSIX file access to a single directory tree (e.g., `/mnt/shared_uploads`), scaling automatically from 100 GB to 50 TB without pre-provisioning capacity. Which OCI storage service should be used?",
    options: [
      "OCI File Storage Service (FSS) mounted via NFSv3",
      "Multi-attach Read/Write Block Volume with standard ext4",
      "Object Storage Standard Bucket accessed via iSCSI",
      "Local NVMe DenseIO drives"
    ],
    answer: [0],
    explanation: "OCI File Storage Service (FSS) เป็น Distributed Shared File System แบบ NFSv3 ที่หลาย Instance ข้ามทุก AD ใน Region สามารถ Mount พร้อมกันแบบ Read/Write ได้ โดย Scale ความจุอัตโนมัติ (จ่ายเท่าที่ใช้จริง ไม่มีขั้นต่ำต้องจองล่วงหน้า)",
    wrongWhy: "Block Volume + ext4 พังเมื่อต่อหลายเครื่อง R/W และจำกัดอยู่ใน AD เดียว · Object Storage ไม่ใช่ POSIX/iSCSI · Local NVMe แชร์ข้ามเครื่องไม่ได้",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Concepts/filestorageoverview.htm" },

  { id: "arch-d4-023", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "An administrator configures an FSS Mount Target and creates a File System export, but wants ONLY clients from subnet `10.0.20.0/24` to have Read/Write access while clients from `10.0.30.0/24` have Read-Only access, with root privileges squashed for `10.0.30.0/24`. Where is this configured?",
    options: [
      "In the File System's NFS Export Options (Source CIDR, Access Read/Write vs Read-Only, Identity Squash ALL/ROOT)",
      "Inside the VCN Route Table",
      "Using Object Storage Retention Rules",
      "Inside the Compute instance's `/etc/hosts` file"
    ],
    answer: [0],
    explanation: "NFS Export Options บน Mount Target Export ของ FSS ควบคุมสิทธิ์ระดับ Client IP/CIDR ได้ละเอียด: กำหนด Read/Write vs Read-Only, Privileged Source Port และ Identity Squash (None / Root / All -> Anonymous UID/GID)",
    wrongWhy: "Route Table แค่ส่ง Packet ไม่กำหนดสิทธิ R/W หรือ Root squash ของ NFS · Retention Rules และ `/etc/hosts` ไม่เกี่ยวข้อง",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Tasks/exportoptions.htm" },

  { id: "arch-d4-024", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "How do OCI File Storage Service (FSS) Snapshots and Clones work?",
    options: [
      "FSS Snapshots are read-only, point-in-time views accessible via `.snapshot/<name>` without copying unchanged blocks; Clones create a new independent read/write file system branched from a snapshot",
      "FSS Snapshots require unmounting all NFS clients for 1 hour",
      "FSS Clones can only be created after exporting the filesystem to Archive tier",
      "FSS Snapshots consume 100% duplicate capacity immediately upon creation"
    ],
    answer: [0],
    explanation: "FSS Snapshot สร้าง Instant point-in-time แบบ Read-only (เข้ากู้ไฟล์คืนเองได้ทันทีจากโฟลเดอร์ `.snapshot`) และคิดพื้นที่เฉพาะ Delta ที่เปลี่ยน ส่วน Clone สร้าง File System ใหม่ที่เขียนได้ทันทีจาก Snapshot เพื่อทำ Dev/Test",
    wrongWhy: "ไม่ต้อง Unmount client · ไม่ต้องผ่าน Object Archive · ใช้ Copy-on-write จึงไม่กินพื้นที่ซ้ำ 100% ทันที",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Tasks/managingsnapshots.htm" },

  { id: "arch-d4-025", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "An organization runs enterprise workloads on OCI File Storage (FSS) in Frankfurt and needs automated cross-region replication of that NFS file system to London for Disaster Recovery. Which OCI capability provides this natively?",
    options: [
      "OCI File Storage Replication (creating a Replication resource from source FSS to target FSS in another AD or Region using snapshots and incremental syncs)",
      "Configuring a Block Volume Group across the Mount Target's VNIC",
      "Enabling VCN Flow Logs on TCP port 2049",
      "Using an Application Load Balancer in front of the Mount Target"
    ],
    answer: [0],
    explanation: "FSS รองรับ **File Storage Replication** โดยส่ง Snapshot ส่วนต่าง (Incremental) จาก Source File System ไปยัง Target File System ข้าม AD หรือข้าม Region ได้โดยตรง",
    wrongWhy: "Block Volume Group ไม่ใช้กับ FSS · Flow Logs และ L7 LB ไม่ได้ทำ FSS replication",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Concepts/replication.htm" },

  { id: "arch-d4-026", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "A company must migrate 150 TB of data from an isolated on-premises data center with only a 100 Mbps internet link into OCI Object Storage within 2 weeks. Over-the-wire transfer would take >130 days. What is the best OCI solution?",
    options: [
      "OCI Data Transfer Service (Data Transfer Appliance — ruggedized encrypted storage device shipped from Oracle, loaded locally, and shipped back for ingestion into Object Storage)",
      "Upload via OCI Bastion SSH Port Forwarding",
      "Stream the 150 TB through OCI Functions with 300-second timeouts",
      "Increase the VCN NAT Gateway bandwidth setting"
    ],
    answer: [0],
    explanation: "เมื่อแบนด์วิดท์เครือข่ายไม่พอสำหรับข้อมูลระดับหลายสิบถึงร้อย TB ภายในเวลาจำกัด ต้องใช้ **OCI Data Transfer Appliance** (Offline data migration ส่งฮาร์ดแวร์เข้ารหัสไปโหลดข้อมูลที่ On-prem แล้วส่งกลับ Oracle เพื่อนำเข้า Object Storage)",
    wrongWhy: "Bastion, Functions และ NAT Gateway ล้วนวิ่งผ่านท่ออินเทอร์เน็ต 100 Mbps เดิมซึ่งไม่มีทางเสร็จใน 2 สัปดาห์",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/DataTransfer/Concepts/overview.htm" },

  { id: "arch-d4-027", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "An HPC simulation cluster requires sub-millisecond random I/O latency across 8 TB of temporary scratch storage per node, and the data can be regenerated if a node fails. Which storage option gives the lowest latency and best price/performance?",
    options: [
      "Local NVMe SSDs on DenseIO Compute shapes",
      "Object Storage Infrequent Access via HTTPS",
      "File Storage Service (FSS) over NFSv3",
      "Block Volume at 0 VPU (Lower Cost)"
    ],
    answer: [0],
    explanation: "Local NVMe บน DenseIO เชื่อม PCIe ตรงบนตัวเซิร์ฟเวอร์ (ไม่ผ่านเครือข่าย) จึงให้ความหน่วงต่ำสุดระดับ Microsecond/Sub-millisecond เหมาะกับ Scratch/Temp data ที่สร้างใหม่ได้",
    wrongWhy: "Object Storage มีความหน่วงระดับ HTTP สูงกว่ามาก · FSS ผ่านเครือข่าย NFS · Block Volume 0 VPU เน้นประหยัด Sequential throughput ไม่ใช่ Sub-ms IOPS",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm#denseio" },

  { id: "arch-d4-028", domain: "4", objective: "4.3", type: "multi", difficulty: "scenario",
    question: "Which two storage choices are best suited for each requirement? Select the two accurate mappings. (Choose two)",
    options: [
      "Unstructured static media assets (images, videos, ML datasets) accessed via HTTP/S from anywhere -> OCI Object Storage",
      "Boot disk and single-instance relational database datafiles requiring high IOPS and block-level persistence -> OCI Block Volume",
      "Shared multi-AD POSIX file directory for 50 Linux app servers -> Block Volume 0 VPU with ext4",
      "High-throughput transactional database redo logs -> Object Storage Archive tier",
      "Long-term 10-year compliance archive rarely accessed -> Local NVMe DenseIO"
    ],
    answer: [0, 1],
    explanation: "Object Storage เหมาะกับ Unstructured HTTP/S data/Data Lake, Block Volume เหมาะกับ Boot & Single-host DB/High IOPS, ส่วน Shared Multi-AD POSIX ต้องใช้ FSS และ Cold compliance 10 ปีต้องใช้ Object Archive + Retention Rules",
    wrongWhy: "ext4 multi-attach พัง · Archive tier ต้อง Restore นานห้ามใช้กับ DB redo logs · Local NVMe เป็น Ephemeral ห้ามใช้เก็บ Compliance archive",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Storage/Concepts/storageoverview.htm" },

  { id: "arch-d4-029", domain: "4", objective: "4.3", type: "single", difficulty: "understand",
    question: "What happens if an OCI File Storage Mount Target is placed in an AD-specific subnet in AD-1, and a Compute instance in AD-2 tries to mount it?",
    options: [
      "It works across ADs within the same region because FSS Mount Targets are reachable over the VCN across all Availability Domains (though cross-AD traffic incurs slight network hop latency)",
      "It completely fails because NFSv3 cannot cross Availability Domains inside a VCN",
      "The Compute instance must use a Remote Peering Connection (RPC) between AD-1 and AD-2",
      "FSS automatically duplicates the Mount Target into AD-2 with a different IP"
    ],
    answer: [0],
    explanation: "Mount Target มี Private IP อยู่ใน Subnet ของ VCN จึงเข้าถึงได้จาก Compute Instance ในทุก AD ภายใน VCN เดียวกัน (และผ่าน LPG/DRG ข้าม VCN/On-prem ได้ด้วย)",
    wrongWhy: "ข้าม AD ใน VCN เดียวกันได้ปกติ · RPC ใช้ข้าม Region ไม่ใช่ข้าม AD · Mount Target มี IP ใน AD ที่สร้าง ไม่ได้โคลน IP เองไป AD-2",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Concepts/filestorageoverview.htm" },

  { id: "arch-d4-030", domain: "4", objective: "4.3", type: "single", difficulty: "scenario",
    question: "An organization creates an FSS Mount Target for a sensitive HR payroll share and must ensure all data on the file system is encrypted using keys they control and can revoke anytime. How is this configured?",
    options: [
      "Create a Master Encryption Key (MEK) in OCI Vault, grant the `fss` service principal `use keys` permission, and associate the CMK with the File System",
      "Encrypt the VCN CIDR using an Internet Gateway rule",
      "Set Identity Squash to NONE in the NFS Export Options",
      "Convert the File System into a Pre-Authenticated Request"
    ],
    answer: [0],
    explanation: "FSS เข้ารหัสข้อมูล At-rest และ In-transit (TLS option via `oci-fss-utils` + IPSec/VCN) และรองรับ Customer-Managed Keys (CMK) จาก OCI Vault โดยกำหนด IAM Policy `Allow service FssOc1Prod to use keys` (หรือ service principal `fss`) ให้ Vault/Key นั้น",
    wrongWhy: "IGW ไม่เข้ารหัส FSS · Identity Squash ควบคุม Mapping UID/GID ไม่ใช่ Encryption Key · PAR ใช้กับ Object Storage",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/File/Tasks/usingvault.htm" },

  /* ================= DOMAIN 5 — Database, HA/DR & Observability (22) ================= */

  { id: "arch-d5-001", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "How do Autonomous Database Serverless (ADB-S) and Autonomous Database on Dedicated Exadata Infrastructure (ADB-D) differ in isolation, control, and licensing?",
    options: [
      "ADB-S shares Exadata infrastructure logically isolated per tenancy with automatic patching and rapid elastic scaling; ADB-D provides physically isolated Exadata hardware for strict regulatory/noise-isolation, customizable maintenance schedules, and network-level VM cluster isolation",
      "ADB-S does not support Autonomous Data Guard, whereas ADB-D does",
      "ADB-D supports only JSON workloads, while ADB-S supports only SQL",
      "ADB-S requires customers to manually patch the Linux OS and Grid Infrastructure"
    ],
    answer: [0],
    explanation: "ADB Serverless แชร์ Exadata ของ Oracle (แยก Logical isolation, ยืดหยุ่นสูง, จ่ายตาม ECPU/Storage ที่ใช้) ส่วน ADB Dedicated ให้ Exadata Infrastructure แยกทั้งระบบสำหรับลูกค้า (ควบคุม Maintenance window, Isolation สูงสุด, Custom CDB/PDB governance)",
    wrongWhy: "ทั้ง ADB-S และ ADB-D รองรับ Autonomous Data Guard · ทั้งคู่รองรับ ATP/ADW/AJD workloads · ทั้งคู่เป็น Autonomous ที่ Oracle Patch OS/DB ให้อัตโนมัติ",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-dedicated/doc/autonomous-dedicated.html" },

  { id: "arch-d5-002", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "A team is migrating an Oracle Database 19c workload to OCI that requires full OS `root` and `oracle` user SSH access, custom OS kernel parameters, and Oracle Real Application Clusters (RAC) across two nodes, while avoiding full Exadata cost. Which OCI database service fits best?",
    options: [
      "Oracle Base Database Service (Virtual Machine 2-node RAC)",
      "Autonomous Transaction Processing (ATP Serverless)",
      "OCI MySQL HeatWave",
      "OCI NoSQL Database Cloud Service"
    ],
    answer: [0],
    explanation: "Base Database Service (VM DB Systems 2-node RAC) ให้สิทธิ์ OS/SYSDBA เต็มรูปแบบแก่ลูกค้า สามารถ SSH, แก้ Parameter OS/DB และรัน 2-node RAC ได้โดยไม่ต้องลงทุนถึงระดับ Exadata",
    wrongWhy: "Autonomous DB ไม่ให้ SSH/Root OS access · MySQL และ NoSQL ไม่ใช่ Oracle Database 19c RAC",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/overview-oracle-base-database-service.html" },

  { id: "arch-d5-003", domain: "5", objective: "5.1", type: "single", difficulty: "recall",
    question: "Which workload specializations are offered under OCI Autonomous Database?",
    options: [
      "Autonomous Transaction Processing (ATP), Autonomous Data Warehouse (ADW), Autonomous JSON Database (AJD), and APEX Application Development",
      "Autonomous Block Storage, Autonomous NFS, and Autonomous VCN",
      "Only OLTP (ATP); analytics requires installing Oracle DB manually on Compute",
      "Autonomous Cassandra and Autonomous Redis"
    ],
    answer: [0],
    explanation: "Autonomous Database มี 4 Workload types หลัก: ATP (OLTP/Mixed), ADW (Analytics/Data Warehouse), AJD (NoSQL/JSON document API) และ APEX (Low-code web app development)",
    wrongWhy: "Block/NFS/VCN ไม่ใช่ Autonomous DB · ADW ออกแบบมาเพื่อ Analytics โดยเฉพาะ · ไม่มี Autonomous Cassandra/Redis",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/autonomous-database-overview.html" },

  { id: "arch-d5-004", domain: "5", objective: "5.1", type: "single", difficulty: "scenario",
    question: "An e-commerce company runs a MySQL 8.0 database on OCI and needs 100x faster real-time OLAP analytics directly on their operational MySQL tables WITHOUT building an ETL pipeline to a separate data warehouse. Which OCI database service solves this?",
    options: [
      "OCI MySQL HeatWave (with in-memory HeatWave analytics cluster)",
      "OCI NoSQL Database",
      "Base Database Service Single Instance (Oracle 19c)",
      "Autonomous JSON Database"
    ],
    answer: [0],
    explanation: "MySQL HeatWave ผสาน OLTP + OLAP + Machine Learning ไว้ใน MySQL ตัวเดียว โดยมี In-memory HeatWave query accelerator ประมวลผล Analytics บนข้อมูลจริงทันทีโดยไม่ต้องทำ ETL",
    wrongWhy: "NoSQL ไม่รองรับ SQL Analytics แบบ MySQL HeatWave · Base DB 19c และ AJD ต้อง Migrate schema จาก MySQL",
    refLink: "https://docs.oracle.com/en-us/iaas/mysql-database/doc/heatwave.html" },

  { id: "arch-d5-005", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "When should an architect choose Oracle Exadata Database Service on Dedicated Infrastructure over Base Database Service?",
    options: [
      "When workloads require extreme IOPS/throughput (Exadata Smart Scan, RDMA over Converged Ethernet, persistent memory/XRMEM), massive consolidation of dozens of PDBs, and multi-node RAC scaling beyond 2 nodes",
      "When running a small 20 GB development database with 1 OCPU",
      "When the application uses MongoDB wire protocol exclusively with zero SQL",
      "When SSH access to the database server must be prohibited"
    ],
    answer: [0],
    explanation: "Exadata Database Service เหมาะกับ Enterprise OLTP/DW ขนาดใหญ่ที่ต้องการพลัง Smart Scan, RDMA storage servers, การรวมฐานข้อมูลหลายร้อย PDB และ RAC เกิน 2 Nodes",
    wrongWhy: "Dev DB 20 GB ไม่คุ้ม Exadata · MongoDB wire protocol ใช้ Autonomous JSON / Oracle DB API for MongoDB ได้ · Exadata ให้ SSH access แก่ลูกค้า (ไม่ได้ห้าม)",
    refLink: "https://docs.oracle.com/en-us/iaas/exadata/doc/exadata-cloud-service-overview.html" },

  { id: "arch-d5-006", domain: "5", objective: "5.1", type: "multi", difficulty: "understand",
    question: "Which two statements accurately describe OCI NoSQL Database Cloud Service and OCI Database with PostgreSQL? (Choose two)",
    options: [
      "OCI NoSQL Database Cloud Service is serverless/provisioned-throughput with predictable single-digit millisecond latency for key-value, JSON, and fixed-schema tables",
      "OCI Database with PostgreSQL is a fully managed service featuring a database-optimized storage engine that scales storage dynamically and keeps data resilient across ADs/FDs",
      "OCI NoSQL Database requires managing 2-node RAC clusters manually via SSH",
      "OCI Database with PostgreSQL runs only on Bare Metal GPU shapes",
      "OCI NoSQL Database cannot store JSON documents"
    ],
    answer: [0, 1],
    explanation: "OCI NoSQL ให้ความหน่วงระดับมิลลิวินาทีแบบ Serverless/Provisioned สำหรับ Key-Value & JSON ส่วน OCI Database with PostgreSQL เป็น Managed Postgres ที่มี Storage engine แยกออกแบบเฉพาะ (Storage-level durability)",
    wrongWhy: "NoSQL เป็น Managed serverless ไม่ต้องดูแล RAC · PostgreSQL รันบน Flexible shapes ไม่ใช่ Bare Metal GPU · NoSQL รองรับ JSON document natively",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/nosql-database/home.htm" },

  { id: "arch-d5-007", domain: "5", objective: "5.1", type: "single", difficulty: "understand",
    question: "How does Autonomous Database Auto Scaling (Compute & Storage) behave under load spikes?",
    options: [
      "Compute auto scaling allows ECPU/OCPU usage to burst dynamically up to 3x the base allocation without downtime, billing per-second only for the extra compute actually consumed; storage auto scaling can expand up to 3x allocated storage automatically",
      "Auto scaling shuts down the database for 10 minutes to resize the VM",
      "Auto scaling requires manual intervention in the OCI Console for every burst",
      "Compute auto scaling is capped at 1.1x the base ECPUs"
    ],
    answer: [0],
    explanation: "Auto Scaling ใน Autonomous DB ขยายกำลัง Compute (ECPU/OCPU) ได้อัตโนมัติสูงสุด **3 เท่า (3x)** ของค่า Base โดยไม่มี Downtime และคิดเงินเฉพาะวินาทีที่ใช้เกิน ส่วน Storage Auto Scaling ขยายพื้นที่ได้สูงสุด 3x เช่นกัน",
    wrongWhy: "ไม่มี Downtime · ทำงานอัตโนมัติไม่ต้องกดมือ · เพดานคือ 3x ไม่ใช่ 1.1x",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/autonomous-auto-scaling.html" },

  { id: "arch-d5-008", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "What is the key operational difference between Oracle Data Guard and Oracle Active Data Guard?",
    options: [
      "Standard Data Guard keeps the standby database in mount mode (closed to read queries) while applying redo; Active Data Guard opens the physical standby Read-Only while simultaneously applying redo in real time, plus enables Automatic Block Repair and offloading backups/reporting",
      "Active Data Guard is required only for single-region deployments, while Standard Data Guard is cross-region only",
      "Standard Data Guard provides zero RPO synchronously, while Active Data Guard cannot use synchronous transport",
      "Active Data Guard allows active Read/Write transactions on both primary and standby simultaneously without conflict"
    ],
    answer: [0],
    explanation: "Active Data Guard (ADG) เปิดให้ Standby Database ทำงานแบบ **Read-Only** สำหรับงาน Report/BI ขณะรับ Redo Log แบบ Real-time และมีฟีเจอร์ซ่อม Block เสียอัตโนมัติ (Automatic Block Repair) ต่างจาก Data Guard มาตรฐานที่ Standby อยู่ใน Mount mode (อ่านไม่ได้ระหว่าง Apply)",
    wrongWhy: "ทั้งคู่ใช้ได้ทั้งใน Region และข้าม Region · ทั้งคู่รองรับ Sync/Async transport · ADG เป็น Read-Only on standby ไม่ใช่ Multi-master Read/Write",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/use-oracle-data-guard.html" },

  { id: "arch-d5-009", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "A financial ledger system runs on OCI Base Database Service in a multi-AD region and mandates ZERO data loss (RPO = 0) if an Availability Domain goes offline, with fast automated failover. Which Data Guard configuration meets this?",
    options: [
      "Oracle Data Guard across two different ADs in Maximum Availability protection mode using SYNC redo transport and Fast-Start Failover (FSFO)",
      "Cross-region Data Guard in Maximum Performance mode (ASYNC) across continents",
      "Daily automatic backups to Object Storage",
      "Running a single-instance DB on 1 Compute VM with Block Volume snapshots every 24 hours"
    ],
    answer: [0],
    explanation: "การทำ **RPO = 0** (ข้อมูลไม่หายแม้แต่ 1 Transaction) ต้องใช้ **Synchronous (SYNC)** redo transport ซึ่งทำได้ในระยะใกล้ (เช่น ข้าม AD ใน Region เดียวกัน) ด้วยโหมด Maximum Availability / Maximum Protection ร่วมกับ Fast-Start Failover",
    wrongWhy: "ข้ามทวีปต้องใช้ ASYNC (Maximum Performance) เพื่อไม่ให้ Latency ดึง Primary ช้า จึงมี RPO > 0 · Backup รายวันมี RPO สูงถึง 24 ชม.",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/use-oracle-data-guard.html" },

  { id: "arch-d5-010", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "Distinguish between a Data Guard 'Switchover' and a Data Guard 'Failover' operation.",
    options: [
      "Switchover is a planned, graceful role reversal (primary <-> standby) with zero data loss, typically used for maintenance/DR drills; Failover is an unplanned emergency promotion of the standby when the primary becomes unavailable",
      "Failover always preserves zero data loss even in ASYNC Maximum Performance mode",
      "Switchover permanently destroys the original primary database",
      "Failover reverses roles gracefully without interrupting active write sessions"
    ],
    answer: [0],
    explanation: "**Switchover** คือการสลับบทบาท Primary <-> Standby ตามแผน (เช่น ซ้อม DR หรือ Patch) โดยข้อมูลไม่สูญหายและสลับกลับได้ทันที ส่วน **Failover** คือการกู้ฉุกเฉินเมื่อ Primary ล่ม โดย Standby เลื่อนขั้นเป็น Primary แทน",
    wrongWhy: "Failover ในโหมด ASYNC อาจสูญเสีย Transaction ล่าสุดที่ยังไม่ถึง Standby · Switchover ไม่ทำลาย Primary เดิม",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/use-oracle-data-guard.html" },

  { id: "arch-d5-011", domain: "5", objective: "5.2", type: "multi", difficulty: "understand",
    question: "Which two statements are true regarding Autonomous Data Guard on OCI Autonomous Database? (Choose two)",
    options: [
      "Autonomous Data Guard can provision both a Local Standby (same region) and a Cross-Region Standby (remote region) managed automatically by OCI",
      "Cross-Region Autonomous Data Guard supports manual Switchover (for DR testing) and Failover to the remote standby region",
      "Autonomous Data Guard requires configuring `tnsnames.ora` and RMAN scripts manually via SSH",
      "Local Autonomous Data Guard prevents the primary database from auto-scaling",
      "Cross-Region Autonomous Data Guard automatically changes your VCN CIDR blocks"
    ],
    answer: [0, 1],
    explanation: "Autonomous Data Guard มีทั้ง Local Standby (ใน Region เดียวกัน) และ Cross-Region Standby (ข้าม Region) ที่ Oracle จัดการการ Sync/Switchover/Failover ให้อัตโนมัติผ่าน Console/API",
    wrongWhy: "ไม่ต้อง SSH หรือเขียนสคริปต์ RMAN · ใช้ร่วมกับ Auto-scaling ได้ · ไม่แก้ VCN CIDR",
    refLink: "https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/autonomous-data-guard-about.html" },

  { id: "arch-d5-012", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "An enterprise wants a unified, automated DR orchestration runbook that coordinates failover across Compute Instance Pools, Block Volume Replication, File Storage Replication, Load Balancers, and Autonomous/Base Databases across regions—including pre-checks and non-disruptive DR drills. Which OCI service provides this?",
    options: [
      "OCI Full Stack Disaster Recovery (Full Stack DR)",
      "OCI Resource Manager Terraform Drift Detection",
      "OCI Cloud Advisor",
      "OCI VCN Flow Logs"
    ],
    answer: [0],
    explanation: "OCI Full Stack DR เป็นบริการ Orchestration สำหรับ DR ทั้ง Application Stack (Compute, Block/FSS storage, DB, LB, Custom scripts) ระหว่าง Standby/DR Regions พร้อม DR Plan, Prechecks และ DR Drills อัตโนมัติ",
    wrongWhy: "Resource Manager จัดการ IaC stack ไม่ใช่ DR orchestration runbook ขณะล่ม · Cloud Advisor แนะนำ Cost/Perf · Flow Logs เก็บ Network log",
    refLink: "https://docs.oracle.com/en-us/iaas/disaster-recovery/doc/overview-disaster-recovery.html" },

  { id: "arch-d5-013", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "For an OCI Base Database Service instance, how does Point-in-Time Recovery (PITR) from Object Storage automatic backups compare to Active Data Guard in terms of RTO and RPO?",
    options: [
      "Automatic backups + PITR restore provide lower cost with higher RTO (hours to restore/recover) and ~15–60 min RPO (archived redo logs); Active Data Guard provides much lower RTO (seconds-minutes) and near-zero/zero RPO at higher standby compute cost",
      "Object Storage automatic backups deliver lower RTO than Active Data Guard",
      "Active Data Guard has a higher RPO (24 hours) than daily backups",
      "Base Database Service does not support automatic backups to Object Storage"
    ],
    answer: [0],
    explanation: "Backup/PITR ประหยัดกว่าแต่ RTO สูง (ต้อง Provision/Restore จาก Object Storage ใช้เวลาเป็นชั่วโมง) ส่วน Active Data Guard มีเครื่อง Standby รันรออยู่ตลอด จึง RTO ต่ำมาก (นาที/วินาที) และ RPO ต่ำมาก (0 ถึงไม่กี่วินาที)",
    wrongWhy: "Restore จาก Object Storage ช้ากว่าการ Switchover/Failover ของ Data Guard เสมอ · RPO ของ Data Guard ต่ำกว่า Backup รายวันมาก",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/back-up-and-restore.html" },

  { id: "arch-d5-014", domain: "5", objective: "5.2", type: "single", difficulty: "understand",
    question: "In OCI Base Database Service, what does enabling Oracle Real Application Clusters (RAC) on a 2-node VM DB System provide?",
    options: [
      "Active-active database clustering across two compute nodes (ideally in separate Fault Domains or ADs) sharing the same storage, protecting against single-node compute/OS failure without downtime",
      "Cross-region asynchronous replication to another continent",
      "Automatic conversion of SQL queries into NoSQL documents",
      "Bypassing VCN Security Lists for port 1521"
    ],
    answer: [0],
    explanation: "Oracle RAC ให้ Active-Active Multi-instance ทำงานบน Shared Storage เดียวกัน หาก Node 1 ล่ม Node 2 ยังให้บริการต่อได้ทันที (Zero-downtime node failover / HA ภายใน Region)",
    wrongWhy: "RAC เป็น HA ภายใน Region (ไม่ใช่ Cross-region DR แบบ Data Guard) · ไม่แปลง SQL เป็น NoSQL · ยังต้องเปิด Security List/NSG พอร์ต 1521 ปกติ",
    refLink: "https://docs.oracle.com/en-us/iaas/dbcs/doc/overview-oracle-base-database-service.html" },

  { id: "arch-d5-015", domain: "5", objective: "5.2", type: "single", difficulty: "scenario",
    question: "A company requires a multi-region Active-Active architecture for a low-latency customer portal where read/write users in both US and EU access local OCI databases, and database records must replicate bidirectionally with conflict resolution. Which Oracle technology is designed for multi-master active-active DB replication across regions?",
    options: [
      "Oracle GoldenGate (OCI GoldenGate)",
      "Standard Physical Data Guard in Mount mode",
      "Block Volume Cross-Region Asynchronous Replication",
      "Object Storage Lifecycle Rules"
    ],
    answer: [0],
    explanation: "Physical Data Guard มี Primary เขียนได้ฝั่งเดียว ส่วนหากต้องการ **Active-Active Multi-master Read/Write** ข้าม Region พร้อม Conflict Detection and Resolution ต้องใช้ **OCI GoldenGate**",
    wrongWhy: "Data Guard ให้ Primary เดียว (Standby ห้ามเขียน) · Block Volume Replication ปลายทางเป็น Read-only จนกว่าจะ Activate DR · Object Lifecycle ไม่เกี่ยวกับ DB replication",
    refLink: "https://docs.oracle.com/en-us/iaas/goldengate/doc/oracle-cloud-infrastructure-goldengate.html" },

  { id: "arch-d5-016", domain: "5", objective: "5.3", type: "single", difficulty: "scenario",
    question: "An operations team wants to stream all OCI Audit logs and VCN Flow Logs in real time into an external SIEM (such as Splunk or Datadog) via OCI Streaming without building custom cron polling scripts. Which OCI service acts as the central serverless glue?",
    options: [
      "OCI Connector Hub (Service Connector Hub)",
      "OCI Cloud Advisor",
      "OCI Bastion",
      "OCI Traffic Management"
    ],
    answer: [0],
    explanation: "**OCI Connector Hub (Service Connector Hub)** เชื่อม Source (Logging, Audit, Monitoring, Streaming) ไปยัง Target (Streaming, Object Storage, Functions, Notifications, Logging Analytics) แบบ Serverless ไม่ต้องเขียนสคริปต์ดึงข้อมูลเอง",
    wrongWhy: "Cloud Advisor แนะนำการปรับปรุง Cost/Security · Bastion ใช้ Remote access · Traffic Management จัดการ DNS",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/connector-hub/overview.htm" },

  { id: "arch-d5-017", domain: "5", objective: "5.3", type: "multi", difficulty: "understand",
    question: "Which two statements accurately distinguish OCI Monitoring Alarms, OCI Events, and OCI Notifications? (Choose two)",
    options: [
      "OCI Monitoring evaluates time-series Metrics using MQL expressions (e.g., CpuUtilization[5m].mean() > 85) and fires Alarms when thresholds breach",
      "OCI Events reacts immediately to control-plane state changes (CloudEvents such as instance launch/terminate, object upload, DB backup completion) and routes them to Actions like Functions, Streaming, or Notifications",
      "OCI Notifications replaces VCN Security Lists to block unauthorized API calls",
      "OCI Monitoring Alarms can only evaluate logs, never numeric time-series metrics",
      "OCI Events requires polling every 15 minutes using an external Linux cron job"
    ],
    answer: [0, 1],
    explanation: "Monitoring ทำงานกับ Numeric Metrics + MQL + Threshold Alarms; Events ทำงานกับ State-change CloudEvents แบบ Real-time; ทั้ง Alarms และ Events ส่งต่อไปยัง Notifications Topic (Email, Slack, SMS, HTTPS, PagerDuty) ได้",
    wrongWhy: "Notifications ไม่ใช่ Firewall · Monitoring ทำงานกับ Metrics เป็นหลัก (ส่วน Log-based alerts ทำผ่าน Logging/Service Connector) · Events เป็น Push/Event-driven ไม่ต้อง Poll",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Monitoring/Concepts/monitoringoverview.htm" },

  { id: "arch-d5-018", domain: "5", objective: "5.3", type: "single", difficulty: "understand",
    question: "What are the three log categories managed by the OCI Logging service?",
    options: [
      "Audit Logs (automatic control-plane API calls), Service Logs (native OCI services like VCN Flow Logs, LB, Object Storage), and Custom Logs (agent-collected OS/application logs via Unified Monitoring Agent)",
      "Kernel Logs, BIOS Logs, and Switch Hardware Logs only",
      "Only Compute stdout logs; Audit logs are stored in a separate billable vault",
      "Public Logs, Private Logs, and Ephemeral Logs"
    ],
    answer: [0],
    explanation: "OCI Logging แบ่งเป็น 3 ประเภท: **Audit Logs** (บันทึกทุก API call อัตโนมัติ), **Service Logs** (Log ของบริการ OCI เช่น VCN Flow Logs, LB, API GW, Events) และ **Custom Logs** (ดึง Log แอป/OS จากเครื่องผ่าน Unified Monitoring Agent)",
    wrongWhy: "Audit logs รวมอยู่ใน Logging โดยอัตโนมัติ (ไม่มีค่าใช้จ่ายเพิ่มสำหรับ Audit log มาตรฐาน) · ตัวเลือกอื่นไม่ใช่หมวดหมู่ของ OCI Logging",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Logging/Concepts/loggingoverview.htm" },

  { id: "arch-d5-019", domain: "5", objective: "5.3", type: "single", difficulty: "scenario",
    question: "A FinOps architect wants an automated weekly overview identifying underutilized Compute VMs, unattached Block Volumes still incurring cost, and over-provisioned Load Balancers across all compartments, along with one-click remediation recommendations. Which native OCI service provides this?",
    options: [
      "OCI Cloud Advisor",
      "OCI Network Path Analyzer",
      "OCI Data Transfer Appliance",
      "OCI Bastion"
    ],
    answer: [0],
    explanation: "**OCI Cloud Advisor** (รวมความสามารถ Cost Management + Cloud Guard findings) วิเคราะห์ทรัพยากรที่ใช้งานน้อยเกินไป (Underutilized Compute/DB), Unattached Block Volumes, และจุดปรับปรุง Performance/HA พร้อมคำแนะนำและ Estimated monthly savings",
    wrongWhy: "NPA ตรวจ Network reachability · Data Transfer ย้ายข้อมูล Offline · Bastion ใช้ SSH/RDP tunnel",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/CloudAdvisor/Concepts/cloudadvisoroverview.htm" },

  { id: "arch-d5-020", domain: "5", objective: "5.3", type: "single", difficulty: "scenario",
    question: "A compliance auditor asks for immutable evidence showing which IAM user called `DeleteSubnet` in a production compartment 45 days ago, from which source IP, and whether it succeeded. Where should the architect look?",
    options: [
      "OCI Audit Logs inside OCI Logging (which automatically records all control-plane API calls and retains them for 365 days by default)",
      "VCN Flow Logs on the deleted subnet",
      "OCI Cloud Advisor cost recommendations",
      "Compute Instance Console Connection history"
    ],
    answer: [0],
    explanation: "OCI Audit บันทึกทุก Control-plane API call (ใคร ทำอะไร เมื่อไหร่ Source IP อะไร Request/Response status) โดยอัตโนมัติและเก็บไว้อย่างน้อย 365 วัน (ปรับเพิ่มหรือ Archive ลง Object Storage ได้ผ่าน Connector Hub)",
    wrongWhy: "VCN Flow Logs เก็บ Data-plane packet 5-tuple ไม่เก็บ Control-plane API calls · Cloud Advisor และ Console Connection ไม่ได้บันทึก IAM API audit trail",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Audit/Concepts/auditoverview.htm" },

  { id: "arch-d5-021", domain: "5", objective: "5.3", type: "multi", difficulty: "understand",
    question: "In OCI Monitoring Query Language (MQL), which two components make up a valid alarm query and notification trigger? (Choose two)",
    options: [
      "Metric name, interval, statistic, and trigger rule (e.g., `CpuUtilization[5m].mean() > 80` with a pending duration before firing)",
      "Destination Notifications Topic (sending alerts via Email, Slack, PagerDuty, SMS, or HTTPS webhook) or Streaming",
      "A mandatory VCN Internet Gateway on every monitored subnet",
      "Direct SSH login credentials to every VM stored inside the Alarm definition",
      "A Block Volume Group with 120 VPU/GB"
    ],
    answer: [0, 1],
    explanation: "OCI Monitoring Alarm ประกอบด้วย Query ภาษา MQL (Metric, Interval เช่น `[5m]`, Statistic เช่น `.mean()`, `.percentile(0.95)`) + Trigger Rule + Pending Duration และปลายทาง Notifications Topic / Streaming",
    wrongWhy: "ไม่ต้องใช้ IGW (Unified Monitoring Agent ส่งผ่าน Service Gateway/OSN ได้) · ไม่เก็บ SSH credentials ใน Alarm · ไม่เกี่ยวกับ 120 VPU",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/Monitoring/Tasks/creatinganalarm.htm" },

  { id: "arch-d5-022", domain: "5", objective: "5.3", type: "single", difficulty: "scenario",
    question: "An organization wants to automatically shut down non-production Compute instances tagged `Schedule=OfficeHours` every evening at 19:00 and archive yesterday's Service Logs to an Object Storage Archive bucket. Which serverless combination implements the log archival cleanly without maintaining VMs?",
    options: [
      "OCI Connector Hub moving Logs from OCI Logging -> Object Storage (with an Object Lifecycle rule transitioning objects to Archive) plus an OCI Functions/Resource Scheduler automation for stopping tagged VMs",
      "Run a persistent Bare Metal DenseIO VM solely to `curl` the Logging API every minute",
      "Use a Load Balancer Path Route Set to move logs into Archive tier",
      "Configure a Local Peering Gateway between OCI Logging and Object Storage"
    ],
    answer: [0],
    explanation: "Connector Hub เชื่อม Logging -> Object Storage ได้แบบ Serverless โดยไม่ต้องมี VM คอยดึง Log ส่วน Object Lifecycle Policy จะย้ายไฟล์ลง Archive และการใช้ OCI Functions / Resource Scheduler จัดการปิด-เปิด VM ตาม Tag โดยไม่ต้องดูแลเครื่องเซิร์ฟเวอร์เพิ่ม",
    wrongWhy: "การเปิด Bare Metal VM แค่รัน `curl` เปลืองงบโดยใช่เหตุ · LB Path Route และ LPG ไม่ได้ทำ Log archival",
    refLink: "https://docs.oracle.com/en-us/iaas/Content/connector-hub/overview.htm" },
];


