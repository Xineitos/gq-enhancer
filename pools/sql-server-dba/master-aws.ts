import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "aws",
  "idPrefix": "dba.m.aws",
  "questions": ([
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
      "options": ["Yes — any member of the group can assume it", "No — groups just attach policies to users", "Only by admins who hold STS permissions", "Only from another account in the Organization"],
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
      "options": ["A readable name and description for the statement", "Context limits like IP, MFA, tags or VPC endpoint", "Extra users or roles who receive the statement", "Encryption for the requests that the statement allows"],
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
      "options": ["Every object in the bucket", "The bucket ARN itself", "Every bucket in the account", "The bucket's KMS key"],
      "correct": 1,
      "explanation": "Bucket-level action.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is a resource-based policy?",
      "options": ["A policy on a user or role that names the resources", "A policy on a resource naming principals, e.g. bucket policy", "A Service Control Policy applied to a member account", "A trust policy on a role, and nothing more than that"],
      "correct": 1,
      "explanation": "Cross-account grants.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What do SCPs do?",
      "options": ["Grant extra permissions to every member account", "Cap maximum permissions for accounts in an Organization", "Encrypt data stored in every member account", "Log the API calls made by member account users"],
      "correct": 1,
      "explanation": "Guardrails.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is a permissions boundary?",
      "options": ["A grant of extra permissions on top of policies", "The maximum permissions an identity policy can give", "A VPC that limits where a role's calls can come from", "A KMS key that limits which data a role can read"],
      "correct": 1,
      "explanation": "Delegation safety.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Which tool tests policies?",
      "options": ["Athena's query editor", "IAM Policy Simulator", "Glue job debugger", "CloudFront test tool"],
      "correct": 1,
      "explanation": "Debug access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does IAM Access Analyzer find?",
      "options": ["The costs of resources shared with other accounts", "Externally shared resources and unused permissions", "Logs of failed sign-ins across the whole account", "Backups that are missing for critical resources"],
      "correct": 1,
      "explanation": "Right-size access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Least privilege for a job reading one bucket?",
      "options": ["AmazonS3FullAccess on the bucket", "GetObject and ListBucket on that bucket", "AdministratorAccess for the job", "s3:* allowed on every resource"],
      "correct": 1,
      "explanation": "Scoped.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why one role per pipeline?",
      "options": ["It's cheaper than one shared role", "Isolation and clear attribution", "AWS requires one role per pipeline", "Each pipeline runs noticeably faster"],
      "correct": 1,
      "explanation": "Blast radius.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What is ABAC?",
      "options": ["Rules based on the IP ranges callers come from", "Access decisions based on tags of principals and resources", "Password policies combined with MFA for every user", "Region restrictions applied to each resource type"],
      "correct": 1,
      "explanation": "Tag-based.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does encryption at rest protect?",
      "options": ["Data moving over the network", "Stored data on disks and backups", "Queries vulnerable to SQL injection", "Endpoints facing DDoS attacks"],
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
      "options": ["They're the same apart from the name", "KMS keys add access control and audit logging", "SSE-S3 leaves data unencrypted at rest", "SSE-KMS is free, while SSE-S3 is billed"],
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
      "options": ["Enable default SSE encryption on the bucket", "Deny when aws:SecureTransport is false", "Add a lifecycle rule that blocks HTTP access", "Turn on versioning, which requires HTTPS"],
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
      "options": ["Two passwords needed to open data", "Data key encrypts data; KMS key encrypts the data key", "No encryption, only access control on the key", "Encrypting each email before it's sent"],
      "correct": 1,
      "explanation": "KMS model.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Leaked access keys — first step?",
      "options": ["Delete the repository and then move on", "Deactivate/rotate keys, then review CloudTrail", "Nothing — the keys also need a password to work", "Change the region the keys are allowed to use"],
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
      "options": ["It makes sign-in faster", "Stolen passwords aren't enough", "APIs require MFA anyway", "It lowers console costs"],
      "correct": 1,
      "explanation": "Strong auth.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does S3 Block Public Access prevent?",
      "options": ["Encryption of objects at rest", "Making buckets/objects public", "Deletion of objects by users", "Replication to other regions"],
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
      "options": ["It isn't — it only lets users read role details", "It can enable privilege escalation via services", "It deletes roles from the account permanently", "It signs the user in to the console as the role"],
      "correct": 1,
      "explanation": "Restrict it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why separate dev and prod accounts?",
      "options": ["It only separates the bills", "Strong isolation boundary", "AWS requires it", "Deploys run faster"],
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
      "options": ["Encrypts the account's logs and data stores", "Detects threats from logs and network signals", "Backs up security logs for compliance audits", "Alerts when billing looks unusual or too high"],
      "correct": 1,
      "explanation": "Threat detection.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does Lake Formation add?",
      "options": ["Compute for data lake queries", "Fine-grained table/column/row permissions for the data lake", "Storage classes tuned for data lake access patterns", "A CDN for serving data lake files to users"],
      "correct": 1,
      "explanation": "Data permissions.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "Why avoid the root account for daily work?",
      "options": ["It's slower for console work", "Unrestricted and can't be limited by IAM", "It's deprecated and being removed", "It costs more per API call"],
      "correct": 1,
      "explanation": "Lock it with MFA.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does STS return when assuming a role?",
      "options": ["A password for the role", "Temporary credentials", "A copy of the policy", "A new IAM user"],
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
      "options": ["AWS requires them for pipelines", "Tailor least-privilege permissions", "They're free; managed ones cost", "They make pipelines run faster"],
      "correct": 1,
      "explanation": "Precise control.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does aws:SourceVpce in a bucket policy restrict?",
      "options": ["The regions that requests are allowed to come from", "Access to requests via a specific VPC endpoint", "The users and roles who can read from the bucket", "The encryption type required on incoming requests"],
      "correct": 1,
      "explanation": "Network-bound access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does KMS key policy control?",
      "options": ["The names of buckets using the key", "Who can use and manage the key", "Which regions the key works in", "How much the key costs to use"],
      "correct": 1,
      "explanation": "Key access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "iam-and-security",
      "section": "IAM & Security",
      "question": "What does AWS Config track?",
      "options": ["Monthly costs for each resource", "Resource configuration changes and compliance rules", "API calls only, with no configuration history", "Threats detected in network traffic"],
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
      "options": ["A flat monthly fee per function", "Requests and duration × memory", "VM hours while the function exists", "Storage used by the function code"],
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
      "options": ["A bigger timeout setting", "Provisioned concurrency", "Adding more layers", "More retries on failure"],
      "correct": 1,
      "explanation": "Pre-initialised.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda layers share?",
      "options": ["Data between invocations", "Libraries and dependencies", "Logs from each function", "Roles between functions"],
      "correct": 1,
      "explanation": "Reusable packages.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Failed async Lambda invocations can go to?",
      "options": ["Nowhere — they're dropped", "A DLQ or on-failure destination", "S3, automatically, by default", "CloudTrail, as failed events"],
      "correct": 1,
      "explanation": "Capture failures.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Reserved concurrency does?",
      "options": ["Caches function results", "Caps and guarantees concurrency for a function", "Adds memory to every invocation", "Speeds up cold starts for the function"],
      "correct": 1,
      "explanation": "Protect downstream.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda /tmp is?",
      "options": ["Permanent storage", "Ephemeral local storage", "A mounted S3 bucket", "An EFS share"],
      "correct": 1,
      "explanation": "Not durable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is EC2?",
      "options": ["Serverless functions", "Virtual servers you manage", "Object storage for files", "A queue between services"],
      "correct": 1,
      "explanation": "IaaS.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Spot Instances are?",
      "options": ["Reserved capacity bought upfront for a term", "Discounted spare capacity that can be reclaimed", "Dedicated hosts used for licensing reasons", "Free-tier instances for small test workloads"],
      "correct": 1,
      "explanation": "Fault-tolerant work.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Savings Plans offer?",
      "options": ["Free compute for a year", "Discounts for committed usage", "Spot pricing that changes hourly", "Storage discounts on S3"],
      "correct": 1,
      "explanation": "Steady workloads.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What's an AMI?",
      "options": ["A virtual network", "Machine image to launch instances", "An IAM role for instances", "An SSH key pair"],
      "correct": 1,
      "explanation": "Template.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Auto Scaling groups do?",
      "options": ["Back up instance volumes", "Add/remove instances with demand", "Encrypt instance disks", "Register instances in DNS"],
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
      "options": ["Billing data for the instance", "A boot script for configuration", "A database attached at launch", "Logs written at startup"],
      "correct": 1,
      "explanation": "Bootstrap.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is ECS?",
      "options": ["A managed database", "Container orchestration service", "A message queue service", "A content delivery network"],
      "correct": 1,
      "explanation": "Tasks/services.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is Fargate?",
      "options": ["A VM type for containers", "Serverless compute for containers", "A database engine for containers", "A storage class for images"],
      "correct": 1,
      "explanation": "No instances.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Task definition describes?",
      "options": ["A schedule for running containers", "Containers, CPU/memory, image and roles", "A cluster of hosts for containers", "A log of every container run"],
      "correct": 1,
      "explanation": "Blueprint.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "ECS service vs task?",
      "options": ["They're the same thing", "A service keeps N tasks running", "A task is a cluster of services", "A service is a VM for tasks"],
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
      "options": ["They're the same role", "Task role: app's AWS calls. Execution role: pull images, write logs", "Execution role: app's AWS calls. Task role: pull images, write logs", "Neither exists on Fargate; tasks use the cluster's instance role"],
      "correct": 1,
      "explanation": "Two roles.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is EKS?",
      "options": ["Serverless functions", "Managed Kubernetes", "A data warehouse", "A message queue"],
      "correct": 1,
      "explanation": "K8s.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What is EMR?",
      "options": ["A managed relational database for analytics", "Managed big data platform (Spark, Hive...)", "A message queue for big data event streams", "A storage class designed for big data sets"],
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
      "options": ["AWS requires Spot for task nodes", "Cheap interruptible capacity", "Spot nodes have faster disks", "Spot nodes are more secure"],
      "correct": 1,
      "explanation": "Keep core on-demand.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "EMR Serverless provides?",
      "options": ["VMs that are pre-tuned for running Spark jobs", "Spark/Hive jobs without managing clusters", "A queue that schedules Spark jobs by priority", "A database that stores Spark job results"],
      "correct": 1,
      "explanation": "Pay per job.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Why store EMR data in S3?",
      "options": ["AWS requires it for EMR", "Persists after cluster termination and is shareable", "HDFS is always slower than S3 for every workload", "It makes the cluster's compute cheaper per hour"],
      "correct": 1,
      "explanation": "Transient clusters.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Transient EMR cluster?",
      "options": ["A cluster that's always on", "Created per job, terminated after", "A cluster used for tests only", "A free cluster for small jobs"],
      "correct": 1,
      "explanation": "Cost saving.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Glue vs EMR?",
      "options": ["They're the same service", "Glue: serverless Spark ETL with catalog; EMR: more cluster control", "Glue is a database for ETL output; EMR is the ETL engine that loads it", "EMR is serverless only; Glue needs clusters you manage yourself"],
      "correct": 1,
      "explanation": "Trade-offs.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Spark lazy evaluation means?",
      "options": ["Spark is slow to start jobs", "Work runs only when an action triggers it", "Data is always cached in memory", "There's no execution plan at all"],
      "correct": 1,
      "explanation": "Transformations build a plan.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Best fit for resizing images on upload?",
      "options": ["EMR, with a cluster per upload", "Lambda via S3 events", "An EC2 cluster polling S3", "Redshift, via scheduled SQL"],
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
      "options": ["Raise the timeout to one hour", "Split work, Step Functions, or Fargate/Glue/EMR", "Retry the function forever until it finishes", "Add memory, which always fixes timeouts"],
      "correct": 1,
      "explanation": "Respect limits.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Lambda opens too many DB connections. Fix?",
      "options": ["Give the function more memory", "RDS Proxy and/or concurrency limits", "Disable retries on the function", "Move the database to EC2"],
      "correct": 1,
      "explanation": "Pooling.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "Which orchestrates Lambda, Glue and ECS steps?",
      "options": ["S3 event notifications", "Step Functions (or MWAA)", "CloudFront functions", "KMS key policies"],
      "correct": 1,
      "explanation": "Workflows.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "S3-triggered Lambda processes an object twice. Why?",
      "options": ["It never happens with S3", "At-least-once delivery", "A bug in the function", "Two buckets are linked"],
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
      "options": ["Hard-coded constants in the function's source", "Environment variables (secrets in Secrets Manager)", "Encoded into the function's name and version alias", "In resource tags only, read by the code at runtime"],
      "correct": 1,
      "explanation": "Configurable.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "compute-services",
      "section": "Compute Services",
      "question": "What decides between Lambda, Fargate, EC2 and EMR?",
      "options": ["Brand preference", "Runtime, data size, control, cost and ops effort", "Alphabetical order of the service names", "The region the team works in"],
      "correct": 1,
      "explanation": "Fit.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What is S3?",
      "options": ["Block storage for EC2", "Object storage via HTTP APIs", "A managed database", "A mounted file system"],
      "correct": 1,
      "explanation": "Buckets and objects.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "S3 object identity?",
      "options": ["Its size and date", "Bucket plus key", "Its upload date", "Its owner's id"],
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
      "options": ["Nothing outside S3", "Lambda, SQS, SNS or EventBridge", "RDS and DynamoDB tables", "EC2 instances only"],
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
      "options": ["Faster reads than Standard", "Cheaper storage, retrieval fees and minimums", "No durability guarantees at all", "Free retrieval, but pricier storage"],
      "correct": 1,
      "explanation": "Infrequent access.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Intelligent-Tiering does?",
      "options": ["Encrypts objects on a schedule", "Moves objects between tiers by access pattern", "Deletes objects that go unread", "Replicates objects to other regions"],
      "correct": 1,
      "explanation": "Unknown patterns.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "One Zone-IA risk?",
      "options": ["None — it's as resilient as Standard", "Single AZ — less resilient", "Slower reads than Standard", "No encryption at rest"],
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
      "options": ["Hot data read every minute", "Archives needing occasional millisecond access", "Temporary files deleted within a day", "Logs only, never read again"],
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
      "options": ["Change IAM permissions on objects", "Transition or expire objects automatically", "Encrypt objects after a set time", "Rename objects into archive prefixes"],
      "correct": 1,
      "explanation": "Automate tiering.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why expire noncurrent versions?",
      "options": ["It's required with versioning", "Old versions keep costing money", "It speeds up current reads", "It closes a security gap"],
      "correct": 1,
      "explanation": "Versioning cost.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Incomplete multipart uploads cost?",
      "options": ["Nothing — incomplete parts are always free", "Storage for orphaned parts until cleaned", "Nothing, but they slow down new uploads", "Errors on the next upload to the same key"],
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
      "options": ["Encryption on both buckets", "Versioning on both buckets", "Public access on the source", "Lifecycle rules on both"],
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
      "options": ["Yes — anywhere in the region", "No — use snapshots to move", "Always, if the instance is stopped", "Only for gp3 volumes"],
      "correct": 1,
      "explanation": "AZ-scoped.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What is EFS?",
      "options": ["Block storage for one instance", "Managed shared NFS file system", "Object storage over HTTP", "A managed database"],
      "correct": 1,
      "explanation": "Many instances mount it.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "FSx for Lustre suits?",
      "options": ["Email servers and mailboxes", "High-performance computing and ML file workloads", "DNS zone storage for hybrid networks", "Long-term archives that are rarely read"],
      "correct": 1,
      "explanation": "Fast file system.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What does Athena do?",
      "options": ["Stores data in its own tables", "Serverless SQL over S3", "Encrypts data before queries", "Replicates data to Redshift"],
      "correct": 1,
      "explanation": "Pay per scan.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "How to cut Athena cost?",
      "options": ["Store the data as uncompressed CSV", "Parquet, compression and partitioning", "Add more columns to each table", "Use bigger SELECT * queries less often"],
      "correct": 1,
      "explanation": "Scan less.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Glue Data Catalog stores?",
      "options": ["The data files themselves", "Table schemas and locations", "Logs of Glue job runs", "Users and their permissions"],
      "correct": 1,
      "explanation": "Metadata.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Millions of tiny S3 files cause?",
      "options": ["Faster queries from parallel reads", "Slow queries — compact them", "Lower storage costs overall", "Nothing — file count doesn't matter"],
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
      "options": ["AWS requires endpoints for private subnets", "Private S3 access without NAT, often cheaper", "They encrypt data on its way to S3", "They only make uploads faster"],
      "correct": 1,
      "explanation": "Free gateway endpoints.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "S3 Storage Lens helps?",
      "options": ["Encrypting objects across buckets", "Analyse usage and cost optimisation", "Uploading objects in parallel", "Querying objects with SQL"],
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
      "options": ["Public access to the object that never expires", "Time-limited object access without credentials", "Encryption of the object with a temporary key", "Replication of the object to another bucket"],
      "correct": 1,
      "explanation": "Safe sharing.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Raw hot for 30 days then cold — approach?",
      "options": ["Keep everything in Standard", "Lifecycle transition to IA/Glacier", "Delete files every day", "Store all in One Zone-IA"],
      "correct": 1,
      "explanation": "Tier by age.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why separate raw/processed/curated prefixes?",
      "options": ["It's only a naming style for tidy buckets", "Clear permissions, lifecycle and quality zones", "AWS requires three prefixes in every lake", "Queries run faster on each separate prefix"],
      "correct": 1,
      "explanation": "Lake zones.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "Why multipart upload for large files?",
      "options": ["It's required for all files", "Parallel parts and retry of failed parts", "It encrypts each part separately", "It makes storage cheaper per GB"],
      "correct": 1,
      "explanation": "Reliability.",
      "subject": "data-engineer-aws"
    },
    {
      "topic": "storage-services",
      "section": "Storage Services",
      "question": "What does S3 Select / Athena reduce?",
      "options": ["Storage used by each object in the bucket", "Data scanned by querying only needed parts", "Upload time for very large objects", "The number of versions kept per object"],
      "correct": 1,
      "explanation": "Less I/O.",
      "subject": "data-engineer-aws"
    },

    // 2026-12-12: replacement set.
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"The job can download raw orders, but listing them fails with AccessDenied. Which change fixes it?","options":["Put s3:ListBucket in its own statement on arn:aws:s3:::acme-raw","Change the Resource to arn:aws:s3:::acme-raw/orders/* for both actions","Add s3:PutObject so the role can create the orders/ prefix first","Add kms:Decrypt, because listing reads encrypted object metadata"],"correct":0,"explanation":"s3:ListBucket is a bucket-level action and must use the bucket ARN; GetObject is an object action and stays on the bucket/* ARN. Granting ListBucket on bucket/* is a classic trap.","code":"{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\", \"s3:ListBucket\"],\n      \"Resource\": \"arn:aws:s3:::acme-raw/*\"\n    }\n  ]\n}"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which of the four requests made by the etl-curated role succeed?","options":["R1 and R4","R1, R2 and R3, since the role's own Allow is checked first","R1 only","None, because a Deny on Principal \"*\" also blocks HTTPS"],"correct":2,"explanation":"R2 and R3 use plain HTTP, so the explicit Deny wins over the Allow. R4 uses HTTPS but nothing allows deleting objects, so it falls to the default deny. Only R1 is both allowed and over TLS.","code":"Role etl-curated, identity policy:\n  Allow  s3:GetObject, s3:PutObject  on arn:aws:s3:::acme-curated/*\nBucket policy on acme-curated:\n  Deny   s3:*  for Principal \"*\"  when aws:SecureTransport is \"false\"\n\nRequests made by etl-curated:\nR1  GET     https://acme-curated.s3.amazonaws.com/orders/a.parquet\nR2  PUT     http://acme-curated.s3.amazonaws.com/orders/b.parquet\nR3  GET     http://acme-curated.s3.amazonaws.com/orders/a.parquet\nR4  DELETE  https://acme-curated.s3.amazonaws.com/orders/a.parquet"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"A reviewer blocks this Lambda function. What should replace the two keys?","options":["An IAM user made for the function, its keys kept in an env file","A role for the function allowing GetObject on acme-raw/orders/*","The same keys, placed in a group the function joins at runtime","The root account's keys, stored in Parameter Store for the code"],"correct":1,"explanation":"AWS services such as Lambda should always use roles, which give temporary credentials, never access keys in code or environment files.","code":"import boto3\n\ns3 = boto3.client(\n    \"s3\",\n    aws_access_key_id=\"AKIA...\",\n    aws_secret_access_key=\"wJalr...\",\n)\n\ndef handler(event, context):\n    obj = s3.get_object(Bucket=\"acme-raw\", Key=\"orders/latest.json\")\n    return {\"bytes\": len(obj[\"Body\"].read())}"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"What is the most likely missing permission?","options":["s3:ListBucket on arn:aws:s3:::acme-lake/*","s3:GetObject on the bucket ARN arn:aws:s3:::acme-lake","s3:PutObject, since cp writes a temporary copy first","kms:Decrypt on the lake-key KMS key"],"correct":3,"explanation":"With SSE-KMS a reader also needs kms:Decrypt on the key. Forgetting it is the classic trap: the role can list the objects but not read them.","code":"$ aws s3 ls s3://acme-lake/curated/orders/\n2026-12-07 02:10:44   48213301 part-0001.parquet\n$ aws s3 cp s3://acme-lake/curated/orders/part-0001.parquet .\ndownload failed: (AccessDenied) when calling the GetObject operation\n\nRole policy:  s3:ListBucket on arn:aws:s3:::acme-lake\n              s3:GetObject  on arn:aws:s3:::acme-lake/*\nBucket default encryption: SSE-KMS with key alias/lake-key\nNo bucket policy and no SCP apply to this account"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"The Glue job calls DeleteObject on acme-raw/orders/old.json. What happens?","options":["It succeeds, because two Allow statements outweigh a single Deny","It succeeds, because the identity policy is more specific than *","AccessDenied, because the explicit Deny in the SCP beats any Allow","It succeeds, because SCPs apply only to IAM users, never to roles"],"correct":2,"explanation":"An explicit Deny always wins over any Allow, wherever the Allow comes from. A Deny in an SCP or bucket policy overriding your Allow is one of the lesson's traps.","code":"Identity policy on role glue-orders:\n  Allow  s3:*            on arn:aws:s3:::acme-raw, arn:aws:s3:::acme-raw/*\nBucket policy on acme-raw:\n  Allow  s3:GetObject    to role glue-orders on arn:aws:s3:::acme-raw/*\nSCP on the account:\n  Deny   s3:DeleteObject on *\n\nRequest: s3:DeleteObject  arn:aws:s3:::acme-raw/orders/old.json"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"A teammate changed \"false\" to \"true\" in this bucket policy. What is the effect?","options":["Every HTTPS request is denied; HTTP ones are left to other policies","Only HTTP requests are denied, as before, since Bool flips the value","Nothing changes, because a Deny on Principal \"*\" skips roles","Every request is denied, whatever transport the caller uses"],"correct":0,"explanation":"The Deny now applies when aws:SecureTransport is true, i.e. to every TLS request, so the bucket can no longer be used over HTTPS. The lesson's version denies when the value is false.","code":"{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Deny\",\n    \"Principal\": \"*\",\n    \"Action\": \"s3:*\",\n    \"Resource\": [\"arn:aws:s3:::acme-curated\", \"arn:aws:s3:::acme-curated/*\"],\n    \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"true\" } }\n  }]\n}"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which candidate meets the goal with least privilege?","options":["C: object actions are scoped to the two acme buckets","D: one statement, so nothing extra can be granted","A: simplest, and Access Analyzer can trim it later","B: object actions on key ARNs, ListBucket on bucket ARNs"],"correct":3,"explanation":"B grants exactly what is needed with the right ARN types. C can write to raw and puts ListBucket on bucket/*; D puts object actions on bucket ARNs, so reads and writes fail; A is s3:* on *.","code":"Goal: read acme-raw, write acme-curated, list both buckets, nothing else\n\nA: Allow s3:*                         on *\nB: Allow s3:GetObject                 on arn:aws:s3:::acme-raw/*\n   Allow s3:PutObject                 on arn:aws:s3:::acme-curated/*\n   Allow s3:ListBucket                on arn:aws:s3:::acme-raw, arn:aws:s3:::acme-curated\nC: Allow s3:GetObject, s3:PutObject   on arn:aws:s3:::acme-raw/*, arn:aws:s3:::acme-curated/*\n   Allow s3:ListBucket                on arn:aws:s3:::acme-raw/*, arn:aws:s3:::acme-curated/*\nD: Allow s3:GetObject, s3:PutObject, s3:ListBucket\n                                      on arn:aws:s3:::acme-raw, arn:aws:s3:::acme-curated"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which statement about IAM roles is false?","options":["A role has no long-term credentials; callers get temporary ones","A role's trust policy lists the S3 objects the role may read","AWS services such as Glue, Lambda and ECS should run with roles","A role's permissions come from JSON policies attached to it"],"correct":1,"explanation":"The trust policy says who may assume the role. What the role may do on S3 comes from its permission policies."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which change lets the new function use this role?","options":["Add Lambda as an allowed principal in the trust policy","Add s3:PutObject to the permissions policy for its output","Grant s3:ListBucket on arn:aws:s3:::acme-raw/* as well","Put the role in a group that the Lambda service belongs to"],"correct":0,"explanation":"A role's trust policy says who may assume it. Only Glue is trusted, so Lambda must be added there; the permissions policy is not the problem.","code":"Role: orders-etl-role\nTrust policy:\n  Allow  sts:AssumeRole  for Principal  Service: glue.amazonaws.com\nPermissions policy:\n  Allow  s3:GetObject   on arn:aws:s3:::acme-raw/orders/*\n  Allow  s3:ListBucket  on arn:aws:s3:::acme-raw\n\nLambda load-orders is now configured to run as orders-etl-role.\nDeployment fails: the role cannot be assumed by lambda.amazonaws.com"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"A teammate wants to add an analyst and a Glue job to one \"readers\" group. What is wrong with that?","options":["Nothing; a group can hold users and services alike","Groups can't have policies, so neither one gets access","A group holds users; the Glue job needs a role to assume","The analyst needs a role, because users can't join groups"],"correct":2,"explanation":"A group holds users so their permissions can be managed together. A service such as Glue gets access by assuming a role, not by joining a group."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Following the lesson, where should these values go?","options":["Leave both, but move the .env file to a private Git branch","The password in Secrets Manager; the job uses its role, not keys","Base64-encode the password and keep the keys in the .env file","Both into a .env file that Git ignores, loaded when the job starts"],"correct":1,"explanation":"Credentials belong in Secrets Manager or Parameter Store, not in code or environment files, and a Glue job should get AWS access from its role rather than stored access keys.","code":"# glue_job.py  (committed to Git)\nDB_HOST = \"orders-db.internal\"\nDB_USER = \"etl\"\nDB_PASSWORD = \"S3cret!2026\"\n\ndef connect():\n    return open_connection(DB_HOST, DB_USER, DB_PASSWORD)\n\n# .env  (also committed to Git)\nAWS_ACCESS_KEY_ID=AKIA...\nAWS_SECRET_ACCESS_KEY=..."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Analysts may query the orders table in the lake, but must never see its card_number column. What fits best?","options":["A bucket policy that denies the card_number/ prefix","A separate SSE-KMS key used only for the orders files","A VPC endpoint that filters columns leaving S3","Lake Formation column permissions on the orders table"],"correct":3,"explanation":"Lake Formation gives fine-grained table and column permissions on the lake. A column lives inside each Parquet file, so a prefix-level bucket policy or a key can't hide it."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Security requires that the Glue jobs' traffic to S3 never crosses the public internet. What do you add?","options":["A bucket policy that denies requests without TLS","SSE-KMS default encryption on every lake bucket","A VPC endpoint for S3 used by the jobs","CloudTrail data events on every lake bucket"],"correct":2,"explanation":"VPC endpoints keep traffic to S3 and other services off the public internet. TLS encrypts the traffic but it can still travel over the internet."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which of the numbered requirements does the current setting already meet?","options":["Only 1; moving to SSE-KMS also covers 2, 3 and 4","1 and 2; only the audit trail needs SSE-KMS","None, as SSE-S3 doesn't encrypt new objects","All four, because SSE-S3 already uses your KMS key"],"correct":0,"explanation":"SSE-S3 encrypts new objects by default. SSE-KMS uses a key you control, adds an audit trail in CloudTrail and requires kms:Decrypt to read.","code":"Bucket: acme-finance  (created today)\nCurrent setting: default encryption SSE-S3\n\nRequirements (all must hold)\n1. Data must be encrypted at rest\n2. Security must control the key used for the encryption\n3. Every use of the key must appear in an audit trail\n4. Reading an object must need a permission beyond s3:GetObject"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"The role has only this policy. Which of the four calls succeed?","options":["1, 3 and 4","1 only","1, 2 and 3","1 and 3"],"correct":3,"explanation":"Call 2 hits the explicit Deny. Call 4 is a bucket-level action and s3:* is only allowed on the object ARN bucket/*, so it falls to the default deny. Calls 1 and 3 are allowed.","code":"{\n  \"Statement\": [\n    { \"Effect\": \"Allow\", \"Action\": \"s3:*\",\n      \"Resource\": \"arn:aws:s3:::acme-raw/*\" },\n    { \"Effect\": \"Deny\", \"Action\": \"s3:DeleteObject\",\n      \"Resource\": \"arn:aws:s3:::acme-raw/orders/*\" }\n  ]\n}\n(1) GetObject     acme-raw/orders/a.json   (2) DeleteObject  acme-raw/orders/a.json\n(3) DeleteObject  acme-raw/stock/c.json    (4) ListBucket    acme-raw"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"A role in account B must read acme-curated, which lives in account A. Which policy on account A's side can grant this?","options":["An SCP in account A that allows the account B role","A bucket policy on acme-curated naming B's role","The trust policy of a group in account A","An identity policy on an account A user"],"correct":1,"explanation":"Resource-based policies such as S3 bucket policies attach to the resource, name principals and can grant access across accounts."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Following least privilege, what should you do with this role?","options":["Remove DeleteBucket, DynamoDB and Redshift; keep the rest","Remove kms:Decrypt, as S3 decrypts objects on its own","Keep it all, since unused permissions never cost anything","Replace it with s3:* on * so future changes are simpler"],"correct":0,"explanation":"Last-accessed data shows permissions the job never uses; trimming them is how least privilege is kept. kms:Decrypt is used daily (to read SSE-KMS objects) and must stay.","code":"Role: sales-ingest-role   (one attached policy)\nLast-accessed data\nService / action        Last accessed\ns3:GetObject            today\ns3:PutObject            today\ns3:ListBucket           today\ns3:DeleteBucket         never\ndynamodb:*              never\nredshift:*              412 days ago\nkms:Decrypt             today"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Twelve pipelines share one role, and one pipeline's code is compromised. Why would separate roles have helped?","options":["Separate roles would make each pipeline's job run faster","AWS blocks a compromised role only when it isn't shared","The attacker would have one pipeline's access, not all twelve","Separate roles remove the need for kms:Decrypt on shared keys"],"correct":2,"explanation":"Separate roles per pipeline mean a compromised job can't touch everything; it only has the permissions of its own role."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"The role is allowed GetObject and ListBucket. What do the two plain-HTTP tests return?","options":["Both are denied, because s3:* covers buckets and objects","GET is denied; LIST succeeds, as the bucket ARN is missing","Both succeed, as a Deny needs the bucket ARN to work at all","LIST is denied; GET succeeds, since objects use key ARNs"],"correct":1,"explanation":"The Deny only covers the object ARN, so the bucket-level ListBucket isn't matched and HTTP listing still works. The lesson's policy lists both the bucket ARN and bucket/*.","code":"{\n  \"Effect\": \"Deny\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:*\",\n  \"Resource\": \"arn:aws:s3:::acme-curated/*\",\n  \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n}\n\nTests over plain HTTP:\n  GET   object  acme-curated/orders/a.parquet\n  LIST  bucket  acme-curated"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which statement about encryption is false?","options":["S3 encrypts new objects by default with SSE-S3","With SSE-KMS a reader also needs kms:Decrypt","Redshift, RDS, DynamoDB and EBS all support KMS encryption","Enforcing TLS on a bucket also encrypts the stored objects"],"correct":3,"explanation":"TLS protects data in transit. Encryption at rest is a separate setting (SSE-S3 or SSE-KMS) and isn't switched on by a TLS rule."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"What should be added so report-lambda can read the reports?","options":["s3:PutObject for report-lambda, the same as orders-etl","An explicit Deny for analyst-readonly to free the key","kms:Decrypt on the bucket's KMS key for report-lambda","s3:ListBucket on arn:aws:s3:::acme-curated/* for it"],"correct":2,"explanation":"The trail shows the KMS decrypt call failing for report-lambda while analyst-readonly can use the key. SSE-KMS objects need kms:Decrypt as well as s3:GetObject.","code":"CloudTrail events for bucket acme-curated (SSE-KMS), 2026-12-07\ntime      principal               action        result\n02:00:11  role/orders-etl         PutObject     OK\n02:00:12  role/orders-etl         PutObject     OK\n02:14:40  role/report-lambda      GetObject     AccessDenied\n02:14:40  role/report-lambda      kms:Decrypt   AccessDenied\n09:02:03  role/analyst-readonly   GetObject     OK\n09:02:03  role/analyst-readonly   kms:Decrypt   OK\nreport-lambda's policy already allows s3:GetObject on acme-curated/*"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"\"I added an Allow for s3:PutObject but writes still fail, so AWS must be using the older policy.\" What should be checked first?","options":["An explicit Deny, e.g. in a bucket policy or SCP","Whether AWS reads policies oldest first","Whether Allows work only in bucket policies","Whether PutObject needs the bucket ARN instead"],"correct":0,"explanation":"An explicit Deny always wins over any Allow. A Deny in a bucket policy or SCP overriding your Allow is one of the lesson's common traps."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"A file lands at acme-raw/orders/d1.csv and fires this function. Which call fails, and why?","options":["get_object, because GetObject also needs the bucket ARN","get_object, because the event's bucket isn't named in code","Neither; both calls match the role's policy exactly","put_object, as paid/orders/d1.csv is outside curated/raw/*"],"correct":3,"explanation":"The function writes to key paid/orders/d1.csv in acme-curated, but PutObject is only allowed under raw/ in that bucket, so the write falls to the default deny.","code":"import boto3, csv, io\ns3 = boto3.client(\"s3\")\n# Role policy: s3:GetObject on arn:aws:s3:::acme-raw/*\n#              s3:PutObject on arn:aws:s3:::acme-curated/raw/*\n\ndef handler(event, context):\n    record = event[\"Records\"][0][\"s3\"]\n    bucket, key = record[\"bucket\"][\"name\"], record[\"object\"][\"key\"]\n    body = s3.get_object(Bucket=bucket, Key=key)[\"Body\"].read().decode(\"utf-8\")\n    rows = [r for r in csv.DictReader(io.StringIO(body)) if r[\"status\"] == \"PAID\"]\n    s3.put_object(Bucket=\"acme-curated\", Key=f\"paid/{key}\", Body=str(len(rows)))\n    return {\"rows\": len(rows)}"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which keys can this statement read?","options":["a, b and d","a only","b only","a and d"],"correct":1,"explanation":"The object ARN covers every key in acme-raw that starts with orders/. orders.json has no slash after orders, customers/ is another prefix and acme-curated is another bucket.","code":"{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:GetObject\"],\n  \"Resource\": \"arn:aws:s3:::acme-raw/orders/*\"\n}\nKeys requested (bucket/key):\n  a) acme-raw/orders/2026-12-07/o1.json\n  b) acme-raw/orders.json\n  c) acme-raw/customers/c1.json\n  d) acme-curated/orders/o1.json"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"An old on-premises app can't assume roles and needs to call S3. Which identity does the lesson describe for it?","options":["An IAM user, which can hold long-term access keys","A group, since groups carry their own keys","A role, using keys copied from its trust policy","A bucket policy that names the app's server"],"correct":0,"explanation":"An IAM user is a long-term identity for a person or legacy app, with passwords or access keys. Roles have no long-term credentials, and groups only hold users."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which pipeline step breaks a rule from the lesson?","options":["Step 2, since KMS keys can't be shared with Glue","Step 4, since VPC endpoints can't reach S3","Step 6, since secrets don't belong in env files","Step 1, since one role per pipeline is too many"],"correct":2,"explanation":"Credentials belong in Secrets Manager or Parameter Store, not in code or environment files. Every other step follows the lesson's advice.","code":"Pipeline review: nightly-orders\n1. Glue job runs as role glue-nightly-orders (one role per pipeline)\n2. Raw bucket: SSE-KMS; the role has kms:Decrypt on that key\n3. Curated bucket policy denies aws:SecureTransport = false\n4. Glue reaches S3 through a VPC endpoint\n5. CloudTrail enabled on the account\n6. Redshift password read from the GLUE_DB_PASSWORD line in config.env\n7. Analysts get column access via Lake Formation"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which policy element should change so that only plain-HTTP requests are blocked?","options":["The Resource, which should list only the bucket ARN","The Effect, which should be Deny instead of Allow","The Condition value, which should be \"true\"","The Action, which should be s3:GetObject only"],"correct":1,"explanation":"With Effect Allow this statement grants everyone everything over HTTP. The lesson's rule is a Deny when aws:SecureTransport is false.","code":"{\n  \"Effect\": \"Allow\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:*\",\n  \"Resource\": [\"arn:aws:s3:::acme-curated\", \"arn:aws:s3:::acme-curated/*\"],\n  \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n}\n// Intended: block any request to acme-curated that is not over TLS\n// Seen: HTTP requests from anyone now succeed"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Why does an SSE-KMS lake bucket give you more control than SSE-S3?","options":["Its objects can be read with no S3 permission at all","It encrypts data in transit, which SSE-S3 doesn't","It is the only option that keeps backups encrypted","Readers need kms:Decrypt too, and key use is audited"],"correct":3,"explanation":"SSE-KMS uses a key you control, adds an audit trail in CloudTrail and makes reading depend on kms:Decrypt as well as s3:GetObject."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which one-line summary of the evaluation is correct?","options":["Allowed: the HTTPS request isn't denied by the bucket policy","Denied by the bucket policy's explicit Deny on s3:*","Denied by default: nothing allows PutObject at all","Allowed: GetObject access implies PutObject on the same ARN"],"correct":2,"explanation":"The Deny doesn't apply because the request uses TLS, but nothing allows PutObject either, and everything is denied by default.","code":"Request: role etl-a calls s3:PutObject on acme-curated/orders/x.parquet over HTTPS\n\nPolicies found:\n  identity policy (etl-a)   Allow s3:GetObject on arn:aws:s3:::acme-curated/*\n  bucket policy             Deny  s3:* when aws:SecureTransport is \"false\"\n  SCP                       (none)\n\nNo other statement mentions PutObject."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which list correctly pairs each need with the identity type?","options":["1 user, 2 group, 3 role, 4 role","1 role, 2 group, 3 user, 4 user","1 user, 2 role, 3 role, 4 group","1 user, 2 group, 3 user, 4 role"],"correct":0,"explanation":"Users are long-term identities for people, groups manage permissions for many users together, and AWS services (ECS, Glue) should always run with roles.","code":"Needs to cover\n 1. A data engineer who signs in to the console every day\n 2. Twenty analysts who should share the same read policies\n 3. An ECS task that writes to the curated bucket\n 4. A Glue job in account A that reads a bucket in account B\nIdentity types: user, group, role\nRule from the security team: no access keys stored in code\nAccounts: A (pipelines) and B (shared lake buckets)"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Read the incident note. Which lesson trap caused it, and what prevents a repeat?","options":["A missing kms:Decrypt; add it so the job can read objects","An SCP Deny; remove the SCP so the job can work again","ListBucket on bucket/*; move it to the bucket ARN","Hard-coded keys; run the task with a scoped role and no keys"],"correct":3,"explanation":"Keys in scripts or Git are the first trap in the lesson. An ECS task should use a role (temporary credentials) scoped to what it needs instead of s3:* on *.","code":"INCIDENT 2026-12-03\n  08:10 A public Git repository was found containing ingest.py\n  ingest.py held an access key pair for IAM user ingest-bot\n  ingest-bot had s3:* on * attached directly\n  09:40 Objects in three buckets were deleted with those keys\n  10:05 Keys disabled; buckets restored from versions\nNotes: the job runs on ECS Fargate every night\nOwner: ingestion team"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which change both trims access and keeps the job working?","options":["P2","P1","P3","Keep the current policy"],"correct":1,"explanation":"P1 grants only the actions and prefixes the job needs. P2 puts ListBucket on bucket/* (it would fail to list), and P3 drops kms:Decrypt so the job could list but not read.","code":"Job: daily-sales (reads raw/sales/, writes curated/sales/ in acme-lake)\nPolicy today:\n  Allow s3:*            on arn:aws:s3:::acme-lake, arn:aws:s3:::acme-lake/*\n  Allow kms:Decrypt     on the lake key\nProposals below\n P1  s3:GetObject on acme-lake/raw/sales/*, s3:PutObject on acme-lake/curated/sales/*,\n     s3:ListBucket on acme-lake, keep kms:Decrypt\n P2  same as P1 but ListBucket on acme-lake/*\n P3  same as P1 but drop kms:Decrypt"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Where does the lesson say an explicit Deny can come from and still override your role's Allow?","options":["A bucket policy or an SCP, as well as identity policies","Only from the same identity policy as the Allow","Only from an SCP; bucket policies can only allow","Nowhere; an Allow on a role always takes priority"],"correct":0,"explanation":"An explicit Deny always wins, wherever it sits. The lesson's trap list mentions a Deny in a bucket policy or SCP overriding your Allow."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which ARN list should this Deny use to cover the bucket and all its objects?","options":["\"arn:aws:s3:::acme-curated/*\" and \"arn:aws:s3:::acme-curated/*/*\"","\"arn:aws:s3:::acme-curated\" and \"arn:aws:s3:::acme-curated/orders\"","\"arn:aws:s3:::acme-curated\" and \"arn:aws:s3:::acme-curated/*\"","\"arn:aws:s3:::acme-curated\" only, as it covers its objects too"],"correct":2,"explanation":"Bucket-level actions such as ListBucket match the bucket ARN and object actions match bucket/*, so both are needed to cover everything.","code":"{\n  \"Effect\": \"Deny\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:*\",\n  \"Resource\": [\"?\"],\n  \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n}\n// Bucket: acme-curated\n// Must block plain-HTTP listing and object reads/writes"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"The team stores a database password in an environment file \"because it's not in the code\". Why is that still wrong?","options":["Environment files can't be read by Glue jobs","The lesson puts credentials in Secrets Manager or Parameter Store","Passwords must go in the bucket policy instead","It is fine as long as the file is SSE-S3 encrypted"],"correct":1,"explanation":"The lesson says to store credentials in Secrets Manager or Parameter Store, not in code or environment files."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which audit question can CloudTrail answer here that SSE-S3 alone could not?","options":["Q2","Q3","Q4","Q1"],"correct":3,"explanation":"SSE-KMS adds an audit trail of key use in CloudTrail, so you can see who decrypted with hr-key. Columns, TLS and object counts aren't what the key trail records.","code":"Bucket: acme-hr (SSE-KMS, key alias/hr-key)\nCloudTrail: enabled, management + key events\n\nAuditor's questions:\n Q1  Which roles used hr-key to decrypt HR files last month?\n Q2  Which columns of the HR table did analysts look at?\n Q3  Was the traffic encrypted by TLS on the network?\n Q4  How many files are stored in acme-hr today?"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Why is \"s3:* on *\" a poor choice for a job that reads one bucket, even when it works?","options":["IAM rejects s3:* on * whenever a service role is the principal","It stops the job from reading SSE-KMS objects in that bucket","It grants far more than needed, so a compromise reaches everything","It forces every request onto plain HTTP instead of using TLS"],"correct":2,"explanation":"Least privilege means granting only the actions and resources the job needs. A broad grant works but turns any compromise into access to every bucket."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which outcome is correct for this request?","options":["Denied, by the explicit Deny in the SCP","Allowed, as two Allows outweigh one Deny","Allowed, because the bucket policy wins","Denied, because SSE-S3 needs kms:Decrypt"],"correct":0,"explanation":"The number of Allows doesn't matter: an explicit Deny always wins over any Allow.","code":"Account: lake-prod (member of an Organization)\nSCP:              Deny  s3:PutObject on arn:aws:s3:::acme-archive/*\nIdentity policy:  Allow s3:PutObject on arn:aws:s3:::acme-archive/*\nBucket policy:    Allow s3:PutObject to role archiver on arn:aws:s3:::acme-archive/*\nRequest: role archiver -> PutObject acme-archive/2026/12/file.parquet (HTTPS)\nEncryption: SSE-S3\nNote: the archive team says \"we have two Allows, so it must work\"\nOther policies: none"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Why should S3 bucket policies list both arn:aws:s3:::acme-raw and arn:aws:s3:::acme-raw/* when covering \"everything\"?","options":["The second ARN is only for old buckets","One covers reads, the other covers writes","Two ARNs are needed for cross-account access","One covers bucket-level actions, the other object actions"],"correct":3,"explanation":"Bucket-level actions such as s3:ListBucket use the bucket ARN, while object actions such as s3:GetObject use bucket/key ARNs."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which design matches the lesson for a pipeline that loads RDS data into an encrypted lake?","options":["Option A","Option B","Option C","Option D"],"correct":1,"explanation":"B uses a role, keeps the secret in Secrets Manager, encrypts at rest with SSE-KMS, enforces TLS and keeps traffic private. The others hard-code keys, keep secrets in env files, over-grant or open the bucket.","code":"Option A: Lambda with access keys in code; lake bucket SSE-S3; HTTP allowed\nOption B: Lambda role; DB password in Secrets Manager; lake SSE-KMS;\n          bucket policy denies aws:SecureTransport = false; VPC endpoint\nOption C: Lambda role; DB password in env file; lake SSE-KMS;\n          role has s3:* on *\nOption D: IAM user for Lambda; DB password in Parameter Store;\n          bucket policy allows Principal \"*\"\nNeed: least privilege, secrets out of code, encrypted at rest and in transit"},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"A role can read SSE-KMS objects in acme-raw but gets AccessDenied writing to acme-curated (SSE-S3). Which is NOT a likely cause?","options":["The role lacks kms:Decrypt on the raw bucket's key","No Allow for s3:PutObject on arn:aws:s3:::acme-curated/*","A Deny in acme-curated's bucket policy matching the call","An SCP that denies PutObject in that account"],"correct":0,"explanation":"The role can already read the SSE-KMS raw objects, so it has kms:Decrypt; the curated bucket uses SSE-S3 anyway. A missing Allow or an explicit Deny elsewhere are real causes."},
    {"topic":"iam-and-security","subject":"data-engineer-aws","section":"IAM & Security","question":"Which credentials does maria's script use in step 3?","options":["maria's own long-term access keys","Long-term access keys stored on the role","Temporary credentials issued for the role","The password maria signed in with"],"correct":2,"explanation":"A role has no long-term credentials: whoever assumes it (a service or a person allowed by its trust policy) receives temporary credentials.","code":"User: maria (IAM user, password + MFA)\nRole: lake-admin\n  trust policy: allows user maria to assume the role\n  permissions:  s3:* on arn:aws:s3:::acme-lake, arn:aws:s3:::acme-lake/*\nSteps in order\n 1. maria signs in with her password and MFA\n 2. maria assumes lake-admin\n 3. her script lists acme-lake with the credentials from step 2"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"The file below lands as acme-raw/orders/d7.csv. What does the handler return?","options":["{\"rows\": 2}","{\"rows\": 4}","{\"rows\": 3}","{\"rows\": 1}"],"correct":0,"explanation":"Only rows whose status is exactly \"PAID\" are kept. Row 2 is lowercase \"paid\" and row 4 is REFUNDED, so 2 rows match.","code":"def handler(event, context):\n    record = event[\"Records\"][0][\"s3\"]\n    bucket, key = record[\"bucket\"][\"name\"], record[\"object\"][\"key\"]\n    body = s3.get_object(Bucket=bucket, Key=key)[\"Body\"].read().decode(\"utf-8\")\n    rows = [r for r in csv.DictReader(io.StringIO(body)) if r[\"status\"] == \"PAID\"]\n    s3.put_object(Bucket=\"acme-curated\", Key=f\"paid/{key}\", Body=str(len(rows)))\n    return {\"rows\": len(rows)}\n\n# orders/d7.csv\norder_id,status,amount\n1,PAID,10\n2,paid,5\n3,PAID,7\n4,REFUNDED,3"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Where does this handler write its output for the event shown?","options":["s3://acme-raw/paid/orders/2026-12-07/a.csv","s3://acme-curated/paid/a.csv","s3://acme-curated/paid/orders/2026-12-07/a.csv","s3://acme-curated/orders/2026-12-07/paid/a.csv"],"correct":2,"explanation":"The output bucket is hard-coded as acme-curated, and the key is \"paid/\" followed by the whole source key, so the folder-like prefix of the source is kept.","code":"def handler(event, context):\n    record = event[\"Records\"][0][\"s3\"]\n    bucket, key = record[\"bucket\"][\"name\"], record[\"object\"][\"key\"]\n    body = s3.get_object(Bucket=bucket, Key=key)[\"Body\"].read().decode(\"utf-8\")\n    rows = [r for r in csv.DictReader(io.StringIO(body)) if r[\"status\"] == \"PAID\"]\n    s3.put_object(Bucket=\"acme-curated\", Key=f\"paid/{key}\", Body=str(len(rows)))\n    return {\"rows\": len(rows)}\n\nevent = {\"Records\": [{\"s3\": {\n    \"bucket\": {\"name\": \"acme-raw\"},\n    \"object\": {\"key\": \"orders/2026-12-07/a.csv\"}}}]}"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"One event arrives carrying two records, for a.csv and b.csv. What happens?","options":["Both files are processed, one after the other","Only a.csv is processed; b.csv is silently skipped","The function fails, as it can't handle two records","Only b.csv is processed, as the last record wins"],"correct":1,"explanation":"The handler reads event[\"Records\"][0] only, so the second record is never looked at and no error is raised.","code":"def handler(event, context):\n    record = event[\"Records\"][0][\"s3\"]\n    bucket, key = record[\"bucket\"][\"name\"], record[\"object\"][\"key\"]\n    body = s3.get_object(Bucket=bucket, Key=key)[\"Body\"].read().decode(\"utf-8\")\n    rows = [r for r in csv.DictReader(io.StringIO(body)) if r[\"status\"] == \"PAID\"]\n    s3.put_object(Bucket=\"acme-curated\", Key=f\"paid/{key}\", Body=str(len(rows)))\n    return {\"rows\": len(rows)}\n\nevent = {\"Records\": [\n    {\"s3\": {\"bucket\": {\"name\": \"acme-raw\"}, \"object\": {\"key\": \"orders/a.csv\"}}},\n    {\"s3\": {\"bucket\": {\"name\": \"acme-raw\"}, \"object\": {\"key\": \"orders/b.csv\"}}},\n]}"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"What is the best fix for this nightly job?","options":["Raise the function's memory above 10 GB","Split the timeout setting into two 15-minute halves","Trigger it twice a night so each run has more time","Move it to EMR or Glue for distributed processing"],"correct":3,"explanation":"Lambda stops at 15 minutes and 10 GB of memory, and this job is large-scale processing. Forcing big jobs into Lambda and hitting the timeout is a lesson trap; EMR or Glue fit.","code":"START RequestId: 7f3c...  Version: $LATEST\n[INFO] reading s3://acme-raw/clickstream/2026-12-07/ (412 files, 38 GB)\n[INFO] processed 140 of 412 files\n...\nEND RequestId: 7f3c...\nREPORT Duration: 900000.00 ms  Billed Duration: 900000 ms\n       Memory Size: 10240 MB   Max Memory Used: 10240 MB\nTask timed out after 900.00 seconds"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which change is most likely to make this function finish faster?","options":["Leave memory alone, since only 140 MB is used","Move it to a storage-optimised (i) EC2 instance","Raise the memory setting, as CPU scales with memory","Run it on an EMR cluster with five m5.xlarge nodes"],"correct":2,"explanation":"In Lambda, CPU scales with the memory setting, so a CPU-bound function gets faster with more memory even if it doesn't use the extra RAM. The workload is still short and event-driven, so Lambda fits.","code":"Function: score-orders (Python)\nMemory Size: 512 MB     Max Memory Used: 140 MB\nAverage duration: 11 min 40 s   (limit 15 min)\nProfile: 95% of time in a CPU-bound scoring loop\nInput: one 60 MB file per event, uploaded to S3 a few times an hour\nTeam note: \"memory isn't the problem, it barely uses 140 MB\"\nErrors: 0     Timeouts: 0 (but runs are getting close to the limit)\nBilling: per request and per millisecond"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about this command is true?","options":["With no --auto-terminate, each night's cluster stays up idle","The --steps option makes the cluster stop after the step","Spark steps can't read scripts stored in S3","EMR clusters always shut down when they go idle"],"correct":0,"explanation":"Without --auto-terminate the cluster keeps running after its step, so a new one piles up every night. Leaving EMR clusters running idle is a lesson trap; transient clusters should terminate.","code":"aws emr create-cluster --name nightly-etl --release-label emr-7.1.0 \\\n  --applications Name=Spark --instance-type m5.xlarge --instance-count 5 \\\n  --use-default-roles \\\n  --steps Type=Spark,Name=transform,Args=[s3://acme-code/transform.py]\n\n# Scheduled every night at 01:00\n# transform.py takes about 40 minutes\n# Billing report: emr-nightly-etl clusters, 30 running, all WAITING"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which workload-to-service mapping follows the lesson?","options":["W1 ECS, W2 Lambda, W3 EMR, W4 EC2","W1 Lambda, W2 EMR, W3 ECS, W4 EC2","W1 Lambda, W2 ECS, W3 EC2, W4 EMR","W1 Lambda, W2 ECS, W3 EMR, W4 EC2"],"correct":3,"explanation":"Short event-driven work goes to Lambda, long containerised work to ECS/Fargate, distributed big data to EMR (or Glue), and full control or special hardware to EC2.","code":"W1  Resize each image uploaded to S3 (about 3 s per image)\nW2  A containerised ingestion service that runs for 6 hours a night\nW3  Spark job over 5 TB of logs every night\nW4  A tool that needs special hardware and full OS control\n\nOptions:  Lambda / ECS on Fargate / EMR / EC2\nConstraint: pick the simplest service that fits each one\nNote: W1 runs thousands of times a day; W3 runs once a night"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which EC2 family should this job move to?","options":["m (general purpose)","r (memory optimised)","c, but a larger size","i (storage optimised)"],"correct":1,"explanation":"The job is starved of memory, not CPU or disk. Memory optimised (r) instances are meant for in-memory processing.","code":"Instance: c5.2xlarge (compute optimised)\nJob: in-memory join of two large tables, once a day\nCloudWatch, during the run:\n  CPUUtilization      22%\n  MemoryUtilization   97%\n  Swap used           large and growing\n  Disk IOPS           low\nRun time: 3 h 10 min (it was 40 min before the tables grew)"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which pricing option fits each EC2 workload?","options":["A Reserved, B Spot, C On-Demand","A Spot, B Reserved, C On-Demand","A On-Demand, B Spot, C Reserved","A Reserved, B On-Demand, C Spot"],"correct":0,"explanation":"Reserved Instances/Savings Plans are cheaper for steady use, Spot suits fault-tolerant batch work that can be interrupted, and On-Demand gives flexibility for unpredictable use.","code":"A  Database server that runs 24/7 for the next three years\nB  Batch job that checkpoints its work and can be restarted\nC  A one-off experiment of unknown length next week\n\nPricing options:\n  On-Demand\n  Reserved Instances or Savings Plans\n  Spot\nGoal: lowest cost without risking work that can't be interrupted"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"What went wrong in this run?","options":["Spot instances can't be used for memory-heavy jobs","The job should have run on Lambda for its 15-minute retries","Spot was used for work that can't tolerate interruption","The r family is wrong; it should have been c instances"],"correct":2,"explanation":"Spot is up to ~90% cheaper but can be interrupted, so it fits fault-tolerant batch work. Running work that can't tolerate interruption on Spot is a lesson trap.","code":"Job: month-end-ledger (single process, no checkpoints, must finish by 06:00)\nInstances: 1 x r5.4xlarge, Spot\n22:00  job started\n02:31  Spot interruption notice received\n02:33  instance terminated, job lost 4.5 hours of work\n02:40  restarted from the beginning on another Spot instance\n06:00  deadline missed\nFinance asks: \"why did we pick Spot?\"  Answer: \"it was 85% cheaper\""},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which cost fix does the lesson point to?","options":["Buy a Reserved Instance for the same size to cut the hourly price","Run it only for the job, e.g. a scheduled task or transient cluster","Switch the instance to the c family, which bills idle time less","Move the instance to Spot and leave it running all day"],"correct":1,"explanation":"Paying for a large always-on instance for a job that runs an hour a day is a lesson trap. Running compute only while the job runs (e.g. ECS on a schedule or a transient cluster) removes the idle 23 hours.","code":"Instance: r5.8xlarge, On-Demand, running 24/7 since March\nJob: nightly aggregation, runs 01:00-02:00 every day\nUtilisation by hour\n  01:00-02:00   CPU 70%\n  02:00-01:00   CPU 1%\nMonthly bill for the instance: highest line in the account\nJob input: about 20 GB, no special hardware\nPatching: done by the team every month"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Why does this design fail?","options":["Lambda can't be triggered by S3 uploads","S3 can't store objects larger than 5 GB","The function's role must use access keys to download","Lambda's temporary storage is limited, too small for 25 GB"],"correct":3,"explanation":"Lambda has limited temporary storage (and a 15-minute limit), so heavy work on large files doesn't fit it. S3 objects can be up to 5 TB.","code":"Lambda: unzip-archive\nTrigger: S3 upload to acme-landing/archives/\nSteps in order\n  1. download the archive (avg 25 GB) into Lambda's temporary storage\n  2. unzip it locally\n  3. upload the files to acme-raw/\nObserved: errors on every large archive\nSmall archives (under 1 GB) work fine\nFunction memory: 10240 MB"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"A team wants Spark ETL with no clusters to manage and is fine with less tuning control. Which is the lesson's suggestion?","options":["EC2 instances with Spark installed by hand","Lambda, splitting the Spark job into 15-minute parts","AWS Glue, the serverless alternative for Spark ETL","ECS on Fargate running a single Spark container"],"correct":2,"explanation":"AWS Glue is the serverless alternative to EMR for Spark ETL, with less tuning control. EMR Serverless also removes cluster management."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about ECS with the Fargate launch type is false?","options":["Each task is limited to 15 minutes, like Lambda","You don't manage servers at all","You set CPU and memory per task and pay for what tasks use","Tasks can be started on a schedule by EventBridge"],"correct":0,"explanation":"Containers on ECS suit jobs that exceed Lambda's 15-minute limit, such as long-running ingestion services; there is no such limit on tasks."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which design matches the lesson's advice for this EMR job?","options":["Design A","Design C","Design D","Design B"],"correct":3,"explanation":"The lesson recommends transient clusters that start, run a job and terminate, and Spot for task nodes to cut costs. A runs idle, C puts work that can't tolerate loss on Spot, D is an always-on single machine.","code":"Nightly Spark job over 8 TB, about 2 hours, retried automatically if a node is lost\nDesign A: long-running cluster, all nodes On-Demand\nDesign B: transient cluster with --auto-terminate,\n          task nodes on Spot\nDesign C: transient cluster, every node on Spot,\n          including the ones the job can't lose\nDesign D: one large EC2 instance running Spark, On-Demand, 24/7\nGoal: lowest cost that still finishes reliably"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which trigger list can start this Lambda function directly, per the lesson?","options":["T1 only; the others need an EC2 poller","All four, with no servers to manage","T1 and T4; SQS and schedules need ECS","T2 and T3; uploads need an EC2 watcher"],"correct":1,"explanation":"Lambda runs a function in response to an event such as an S3 upload, an SQS message, an EventBridge schedule or an API call, with no servers to manage.","code":"Candidate triggers for Lambda load-orders\n  T1  a file is uploaded to acme-landing/orders/\n  T2  a message arrives on an SQS queue\n  T3  an EventBridge schedule fires at 02:00\n  T4  an API call is made to it\nQuestion from the team: \"which of these need a server of our own?\"\nEach run takes under a minute and handles one small file or message\nFunction runtime: Python"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"What does this helper return for the three jobs?","options":["['Lambda', 'ECS/Fargate', 'EMR']","['Lambda', 'EMR', 'ECS/Fargate']","['ECS/Fargate', 'ECS/Fargate', 'EMR']","['Lambda', 'ECS/Fargate', 'ECS/Fargate']"],"correct":0,"explanation":"Job 1 is short and small (Lambda). Job 2 is under 1000 GB and containerised and long (ECS/Fargate). Job 3 has 5000 GB, which hits the EMR branch before the time check.","code":"def pick(minutes, data_gb, containerised, special_hw=False):\n    if special_hw:\n        return \"EC2\"\n    if data_gb >= 1000:\n        return \"EMR\"\n    if minutes < 15 and not containerised:\n        return \"Lambda\"\n    return \"ECS/Fargate\"\n\njobs = [(3, 0.2, False), (240, 50, True), (90, 5000, False)]\nprint([pick(*j) for j in jobs])"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"With this helper, which job is sent to the wrong service by the lesson's rules?","options":["J2, a small 5-minute job sent to Lambda","J3, a 5-hour container sent to ECS/Fargate","J1, a 4 TB job sent to Lambda just because it is short","J4, a 3 TB 10-hour job sent to EMR"],"correct":2,"explanation":"The time check runs first, so a 4 TB job lands in Lambda. Large distributed processing belongs on EMR or Glue whatever its duration.","code":"def pick(minutes, data_gb, containerised):\n    if minutes <= 15:\n        return \"Lambda\"\n    if data_gb >= 1000:\n        return \"EMR\"\n    return \"ECS/Fargate\"\n\nprint(pick(12, 4000, False))   # J1\nprint(pick(5, 0.1, False))     # J2\nprint(pick(300, 20, True))     # J3\nprint(pick(600, 3000, False))  # J4"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"How is this Lambda function billed for one day?","options":["For 24 hours, because Lambda reserves a server per function","For 2,000 requests and the milliseconds each one ran","For 2,000 full minutes, since time rounds up per call","Only for the memory it actually used, not for run time"],"correct":1,"explanation":"Lambda has no servers to manage and is billed per request and per millisecond of run time, so idle time between uploads costs nothing.","code":"Function: tag-upload    Memory: 1024 MB\nInvocations today: 2,000 (one per uploaded file)\nAverage duration: 350 ms\nTime between uploads: idle\nTeam claim: \"it costs us 24 hours of a 1 GB server every day\"\nTrigger: S3 upload to acme-landing/tags/\nMemory used per call: about 180 MB\nErrors: 0"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which design fits this ingestion workload best?","options":["Lambda, chained every 15 minutes","EMR transient cluster with Spark","EC2 Spot instance, managed by the team","ECS on Fargate, running the container"],"correct":3,"explanation":"Long-running, containerised work with specific dependencies and moderate data fits ECS on Fargate, where you don't manage servers.","code":"Workload: pull data from a partner API all day and write it to S3\n  runs continuously, 8 to 10 hours per session\n  needs a custom Python library and a system tool in the image\n  moderate data: a few GB per day\n  the team does not want to patch or scale servers\n  should start on a schedule each morning at 06:00\n  no Spark or distributed processing needed\n  the image includes a vendor CLI tool"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which step in this nightly plan should change?","options":["Step 1, as listing files needs an EMR cluster","Step 3, as Fargate tasks can't run longer than 15 minutes","Step 2, since 3 TB for 2 hours belongs on EMR or Glue","Step 4, because Lambda can't be started by Step Functions"],"correct":2,"explanation":"A 2-hour transform over 3 TB is distributed big-data work; in Lambda it would hit the 15-minute limit. The other steps fit their services.","code":"Nightly sales pipeline\n01:00  EventBridge schedule starts a Step Functions workflow\n01:01  Step 1: Lambda lists fresh files in s3://acme-raw/sales/ (20 s)\n01:02  Step 2: Lambda runs the Spark-style transform over 3 TB (est. 2 h)\n03:00  Step 3: ECS Fargate task loads results into Redshift (25 min)\n03:30  Step 4: Lambda sends a summary e-mail (2 s)\nOwner note: \"everything serverless, no clusters to look after\"\nData: Step 2 reads about 3 TB of Parquet each night"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about this cluster is true?","options":["It is a transient cluster that terminates after its step","It keeps waiting for more steps until someone stops it","It runs transform.py on Lambda inside the cluster","It runs on EMR Serverless, so there is no cluster at all"],"correct":0,"explanation":"--auto-terminate makes the cluster shut down once its steps finish: the transient pattern the lesson recommends. It runs on five m5.xlarge EC2 instances.","code":"aws emr create-cluster --name nightly-etl --release-label emr-7.1.0 \\\n  --applications Name=Spark --instance-type m5.xlarge --instance-count 5 \\\n  --use-default-roles --auto-terminate \\\n  --steps Type=Spark,Name=transform,Args=[s3://acme-code/transform.py]\n\n# Run log\n# 01:00 cluster STARTING\n# 01:08 step transform RUNNING\n# 01:52 step transform COMPLETED"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about EC2 is false?","options":["You manage patching and scaling yourself","Spot can be up to about 90% cheaper but can be interrupted","Memory optimised (r) instances suit in-memory processing","AWS patches the OS for you, as with Fargate"],"correct":3,"explanation":"EC2 gives you full control of the OS, which also means you manage patching and scaling. Fargate is the option where you don't manage servers."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Why does a Lambda function get a second CPU when you raise its memory from 1 GB to 4 GB?","options":["Lambda bills CPU separately and adds it on request","In Lambda, CPU scales with the memory setting","More memory moves the function to an EC2 c instance","The 15-minute limit drops, freeing more CPU time"],"correct":1,"explanation":"Lambda only lets you choose memory (up to 10 GB), and CPU scales with it."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"How many hours of EMR cluster time does this month cost?","options":["A 60, B 720","A 60, B 60","A 720, B 60","A 60, B 2"],"correct":0,"explanation":"A transient cluster costs only the hours its step runs (30 x 2 = 60). A cluster left running idle costs every hour of the month.","code":"Cluster A: created with --auto-terminate, runs a 2-hour step each night (30 nights)\nCluster B: created on day 1 without --auto-terminate, step takes 2 hours,\n           never terminated, month has 30 days (720 hours)\nQuestions to answer\n  A total = 30 x 2\n  B total = ?\nAssume each cluster is billed for every hour it exists\nBoth use the same instance type and count"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about EMR is false?","options":["It runs Spark, Hive, Presto/Trino and Hadoop","It is built for terabyte-scale distributed processing","It runs only on Fargate tasks, never on EC2","EMR Serverless removes cluster management"],"correct":2,"explanation":"EMR runs on a cluster of EC2 instances (or EMR Serverless). Fargate is the ECS launch type."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which choice fits this request best?","options":["Lambda with 10 GB of memory","EC2, picking an instance with the hardware","ECS on Fargate with a large task size","EMR Serverless with Spark"],"correct":1,"explanation":"Full control or special hardware points to EC2, where you control the OS and choose the instance.","code":"Request from the risk team:\n- A model must run on a GPU with a specific driver version\n- It needs full control of the operating system\n- It runs for many hours at a time\n- The team is happy to patch and scale the machine itself\n- Input: a few GB per run, no Spark needed\n- Containers were tried, but the driver needs the host OS\n- The model must be ready again within minutes if restarted"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"How is this ECS task started each night, and what limits does it avoid?","options":["By Step Functions only; EventBridge can't start containers","By an EMR step; Fargate tasks are limited to 15 minutes","By an S3 upload; it avoids paying for CPU and memory","By an EventBridge schedule; it avoids Lambda's 15-minute limit"],"correct":3,"explanation":"ECS tasks can be triggered on a schedule by EventBridge, and containers suit jobs that exceed Lambda's 15-minute limit. With Fargate you pick CPU and memory per task.","code":"EventBridge rule: nightly-ingest\n  schedule: cron(0 1 * * ? *)\n  target:   ECS cluster data-jobs, launch type FARGATE\n            task definition ingest-api:12\n            cpu 2 vCPU, memory 8 GB\nAverage task runtime: 3 h 20 min\nImage: ingest-api with a custom HTTP client library\nBilling: per task CPU and memory while it runs"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about this Lambda workload is true?","options":["The function is close to Lambda's limits and must move","An EC2 instance is cheaper because Lambda bills idle time","It is short and event-driven, which suits Lambda well","It should move to EMR, since invocations are in the thousands"],"correct":2,"explanation":"Short, event-driven tasks on small files are what Lambda is for; it bills per request and run time. An always-on instance would pay for idle hours too.","code":"Function: validate-invoice     Memory: 2048 MB\nTrigger: S3 upload to acme-landing/invoices/\nLast 7 days: 46,000 invocations, p99 duration 4.1 s, max memory 600 MB\nErrors: 0       Timeouts: 0\nProposal: \"move it to an always-on m5.large so costs are predictable\"\nUploads arrive mostly during office hours\nInput files: 50-300 KB each\nTeam: two engineers, no one on call for servers"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about Spot instances in this EMR design is true?","options":["Spot on task nodes cuts cost while the job tolerates losses","The job should have failed, since Spot nodes were lost","Spot is wrong here; it must only be used for Lambda","Every node should be Spot to make the cluster transient"],"correct":0,"explanation":"The lesson suggests Spot for task nodes to cut EMR costs; Spot can be interrupted, so it fits work that tolerates interruption, as this job did.","code":"Cluster: nightly-etl (transient, --auto-terminate)\n  primary/core nodes: On-Demand m5.xlarge x 3\n  task nodes:         Spot      m5.xlarge x 10\nJob: Spark aggregation over 4 TB, restartable tasks\nLast night: 2 Spot task nodes interrupted at 01:40; job finished at 02:35\nPlanned end: 03:00\nCost vs all On-Demand: about 45% lower\nLost task work was re-run on the remaining nodes"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement matches the lesson's cost trade-off for Glue vs EMR?","options":["Glue gives more tuning control than EMR","EMR is serverless, while Glue needs clusters","Both run only on Lambda behind the scenes","Glue is serverless Spark ETL with less tuning control"],"correct":3,"explanation":"The lesson describes Glue as the serverless alternative to EMR for Spark ETL, with less tuning control."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Why might \"just give the function 10 GB\" fail to rescue a job that processes 200 GB in one run?","options":["10 GB is below Lambda's minimum memory","Memory doesn't lift the 15-minute limit or the small temp storage","Raising memory switches off CPU scaling","More memory makes S3 reads fail for files over 5 GB"],"correct":1,"explanation":"Raising memory gives more CPU, but each invocation still stops at 15 minutes with limited temporary storage. Heavy processing belongs on EMR, Glue or containers."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which instance family best fits each need?","options":["N1 i, N2 c, N3 r, N4 m","N1 c, N2 i, N3 r, N4 m","N1 i, N2 r, N3 c, N4 m","N1 m, N2 c, N3 r, N4 i"],"correct":0,"explanation":"Storage optimised (i/d) for disk-heavy work, compute optimised (c) for CPU, memory optimised (r) for in-memory processing and general purpose (m) for balanced needs.","code":"N1  High-throughput local disk for a scratch-heavy shuffle\nN2  CPU-heavy number crunching with little memory\nN3  Large in-memory cache of reference data\nN4  A balanced web/API server\nFamilies: m (general), c (compute), r (memory), i/d (storage)\nPick one family per need\nAll four run on EC2 with On-Demand pricing\nEach need runs on its own instance"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"A small transformation must run every time a file lands in S3 (seconds per file). Which option is the costly trap?","options":["Lambda triggered by the S3 upload","A Lambda function that only filters the new file's rows","An always-on large EC2 instance polling the bucket","Writing the result to a curated prefix from Lambda"],"correct":2,"explanation":"Short, event-driven work suits Lambda and is billed per request. An always-on large instance pays for idle time and adds patching and scaling."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"What is printed?","options":["['thumbs']","['thumbs', 'daily-agg']","['thumbs', 'daily-agg', 'replay']","['thumbs', 'daily-agg', 'unzip']"],"correct":1,"explanation":"replay needs 16 minutes (over 15) and unzip needs 25 GB of temp space (over the limit in this check), so only thumbs and daily-agg fit.","code":"LIMIT_MIN = 15\n\ndef fits_lambda(est_minutes, est_temp_gb, temp_limit_gb=10):\n    return est_minutes <= LIMIT_MIN and est_temp_gb <= temp_limit_gb\n\njobs = {\"thumbs\": (0.5, 0.1), \"daily-agg\": (14, 2), \"replay\": (16, 0.5),\n        \"unzip\": (8, 25)}\nok = [name for name, (m, t) in jobs.items() if fits_lambda(m, t)]\nprint(ok)"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which of these EMR facts explains why the lesson prefers transient clusters?","options":["Transient clusters run Spark faster than long-running ones","Long-running clusters can't use Spot task nodes","Transient clusters don't need any IAM roles","You pay for cluster instances while they exist, even when idle"],"correct":3,"explanation":"An EMR cluster runs on EC2 instances that cost money whenever they exist. A transient cluster starts, runs a job and terminates, so no idle hours are paid."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement about this event-driven setup is false?","options":["The function needs no servers of the team's own to manage","Each uploaded CSV file is handled as its own separate event","It must move to EC2 because 300 files arrive in a minute","The idle hours between uploaded files are not billed at all"],"correct":2,"explanation":"Lambda handles each upload as an event, with no servers to manage, billed per request and per millisecond. Bursts of short events don't call for EC2.","code":"S3 bucket acme-landing  --(object created: orders/*.csv)-->  Lambda clean-orders\nclean-orders settings\n  memory 1536 MB, timeout 5 min, average 40 s\n  reads the uploaded CSV, keeps PAID rows, writes to acme-curated/paid/\nPeak: 300 files in one minute\nBill basis: per request and per millisecond\nErrors: 0   Timeouts: 0\nRuntime: Python, handler reads one file per event"},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which statement explains why a containerised tool with unusual system dependencies fits ECS better than Lambda?","options":["ECS runs your Docker image, suiting custom tools and long jobs","ECS bills per request, while Lambda bills per hour","Lambda can't read from S3 or write to it","ECS tasks need no CPU or memory settings"],"correct":0,"explanation":"ECS runs Docker containers, so a tool with specific dependencies ships in its image, and jobs can run past Lambda's 15-minute limit."},
    {"topic":"compute-services","subject":"data-engineer-aws","section":"Compute Services","question":"Which choice is the lesson's answer for a nightly 5 TB Spark job when the team wants no cluster management but still wants EMR?","options":["EC2 Spot instances with Spark installed","ECS on Fargate with one large task","Lambda functions run in parallel","EMR Serverless"],"correct":3,"explanation":"EMR Serverless removes cluster management while still running big-data frameworks such as Spark."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"An object is uploaded to raw/orders/ on day 0. Where is it on day 45 and on day 100?","options":["Day 45 Standard-IA, day 100 Glacier","Day 45 Standard, day 100 Standard-IA","Day 45 Glacier, day 100 deleted","Day 45 Standard-IA, day 100 Standard-IA"],"correct":0,"explanation":"The object moves to STANDARD_IA after 30 days and to GLACIER after 90 days, so day 45 is IA and day 100 is Glacier. It is deleted after 2555 days (about 7 years).","code":"{\n  \"Rules\": [{\n    \"ID\": \"raw-orders-retention\",\n    \"Filter\": { \"Prefix\": \"raw/orders/\" },\n    \"Status\": \"Enabled\",\n    \"Transitions\": [\n      { \"Days\": 30,  \"StorageClass\": \"STANDARD_IA\" },\n      { \"Days\": 90,  \"StorageClass\": \"GLACIER\" }\n    ],\n    \"Expiration\": { \"Days\": 2555 },\n    \"NoncurrentVersionExpiration\": { \"NoncurrentDays\": 30 }\n  }]\n}"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which of these objects does the rule act on?","options":["K1, K2 and K3, since all live in acme-lake","K1 and K3, since both contain orders/","K1 only, since only it starts with raw/orders/","K1 and K2, since both start with raw/"],"correct":2,"explanation":"Lifecycle rules apply per prefix (or tag). Only keys that start with raw/orders/ match this filter.","code":"{\n  \"Rules\": [{\n    \"ID\": \"raw-orders-retention\",\n    \"Filter\": { \"Prefix\": \"raw/orders/\" },\n    \"Status\": \"Enabled\",\n    \"Transitions\": [{ \"Days\": 30, \"StorageClass\": \"STANDARD_IA\" }],\n    \"Expiration\": { \"Days\": 2555 }\n  }]\n}\nObjects in s3://acme-lake/:\n  K1 raw/orders/ingest_date=2026-12-07/part-0001.json\n  K2 raw/customers/ingest_date=2026-12-07/part-0001.json\n  K3 curated/orders/order_date=2026-12-07/part-0001.parquet"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"A file in raw/orders/ is overwritten on day 10. What happens to the old version?","options":["It is lost on day 10, as overwrites replace the object","It is kept as a previous version, then deleted 30 days later","It is kept for 2555 days, like the current version","It is kept forever, since versioning never deletes"],"correct":1,"explanation":"Versioning keeps previous versions of overwritten objects. The NoncurrentVersionExpiration rule deletes them 30 days after they become noncurrent, so costs don't grow forever.","code":"Bucket: acme-lake   Versioning: Enabled\n{\n  \"Rules\": [{\n    \"ID\": \"raw-orders-retention\",\n    \"Filter\": { \"Prefix\": \"raw/orders/\" },\n    \"Status\": \"Enabled\",\n    \"Expiration\": { \"Days\": 2555 },\n    \"NoncurrentVersionExpiration\": { \"NoncurrentDays\": 30 }\n  }]\n}\nDay 0 upload v1, day 10 upload v2 to the same key"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which files will a query with WHERE order_date = '2026-12-07' scan?","options":["All six files, since S3 has no real folders","Only part-0001 of each date","The 2026-12-07 files plus the newest date","The three files under order_date=2026-12-07/"],"correct":3,"explanation":"Athena prunes partitions using the prefix, so only the three files in the order_date=2026-12-07 prefix are read.","code":"s3://acme-lake/curated/orders/order_date=2026-12-06/part-0001.parquet\ns3://acme-lake/curated/orders/order_date=2026-12-06/part-0002.parquet\ns3://acme-lake/curated/orders/order_date=2026-12-07/part-0001.parquet\ns3://acme-lake/curated/orders/order_date=2026-12-07/part-0002.parquet\ns3://acme-lake/curated/orders/order_date=2026-12-07/part-0003.parquet\ns3://acme-lake/curated/orders/order_date=2026-12-08/part-0001.parquet\n\nTable partitioned by order_date; engine: Athena\nQuery: SELECT SUM(amount) FROM orders WHERE order_date = '2026-12-07'"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What does this listing suggest about the table's layout?","options":["Files are too large; split them below 1 MB","The bucket needs Intelligent-Tiering for faster reads","Too many tiny JSON files; compact into ~128 MB-1 GB Parquet","Strong consistency is slowing reads; turn it off"],"correct":2,"explanation":"About 1.8 million files of ~40 KB each is the tiny-files problem. The lesson advises compressed columnar files (Parquet) of roughly 128 MB to 1 GB.","code":"$ aws s3 ls s3://acme-lake/curated/events/ --recursive --summarize\n2026-12-07 01:00:02       41210 curated/events/event_date=2026-12-07/part-00001.json\n2026-12-07 01:00:02       39877 curated/events/event_date=2026-12-07/part-00002.json\n2026-12-07 01:00:03       40502 curated/events/event_date=2026-12-07/part-00003.json\n...\nTotal Objects: 1840212\n   Total Size: 75.4 GiB\nTeam note: \"Athena queries on events take minutes even for one day\""},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What is the right answer to the engineer's question?","options":["No: the whole path is the key; prefixes aren't real folders","Yes: a folder object is created first, then the file inside it","Yes, but only because the prefix contains an equals sign","No: cp saves the path as metadata on a key named orders.parquet"],"correct":0,"explanation":"S3 keys look like paths but there are no real folders: the whole string curated/orders/order_date=2026-12-07/orders.parquet is the object's key, and the prefix organises it.","code":"$ ls\norders.parquet\n$ aws s3 cp orders.parquet s3://acme-lake/curated/orders/order_date=2026-12-07/\nupload: ./orders.parquet to s3://acme-lake/curated/orders/order_date=2026-12-07/orders.parquet\n$ aws s3 ls s3://acme-lake/curated/orders/ --recursive\n2026-12-07 03:12:09   48213301 curated/orders/order_date=2026-12-07/orders.parquet\n\nQuestion asked by a new engineer:\n\"Did cp create a folder called order_date=2026-12-07 first?\""},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which storage class best fits each dataset?","options":["D1 Intelligent-Tiering, D2 Standard, D3 Standard-IA, D4 Deep Archive","D1 Standard, D2 Standard-IA, D3 Intelligent-Tiering, D4 Deep Archive","D1 Standard, D2 Intelligent-Tiering, D3 Deep Archive, D4 Standard-IA","D1 Standard, D2 Intelligent-Tiering, D3 Standard-IA, D4 Deep Archive"],"correct":3,"explanation":"Standard for frequent access, Intelligent-Tiering when the pattern is unknown, Standard-IA for infrequent data needed quickly, and Deep Archive as the cheapest, slowest archive.","code":"D1  Dashboard extracts read many times a day\nD2  Usage pattern unknown; may be hot one month and cold the next\nD3  Monthly reports read a few times a year, but needed at once when asked\nD4  Compliance archive kept 7 years, almost never read, hours to restore is fine\n\nClasses to choose from:\n  Standard\n  Intelligent-Tiering\n  Standard-IA\n  Glacier Deep Archive"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What went wrong with this lifecycle rule?","options":["Glacier objects can't be read at all once moved","Data read every day was moved into an archive class","The rule should use a tag filter instead of a prefix","The transition should happen after 1 day, not 30"],"correct":1,"explanation":"Lifecycle-moving objects that are read daily into Glacier is a lesson trap. Archive classes are cheap to store but slow to retrieve; daily data belongs in Standard.","code":"Rule: \"curated-dim-to-archive\"\n  Filter: Prefix curated/dim_customer/\n  Transition: after 30 days -> GLACIER (Flexible Retrieval)\nFacts found\n  dim_customer files are read by every daily report\n  Since last week: reports wait hours for data; retrieval charges appear\nOwner's comment: \"Glacier is cheaper, so this should save money\"\nStorage saved per month: small; retrieval charges: larger"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Why can this rule cost more than leaving the files in Standard?","options":["IA and Glacier classes have minimum storage durations","Standard-IA is always pricier per GB than Standard","Lifecycle rules are billed per prefix they cover","Glacier Instant Retrieval holds data in two copies"],"correct":0,"explanation":"IA and Glacier classes charge for a minimum storage duration, so moving short-lived files there can cost more than keeping them in Standard.","code":"Prefix: tmp/staging/\nFiles: written each night, read once, deleted by the job after 3 days\nLifecycle rule added:\n  Transition after 1 day -> STANDARD_IA\n  Transition after 2 days -> GLACIER (Instant Retrieval)\nMonthly bill after the change: higher than before\nData volume: unchanged\nFiles per night: about 2,000, roughly 50 MB each"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement about this partitioning plan is the lesson's trap?","options":["customer_id must be stored as an integer, not a string","Parquet can't be partitioned by a column it contains","A high-cardinality key creates millions of tiny prefixes","Partition names may not contain an equals sign"],"correct":2,"explanation":"Partitioning by a high-cardinality column (one prefix per customer) is a lesson trap: it creates huge numbers of tiny files and doesn't help date-based queries.","code":"Proposal for s3://acme-lake/curated/orders/\n  partition key: customer_id\n  example key:   curated/orders/customer_id=C0012345/part-0001.parquet\n  customers:     2.3 million\n  orders/day:    40,000 spread over ~35,000 customers\nTypical queries: \"sales by day for the last 30 days\"\nFormat: Parquet, one file per customer per day\nReviewer: \"most files would be a few KB\""},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which storage fits each server need?","options":["N1 EFS, N2 EBS, N3 S3, N4 EBS","N1 EBS, N2 EFS, N3 S3, N4 EBS","N1 EBS, N2 S3, N3 EFS, N4 EBS","N1 EBS, N2 EFS, N3 EBS, N4 EFS"],"correct":1,"explanation":"EBS is a virtual disk for one instance (boot, databases, scratch). EFS is a shared NFS file system many instances and ECS tasks mount across AZs. S3 is the right choice for data lakes.","code":"N1  Boot disk and a database running on one EC2 instance\nN2  Five EC2 instances in two AZs, plus ECS tasks, sharing the same files\nN3  A data lake read by Athena, Glue and Spark\nN4  Fast scratch space for one processing server\n\nOptions to choose from:\n  EBS\n  EFS\n  S3"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What is the problem with this setup?","options":["gp3 is too slow; it should be io2 for sharing","EBS volumes can't hold more than 100 GB","The volume must be snapshotted before every mount","EBS attaches to one instance in one AZ; use EFS or S3"],"correct":3,"explanation":"EBS is block storage attached to one EC2 instance in one Availability Zone. Choosing EBS for data several machines share is a lesson trap; use EFS or S3.","code":"Volume: vol-0a12 (EBS gp3, 500 GB, us-east-1a)\nAttached to: etl-node-1 (us-east-1a)\nPlan: also mount vol-0a12 on etl-node-2 (us-east-1b) and etl-node-3 (us-east-1c)\n       so all three read the same shared input files\nReason given: \"EBS is the fastest disk we have\"\netl-node-2 and etl-node-3 will also write results back\nAll three nodes run the same nightly job\nSnapshots: daily"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What does this bucket report show, and which change does the lesson suggest?","options":["Versioning has failed; the noncurrent bytes are corrupted","Turn on Intelligent-Tiering so old versions are free","Old versions pile up; add a rule that expires noncurrent ones","Move the current versions to Glacier to balance the sizes"],"correct":2,"explanation":"Keeping unlimited old versions with versioning on is a lesson trap. Pair versioning with a rule that expires old versions (NoncurrentVersionExpiration) so costs don't grow forever.","code":"Bucket: acme-raw   Versioning: Enabled since 2024\nLifecycle rules: none\nStorage by version state:\n  current versions        4.1 TB\n  noncurrent versions    37.8 TB\nNote: raw files are re-ingested (overwritten) every night\nStorage cost: grows every month, though the data itself doesn't\nRestores needed in the last year: two, both within a week of the change"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What does this Python print?","options":["raw/orders/ingest_date=2026-12-30/ then 2026-12-31/ then 2027-01-01/","raw/orders/ingest_date=2026-12-30/ then 2026-12-31/ then 2026-12-32/","raw/orders/ingest_date=2026-12-30/ three times","raw/orders/ingest_date=30-12-2026/ then 31-12-2026/ then 01-01-2027/"],"correct":0,"explanation":"timedelta rolls over the month and year, and the format string writes YYYY-MM-DD, so the third prefix is ingest_date=2027-01-01/.","code":"from datetime import date, timedelta\n\ndef prefix(d):\n    return f\"raw/orders/ingest_date={d:%Y-%m-%d}/\"\n\nstart = date(2026, 12, 30)\ndays = [start + timedelta(days=i) for i in range(3)]\nfor d in days:\n    print(prefix(d))"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which keys does this pruning helper keep?","options":["4 part-0001.parquet","3 part-0001.parquet","2 part-0001.parquet","2 part-0002.parquet"],"correct":3,"explanation":"Only the two keys under curated/orders/order_date=2026-12-07/ start with the prefix. 2026-12-17 differs and orders_archive/ is another prefix. The last hit is part-0002.parquet.","code":"keys = [\n    \"curated/orders/order_date=2026-12-06/part-0001.parquet\",\n    \"curated/orders/order_date=2026-12-07/part-0001.parquet\",\n    \"curated/orders/order_date=2026-12-07/part-0002.parquet\",\n    \"curated/orders/order_date=2026-12-17/part-0001.parquet\",\n    \"curated/orders_archive/order_date=2026-12-07/part-0001.parquet\",\n]\nwant = \"curated/orders/order_date=2026-12-07/\"\nhits = [k for k in keys if k.startswith(want)]\nprint(len(hits), hits[-1].split(\"/\")[-1])"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which files does this check flag?","options":["['part-0001.parquet']","['part-0001.parquet', 'part-0003.parquet']","['part-0001.parquet', 'part-0004.parquet']","['part-0003.parquet', 'part-0004.parquet']"],"correct":1,"explanation":"The check flags files outside 128 MB-1 GB, the lesson's target range: 3 MB is too small and 1100 MB is above 1024 MB. 128 MB is exactly on the lower bound, so it passes.","code":"MB = 1024 * 1024\nsizes = {\n    \"part-0001.parquet\": 3 * MB,\n    \"part-0002.parquet\": 300 * MB,\n    \"part-0003.parquet\": 1100 * MB,\n    \"part-0004.parquet\": 128 * MB,\n}\nlo, hi = 128 * MB, 1024 * MB\nflag = sorted(f for f, s in sizes.items() if not lo <= s <= hi)\nprint(flag)"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement about S3 is false?","options":["Prefixes such as raw/orders/ are real folders","Objects can be up to 5 TB each","S3 is designed for 11 nines of durability","S3 offers strong read-after-write consistency"],"correct":0,"explanation":"Keys look like paths, but there are no real folders in S3; prefixes only organise keys and let engines prune partitions."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"A job writes a file to S3 and the next step reads it immediately. What does the next step see?","options":["An older version, so a sleep is needed","A 404 until the sleep has passed","The new object; no sleep is needed","The object, but LIST omits it for minutes"],"correct":2,"explanation":"S3 now offers strong read-after-write consistency, so a read or list right after a successful write sees the new object.","code":"02:00:00.120  step-1  PUT  s3://acme-lake/curated/orders/order_date=2026-12-07/part-0001.parquet  200 OK\n02:00:00.180  step-2  GET  s3://acme-lake/curated/orders/order_date=2026-12-07/part-0001.parquet\n02:00:00.185  step-2  LIST s3://acme-lake/curated/orders/order_date=2026-12-07/\n\nEngineer's worry: \"we need a 5-minute sleep because S3 is eventually consistent\"\nBucket settings: default\nObjects before step-1 ran: none under this prefix\nQuestion: is the sleep needed?"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which lifecycle change follows the lesson's use case for raw files?","options":["R2","R1","R3","R4"],"correct":1,"explanation":"R1 moves files to Glacier after the 90-day query window and deletes them after about 7 years. R2 archives data still being queried, R3 keeps it forever and R4 deletes it too soon.","code":"Requirement: raw files are queried for 90 days, then kept for audits for 7 years\nand deleted afterwards. Current rule: none.\nCandidate rules for prefix raw/:\n  R1  after 90 days -> GLACIER;  expire after 2555 days\n  R2  after 1 day   -> GLACIER;  expire after 2555 days\n  R3  after 90 days -> GLACIER;  no expiration\n  R4  expire after 90 days\nAudits need data back within hours, not seconds"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement about EFS is false?","options":["It is a managed NFS network file system","Many instances, ECS tasks and Lambda can mount it at once","It works across Availability Zones and grows automatically","It is attached to one instance in one AZ, like EBS"],"correct":3,"explanation":"That describes EBS. EFS is shared across instances and AZs, and grows on its own."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement is correct about this table's storage?","options":["Only the file count is wrong; split into 1 MB files","Move to EBS so the queries read faster","Partition by date and store compressed Parquet files","Use Standard-IA, as it scans less data per query"],"correct":2,"explanation":"Compressed columnar files in date-partitioned prefixes let Athena prune partitions and read only needed columns. The current CSV with no partitions forces a full scan.","code":"Table: web_events, stored at s3://acme-lake/curated/web_events/\nFormat: CSV, uncompressed\nLayout: no partitions, all files in one prefix\nSize: 9 TB, 600 files of ~15 GB\nTypical query: SELECT page, COUNT(*) ... WHERE event_date = DATE '2026-12-07'\nAthena bill: every query scans all 9 TB\nQuery runtime: 20+ minutes\nStorage: S3 Standard"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement about storage classes is false?","options":["One Zone-IA is meant for frequently accessed data","Standard-IA and One Zone-IA charge a retrieval fee","Intelligent-Tiering moves objects as access patterns change","Glacier classes get cheaper as retrieval gets slower"],"correct":0,"explanation":"One Zone-IA, like Standard-IA, is for infrequently accessed data that is needed quickly. Frequently accessed data belongs in Standard."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Where is an object uploaded on day 0 on day 3000, given this rule?","options":["In GLACIER, since that is the last transition","In STANDARD_IA, the coldest class in the rule","In Standard again, after the cycle restarts","Gone, since the rule expires it after 2555 days"],"correct":3,"explanation":"Day 3000 is past the 2555-day expiration, so the object has been deleted.","code":"{\n  \"Rules\": [{\n    \"ID\": \"raw-orders-retention\",\n    \"Filter\": { \"Prefix\": \"raw/orders/\" },\n    \"Status\": \"Enabled\",\n    \"Transitions\": [\n      { \"Days\": 30,  \"StorageClass\": \"STANDARD_IA\" },\n      { \"Days\": 90,  \"StorageClass\": \"GLACIER\" }\n    ],\n    \"Expiration\": { \"Days\": 2555 }\n  }]\n}"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"How is EBS data backed up, per the lesson?","options":["Copy files to EFS, since EFS replaces EBS backups","Take EBS snapshots, which are stored in S3","Use a lifecycle rule on the volume","Turn on versioning on the volume"],"correct":1,"explanation":"EBS volumes are backed up with snapshots, which are stored in S3. Lifecycle rules and versioning are S3 bucket features.","code":"Server: db-etl-01 (EC2)\n  /dev/xvda   EBS gp3  100 GB   boot disk\n  /dev/xvdb   EBS io2  2 TB     PostgreSQL data\nBackup policy draft:\n  \"copy the volume file by file into an EFS share every night\"\nReviewer comment: \"the lesson already names the backup mechanism for EBS\"\nRestore must give back a full volume in the same AZ\nEFS share: not yet created"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which volume type matches the PostgreSQL data disk above if it needs very high IOPS?","options":["io2, the high-IOPS option","gp3, the high-IOPS option","EFS, since it scales IOPS by itself","S3 Standard-IA, which reads fast"],"correct":0,"explanation":"EBS gp3 is for general use and io2 is for high IOPS, e.g. a busy database on EC2."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which setting does the lesson recommend at the account level to protect lake buckets?","options":["Versioning on every bucket by default","One Zone-IA as the default storage class","Block public access for all buckets","A lifecycle rule that expires all data"],"correct":2,"explanation":"The lesson says to block public access at the account level so no lake bucket can be made public by mistake."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What count does this script print?","options":["4","3","2","5"],"correct":1,"explanation":"Three keys contain the day and don't end with \"/\": the two orders parts and the stock part. The key ending in \"/\" is excluded, and the 12-06 key doesn't contain the day.","code":"keys = \"\"\"raw/orders/ingest_date=2026-12-06/part-0001.json\nraw/orders/ingest_date=2026-12-07/part-0001.json\nraw/orders/ingest_date=2026-12-07/part-0002.json\nraw/orders/ingest_date=2026-12-07/\nraw/stock/ingest_date=2026-12-07/part-0001.json\"\"\".splitlines()\n\nday = \"ingest_date=2026-12-07/\"\nfiles = [k for k in keys if day in k and not k.endswith(\"/\")]\nprint(len(files))"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Two of these four lake rules follow the lesson. Which pair breaks it?","options":["L1 and L3","L1 and L2","L3 and L4","L2 and L4"],"correct":3,"explanation":"High-cardinality partitions (L2) and moving daily-read data into Glacier (L4) are lesson traps. Parquet in date partitions and files of 128 MB-1 GB are recommended.","code":"L1  Analytics data: compressed Parquet, partitioned by order_date\nL2  Partition prefix per customer_id (1.8 million customers)\nL3  Files compacted nightly to about 512 MB each\nL4  Daily dashboard sources moved to Glacier after 7 days\nOwner: data platform team\nReview date: 2026-12-07\nDashboards read their sources every morning\nEngine: Athena"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Several Lambda functions and ECS tasks must read and write the same model files as a normal file system. Which storage fits?","options":["An EBS volume attached to one of the tasks","An S3 Glacier Deep Archive vault","An EFS file system they all mount","A separate EBS volume per function"],"correct":2,"explanation":"EFS is a managed NFS file system that many instances, Lambda functions and ECS tasks can mount at the same time."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Why does the lesson say S3 is almost always the right choice for a data lake rather than EFS or EBS?","options":["It is near-unlimited, durable and read by Athena, Glue and Spark","S3 is the only storage that can be encrypted","EFS and EBS can't store Parquet files at all","S3 is the only storage that a VPC endpoint can reach"],"correct":0,"explanation":"S3 is effectively unlimited, highly durable and the standard layer that engines like Athena, Glue and Spark read and prune by prefix."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What does this command summarise?","options":["Too small; merge them below the 128 MB minimum","Too large; split them into 1 MB files","Unknown, since --summarize hides object sizes","About 500 MB each, inside the 128 MB-1 GB guideline"],"correct":3,"explanation":"Each file is about 500 MB, within the lesson's 128 MB to 1 GB guideline. --summarize adds the totals at the end.","code":"$ aws s3 ls s3://acme-lake/curated/orders/ --recursive --summarize\n2026-12-06 02:01:10  512000000 curated/orders/order_date=2026-12-06/part-0001.parquet\n2026-12-07 02:01:07  498000000 curated/orders/order_date=2026-12-07/part-0001.parquet\n2026-12-07 02:01:09  505000000 curated/orders/order_date=2026-12-07/part-0002.parquet\n\nTotal Objects: 3\n   Total Size: 1515000000\nQuestion from the team: \"are these files a healthy size for Athena?\""},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which rule set saves money on data whose access pattern nobody can predict?","options":["O1","O3","O2","O4"],"correct":1,"explanation":"Intelligent-Tiering moves objects between tiers automatically when access patterns are unknown. Deep Archive would make hot files slow, and IA with daily reads adds retrieval fees.","code":"Prefix: shared/exports/\nAccess: some files are hot for a week, others never read, nobody knows in advance\nOptions below\n  O1  keep in Standard forever\n  O2  lifecycle to Glacier Deep Archive after 1 day\n  O3  store in Intelligent-Tiering\n  O4  store in One Zone-IA and read them daily\nVolume: 60 TB and growing"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement explains why a 2-day-old object can't simply be retrieved in seconds from Glacier Deep Archive?","options":["Colder archive classes are cheaper but retrieve more slowly","Deep Archive deletes objects after 24 hours","Deep Archive stores only object metadata","Objects in Deep Archive must first be versioned"],"correct":0,"explanation":"Glacier Instant Retrieval, Flexible Retrieval and Deep Archive are progressively cheaper with slower retrieval (minutes to hours)."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which key layout lets engines prune by ingest date?","options":["Layout A","Layout C","Layout B","Layout D"],"correct":2,"explanation":"Prefixes such as ingest_date=2026-12-07/ organise data and let Athena, Glue and Spark prune partitions. The others hide the date in file names or contents.","code":"Layout A: raw/orders/part-0001-2026-12-07.json\nLayout B: raw/orders/ingest_date=2026-12-07/part-0001.json\nLayout C: raw/2026-12-07-orders-part-0001.json\nLayout D: raw/orders/part-0001.json  (date only inside the JSON)\nQuery: WHERE ingest_date = '2026-12-07'\nEngines: Athena, Glue, Spark\nFiles: 40 per day, JSON\nDaily data: about 6 GB"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"A processing server needs fast local disk that only it uses. Which is the trap answer?","options":["An EBS gp3 volume attached to it","EFS, chosen because it grows automatically","An EBS io2 volume, if it needs high IOPS","An EBS volume for scratch, backed up by snapshots"],"correct":1,"explanation":"For one server's fast local disk the lesson points to EBS. EFS is for files that several servers share, not single-server scratch space."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"What happens to versions of a deleted file under this setup?","options":["No; deleting with versioning on removes every version","No; only v1 is kept, as the latest version is lost","Yes, but only because the bucket uses SSE-S3","Yes; v1 and v2 are kept as previous versions for 30 days"],"correct":3,"explanation":"Versioning keeps previous versions of overwritten or deleted objects, protecting against accidents. v1 became noncurrent on day 5 and v2 on day 8, so both are still there on day 20 (deleted 30 days after becoming noncurrent).","code":"Bucket: acme-curated   Versioning: Enabled\nLifecycle: NoncurrentVersionExpiration after 30 days (whole bucket)\nDay 0   put   reports/q4.parquet   (v1)\nDay 5   put   reports/q4.parquet   (v2)\nDay 8   delete reports/q4.parquet\nQuestion: on day 20, can v2 still be restored?\nNo other lifecycle rules apply\nVersions are restorable until they expire"},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement about the lesson's lifecycle JSON is false?","options":["Transitions move objects to cheaper classes after a number of days","Expiration deletes objects once they're no longer needed","Rules always apply to the whole bucket, never to a prefix","NoncurrentVersionExpiration deletes old versions after a while"],"correct":2,"explanation":"Lifecycle rules work per prefix or tag; the lesson's rule uses a Filter with the raw/orders/ prefix."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Why does a lake of thousands of tiny files make every Athena query slow?","options":["Each query must open and read a huge number of objects","Small files can't be stored in Standard-IA","S3 limits each prefix to 1,000 objects","Tiny files are always stored uncompressed"],"correct":0,"explanation":"The lesson warns that thousands of tiny files make every query slow; compacting into files of about 128 MB-1 GB fixes it."},
    {"topic":"storage-services","subject":"data-engineer-aws","section":"Storage Services","question":"Which statement about this bucket and its costs is true?","options":["Move curated/orders/ to Glacier, as it's the most-read prefix","Move everything to Standard-IA, as its retrieval is free","Turn on versioning, since it lowers the cost of old data","Add rules for raw/orders/ and archive/2019/; keep curated Standard"],"correct":3,"explanation":"Lifecycle rules work per prefix: raw files and rarely read archives can move to cheaper classes, while daily-read curated data stays in Standard. IA has a retrieval fee, and versioning adds cost.","code":"Bucket: acme-lake\n  raw/orders/        JSON, 2 TB, read only by the nightly job for 7 days\n  curated/orders/    Parquet, 400 GB, read by dashboards every day\n  archive/2019/      CSV, 30 TB, kept for audits, read about once a year\nToday every prefix is in S3 Standard\nLifecycle rules: none\nVersioning: off\nGoal: cut storage cost without slowing the daily dashboards"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
