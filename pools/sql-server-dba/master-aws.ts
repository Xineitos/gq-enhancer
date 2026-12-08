import type { MasterPool } from "../types";

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "aws",
  "idPrefix": "dba.m.aws",
  "questions": [
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What gives AWS services temporary credentials to act on your behalf?",
      "options": [
        "IAM users",
        "IAM roles",
        "Groups",
        "Access keys in code"
      ],
      "correct": 1,
      "explanation": "Assumed roles.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Can an IAM group be assumed like a role?",
      "options": [
        "Yes",
        "No — groups just attach policies to users",
        "Only by admins",
        "Only cross-account"
      ],
      "correct": 1,
      "explanation": "Groups aren't principals.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does a role's trust policy define?",
      "options": [
        "Bucket access",
        "Who can assume the role",
        "Encryption keys",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Principals allowed.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Default decision when no policy allows an action?",
      "options": [
        "Allow",
        "Implicit deny",
        "Prompt",
        "Read only"
      ],
      "correct": 1,
      "explanation": "Deny by default.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Explicit Deny vs Allow — which wins?",
      "options": [
        "Allow",
        "Explicit Deny",
        "Newest",
        "Most specific"
      ],
      "correct": 1,
      "explanation": "Deny always.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does a Condition element add?",
      "options": [
        "Names",
        "Context restrictions like IP, MFA, tags or VPC endpoint",
        "Users",
        "Encryption"
      ],
      "correct": 1,
      "explanation": "When it applies.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Which ARN covers objects in bucket logs?",
      "options": [
        "arn:aws:s3:::logs",
        "arn:aws:s3:::logs/*",
        "arn:aws:s3:*",
        "logs/*"
      ],
      "correct": 1,
      "explanation": "Object ARNs.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "s3:ListBucket applies to which resource?",
      "options": [
        "Objects",
        "The bucket ARN itself",
        "All buckets",
        "KMS key"
      ],
      "correct": 1,
      "explanation": "Bucket-level action.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is a resource-based policy?",
      "options": [
        "User policy",
        "A policy on a resource naming principals, e.g. bucket policy",
        "SCP",
        "Trust policy only"
      ],
      "correct": 1,
      "explanation": "Cross-account grants.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What do SCPs do?",
      "options": [
        "Grant",
        "Cap maximum permissions for accounts in an Organization",
        "Encrypt",
        "Log"
      ],
      "correct": 1,
      "explanation": "Guardrails.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is a permissions boundary?",
      "options": [
        "A grant",
        "The maximum permissions an identity policy can give",
        "A VPC",
        "A KMS key"
      ],
      "correct": 1,
      "explanation": "Delegation safety.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Which tool tests policies?",
      "options": [
        "Athena",
        "IAM Policy Simulator",
        "Glue",
        "CloudFront"
      ],
      "correct": 1,
      "explanation": "Debug access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does IAM Access Analyzer find?",
      "options": [
        "Costs",
        "Externally shared resources and unused permissions",
        "Logs",
        "Backups"
      ],
      "correct": 1,
      "explanation": "Right-size access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Least privilege for a job reading one bucket?",
      "options": [
        "S3FullAccess",
        "GetObject and ListBucket on that bucket",
        "Admin",
        "s3:* on *"
      ],
      "correct": 1,
      "explanation": "Scoped.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why one role per pipeline?",
      "options": [
        "Cost",
        "Isolation and clear attribution",
        "Required",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Blast radius.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is ABAC?",
      "options": [
        "IP rules",
        "Access decisions based on tags of principals and resources",
        "Passwords",
        "Regions"
      ],
      "correct": 1,
      "explanation": "Tag-based.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does encryption at rest protect?",
      "options": [
        "Network traffic",
        "Stored data on disks and backups",
        "SQL injection",
        "DDoS"
      ],
      "correct": 1,
      "explanation": "Data at rest.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What protects data in transit?",
      "options": [
        "SSE-S3",
        "TLS/HTTPS",
        "Versioning",
        "Lifecycle"
      ],
      "correct": 1,
      "explanation": "Encrypted connections.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "SSE-KMS vs SSE-S3?",
      "options": [
        "Same",
        "KMS keys add access control and audit logging",
        "S3 is unencrypted",
        "KMS is free"
      ],
      "correct": 1,
      "explanation": "More control.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Reader has s3:GetObject but AccessDenied on SSE-KMS objects. Missing?",
      "options": [
        "ListBucket",
        "kms:Decrypt",
        "PutObject",
        "PassRole"
      ],
      "correct": 1,
      "explanation": "KMS permission.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "How do you require HTTPS for a bucket?",
      "options": [
        "SSE",
        "Deny when aws:SecureTransport is false",
        "Lifecycle",
        "Versioning"
      ],
      "correct": 1,
      "explanation": "Bucket policy.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Where should a Glue job's DB password live?",
      "options": [
        "Script",
        "Secrets Manager",
        "Tags",
        "S3 text file"
      ],
      "correct": 1,
      "explanation": "Rotatable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does Secrets Manager offer over Parameter Store?",
      "options": [
        "Nothing",
        "Automatic rotation",
        "Free tier only",
        "Public access"
      ],
      "correct": 1,
      "explanation": "Rotation.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is envelope encryption?",
      "options": [
        "Two passwords",
        "Data key encrypts data; KMS key encrypts the data key",
        "No encryption",
        "Email encryption"
      ],
      "correct": 1,
      "explanation": "KMS model.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Leaked access keys — first step?",
      "options": [
        "Delete repo",
        "Deactivate/rotate keys, then review CloudTrail",
        "Nothing",
        "Change region"
      ],
      "correct": 1,
      "explanation": "Assume compromise.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Which service logs API calls?",
      "options": [
        "CloudWatch metrics",
        "CloudTrail",
        "Config only",
        "Inspector"
      ],
      "correct": 1,
      "explanation": "Audit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why MFA for console users?",
      "options": [
        "Speed",
        "Stolen passwords aren't enough",
        "Required for APIs",
        "Cost"
      ],
      "correct": 1,
      "explanation": "Strong auth.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does S3 Block Public Access prevent?",
      "options": [
        "Encryption",
        "Making buckets/objects public",
        "Deletes",
        "Replication"
      ],
      "correct": 1,
      "explanation": "Account-wide guardrail.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "EC2 needs S3 access. Best approach?",
      "options": [
        "Keys on disk",
        "Instance profile role",
        "Public bucket",
        "Root keys"
      ],
      "correct": 1,
      "explanation": "Temporary credentials.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why is iam:PassRole sensitive?",
      "options": [
        "It isn't",
        "It can enable privilege escalation via services",
        "It deletes roles",
        "It logs in"
      ],
      "correct": 1,
      "explanation": "Restrict it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why separate dev and prod accounts?",
      "options": [
        "Billing only",
        "Strong isolation boundary",
        "Required",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Account boundaries.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Principal \"*\" with Allow GetObject means?",
      "options": [
        "Private",
        "Public read access",
        "Admins only",
        "Encrypted"
      ],
      "correct": 1,
      "explanation": "Usually unintended.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does GuardDuty do?",
      "options": [
        "Encrypts",
        "Detects threats from logs and network signals",
        "Backups",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Threat detection.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does Lake Formation add?",
      "options": [
        "Compute",
        "Fine-grained table/column/row permissions for the data lake",
        "Storage classes",
        "CDN"
      ],
      "correct": 1,
      "explanation": "Data permissions.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why avoid the root account for daily work?",
      "options": [
        "Slow",
        "Unrestricted and can't be limited by IAM",
        "Deprecated",
        "Costly"
      ],
      "correct": 1,
      "explanation": "Lock it with MFA.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does STS return when assuming a role?",
      "options": [
        "A password",
        "Temporary credentials",
        "A policy",
        "A user"
      ],
      "correct": 1,
      "explanation": "Expire automatically.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Which is preferred for human access across accounts?",
      "options": [
        "IAM users per account",
        "IAM Identity Center (SSO)",
        "Shared root",
        "Access keys"
      ],
      "correct": 1,
      "explanation": "Central sign-in.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What's an AWS managed policy?",
      "options": [
        "Your policy",
        "A policy AWS maintains",
        "An SCP",
        "A trust policy"
      ],
      "correct": 1,
      "explanation": "Broad, convenient.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why prefer customer managed policies for pipelines?",
      "options": [
        "Required",
        "Tailor least-privilege permissions",
        "Free",
        "Faster"
      ],
      "correct": 1,
      "explanation": "Precise control.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does aws:SourceVpce in a bucket policy restrict?",
      "options": [
        "Regions",
        "Access to requests via a specific VPC endpoint",
        "Users",
        "Encryption"
      ],
      "correct": 1,
      "explanation": "Network-bound access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does KMS key policy control?",
      "options": [
        "Bucket names",
        "Who can use and manage the key",
        "Regions",
        "Costs"
      ],
      "correct": 1,
      "explanation": "Key access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does AWS Config track?",
      "options": [
        "Costs",
        "Resource configuration changes and compliance rules",
        "API calls only",
        "Threats"
      ],
      "correct": 1,
      "explanation": "Configuration history.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda's maximum runtime?",
      "options": [
        "5 min",
        "15 min",
        "1 hr",
        "Unlimited"
      ],
      "correct": 1,
      "explanation": "Hard limit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda billing is based on?",
      "options": [
        "Monthly fee",
        "Requests and duration × memory",
        "VM hours",
        "Storage"
      ],
      "correct": 1,
      "explanation": "Pay per use.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What scales Lambda CPU?",
      "options": [
        "Timeout",
        "Memory setting",
        "Layers",
        "Triggers"
      ],
      "correct": 1,
      "explanation": "CPU proportional to memory.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What reduces Lambda cold starts?",
      "options": [
        "Bigger timeout",
        "Provisioned concurrency",
        "More layers",
        "Retries"
      ],
      "correct": 1,
      "explanation": "Pre-initialised.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda layers share?",
      "options": [
        "Data",
        "Libraries and dependencies",
        "Logs",
        "Roles"
      ],
      "correct": 1,
      "explanation": "Reusable packages.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Failed async Lambda invocations can go to?",
      "options": [
        "Nowhere",
        "A DLQ or on-failure destination",
        "S3 automatically",
        "CloudTrail"
      ],
      "correct": 1,
      "explanation": "Capture failures.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Reserved concurrency does?",
      "options": [
        "Caches",
        "Caps and guarantees concurrency for a function",
        "Adds memory",
        "Speeds cold starts"
      ],
      "correct": 1,
      "explanation": "Protect downstream.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda /tmp is?",
      "options": [
        "Permanent",
        "Ephemeral local storage",
        "S3",
        "EFS"
      ],
      "correct": 1,
      "explanation": "Not durable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is EC2?",
      "options": [
        "Serverless",
        "Virtual servers you manage",
        "Object storage",
        "Queue"
      ],
      "correct": 1,
      "explanation": "IaaS.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Spot Instances are?",
      "options": [
        "Reserved",
        "Discounted spare capacity that can be reclaimed",
        "Dedicated",
        "Free"
      ],
      "correct": 1,
      "explanation": "Fault-tolerant work.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Savings Plans offer?",
      "options": [
        "Free compute",
        "Discounts for committed usage",
        "Spot pricing",
        "Storage"
      ],
      "correct": 1,
      "explanation": "Steady workloads.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What's an AMI?",
      "options": [
        "Network",
        "Machine image to launch instances",
        "Role",
        "Key"
      ],
      "correct": 1,
      "explanation": "Template.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Auto Scaling groups do?",
      "options": [
        "Backups",
        "Add/remove instances with demand",
        "Encryption",
        "DNS"
      ],
      "correct": 1,
      "explanation": "Elasticity.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Instance store data on stop?",
      "options": [
        "Kept",
        "Lost",
        "Moved to S3",
        "Encrypted"
      ],
      "correct": 1,
      "explanation": "Temporary.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "EC2 user data is?",
      "options": [
        "Billing",
        "A boot script for configuration",
        "A DB",
        "Logs"
      ],
      "correct": 1,
      "explanation": "Bootstrap.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is ECS?",
      "options": [
        "Database",
        "Container orchestration service",
        "Queue",
        "CDN"
      ],
      "correct": 1,
      "explanation": "Tasks/services.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is Fargate?",
      "options": [
        "VM type",
        "Serverless compute for containers",
        "Database",
        "Storage"
      ],
      "correct": 1,
      "explanation": "No instances.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Task definition describes?",
      "options": [
        "Schedule",
        "Containers, CPU/memory, image and roles",
        "Cluster",
        "Logs"
      ],
      "correct": 1,
      "explanation": "Blueprint.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "ECS service vs task?",
      "options": [
        "Same",
        "A service keeps N tasks running",
        "Task is a cluster",
        "Service is a VM"
      ],
      "correct": 1,
      "explanation": "Long-running apps.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Where are container images stored?",
      "options": [
        "S3 only",
        "ECR",
        "Glue",
        "RDS"
      ],
      "correct": 1,
      "explanation": "Registry.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Task role vs execution role?",
      "options": [
        "Same",
        "Task role: app's AWS calls. Execution role: pull images, write logs",
        "Reversed",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Two roles.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is EKS?",
      "options": [
        "Functions",
        "Managed Kubernetes",
        "Warehouse",
        "Queue"
      ],
      "correct": 1,
      "explanation": "K8s.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is EMR?",
      "options": [
        "Database",
        "Managed big data platform (Spark, Hive...)",
        "Queue",
        "Storage"
      ],
      "correct": 1,
      "explanation": "Distributed processing.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "EMR primary node does?",
      "options": [
        "Stores all data",
        "Coordinates the cluster",
        "Nothing",
        "Runs HDFS only"
      ],
      "correct": 1,
      "explanation": "Core/task nodes work.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Why Spot for EMR task nodes?",
      "options": [
        "Required",
        "Cheap interruptible capacity",
        "Faster disks",
        "Security"
      ],
      "correct": 1,
      "explanation": "Keep core on-demand.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "EMR Serverless provides?",
      "options": [
        "VMs",
        "Spark/Hive jobs without managing clusters",
        "Queue",
        "DB"
      ],
      "correct": 1,
      "explanation": "Pay per job.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Why store EMR data in S3?",
      "options": [
        "Required",
        "Persists after cluster termination and is shareable",
        "Faster always",
        "Cheaper compute"
      ],
      "correct": 1,
      "explanation": "Transient clusters.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Transient EMR cluster?",
      "options": [
        "Always on",
        "Created per job, terminated after",
        "Test only",
        "Free"
      ],
      "correct": 1,
      "explanation": "Cost saving.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Glue vs EMR?",
      "options": [
        "Same",
        "Glue: serverless Spark ETL with catalog; EMR: more cluster control",
        "Glue is a DB",
        "EMR is serverless only"
      ],
      "correct": 1,
      "explanation": "Trade-offs.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Spark lazy evaluation means?",
      "options": [
        "Slow",
        "Work runs only when an action triggers it",
        "Cached always",
        "No plan"
      ],
      "correct": 1,
      "explanation": "Transformations build a plan.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Best fit for resizing images on upload?",
      "options": [
        "EMR",
        "Lambda via S3 events",
        "EC2 cluster",
        "Redshift"
      ],
      "correct": 1,
      "explanation": "Event-driven.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Best fit for a 6-hour Spark job?",
      "options": [
        "Lambda",
        "EMR or Glue",
        "API Gateway",
        "S3"
      ],
      "correct": 1,
      "explanation": "Big data.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda times out on big files. Options?",
      "options": [
        "1-hour timeout",
        "Split work, Step Functions, or Fargate/Glue/EMR",
        "Retry forever",
        "More memory always"
      ],
      "correct": 1,
      "explanation": "Respect limits.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda opens too many DB connections. Fix?",
      "options": [
        "More memory",
        "RDS Proxy and/or concurrency limits",
        "Disable retries",
        "Use EC2"
      ],
      "correct": 1,
      "explanation": "Pooling.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Which orchestrates Lambda, Glue and ECS steps?",
      "options": [
        "S3",
        "Step Functions (or MWAA)",
        "CloudFront",
        "KMS"
      ],
      "correct": 1,
      "explanation": "Workflows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "S3-triggered Lambda processes an object twice. Why?",
      "options": [
        "Never",
        "At-least-once delivery",
        "Bug",
        "Two buckets"
      ],
      "correct": 1,
      "explanation": "Be idempotent.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Least ops overhead for containers?",
      "options": [
        "ECS on EC2",
        "Fargate",
        "Self-managed K8s",
        "Bare metal"
      ],
      "correct": 1,
      "explanation": "Serverless containers.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Where do Lambda config values belong?",
      "options": [
        "Hard-coded",
        "Environment variables (secrets in Secrets Manager)",
        "Function name",
        "Tags only"
      ],
      "correct": 1,
      "explanation": "Configurable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What decides between Lambda, Fargate, EC2 and EMR?",
      "options": [
        "Brand",
        "Runtime, data size, control, cost and ops effort",
        "Alphabet",
        "Region"
      ],
      "correct": 1,
      "explanation": "Fit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What is S3?",
      "options": [
        "Block storage",
        "Object storage via HTTP APIs",
        "Database",
        "File system mount"
      ],
      "correct": 1,
      "explanation": "Buckets and objects.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "S3 object identity?",
      "options": [
        "Size",
        "Bucket plus key",
        "Date",
        "Owner"
      ],
      "correct": 1,
      "explanation": "s3://bucket/key.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Are S3 folders real?",
      "options": [
        "Yes",
        "No — key prefixes",
        "Only in console",
        "Only with versioning"
      ],
      "correct": 1,
      "explanation": "Flat namespace.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "S3 designed durability?",
      "options": [
        "99%",
        "11 nines",
        "99.9%",
        "100%"
      ],
      "correct": 1,
      "explanation": "Multi-AZ.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Max S3 object size?",
      "options": [
        "5 GB",
        "5 TB",
        "1 TB",
        "Unlimited"
      ],
      "correct": 1,
      "explanation": "Multipart needed above 5 GB.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Does S3 offer strong read-after-write consistency?",
      "options": [
        "No",
        "Yes",
        "Only small objects",
        "Only us-east-1"
      ],
      "correct": 1,
      "explanation": "Since 2020.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Bucket names must be?",
      "options": [
        "Unique per account",
        "Globally unique",
        "Unique per region",
        "Any"
      ],
      "correct": 1,
      "explanation": "DNS-style.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "S3 event notifications can target?",
      "options": [
        "Nothing",
        "Lambda, SQS, SNS or EventBridge",
        "RDS",
        "EC2 only"
      ],
      "correct": 1,
      "explanation": "Trigger pipelines.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Which class is default for hot data?",
      "options": [
        "Glacier",
        "Standard",
        "One Zone-IA",
        "Deep Archive"
      ],
      "correct": 1,
      "explanation": "Frequent access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Standard-IA trade-off?",
      "options": [
        "Faster",
        "Cheaper storage, retrieval fees and minimums",
        "No durability",
        "Free retrieval"
      ],
      "correct": 1,
      "explanation": "Infrequent access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Intelligent-Tiering does?",
      "options": [
        "Encrypts",
        "Moves objects between tiers by access pattern",
        "Deletes",
        "Replicates"
      ],
      "correct": 1,
      "explanation": "Unknown patterns.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "One Zone-IA risk?",
      "options": [
        "None",
        "Single AZ — less resilient",
        "Slower",
        "No encryption"
      ],
      "correct": 1,
      "explanation": "Re-creatable data.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Cheapest long-term archive?",
      "options": [
        "Standard",
        "Glacier Deep Archive",
        "Standard-IA",
        "Intelligent-Tiering"
      ],
      "correct": 1,
      "explanation": "Hours to retrieve.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Glacier Instant Retrieval suits?",
      "options": [
        "Hot data",
        "Archives needing occasional millisecond access",
        "Temp files",
        "Logs only"
      ],
      "correct": 1,
      "explanation": "Fast archive.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Versioning protects against?",
      "options": [
        "Encryption issues",
        "Overwrites and deletes",
        "Network attacks",
        "Costs"
      ],
      "correct": 1,
      "explanation": "Recover versions.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Delete in a versioned bucket creates?",
      "options": [
        "Permanent delete",
        "A delete marker",
        "A copy",
        "An error"
      ],
      "correct": 1,
      "explanation": "Older versions remain.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Lifecycle rules can?",
      "options": [
        "Change IAM",
        "Transition or expire objects automatically",
        "Encrypt",
        "Rename"
      ],
      "correct": 1,
      "explanation": "Automate tiering.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why expire noncurrent versions?",
      "options": [
        "Required",
        "Old versions keep costing money",
        "Speed",
        "Security"
      ],
      "correct": 1,
      "explanation": "Versioning cost.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Incomplete multipart uploads cost?",
      "options": [
        "Nothing",
        "Storage for orphaned parts until cleaned",
        "Free",
        "Errors"
      ],
      "correct": 1,
      "explanation": "Add a lifecycle rule.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Object Lock provides?",
      "options": [
        "Encryption",
        "WORM retention",
        "Speed",
        "Replication"
      ],
      "correct": 1,
      "explanation": "Compliance.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Cross-Region Replication requires?",
      "options": [
        "Encryption",
        "Versioning on both buckets",
        "Public access",
        "Lifecycle"
      ],
      "correct": 1,
      "explanation": "Prerequisite.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What is EBS?",
      "options": [
        "Object storage",
        "Block volumes for EC2",
        "File share",
        "DB"
      ],
      "correct": 1,
      "explanation": "Virtual disk.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Can EBS attach across AZs?",
      "options": [
        "Yes",
        "No — use snapshots to move",
        "Always",
        "Only gp3"
      ],
      "correct": 1,
      "explanation": "AZ-scoped.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What is EFS?",
      "options": [
        "Block storage",
        "Managed shared NFS file system",
        "Object storage",
        "DB"
      ],
      "correct": 1,
      "explanation": "Many instances mount it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "FSx for Lustre suits?",
      "options": [
        "Email",
        "High-performance computing and ML file workloads",
        "DNS",
        "Archives"
      ],
      "correct": 1,
      "explanation": "Fast file system.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What does Athena do?",
      "options": [
        "Stores data",
        "Serverless SQL over S3",
        "Encrypts",
        "Replicates"
      ],
      "correct": 1,
      "explanation": "Pay per scan.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "How to cut Athena cost?",
      "options": [
        "CSV",
        "Parquet, compression and partitioning",
        "More columns",
        "Bigger SELECT *"
      ],
      "correct": 1,
      "explanation": "Scan less.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Glue Data Catalog stores?",
      "options": [
        "Files",
        "Table schemas and locations",
        "Logs",
        "Users"
      ],
      "correct": 1,
      "explanation": "Metadata.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Millions of tiny S3 files cause?",
      "options": [
        "Speed",
        "Slow queries — compact them",
        "Lower cost",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Small files.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Reading Deep Archive objects requires?",
      "options": [
        "Nothing",
        "A restore first",
        "Public access",
        "Replication"
      ],
      "correct": 1,
      "explanation": "Archived.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Unattached EBS volumes?",
      "options": [
        "Free",
        "Keep costing money",
        "Auto-delete",
        "Encrypted"
      ],
      "correct": 1,
      "explanation": "Clean up.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why S3 gateway endpoints for private subnets?",
      "options": [
        "Required",
        "Private S3 access without NAT, often cheaper",
        "Encryption",
        "Faster uploads only"
      ],
      "correct": 1,
      "explanation": "Free gateway endpoints.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "S3 Storage Lens helps?",
      "options": [
        "Encrypt",
        "Analyse usage and cost optimisation",
        "Upload",
        "Query"
      ],
      "correct": 1,
      "explanation": "Visibility.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Concurrent writes to the same key?",
      "options": [
        "Merge",
        "Last writer wins",
        "Error",
        "Both kept"
      ],
      "correct": 1,
      "explanation": "No locking.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Presigned URLs give?",
      "options": [
        "Public forever",
        "Time-limited object access without credentials",
        "Encryption",
        "Replication"
      ],
      "correct": 1,
      "explanation": "Safe sharing.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Raw hot for 30 days then cold — approach?",
      "options": [
        "Keep Standard",
        "Lifecycle transition to IA/Glacier",
        "Delete daily",
        "One Zone"
      ],
      "correct": 1,
      "explanation": "Tier by age.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why separate raw/processed/curated prefixes?",
      "options": [
        "Style",
        "Clear permissions, lifecycle and quality zones",
        "Required",
        "Speed"
      ],
      "correct": 1,
      "explanation": "Lake zones.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why multipart upload for large files?",
      "options": [
        "Required for all",
        "Parallel parts and retry of failed parts",
        "Encryption",
        "Cheaper"
      ],
      "correct": 1,
      "explanation": "Reliability.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What does S3 Select / Athena reduce?",
      "options": [
        "Storage",
        "Data scanned by querying only needed parts",
        "Uploads",
        "Versioning"
      ],
      "correct": 1,
      "explanation": "Less I/O.",
      "subject": "data-engineer-aws"
    }
  ]
};
