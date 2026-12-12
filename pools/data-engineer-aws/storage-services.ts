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
    q(A, "What is Amazon S3?", ["Block storage volumes attached to EC2 instances", "Object storage for files of any type via HTTP APIs", "A managed relational database for application data", "A shared network file system mounted over NFS"], 1, "Buckets and objects."),
    q(A, "What identifies an S3 object?", ["Its size and the date it was uploaded", "Bucket name plus key (the full 'path')", "Its owner's account id and region", "An auto-generated numeric object id"], 1, "s3://bucket/key."),
    q(A, "Are S3 'folders' real directories?", ["Yes — S3 stores real nested directories", "No — they're key prefixes shown as folders", "Only in us-east-1, for older buckets", "Only when versioning is turned on"], 1, "Flat namespace."),
    q(A, "What is S3's designed durability?", ["99.99% (four nines)", "99.999999999% (11 nines)", "99.9% (three nines)", "100%, guaranteed by SLA"], 1, "Data stored across multiple AZs (for most classes)."),
    q(A, "What is the maximum size of a single S3 object?", ["5 GB", "5 TB", "100 GB", "Unlimited"], 1, "Use multipart upload over 100 MB."),
    q(A, "Why use multipart upload for large files?", ["It's required by S3 for every file over 1 MB", "Parallel parts, retry failed parts; required over 5 GB", "It encrypts each part with a separate key", "It makes each stored object cheaper per GB"], 1, "Faster and more resilient."),
    q(A, "Does S3 provide strong read-after-write consistency?", ["No — reads may return stale data for minutes", "Yes — for PUTs and DELETEs, since 2020", "Only for small objects under 5 MB in size", "Only in some regions, such as us-east-1"], 1, "No more eventual consistency surprises."),
    q(A, "Must bucket names be globally unique?", ["No — names only need to be unique per account", "Yes, across all AWS accounts", "Only within each region", "Only within each AWS Organization"], 1, "DNS-compatible names."),
    q(A, "What does an S3 event notification do?", ["Deletes objects that match a configured rule", "Sends events (to Lambda, SQS, SNS or EventBridge) when objects change", "Encrypts new objects with a key chosen in the notification", "Lists every bucket in the account whenever an object changes"], 1, "Trigger pipelines."),
    q(A, "How are prefixes like raw/2026/12/07/ useful in a data lake?", ["S3 requires date prefixes for every object", "They organise data and let engines prune partitions", "They only make uploads faster by spreading load", "They encrypt each day's data with its own key"], 1, "Hive-style partitions."),

    q(B, "Which storage class suits frequently accessed data?", ["Glacier Deep Archive", "S3 Standard", "Glacier Flexible Retrieval", "One Zone-IA"], 1, "Default class."),
    q(B, "What is S3 Standard-IA for?", ["Hot data that's read many times a day", "Rarely read data that still needs fast access, for a fee", "Archive data that can wait hours before it's restored", "Temporary files that are deleted within a day"], 1, "Lower storage price."),
    q(B, "What does S3 Intelligent-Tiering do?", ["Encrypts objects with keys that rotate on a schedule", "Moves objects between access tiers automatically based on usage", "Deletes old data once it hasn't been read for a year", "Replicates objects to other regions based on demand"], 1, "Good for unknown patterns."),
    q(B, "What is S3 One Zone-IA's trade-off?", ["It's faster than Standard for every read", "Cheaper but stored in a single AZ, so less resilient", "It's more durable than Standard storage", "There's no retrieval fee, unlike Standard-IA"], 1, "For re-creatable data."),
    q(B, "Which class is cheapest for long-term archives rarely accessed?", ["Standard", "Glacier Deep Archive", "Standard-IA", "Intelligent-Tiering"], 1, "Retrieval takes hours."),
    q(B, "How long can retrieval from Glacier Deep Archive take?", ["Milliseconds", "Up to about 12–48 hours", "1 second", "5 minutes always"], 1, "Plan restores."),
    q(B, "What is Glacier Instant Retrieval for?", ["Hot data that's read every minute", "Archives needing occasional millisecond access", "Temporary data that's deleted within days", "Logs only, which are never read again"], 1, "Archive with fast access."),
    q(B, "What's a hidden cost of IA classes?", ["None — IA is always cheaper overall", "Retrieval fees and minimum storage duration/size charges", "Higher durability charges than Standard storage", "Free retrieval that hides a higher storage price"], 1, "Wrong class for hot data costs more."),
    q(B, "Raw files are read heavily for 30 days, then almost never. Best approach?", ["Keep everything in Standard forever", "Standard, then IA/Glacier via lifecycle rules", "Delete the raw files after one day", "Store everything in One Zone-IA only"], 1, "Tier by age."),

    q(C, "What does S3 versioning do?", ["Compresses older copies of each object", "Keeps versions, guarding against overwrites/deletes", "Encrypts each new version with a fresh key", "Replicates each version to another region"], 1, "Recover previous versions."),
    q(C, "What happens when you delete an object in a versioned bucket?", ["It's permanently gone, with no way back", "A delete marker is added; older versions remain", "All versions of the object are deleted", "An error — versioned objects can't be deleted"], 1, "Remove the marker to restore."),
    q(C, "What can a lifecycle rule do?", ["Change the permissions on objects as they age", "Transition objects to cheaper classes or expire them after a set time", "Encrypt objects with a new key after a set number of days", "Rename keys so older objects move into an archive prefix"], 1, "Automate tiering and cleanup."),
    q(C, "Why add a lifecycle rule to expire noncurrent versions?", ["It's required whenever versioning is on", "Old versions otherwise accumulate and keep costing money", "It speeds up reads of the current version", "It closes a security hole in versioned buckets"], 1, "Versioning costs storage."),
    q(C, "What does a lifecycle rule for incomplete multipart uploads do?", ["Speeds up multipart uploads that are in progress", "Cleans up abandoned upload parts that still incur charges", "Encrypts the parts of uploads before they complete", "Nothing — incomplete uploads are free and removed automatically"], 1, "Common hidden cost."),
    q(C, "What does S3 Object Lock provide?", ["Encryption with keys that can't be exported", "WORM: no deletes or overwrites for a retention period", "Faster reads by locking objects into the cache", "Replication of locked objects to another region"], 1, "Compliance and ransomware protection."),
    q(C, "What does Cross-Region Replication (CRR) need enabled on both buckets?", ["Encryption", "Versioning", "Public access", "Lifecycle rules"], 1, "Prerequisite."),
    q(C, "Can lifecycle rules be scoped to a prefix or tag?", ["No", "Yes", "Only tags", "Only whole buckets"], 1, "e.g. only tmp/."),
    q(C, "Why use replication for a data lake?", ["It always makes reads faster in the home region", "Disaster recovery, compliance or lower latency elsewhere", "It's cheaper than keeping a single copy", "AWS requires replication for data lake buckets"], 1, "Copies new objects automatically."),

    q(D, "What is Amazon EBS?", ["Object storage for files accessed over HTTP", "Block storage volumes attached to EC2 instances", "A file share that many instances mount at once", "A managed database for EC2 applications"], 1, "Like a virtual disk."),
    q(D, "Can a standard EBS volume attach to instances in a different AZ?", ["Yes — volumes can attach anywhere in a region", "No — EBS volumes live in one AZ", "Only when the volume has snapshots", "Always, as long as the instance is stopped"], 1, "Copy via snapshots."),
    q(D, "What is an EBS snapshot?", ["A live copy of the volume kept in sync", "A point-in-time backup of a volume stored in S3", "A file share created from the volume", "An AMI, and nothing more than that"], 1, "Incremental."),
    q(D, "What is Amazon EFS?", ["Block storage that attaches to one instance", "A managed NFS file system shared by many instances", "Object storage for files accessed over HTTP APIs", "A database for storing file metadata"], 1, "Shared file storage."),
    q(D, "Which storage lets several EC2 instances share the same files with a file system interface?", ["EBS gp3", "EFS", "Instance store", "Glacier"], 1, "Multi-attach file system."),
    q(D, "Which is cheapest per GB for large volumes of data-lake files?", ["EBS", "S3", "EFS", "Instance store"], 1, "S3 is the lake's foundation."),
    q(D, "What's gp3 vs io2 in EBS?", ["The same volume type under two names", "gp3 is general purpose; io2 is provisioned IOPS for demanding databases", "io2 is the cheaper option; gp3 is for high-performance workloads", "gp3 is an archive tier; io2 is the general-purpose default"], 1, "Performance tiers."),
    q(D, "What is Amazon FSx?", ["A message queue for file change events", "Managed Windows File Server, Lustre and ONTAP systems", "Object storage for large media libraries", "A CDN for distributing files around the world"], 1, "FSx for Lustre suits HPC."),

    q(E, "Why is S3 + Parquet a common data lake foundation?", ["Tradition, since early Hadoop clusters used it", "Cheap durable storage plus columnar files Athena, Glue and EMR read", "AWS requires Parquet on S3 for every analytics service", "It's the only storage that supports encryption at rest"], 1, "Decoupled storage and compute."),
    q(E, "What does Amazon Athena do?", ["Stores data in its own managed tables", "Runs serverless SQL queries directly on data in S3", "Encrypts data in S3 before it's queried", "Replicates data between S3 and Redshift"], 1, "Pay per data scanned."),
    q(E, "How do you reduce Athena cost and time?", ["Store the data as uncompressed CSV", "Parquet, compression and partitions to scan less", "Add more columns so each query scans fewer rows", "Use bigger files only, with no other change"], 1, "Scan less."),
    q(E, "What is the AWS Glue Data Catalog?", ["A file system that stores the data files", "A metadata store of table schemas and locations", "A queue of Glue jobs waiting to run", "Storage for Glue job scripts and logs"], 1, "Central catalog."),
    q(E, "Millions of tiny files in S3 slow down queries. Fix?", ["Write even more, smaller files in parallel", "Compact them into larger files (e.g. 128 MB–1 GB)", "Convert the files to CSV for faster listing", "Move the files to Glacier to cut listing time"], 1, "Small files problem."),
    q(E, "A bucket is accidentally made public. What prevents this account-wide?", ["Bucket versioning on every bucket", "S3 Block Public Access settings", "Lifecycle rules on every bucket", "Cross-region replication rules"], 1, "Guardrail."),
    q(E, "Analysts query Glacier Deep Archive objects directly and get errors. Why?", ["Their permissions don't include Glacier", "Archived objects must be restored before they can be read", "The objects are stored in another region", "The objects are encrypted with a different key"], 1, "Restore first."),
    q(E, "What's a risk of keeping an EBS volume after terminating its instance?", ["None — volumes are deleted with the instance", "Unattached volumes keep costing money", "The data on the volume is lost immediately", "It's always a security breach to keep them"], 1, "Clean up orphans."),
    q(E, "Why use S3 gateway VPC endpoints for pipelines in private subnets?", ["AWS requires endpoints for private subnets", "Private S3 access without NAT or internet, often cutting cost", "They encrypt data on its way to S3", "They only make uploads faster, with no cost change"], 1, "Free gateway endpoints."),
    q(E, "What does S3 Inventory or Storage Lens help with?", ["Encrypting objects across many buckets", "Reporting on objects, classes and usage to cut cost", "Uploading large numbers of objects in parallel", "Running SQL queries over the objects in a bucket"], 1, "Visibility."),
    q(E, "Why separate raw, processed and curated data by prefix or bucket?", ["It's only a naming style for buckets", "Clear zones for permissions, lifecycle and quality", "AWS requires three zones in every data lake", "It makes queries on each zone run faster"], 1, "Lake zones."),
    q(E, "Overwriting the same S3 key concurrently from two jobs gives what result?", ["The two writes are merged into one object", "Last writer wins — no locking", "An error is returned to the second writer", "Both objects are kept under the same key"], 1, "Coordinate writes or use table formats."),
    q(A, "What does a presigned URL provide?", ["Permanent public access to the object", "Time-limited access to an object without AWS credentials", "Encryption of the object with a temporary key", "Replication of the object to another bucket"], 1, "Share safely."),
    q(D, "Does EFS scale storage automatically?", ["No — the size is fixed when it's created", "Yes — it grows and shrinks as files are added", "Only when a snapshot has been taken", "Only when it's used in a single AZ"], 1, "Elastic file system."),
  ],
};
