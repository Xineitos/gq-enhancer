import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Users, Groups, Roles and Policies";
const B = "Policy Structure and Evaluation";
const C = "Least Privilege";
const D = "Encryption at Rest and in Transit";
const E = "Securing Pipelines and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer-aws",
  topicSlug: "iam-and-security",
  idPrefix: "dea.iam",
  questions: [
    q(A, "What is AWS IAM?", ["A database", "Identity and Access Management — controls who can do what in AWS", "A VPN", "A storage class"], 1, "Authentication and authorisation."),
    q(A, "What is an IAM user?", ["A role", "An identity with long-term credentials for a person or app", "A group", "A policy"], 1, "Prefer roles or SSO for people."),
    q(A, "What is an IAM group?", ["An identity that can sign in", "A collection of users that share attached policies", "A role", "A bucket"], 1, "Groups can't be assumed."),
    q(A, "What is an IAM role?", ["A user with a password", "An identity with permissions that trusted entities assume to get temporary credentials", "A group", "A key"], 1, "No long-term credentials."),
    q(A, "How should a Lambda function get permission to read S3?", ["Embed access keys", "An execution role with an S3 read policy", "Use the root account", "Make the bucket public"], 1, "Roles for services."),
    q(A, "What is a trust policy on a role?", ["Permissions to resources", "Who (which principal) is allowed to assume the role", "A bucket policy", "An encryption key"], 1, "Paired with permission policies."),
    q(A, "Why avoid using the root account for daily work?", ["It's slow", "It has unrestricted access and can't be limited by IAM policies", "It's deprecated", "It costs more"], 1, "Lock it down with MFA."),
    q(A, "What does STS AssumeRole return?", ["A password", "Temporary security credentials", "A policy", "A user"], 1, "Expire automatically."),
    q(A, "What's the difference between AWS managed and customer managed policies?", ["None", "AWS maintains managed policies; you write and maintain customer managed ones", "Customer ones are free", "AWS ones can't be attached"], 1, "Customer managed allow least privilege."),
    q(A, "What is IAM Identity Center (SSO) used for?", ["Storage", "Central sign-in for people across AWS accounts with temporary credentials", "Logging", "Encryption"], 1, "Preferred over IAM users for humans."),

    q(B, "What are the main elements of a policy statement?", ["Name and size", "Effect, Action, Resource (and optional Condition, Principal)", "User and password", "Region and zone"], 1, "JSON statements."),
    q(B, "What does \"Effect\": \"Allow\" with \"Action\": \"s3:GetObject\" permit?", ["Deleting objects", "Reading objects", "Listing buckets", "Everything"], 1, "Specific action."),
    q(B, "Without any matching Allow, what's the default decision?", ["Allow", "Implicit deny", "Ask the user", "Allow read only"], 1, "Deny by default."),
    q(B, "An explicit Deny and an Allow both match. What wins?", ["Allow", "Explicit Deny", "The newer policy", "The user chooses"], 1, "Deny always wins."),
    q(B, "What does a Condition element do?", ["Names the policy", "Restricts when the statement applies, e.g. by IP, MFA or tag", "Adds users", "Encrypts"], 1, "Context-aware rules."),
    q(B, "What does \"Resource\": \"arn:aws:s3:::raw-data/*\" cover?", ["The bucket itself", "All objects in the raw-data bucket", "All buckets", "Nothing"], 1, "The bucket ARN without /* is separate."),
    q(B, "Why does s3:ListBucket need the bucket ARN, not bucket/*?", ["It doesn't", "Listing is an action on the bucket resource itself", "Typo", "Legacy"], 1, "GetObject uses object ARNs."),
    q(B, "What is a resource-based policy?", ["A user policy", "A policy attached to a resource (e.g. S3 bucket policy) that names principals", "A trust policy only", "An SCP"], 1, "Can grant cross-account access."),
    q(B, "What do Service Control Policies (SCPs) do?", ["Grant permissions", "Set maximum permissions for accounts in an AWS Organization", "Encrypt data", "Log calls"], 1, "Guardrails, never grants."),
    q(B, "Which tool lets you test whether a policy allows an action?", ["CloudFront", "IAM Policy Simulator", "Athena", "Glue"], 1, "Debug permissions."),

    q(C, "What is least privilege?", ["Admin for all", "Granting only the permissions needed for the task", "No permissions", "Shared accounts"], 1, "Limits blast radius."),
    q(C, "Which policy is closest to least privilege for a job that reads one bucket?", ["AdministratorAccess", "s3:GetObject and s3:ListBucket on that bucket only", "AmazonS3FullAccess", "s3:* on *"], 1, "Specific actions and resources."),
    q(C, "What does IAM Access Analyzer help with?", ["Billing", "Finding resources shared externally and generating least-privilege policies from activity", "Encryption", "Backups"], 1, "Right-size permissions."),
    q(C, "Why separate roles per pipeline rather than one shared role?", ["Cost", "Each pipeline gets only what it needs, and actions are attributable", "Required", "Speed"], 1, "Isolation."),
    q(C, "What does a permissions boundary do?", ["Grants permissions", "Sets the maximum permissions an identity-based policy can give a user or role", "Encrypts", "Logs"], 1, "Delegation guardrail."),
    q(C, "Why use \"Action\": \"s3:*\" sparingly?", ["It's invalid", "It includes deletes and policy changes the job doesn't need", "It's slow", "It's required"], 1, "Wildcards over-grant."),
    q(C, "How can you restrict a role to a specific source VPC endpoint for S3?", ["You can't", "Use a condition like aws:SourceVpce in the bucket policy", "Use tags only", "Use KMS"], 1, "Network-aware access."),
    q(C, "What does attribute-based access control (ABAC) use?", ["IP addresses", "Tags on principals and resources to decide access", "Passwords", "Regions"], 1, "Scales with tagging."),

    q(D, "What does encryption at rest protect against?", ["Network sniffing", "Someone reading stored data from disks or backups", "SQL injection", "DDoS"], 1, "Data on storage."),
    q(D, "What does encryption in transit protect against?", ["Disk theft", "Eavesdropping on data moving over the network (TLS)", "Deletes", "Bad SQL"], 1, "HTTPS/TLS."),
    q(D, "What is AWS KMS?", ["A database", "Key Management Service — create and control encryption keys", "A firewall", "A queue"], 1, "Integrated with many services."),
    q(D, "What's the difference between SSE-S3 and SSE-KMS?", ["None", "SSE-S3 uses S3-managed keys; SSE-KMS uses KMS keys with access control and audit logs", "SSE-KMS is unencrypted", "SSE-S3 needs your own HSM"], 1, "KMS gives more control."),
    q(D, "How do you force HTTPS for S3 access?", ["You can't", "A bucket policy denying requests where aws:SecureTransport is false", "Use SSE-S3", "Use lifecycle rules"], 1, "Common guardrail."),
    q(D, "With SSE-KMS, what extra permission does a reader need besides s3:GetObject?", ["None", "kms:Decrypt on the key", "s3:PutObject", "iam:PassRole"], 1, "Classic access-denied cause."),
    q(D, "Where should database passwords for a Glue job be stored?", ["In the script", "AWS Secrets Manager (or Parameter Store SecureString)", "In S3 as text", "In tags"], 1, "Rotate and audit."),
    q(D, "What does envelope encryption mean?", ["Double passwords", "Data is encrypted with a data key, which is itself encrypted with a KMS key", "Encrypting emails", "No encryption"], 1, "How KMS scales."),
    q(D, "What does Secrets Manager add over Parameter Store?", ["Nothing", "Built-in automatic secret rotation", "Free storage", "Public access"], 1, "Rotation for RDS etc."),

    q(E, "Access keys were found in a public Git repo. First action?", ["Delete the repo only", "Deactivate/rotate the keys immediately, then investigate usage in CloudTrail", "Nothing", "Change the region"], 1, "Assume compromise."),
    q(E, "Which service records AWS API calls for auditing?", ["CloudWatch metrics", "AWS CloudTrail", "S3 inventory", "Glue"], 1, "Who did what, when."),
    q(E, "A job fails with AccessDenied reading an S3 object encrypted with SSE-KMS. The role has s3:GetObject. Likely cause?", ["Wrong region only", "Missing kms:Decrypt on the key (or key policy)", "Bucket is public", "Lifecycle rule"], 1, "Check KMS permissions."),
    q(E, "Why enable MFA for console users?", ["Speed", "Stolen passwords alone aren't enough to sign in", "Required for API", "Cost"], 1, "Strong authentication."),
    q(E, "What does S3 Block Public Access do?", ["Encrypts", "Prevents buckets and objects from being made public by ACLs or policies", "Deletes data", "Logs access"], 1, "Turn it on account-wide."),
    q(E, "An EC2 instance needs S3 access. Best approach?", ["Copy keys onto the instance", "Attach an instance profile (IAM role)", "Open the bucket", "Use the root account"], 1, "Temporary credentials via metadata."),
    q(E, "What is iam:PassRole and why is it sensitive?", ["A login", "Permission to hand a role to a service — can let someone escalate privileges", "A password reset", "A KMS action"], 1, "Restrict which roles can be passed."),
    q(E, "Why use separate AWS accounts for dev and prod?", ["Billing only", "Strong isolation of resources and permissions", "Required", "Speed"], 1, "Account as a security boundary."),
    q(E, "Is a bucket policy with \"Principal\": \"*\" and Allow GetObject safe?", ["Yes", "No — it makes objects publicly readable", "Only with KMS", "Only in dev"], 1, "Unless public access is intended."),
    q(E, "What does GuardDuty provide?", ["Encryption", "Threat detection from logs like CloudTrail, VPC flow logs and DNS", "Backups", "Billing"], 1, "Alerts on suspicious activity."),
    q(E, "A data scientist needs read access to curated data only. What's best?", ["Admin role", "A role/policy scoped to the curated prefix (or Lake Formation permissions)", "Full S3 access", "The pipeline's role"], 1, "Scope by prefix or table."),
    q(E, "What does AWS Lake Formation add for data lakes?", ["Compute", "Fine-grained table, column and row permissions on catalogued data", "Storage classes", "CDN"], 1, "Centralised data permissions."),
    q(A, "What is an ARN?", ["A password", "An Amazon Resource Name that uniquely identifies a resource", "A region", "A role type"], 1, "e.g. arn:aws:s3:::bucket."),
  ],
};
