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
    q(A, "What is AWS IAM?", ["A managed database that stores user accounts", "Identity and Access Management: who can do what in AWS", "A VPN service connecting offices to AWS accounts", "A storage class for keeping credentials securely"], 1, "Authentication and authorisation."),
    q(A, "What is an IAM user?", ["A role that applications assume for short sessions", "An identity with long-term credentials for a person or app", "A group of people who share the same permissions", "A policy document that grants access to resources"], 1, "Prefer roles or SSO for people."),
    q(A, "What is an IAM group?", ["An identity that can sign in to the console", "A collection of users that share attached policies", "A role that several services can assume", "A bucket that stores user credentials"], 1, "Groups can't be assumed."),
    q(A, "What is an IAM role?", ["A user with a password that never expires", "An identity trusted entities assume for temporary credentials", "A group that applications join to get permissions", "A key pair used to sign API requests"], 1, "No long-term credentials."),
    q(A, "How should a Lambda function get permission to read S3?", ["Embed access keys in the function code", "An execution role with an S3 read policy", "Run it under the root account's keys", "Make the bucket public for reads"], 1, "Roles for services."),
    q(A, "What is a trust policy on a role?", ["The permissions the role grants on resources", "Who (which principal) is allowed to assume the role", "A bucket policy attached to the role's data", "An encryption key that protects the role"], 1, "Paired with permission policies."),
    q(A, "Why avoid using the root account for daily work?", ["It's slower than signing in as an IAM user", "It has unrestricted access and can't be limited by IAM", "It's deprecated and will be removed soon", "It costs more per API call than other users"], 1, "Lock it down with MFA."),
    q(A, "What does STS AssumeRole return?", ["A password for the role's console sign-in", "Temporary security credentials", "A copy of the role's policy document", "A new IAM user for the session"], 1, "Expire automatically."),
    q(A, "What's the difference between AWS managed and customer managed policies?", ["None — they're two names for one policy type", "AWS maintains managed policies; you write and maintain customer managed ones", "Customer managed policies are free; AWS managed ones are billed per use", "AWS managed policies can't be attached to roles, only to users and groups"], 1, "Customer managed allow least privilege."),
    q(A, "What is IAM Identity Center (SSO) used for?", ["Storing files shared between AWS accounts", "Central sign-in across accounts with temporary credentials", "Logging every API call made in an account", "Encrypting data with keys shared across accounts"], 1, "Preferred over IAM users for humans."),

    q(B, "What are the main elements of a policy statement?", ["Name, size and the creation date", "Effect, Action, Resource (plus Condition, Principal)", "User name, password and access key", "Region, availability zone and account id"], 1, "JSON statements."),
    q(B, "What does \"Effect\": \"Allow\" with \"Action\": \"s3:GetObject\" permit?", ["Deleting objects", "Reading objects", "Listing buckets", "Everything"], 1, "Specific action."),
    q(B, "Without any matching Allow, what's the default decision?", ["Allow", "Implicit deny", "Ask the user", "Allow read only"], 1, "Deny by default."),
    q(B, "An explicit Deny and an Allow both match. What wins?", ["Allow", "Explicit Deny", "The newer policy", "The user chooses"], 1, "Deny always wins."),
    q(B, "What does a Condition element do?", ["Gives the policy statement a readable name", "Restricts when the statement applies, e.g. by IP, MFA or tag", "Adds users to the policy when they match a rule", "Encrypts requests that the statement allows"], 1, "Context-aware rules."),
    q(B, "What does \"Resource\": \"arn:aws:s3:::raw-data/*\" cover?", ["The bucket itself, but not its objects", "All objects in the raw-data bucket", "Every bucket in the account", "Nothing until a prefix is added"], 1, "The bucket ARN without /* is separate."),
    q(B, "Why does s3:ListBucket need the bucket ARN, not bucket/*?", ["It doesn't — bucket/* works for listing too", "Listing is an action on the bucket resource itself", "It's a typo in the docs that AWS kept for compatibility", "It's a legacy rule that only applies to old buckets"], 1, "GetObject uses object ARNs."),
    q(B, "What is a resource-based policy?", ["A policy attached to a user that names resources", "A policy on a resource (e.g. bucket policy) naming principals", "A trust policy on a role, and nothing else", "A Service Control Policy applied to an account"], 1, "Can grant cross-account access."),
    q(B, "What do Service Control Policies (SCPs) do?", ["Grant permissions to every account in the Organization", "Set maximum permissions for accounts in an AWS Organization", "Encrypt data stored in member accounts", "Log API calls made by member accounts"], 1, "Guardrails, never grants."),
    q(B, "Which tool lets you test whether a policy allows an action?", ["CloudFront's test tools", "IAM Policy Simulator", "Athena query editor", "Glue job debugger"], 1, "Debug permissions."),

    q(C, "What is least privilege?", ["Admin access for everyone, so work isn't blocked", "Granting only the permissions needed for the task", "No permissions until someone asks for them", "Shared accounts so access is easier to audit"], 1, "Limits blast radius."),
    q(C, "Which policy is closest to least privilege for a job that reads one bucket?", ["AdministratorAccess on the whole account", "s3:GetObject + s3:ListBucket on that bucket", "The AmazonS3FullAccess managed policy", "s3:* allowed on every resource (*)"], 1, "Specific actions and resources."),
    q(C, "What does IAM Access Analyzer help with?", ["Tracking billing for resources shared with others", "Finding external sharing and suggesting least-privilege policies", "Encrypting resources that are shared with other accounts", "Backing up resources before they're shared externally"], 1, "Right-size permissions."),
    q(C, "Why separate roles per pipeline rather than one shared role?", ["It's cheaper to run several smaller roles", "Each gets only what it needs, and actions are traceable", "AWS requires one role per pipeline in every account", "Separate roles make each pipeline run faster"], 1, "Isolation."),
    q(C, "What does a permissions boundary do?", ["Grants extra permissions beyond the identity's policies", "Sets the maximum permissions an identity policy can give a user or role", "Encrypts any data the user or role reads or writes", "Logs every action the user or role takes in the account"], 1, "Delegation guardrail."),
    q(C, "Why use \"Action\": \"s3:*\" sparingly?", ["It's invalid syntax in IAM policies", "It allows deletes and policy changes the job doesn't need", "It slows down every S3 request the job makes", "It's required for writing to S3 buckets"], 1, "Wildcards over-grant."),
    q(C, "How can you restrict a role to a specific source VPC endpoint for S3?", ["You can't — roles can't be limited by network", "Use a condition like aws:SourceVpce in the bucket policy", "Use tags on the role only, matched against bucket tags", "Use a KMS key policy that names the VPC endpoint"], 1, "Network-aware access."),
    q(C, "What does attribute-based access control (ABAC) use?", ["IP addresses of the calling principals", "Tags on principals and resources to decide access", "Passwords combined with MFA tokens", "Regions where the resources live"], 1, "Scales with tagging."),

    q(D, "What does encryption at rest protect against?", ["Network sniffing of data in transit", "Someone reading stored data from disks/backups", "SQL injection against the application", "DDoS attacks against public endpoints"], 1, "Data on storage."),
    q(D, "What does encryption in transit protect against?", ["Theft of physical disks from a datacentre", "Eavesdropping on data moving over the network (TLS)", "Accidental deletes of stored objects", "Bad SQL that returns the wrong data"], 1, "HTTPS/TLS."),
    q(D, "What is AWS KMS?", ["A managed database for storing secrets", "Key Management Service for encryption keys", "A firewall that controls access to keys", "A queue that delivers keys to applications"], 1, "Integrated with many services."),
    q(D, "What's the difference between SSE-S3 and SSE-KMS?", ["None — they're identical apart from the name", "SSE-S3 uses S3-managed keys; SSE-KMS uses KMS keys with access control and audit", "SSE-KMS leaves data unencrypted and only signs it; SSE-S3 encrypts the data", "SSE-S3 needs your own HSM; SSE-KMS uses keys that AWS manages fully for you"], 1, "KMS gives more control."),
    q(D, "How do you force HTTPS for S3 access?", ["You can't — S3 always accepts HTTP", "A bucket policy denying aws:SecureTransport = false", "Enable SSE-S3, which forces HTTPS for every request", "Add a lifecycle rule that rejects HTTP requests"], 1, "Common guardrail."),
    q(D, "With SSE-KMS, what extra permission does a reader need besides s3:GetObject?", ["None — s3:GetObject covers decryption too", "kms:Decrypt on the key", "s3:PutObject on the bucket", "iam:PassRole for the job role"], 1, "Classic access-denied cause."),
    q(D, "Where should database passwords for a Glue job be stored?", ["Hard-coded in the job's script", "Secrets Manager (or a SecureString parameter)", "In an S3 object stored as plain text", "In the job's resource tags"], 1, "Rotate and audit."),
    q(D, "What does envelope encryption mean?", ["Two passwords needed to open the data", "Data encrypted with a data key that a KMS key encrypts", "Encrypting emails before they're sent to users", "No encryption, only access control on the data"], 1, "How KMS scales."),
    q(D, "What does Secrets Manager add over Parameter Store?", ["Nothing — they have identical features", "Built-in automatic secret rotation", "Free storage for any number of secrets", "Public access to secrets for partner apps"], 1, "Rotation for RDS etc."),

    q(E, "Access keys were found in a public Git repo. First action?", ["Delete the repository and nothing more", "Deactivate/rotate the keys now, then check usage in CloudTrail", "Nothing — keys in a repo can't be used externally", "Change the region the keys are allowed to work in"], 1, "Assume compromise."),
    q(E, "Which service records AWS API calls for auditing?", ["CloudWatch metrics", "AWS CloudTrail", "S3 inventory", "Glue"], 1, "Who did what, when."),
    q(E, "A job fails with AccessDenied reading an S3 object encrypted with SSE-KMS. The role has s3:GetObject. Likely cause?", ["The job is running in the wrong region only", "Missing kms:Decrypt on the key (or the key policy)", "The bucket is public, so encrypted reads are denied", "A lifecycle rule moved the object to Glacier"], 1, "Check KMS permissions."),
    q(E, "Why enable MFA for console users?", ["It makes console sign-in faster", "A stolen password alone isn't enough", "It's required for every API call", "It reduces the cost of console usage"], 1, "Strong authentication."),
    q(E, "What does S3 Block Public Access do?", ["Encrypts every object in the bucket", "Stops buckets/objects being made public by ACLs or policies", "Deletes objects that were made public in the past", "Logs every access to public buckets and objects"], 1, "Turn it on account-wide."),
    q(E, "An EC2 instance needs S3 access. Best approach?", ["Copy access keys onto the instance", "Attach an instance profile (IAM role)", "Make the bucket public for the instance", "Use the root account's credentials"], 1, "Temporary credentials via metadata."),
    q(E, "What is iam:PassRole and why is it sensitive?", ["A sign-in method for assuming roles in the console", "Handing a role to a service; can allow privilege escalation", "A password reset action for IAM users and roles", "A KMS action that passes keys between two roles"], 1, "Restrict which roles can be passed."),
    q(E, "Why use separate AWS accounts for dev and prod?", ["It only separates the bills", "Strong isolation of resources", "AWS requires it for every company", "It makes deployments run faster"], 1, "Account as a security boundary."),
    q(E, "Is a bucket policy with \"Principal\": \"*\" and Allow GetObject safe?", ["Yes — Principal * only means AWS accounts", "No — it makes objects publicly readable", "Only when the bucket uses KMS keys", "Only in dev accounts, never in prod"], 1, "Unless public access is intended."),
    q(E, "What does GuardDuty provide?", ["Encryption of the account's logs and data stores", "Threat detection from CloudTrail, flow and DNS logs", "Backups of security logs for compliance audits", "Billing alerts when spending looks unusual"], 1, "Alerts on suspicious activity."),
    q(E, "A data scientist needs read access to curated data only. What's best?", ["An admin role, so nothing blocks the work", "A role scoped to the curated prefix (or Lake Formation grants)", "Full S3 access, since reading data is low risk", "The pipeline's role, since it already has access"], 1, "Scope by prefix or table."),
    q(E, "What does AWS Lake Formation add for data lakes?", ["Compute for running data lake queries", "Fine-grained table, column and row permissions", "Storage classes optimised for data lakes", "A CDN for serving data lake files"], 1, "Centralised data permissions."),
    q(A, "What is an ARN?", ["A password used to access a resource", "A name that uniquely identifies a resource", "A region code where a resource lives", "A role type attached to a resource"], 1, "e.g. arn:aws:s3:::bucket."),
  ],
};
