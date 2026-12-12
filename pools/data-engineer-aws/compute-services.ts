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
    q(A, "What is AWS Lambda?", ["A virtual machine that runs your code all the time", "Serverless functions that run code in response to events", "A managed database that runs stored procedures", "A data warehouse for SQL analytics on S3"], 1, "No servers to manage."),
    q(A, "What is Lambda's maximum execution time?", ["5 minutes", "15 minutes", "1 hour", "Unlimited"], 1, "Long jobs need other services."),
    q(A, "How is Lambda billed?", ["Per month, at a flat rate per function deployed", "Per request and compute duration (GB-seconds)", "Per VM hour, whether or not code is running", "Free always, as long as it's under 15 minutes"], 1, "Pay for what runs."),
    q(A, "Which event commonly triggers Lambda in data pipelines?", ["A row change in an on-premises database", "An object landing in S3", "A DNS record changing in Route 53", "A user signing in to the console"], 1, "S3 event notifications."),
    q(A, "What increases Lambda CPU power?", ["Increasing the timeout setting", "Allocating more memory (CPU scales with memory)", "Adding more event triggers", "Adding layers with optimised libraries"], 1, "Memory and CPU are linked."),
    q(A, "What is a Lambda cold start?", ["A crash on the first request after deploy", "Extra latency when a new execution environment initialises", "A timeout caused by a slow downstream service", "A retry after the function failed the first time"], 1, "Provisioned concurrency reduces it."),
    q(A, "What are Lambda layers for?", ["Connecting functions to private VPC subnets", "Sharing libraries and dependencies across functions", "Sending function logs to CloudWatch", "Scaling functions to more concurrent copies"], 1, "e.g. pandas layer."),
    q(A, "What is /tmp storage in Lambda?", ["Permanent storage that survives every invocation", "Ephemeral local disk (up to 10 GB) for the execution environment", "A mounted S3 bucket for reading large input files", "An EBS volume attached to the function's environment"], 1, "Don't rely on it persisting."),
    q(A, "What happens when an asynchronous Lambda invocation keeps failing?", ["It's lost silently after the first failure", "It's retried, then sent to a DLQ or failure destination", "It runs forever until the function finally succeeds", "The event is deleted from the source after one attempt"], 1, "Configure DLQs."),
    q(A, "What does reserved concurrency do?", ["Caches results for repeated invocations", "Caps (and guarantees) concurrent executions for a function", "Speeds up cold starts by keeping instances warm", "Adds extra memory to the function's environment"], 1, "Protects downstream systems."),

    q(B, "What is Amazon EC2?", ["Serverless functions that run on events", "Virtual servers you configure and manage", "Object storage for files of any size", "A message queue between services"], 1, "Full OS control."),
    q(B, "Who patches the operating system on EC2?", ["AWS", "You (the customer)", "Nobody", "AWS Support"], 1, "Shared responsibility."),
    q(B, "What are Spot Instances?", ["Reserved capacity bought for one or three years", "Spare capacity at a big discount that AWS can reclaim", "Dedicated hosts used for licensing requirements", "Free-tier instances for small test workloads"], 1, "Great for fault-tolerant batch."),
    q(B, "What are Reserved Instances / Savings Plans for?", ["Short tests that run for a few hours", "Discounts for committing to steady usage", "Spot pricing that changes every hour", "Free compute for the first year"], 1, "Predictable workloads."),
    q(B, "What is an AMI?", ["A virtual network for EC2 instances", "A machine image used to launch instances", "An SSH key pair used to log in", "An IAM role attached to instances"], 1, "OS plus software."),
    q(B, "What is an Auto Scaling group?", ["An IAM role that EC2 instances share", "A group that adds/removes instances by demand or schedule", "A VPC that spreads instances across availability zones", "A bucket that stores the images used for scaling"], 1, "Elastic capacity."),
    q(B, "What's the difference between EBS-backed stop and terminate?", ["None — both keep the instance and its volumes", "Stop keeps the EBS volume (pay for storage); terminate deletes the instance (and root volume by default)", "Terminate keeps the root volume and instance; stop deletes the instance but keeps the attached data", "Stop deletes the data on the EBS volume; terminate only removes the instance's network interface"], 1, "Know before clicking."),
    q(B, "What does instance store provide?", ["Persistent disks that survive stops", "Fast temporary disk lost when it stops", "Direct access to S3 buckets", "Backups of the root volume"], 1, "Use for scratch data."),
    q(B, "What is user data on EC2?", ["Billing data for the instance", "A script run at first boot to set it up", "A database attached to the instance", "Logs written by the instance at startup"], 1, "Bootstrap automation."),

    q(C, "What is Amazon ECS?", ["A managed relational database", "A container orchestration service for Docker", "A message queue for decoupling services", "A CDN for caching static content"], 1, "Tasks and services."),
    q(C, "What is AWS Fargate?", ["A VM type for running containers", "Serverless containers, with no EC2 to manage", "A database engine for container workloads", "A storage class for container images"], 1, "Works with ECS and EKS."),
    q(C, "What is an ECS task definition?", ["A schedule for when containers run", "A blueprint describing containers, CPU/memory, image and roles", "A cluster of EC2 instances for running containers", "A log of every container that has run"], 1, "Like a recipe."),
    q(C, "What's the difference between an ECS task and a service?", ["None — they're two names for the same thing", "A task is a running copy; a service keeps a desired number of tasks running", "A service is a VM that hosts tasks; a task is the container image", "A task is a cluster of containers; a service is one container"], 1, "Services for long-running apps."),
    q(C, "Why choose Fargate over ECS on EC2?", ["It's always cheaper than EC2 for every workload", "No servers to patch or scale; pay per task resources", "It gives more control over the underlying hosts", "It's the only option that supports GPUs"], 1, "Less ops overhead."),
    q(C, "Where are container images commonly stored on AWS?", ["S3 buckets only, as tar files", "Amazon ECR (Elastic Container Registry)", "AWS Glue Data Catalog repositories", "Amazon RDS as binary objects"], 1, "Private registry."),
    q(C, "What is a task role?", ["The execution role used to pull the image", "The IAM role the container's app uses to call AWS", "A network rule that controls traffic to the task", "A cluster-wide role shared by every task in it"], 1, "Execution role pulls images and writes logs."),
    q(C, "Which fits a containerised batch job that runs for 2 hours nightly?", ["A Lambda function on a nightly schedule", "An ECS/Fargate scheduled task (or AWS Batch)", "A CloudFront function on a schedule", "An S3 lifecycle rule that runs the job"], 1, "Beyond Lambda's 15-minute limit."),
    q(C, "What is Amazon EKS?", ["Serverless functions", "Managed Kubernetes", "A data warehouse", "A queue"], 1, "Alternative orchestrator."),

    q(D, "What is Amazon EMR?", ["A managed relational database for analytics", "A managed big data platform running Spark, Hadoop, Hive and similar frameworks", "A queue service that buffers events for big data processing jobs", "A storage class for large data sets kept in S3 for analytics"], 1, "Distributed processing."),
    q(D, "Which workload suits EMR?", ["A tiny cron script that runs once a day", "Large Spark transformations over S3 data", "A static website served to global users", "DNS resolution for a fleet of instances"], 1, "Big data processing."),
    q(D, "What's the role of the EMR primary (master) node?", ["Stores all of the cluster's data on its disks", "Coordinates the cluster and distributes work", "Runs only HDFS and no processing at all", "Nothing — it's a standby for core nodes"], 1, "Core/task nodes do the work."),
    q(D, "Why use Spot Instances for EMR task nodes?", ["AWS requires Spot for EMR task nodes", "Cut costs on capacity that can be lost safely", "Spot nodes have faster disks than on-demand ones", "Spot nodes are more secure than on-demand nodes"], 1, "Keep core nodes on-demand."),
    q(D, "What is EMR Serverless?", ["A VM type tuned for Spark workloads", "Run Spark/Hive jobs without managing clusters", "A queue that schedules Spark jobs", "A database for Spark job results"], 1, "Pay per job resources."),
    q(D, "Why store EMR data in S3 rather than cluster HDFS?", ["AWS requires EMR data to be kept in S3", "Data persists when the cluster is terminated and can be shared", "HDFS is always faster, but S3 is cheaper to read from", "It makes the cluster's compute cheaper per hour"], 1, "Transient clusters."),
    q(D, "What is a transient EMR cluster?", ["A cluster that stays on all the time", "A cluster created for one job, then terminated", "A test cluster used before production", "A free cluster provided for small jobs"], 1, "Saves cost."),
    q(D, "How does AWS Glue relate to EMR for ETL?", ["They're the same service with different names", "Glue is serverless Spark ETL with a catalog; EMR gives more cluster control", "Glue is a database service, while EMR is the ETL engine that loads it", "EMR is only serverless, while Glue requires clusters you manage"], 1, "Trade control for simplicity."),
    q(D, "What does Spark's lazy evaluation mean for EMR jobs?", ["Nothing — every line runs straight away", "Transformations build a plan; work happens only when an action runs", "Spark is slow, so it delays work until the cluster is idle", "Data is always cached in memory between each step"], 1, "Actions like write or count trigger jobs."),

    q(E, "Which service fits resizing images as they're uploaded?", ["EMR, running a cluster for every upload", "Lambda triggered by S3", "An EC2 cluster polling the bucket", "Redshift, using a scheduled query"], 1, "Short event-driven work."),
    q(E, "Which fits a 6-hour Spark job over 5 TB?", ["Lambda", "EMR (or Glue)", "API Gateway", "S3"], 1, "Distributed processing."),
    q(E, "Which fits legacy software that needs a specific OS configuration?", ["Lambda", "EC2", "Fargate always", "S3"], 1, "Full control."),
    q(E, "A Lambda processing big files times out at 15 minutes. Options?", ["Increase the timeout to one hour", "Split the work, use Step Functions, or move to Fargate/Glue/EMR", "Retry the function forever until it finishes in time", "Add more memory, which always fixes timeouts"], 1, "Respect service limits."),
    q(E, "A Lambda writing to a database opens thousands of connections under load. Fix?", ["Give the function more memory", "Use RDS Proxy and/or limit concurrency", "Disable retries on the function", "Move the database onto EC2"], 1, "Connection pooling."),
    q(E, "An EMR cluster is left running all weekend unused. Cost fix?", ["Ignore it — idle clusters are free", "Use transient clusters or auto-termination", "Add more nodes so jobs finish sooner", "Use Spot for the core nodes only"], 1, "Pay only while processing."),
    q(E, "Which service orchestrates multi-step workflows across Lambda, Glue and ECS?", ["Amazon S3 event notifications", "AWS Step Functions (or MWAA/Airflow)", "Amazon CloudFront functions", "AWS KMS key policies"], 1, "State machines."),
    q(E, "Why might S3-triggered Lambda process an object twice?", ["Never — S3 delivers each event exactly once", "Event delivery is at-least-once — make processing idempotent", "A bug in S3 that duplicates object notifications", "The function is subscribed to two separate buckets"], 1, "Design for duplicates."),
    q(E, "Which is the least operational overhead for running containers?", ["ECS on EC2", "Fargate", "Self-managed Kubernetes on EC2", "Bare metal"], 1, "Serverless containers."),
    q(E, "What should drive the choice between Lambda, Fargate, EC2 and EMR?", ["Brand preference and team familiarity", "Runtime, data size, control, cost and ops effort", "Alphabetical order of the service names", "The region the team happens to work in"], 1, "Fit the workload."),
    q(E, "Where should Lambda configuration like a target bucket name live?", ["Hard-coded in the function's source code", "Environment variables (secrets in Secrets Manager)", "Encoded in the function's name", "In resource tags only, read at runtime"], 1, "Configurable per stage."),
    q(E, "Why use Graviton (ARM) instances or Lambda architectures?", ["AWS requires them for all new workloads", "Often better price-performance where compatible", "They give each instance extra memory", "They include GPUs for every workload type"], 1, "Cost optimisation."),
    q(B, "What does an EC2 security group control?", ["Billing alerts for the instance", "Inbound/outbound traffic (stateful firewall)", "IAM permissions for the instance's role", "Disk size and type of the instance"], 1, "Allow rules only."),
  ],
};
