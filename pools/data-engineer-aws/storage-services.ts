import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Amazon S3";
const B = "Storage Classes";
const C = "Lifecycle Policies and Versioning";
const D = "EBS and EFS";
const E = "Access Patterns and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "storage-services",
  idPrefix: "dea.stor",
  questions: [
    q(A, "What is Amazon S3?", ["Block storage", "Object storage for files of any type, accessed over HTTP APIs", "A database", "A file system mount"], 1, "Buckets and objects."),
    q(A, "What identifies an S3 object?", ["Its size", "Bucket name plus key (the full 'path')", "Its date", "Its owner"], 1, "s3://bucket/key."),
    q(A, "Are S3 'folders' real directories?", ["Yes", "No — they're key prefixes shown as folders in the console", "Only in us-east-1", "Only with versioning"], 1, "Flat namespace."),
    q(A, "What is S3's designed durability?", ["99%", "99.999999999% (11 nines)", "99.9%", "100%"], 1, "Data stored across multiple AZs (for most classes)."),
    q(A, "What is the maximum size of a single S3 object?", ["5 GB", "5 TB", "100 GB", "Unlimited"], 1, "Use multipart upload over 100 MB."),
    q(A, "Why use multipart upload for large files?", ["Required for all files", "Parallel parts, retry only failed parts, needed above 5 GB", "Encryption", "Cheaper storage"], 1, "Faster and more resilient."),
    q(A, "Does S3 provide strong read-after-write consistency?", ["No", "Yes — for PUTs and DELETEs, since 2020", "Only for small objects", "Only in some regions"], 1, "No more eventual consistency surprises."),
    q(A, "Must bucket names be globally unique?", ["No", "Yes, across all AWS accounts", "Only per region", "Only per account"], 1, "DNS-compatible names."),
    q(A, "What does an S3 event notification do?", ["Deletes objects", "Sends events (to Lambda, SQS, SNS or EventBridge) when objects are created or deleted", "Encrypts", "Lists buckets"], 1, "Trigger pipelines."),
    q(A, "How are prefixes like raw/2026/12/07/ useful in a data lake?", ["Required", "They organise data and allow partition pruning by query engines", "Faster uploads only", "Encryption"], 1, "Hive-style partitions."),

    q(B, "Which storage class suits frequently accessed data?", ["Glacier Deep Archive", "S3 Standard", "Glacier Flexible Retrieval", "One Zone-IA"], 1, "Default class."),
    q(B, "What is S3 Standard-IA for?", ["Hot data", "Infrequently accessed data that still needs fast retrieval, with a per-GB retrieval fee", "Archive only", "Temporary files"], 1, "Lower storage price."),
    q(B, "What does S3 Intelligent-Tiering do?", ["Encrypts", "Moves objects between access tiers automatically based on usage", "Deletes old data", "Replicates"], 1, "Good for unknown patterns."),
    q(B, "What is S3 One Zone-IA's trade-off?", ["Faster", "Cheaper but stored in a single AZ, so less resilient", "More durable", "No retrieval fee"], 1, "For re-creatable data."),
    q(B, "Which class is cheapest for long-term archives rarely accessed?", ["Standard", "Glacier Deep Archive", "Standard-IA", "Intelligent-Tiering"], 1, "Retrieval takes hours."),
    q(B, "How long can retrieval from Glacier Deep Archive take?", ["Milliseconds", "Up to about 12–48 hours", "1 second", "5 minutes always"], 1, "Plan restores."),
    q(B, "What is Glacier Instant Retrieval for?", ["Hot data", "Archive data that needs millisecond access occasionally", "Temporary data", "Logs only"], 1, "Archive with fast access."),
    q(B, "What's a hidden cost of IA classes?", ["None", "Retrieval fees and minimum storage duration/size charges", "Higher durability", "Free retrieval"], 1, "Wrong class for hot data costs more."),
    q(B, "Raw files are read heavily for 30 days, then almost never. Best approach?", ["Keep Standard forever", "Standard first, then transition to IA/Glacier via lifecycle rules", "Delete after 1 day", "One Zone only"], 1, "Tier by age."),

    q(C, "What does S3 versioning do?", ["Compresses", "Keeps multiple versions of an object, protecting against overwrites and deletes", "Encrypts", "Replicates"], 1, "Recover previous versions."),
    q(C, "What happens when you delete an object in a versioned bucket?", ["It's gone", "A delete marker is added; older versions remain", "All versions deleted", "Error"], 1, "Remove the marker to restore."),
    q(C, "What can a lifecycle rule do?", ["Change permissions", "Transition objects to cheaper classes or expire them after a set time", "Encrypt", "Rename keys"], 1, "Automate tiering and cleanup."),
    q(C, "Why add a lifecycle rule to expire noncurrent versions?", ["Required", "Old versions otherwise accumulate and keep costing money", "Speed", "Security"], 1, "Versioning costs storage."),
    q(C, "What does a lifecycle rule for incomplete multipart uploads do?", ["Speeds uploads", "Cleans up abandoned upload parts that still incur charges", "Encrypts parts", "Nothing"], 1, "Common hidden cost."),
    q(C, "What does S3 Object Lock provide?", ["Encryption", "WORM protection — objects can't be deleted or overwritten for a retention period", "Faster reads", "Replication"], 1, "Compliance and ransomware protection."),
    q(C, "What does Cross-Region Replication (CRR) need enabled on both buckets?", ["Encryption", "Versioning", "Public access", "Lifecycle rules"], 1, "Prerequisite."),
    q(C, "Can lifecycle rules be scoped to a prefix or tag?", ["No", "Yes", "Only tags", "Only whole buckets"], 1, "e.g. only tmp/."),
    q(C, "Why use replication for a data lake?", ["Speed always", "Disaster recovery, compliance or lower latency in another region", "Cheaper", "Required"], 1, "Copies new objects automatically."),

    q(D, "What is Amazon EBS?", ["Object storage", "Block storage volumes attached to EC2 instances", "A file share", "A database"], 1, "Like a virtual disk."),
    q(D, "Can a standard EBS volume attach to instances in a different AZ?", ["Yes", "No — EBS volumes live in one AZ", "Only with snapshots", "Always"], 1, "Copy via snapshots."),
    q(D, "What is an EBS snapshot?", ["A live copy", "A point-in-time backup of a volume stored in S3", "A file share", "An AMI only"], 1, "Incremental."),
    q(D, "What is Amazon EFS?", ["Block storage", "A managed NFS file system that many instances can mount at once", "Object storage", "A database"], 1, "Shared file storage."),
    q(D, "Which storage lets several EC2 instances share the same files with a file system interface?", ["EBS gp3", "EFS", "Instance store", "Glacier"], 1, "Multi-attach file system."),
    q(D, "Which is cheapest per GB for large volumes of data-lake files?", ["EBS", "S3", "EFS", "Instance store"], 1, "S3 is the lake's foundation."),
    q(D, "What's gp3 vs io2 in EBS?", ["Same", "gp3 is general purpose; io2 is provisioned IOPS for demanding databases", "io2 is cheaper", "gp3 is archive"], 1, "Performance tiers."),
    q(D, "What is Amazon FSx?", ["A queue", "Managed file systems such as Windows File Server, Lustre and NetApp ONTAP", "Object storage", "A CDN"], 1, "FSx for Lustre suits HPC."),

    q(E, "Why is S3 + Parquet a common data lake foundation?", ["Tradition", "Cheap durable storage plus efficient columnar files that Athena, Glue and EMR read", "Required", "Encryption"], 1, "Decoupled storage and compute."),
    q(E, "What does Amazon Athena do?", ["Stores data", "Runs serverless SQL queries directly on data in S3", "Encrypts data", "Replicates"], 1, "Pay per data scanned."),
    q(E, "How do you reduce Athena cost and time?", ["Use CSV", "Use Parquet, compression and partitioning so less data is scanned", "More columns", "Bigger files only"], 1, "Scan less."),
    q(E, "What is the AWS Glue Data Catalog?", ["A file system", "A metadata store of table schemas and locations used by Athena, EMR and Glue", "A queue", "Storage"], 1, "Central catalog."),
    q(E, "Millions of tiny files in S3 slow down queries. Fix?", ["More files", "Compact them into larger files (e.g. 128 MB–1 GB)", "Use CSV", "Use Glacier"], 1, "Small files problem."),
    q(E, "A bucket is accidentally made public. What prevents this account-wide?", ["Versioning", "S3 Block Public Access settings", "Lifecycle rules", "Replication"], 1, "Guardrail."),
    q(E, "Analysts query Glacier Deep Archive objects directly and get errors. Why?", ["Permissions", "Archived objects must be restored before they can be read", "Region", "Encryption"], 1, "Restore first."),
    q(E, "What's a risk of keeping an EBS volume after terminating its instance?", ["None", "Unattached volumes keep costing money", "Data loss", "Security breach always"], 1, "Clean up orphans."),
    q(E, "Why use S3 gateway VPC endpoints for pipelines in private subnets?", ["Required", "Private access to S3 without NAT gateways or internet, often reducing cost", "Encryption", "Faster uploads only"], 1, "Free gateway endpoints."),
    q(E, "What does S3 Inventory or Storage Lens help with?", ["Encryption", "Reporting on objects, storage classes and usage to optimise cost", "Uploads", "Queries"], 1, "Visibility."),
    q(E, "Why separate raw, processed and curated data by prefix or bucket?", ["Style", "Clear zones for permissions, lifecycle rules and data quality", "Required", "Speed"], 1, "Lake zones."),
    q(E, "Overwriting the same S3 key concurrently from two jobs gives what result?", ["Merged data", "Last writer wins — no locking", "Error", "Both kept"], 1, "Coordinate writes or use table formats."),
    q(A, "What does a presigned URL provide?", ["Public access forever", "Time-limited access to a specific object without AWS credentials", "Encryption", "Replication"], 1, "Share safely."),
    q(D, "Does EFS scale storage automatically?", ["No, fixed size", "Yes — it grows and shrinks as files are added and removed", "Only with snapshots", "Only in one AZ"], 1, "Elastic file system."),
  ],
};
