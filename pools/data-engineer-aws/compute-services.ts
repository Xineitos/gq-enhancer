import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "AWS Lambda";
const B = "Amazon EC2";
const C = "Amazon ECS and Fargate";
const D = "Amazon EMR";
const E = "Choosing a Service and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "compute-services",
  idPrefix: "dea.comp",
  questions: [
    q(A, "What is AWS Lambda?", ["A VM", "Serverless functions that run code in response to events", "A database", "A data warehouse"], 1, "No servers to manage."),
    q(A, "What is Lambda's maximum execution time?", ["5 minutes", "15 minutes", "1 hour", "Unlimited"], 1, "Long jobs need other services."),
    q(A, "How is Lambda billed?", ["Per month", "Per request and compute duration (GB-seconds)", "Per VM hour", "Free always"], 1, "Pay for what runs."),
    q(A, "Which event commonly triggers Lambda in data pipelines?", ["Keyboard input", "An object landing in S3", "A printer", "DNS changes"], 1, "S3 event notifications."),
    q(A, "What increases Lambda CPU power?", ["Timeout", "Allocating more memory (CPU scales with memory)", "More triggers", "Layers"], 1, "Memory and CPU are linked."),
    q(A, "What is a Lambda cold start?", ["A crash", "Extra latency when a new execution environment initialises", "A timeout", "A retry"], 1, "Provisioned concurrency reduces it."),
    q(A, "What are Lambda layers for?", ["Networking", "Sharing libraries and dependencies across functions", "Logging", "Scaling"], 1, "e.g. pandas layer."),
    q(A, "What is /tmp storage in Lambda?", ["Permanent storage", "Ephemeral local disk (configurable up to 10 GB) for the invocation environment", "S3", "EBS"], 1, "Don't rely on it persisting."),
    q(A, "What happens when an asynchronous Lambda invocation keeps failing?", ["Lost silently", "It's retried, then can go to a dead-letter queue or failure destination", "Runs forever", "Deletes the event"], 1, "Configure DLQs."),
    q(A, "What does reserved concurrency do?", ["Caches results", "Caps (and guarantees) concurrent executions for a function", "Speeds cold starts", "Adds memory"], 1, "Protects downstream systems."),

    q(B, "What is Amazon EC2?", ["Serverless functions", "Virtual servers you configure and manage", "Object storage", "A queue"], 1, "Full OS control."),
    q(B, "Who patches the operating system on EC2?", ["AWS", "You (the customer)", "Nobody", "AWS Support"], 1, "Shared responsibility."),
    q(B, "What are Spot Instances?", ["Reserved capacity", "Spare capacity at a big discount that AWS can reclaim with short notice", "Dedicated hosts", "Free tier"], 1, "Great for fault-tolerant batch."),
    q(B, "What are Reserved Instances / Savings Plans for?", ["Short tests", "Discounts in exchange for committing to steady usage", "Spot pricing", "Free compute"], 1, "Predictable workloads."),
    q(B, "What is an AMI?", ["A network", "An Amazon Machine Image used to launch instances", "A key", "A role"], 1, "OS plus software."),
    q(B, "What is an Auto Scaling group?", ["A role", "A group that adds or removes EC2 instances based on demand or schedules", "A VPC", "A bucket"], 1, "Elastic capacity."),
    q(B, "What's the difference between EBS-backed stop and terminate?", ["None", "Stop keeps the EBS volume (pay for storage); terminate deletes the instance (and root volume by default)", "Terminate keeps it", "Stop deletes data"], 1, "Know before clicking."),
    q(B, "What does instance store provide?", ["Persistent disks", "Fast temporary storage lost when the instance stops", "S3 access", "Backups"], 1, "Use for scratch data."),
    q(B, "What is user data on EC2?", ["Billing data", "A script that runs at first boot to configure the instance", "A database", "Logs"], 1, "Bootstrap automation."),

    q(C, "What is Amazon ECS?", ["A database", "A container orchestration service for running Docker containers", "A queue", "A CDN"], 1, "Tasks and services."),
    q(C, "What is AWS Fargate?", ["A VM type", "Serverless compute for containers — no EC2 instances to manage", "A database", "A storage class"], 1, "Works with ECS and EKS."),
    q(C, "What is an ECS task definition?", ["A schedule", "A blueprint describing containers, CPU/memory, image and roles", "A cluster", "A log"], 1, "Like a recipe."),
    q(C, "What's the difference between an ECS task and a service?", ["None", "A task is a running copy; a service keeps a desired number of tasks running", "A service is a VM", "A task is a cluster"], 1, "Services for long-running apps."),
    q(C, "Why choose Fargate over ECS on EC2?", ["Cheaper always", "No servers to patch or scale; pay per task resources", "More control", "GPU only"], 1, "Less ops overhead."),
    q(C, "Where are container images commonly stored on AWS?", ["S3 only", "Amazon ECR (Elastic Container Registry)", "Glue", "RDS"], 1, "Private registry."),
    q(C, "What is a task role?", ["The execution role", "The IAM role the application inside the container uses to call AWS APIs", "A network rule", "A cluster role"], 1, "Execution role pulls images and writes logs."),
    q(C, "Which fits a containerised batch job that runs for 2 hours nightly?", ["Lambda", "An ECS/Fargate scheduled task (or AWS Batch)", "CloudFront", "S3"], 1, "Beyond Lambda's 15-minute limit."),
    q(C, "What is Amazon EKS?", ["Serverless functions", "Managed Kubernetes", "A data warehouse", "A queue"], 1, "Alternative orchestrator."),

    q(D, "What is Amazon EMR?", ["A database", "A managed big data platform running Spark, Hadoop, Hive and similar frameworks", "A queue", "A storage class"], 1, "Distributed processing."),
    q(D, "Which workload suits EMR?", ["A tiny cron script", "Large-scale Spark transformations over terabytes in S3", "A static website", "DNS"], 1, "Big data processing."),
    q(D, "What's the role of the EMR primary (master) node?", ["Stores all data", "Coordinates the cluster and distributes work", "Runs only HDFS", "Nothing"], 1, "Core/task nodes do the work."),
    q(D, "Why use Spot Instances for EMR task nodes?", ["Required", "Cut costs for capacity that can be interrupted without losing data", "Faster disks", "More security"], 1, "Keep core nodes on-demand."),
    q(D, "What is EMR Serverless?", ["A VM", "Run Spark/Hive jobs without managing clusters", "A queue", "A database"], 1, "Pay per job resources."),
    q(D, "Why store EMR data in S3 rather than cluster HDFS?", ["Required", "Data persists when the cluster is terminated and can be shared", "HDFS is faster always", "Cheaper compute"], 1, "Transient clusters."),
    q(D, "What is a transient EMR cluster?", ["Always on", "A cluster created for a job and terminated when it finishes", "A test cluster", "A free cluster"], 1, "Saves cost."),
    q(D, "How does AWS Glue relate to EMR for ETL?", ["Same thing", "Glue is serverless Spark ETL with a catalog; EMR gives more control over the cluster", "Glue is a database", "EMR is serverless only"], 1, "Trade control for simplicity."),
    q(D, "What does Spark's lazy evaluation mean for EMR jobs?", ["Nothing", "Transformations build a plan; work happens only when an action runs", "Spark is slow", "Data is cached always"], 1, "Actions like write or count trigger jobs."),

    q(E, "Which service fits resizing images as they're uploaded?", ["EMR", "Lambda triggered by S3", "EC2 cluster", "Redshift"], 1, "Short event-driven work."),
    q(E, "Which fits a 6-hour Spark job over 5 TB?", ["Lambda", "EMR (or Glue)", "API Gateway", "S3"], 1, "Distributed processing."),
    q(E, "Which fits legacy software that needs a specific OS configuration?", ["Lambda", "EC2", "Fargate always", "S3"], 1, "Full control."),
    q(E, "A Lambda processing big files times out at 15 minutes. Options?", ["Increase to 1 hour", "Split the work, use Step Functions, or move to Fargate/Glue/EMR", "Retry forever", "More memory always fixes it"], 1, "Respect service limits."),
    q(E, "A Lambda writing to a database opens thousands of connections under load. Fix?", ["More memory", "Use RDS Proxy and/or limit concurrency", "Disable retries", "Use EC2"], 1, "Connection pooling."),
    q(E, "An EMR cluster is left running all weekend unused. Cost fix?", ["Ignore", "Use transient clusters or auto-termination", "More nodes", "Spot core nodes only"], 1, "Pay only while processing."),
    q(E, "Which service orchestrates multi-step workflows across Lambda, Glue and ECS?", ["S3", "AWS Step Functions (or MWAA/Airflow)", "CloudFront", "KMS"], 1, "State machines."),
    q(E, "Why might S3-triggered Lambda process an object twice?", ["Never", "Event delivery is at-least-once — make processing idempotent", "S3 bug", "Two buckets"], 1, "Design for duplicates."),
    q(E, "Which is the least operational overhead for running containers?", ["ECS on EC2", "Fargate", "Self-managed Kubernetes on EC2", "Bare metal"], 1, "Serverless containers."),
    q(E, "What should drive the choice between Lambda, Fargate, EC2 and EMR?", ["Brand preference", "Runtime length, data size, control needed, cost and ops effort", "Alphabetical order", "Region"], 1, "Fit the workload."),
    q(E, "Where should Lambda configuration like a target bucket name live?", ["Hard-coded", "Environment variables (secrets in Secrets Manager)", "In the function name", "In tags only"], 1, "Configurable per stage."),
    q(E, "Why use Graviton (ARM) instances or Lambda architectures?", ["Required", "Often better price-performance for compatible workloads", "More memory", "GPUs"], 1, "Cost optimisation."),
    q(B, "What does an EC2 security group control?", ["Billing", "Inbound and outbound traffic to the instance (stateful firewall)", "IAM permissions", "Disk size"], 1, "Allow rules only."),
  ],
};
