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
    }
  ]
};
