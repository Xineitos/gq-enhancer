import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Governance Policies, Ownership and Stewardship";
const B = "Data Catalog and Metadata Management";
const C = "Data Lineage";
const D = "Privacy and Compliance";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "data-governance-and-lineage",
  idPrefix: "de.lin",
  questions: [
    q(A, "What is data governance?", ["A database engine", "The policies, roles and processes that ensure data is managed, trusted and used properly", "A backup plan", "A BI tool"], 1, "People, process and technology."),
    q(A, "What does a data owner do?", ["Writes all SQL", "Is accountable for a data domain — access decisions, quality expectations and policies", "Fixes servers", "Builds dashboards"], 1, "Usually a business leader."),
    q(A, "What does a data steward do?", ["Owns the budget", "Manages day-to-day quality, definitions and metadata for a data domain", "Deletes data", "Runs backups"], 1, "Hands-on custodian of meaning and quality."),
    q(A, "What's the difference between an owner and a steward?", ["None", "Owner is accountable and decides; steward implements and maintains quality and definitions", "Steward decides budget", "Owner writes code"], 1, "Accountability vs operation."),
    q(A, "What is a data custodian?", ["A business owner", "The technical team that stores, secures and operates the data platform", "An auditor", "An analyst"], 1, "Implements controls."),
    q(A, "Why define a business glossary?", ["Paperwork", "So terms like 'active customer' mean the same thing everywhere", "Speed", "Required by SQL"], 1, "Consistent definitions."),
    q(A, "What is data classification?", ["Sorting rows", "Labelling data by sensitivity, e.g. Public, Internal, Confidential, Restricted", "Partitioning", "Indexing"], 1, "Drives access and protection."),
    q(A, "Why should every important dataset have a named owner?", ["Billing", "Someone is accountable for access approvals, quality and questions", "Required by cloud", "Speed"], 1, "No owner = no accountability."),
    q(A, "What is a data policy example?", ["Use dark mode", "PII must be encrypted and accessible only to approved roles", "Run faster queries", "Use CSV"], 1, "Rules for handling data."),
    q(A, "What does 'data democratisation' need to be safe?", ["No rules", "Governance: discoverability, clear definitions and controlled access", "Everyone as admin", "No catalog"], 1, "Access with guardrails."),

    q(B, "What is a data catalog?", ["A backup", "A searchable inventory of datasets with metadata, owners and descriptions", "A database", "A dashboard"], 1, "Helps people find and trust data."),
    q(B, "What is metadata?", ["The data itself", "Data about data — schema, owner, description, freshness, classification", "Logs only", "Backups"], 1, "Context for datasets."),
    q(B, "What is technical metadata?", ["Business definitions", "Schemas, data types, locations, sizes and refresh times", "Owners only", "Policies"], 1, "From systems."),
    q(B, "What is business metadata?", ["Data types", "Definitions, owners, usage notes and glossary terms", "File sizes", "Partitions"], 1, "Human context."),
    q(B, "What is operational metadata?", ["Glossary", "Run information such as job status, row counts and load times", "Ownership", "Classification"], 1, "From pipelines."),
    q(B, "Name a catalog tool used in Azure.", ["Power Query", "Microsoft Purview", "Excel", "Bastion"], 1, "Unity Catalog in Databricks, Glue Data Catalog in AWS."),
    q(B, "Why automate metadata scanning?", ["It's not needed", "Manual catalogs go stale; scanners keep schemas and lineage current", "Speed", "Required"], 1, "Keep it accurate."),
    q(B, "What helps users trust a dataset found in the catalog?", ["Colour", "Owner, description, freshness, quality scores and certification/endorsement", "File size", "Name length"], 1, "Signals of trust."),
    q(B, "What does 'certified' or 'endorsed' on a dataset mean?", ["It's encrypted", "It's been reviewed and approved as an official source", "It's deprecated", "It's raw"], 1, "Guides users to the right data."),

    q(C, "What is data lineage?", ["A data type", "The record of where data came from, how it was transformed and where it flows", "A backup", "A query plan"], 1, "Origin to consumption."),
    q(C, "Why is lineage useful for impact analysis?", ["It isn't", "Before changing a column, you can see every downstream table and report that uses it", "Speed", "Billing"], 1, "Avoid breaking dashboards."),
    q(C, "Why is lineage useful for root cause analysis?", ["It isn't", "When a report is wrong, you can trace back through each step to find where it broke", "Security", "Speed"], 1, "Follow upstream."),
    q(C, "What is column-level lineage?", ["Table names only", "Tracking how each target column is derived from specific source columns", "Row counts", "Indexes"], 1, "Finer detail than table lineage."),
    q(C, "How is lineage commonly captured automatically?", ["Manually in Word", "Parsing SQL/pipeline definitions and scanning tools (e.g. Purview, dbt docs, OpenLineage)", "Screenshots", "Emails"], 1, "Automation scales."),
    q(C, "What does OpenLineage provide?", ["A database", "An open standard for emitting lineage events from pipelines", "A BI tool", "A file format"], 1, "Tool-agnostic lineage."),
    q(C, "Regulators ask how a reported figure was calculated. What helps answer?", ["Nothing", "End-to-end lineage plus documented transformation logic", "A screenshot", "A guess"], 1, "Auditability."),
    q(C, "Why does dbt generate lineage graphs easily?", ["Magic", "Models reference each other with ref(), so dependencies are explicit", "It scans logs", "Manual drawing"], 1, "Code-defined DAG."),
    q(C, "A source column is renamed upstream. What does lineage let you do?", ["Nothing", "Find every pipeline, model and report that depends on it", "Revert automatically", "Delete it"], 1, "Plan the change."),

    q(D, "What is PII?", ["Public info", "Personally identifiable information, e.g. names, emails, IDs", "Pipeline info", "Product info"], 1, "Requires protection."),
    q(D, "What does GDPR give individuals?", ["Nothing", "Rights such as access, correction and erasure of their personal data", "Free storage", "Faster queries"], 1, "EU regulation."),
    q(D, "What is the 'right to be forgotten'?", ["Deleting logs", "An individual's right to have their personal data erased", "Archiving", "Encryption"], 1, "Pipelines must support deletion."),
    q(D, "What is data masking?", ["Encryption at rest", "Hiding sensitive values (e.g. showing ****1234) from users who don't need them", "Deleting data", "Compression"], 1, "Dynamic or static."),
    q(D, "What is pseudonymisation?", ["Deletion", "Replacing identifiers with tokens so data can't be linked to a person without extra information", "Encryption in transit", "Backup"], 1, "Still personal data under GDPR."),
    q(D, "What's the difference between anonymisation and pseudonymisation?", ["None", "Anonymised data can't be re-identified; pseudonymised data can with a key", "Reversed", "Both reversible"], 1, "Anonymised data falls outside GDPR."),
    q(D, "What is data minimisation?", ["Compression", "Collecting and keeping only the data you actually need", "Partitioning", "Deleting logs"], 1, "Less data, less risk."),
    q(D, "What is a retention policy?", ["Backup schedule", "Rules for how long data is kept before deletion or archiving", "Access policy", "Index plan"], 1, "Legal and business needs."),
    q(D, "How does row-level security support compliance?", ["It doesn't", "Users see only the rows they're allowed to, e.g. their own region", "Encrypts data", "Speeds queries"], 1, "Least privilege on data."),

    q(E, "A dataset has no owner and conflicting definitions in three reports. Root cause?", ["Bad SQL", "Missing governance — no owner or agreed glossary definition", "Slow servers", "Too many users"], 1, "Assign ownership."),
    q(E, "Production PII is copied to a dev environment for testing. What's the risk?", ["None", "Sensitive data exposed in a less-secured environment — mask or synthesise it", "Faster tests", "Required"], 1, "Protect non-prod too."),
    q(E, "A user deletion request is handled in the app but not in the data lake. Problem?", ["None", "Personal data remains in analytics copies, breaching erasure obligations", "Faster", "Cheaper"], 1, "Propagate deletions."),
    q(E, "Why can't a catalog filled once and never updated be trusted?", ["It can", "Schemas and owners change; stale metadata misleads users", "Too big", "Required"], 1, "Automate and review."),
    q(E, "Lineage only covers tables, not reports. What's missed?", ["Nothing", "Impact on dashboards and their users when upstream data changes", "Speed", "Cost"], 1, "End-to-end coverage."),
    q(E, "Everyone has read access to all data 'to move fast'. Main risk?", ["None", "Sensitive data exposure and compliance violations", "Slower", "Cheaper"], 1, "Classify and restrict."),
    q(E, "Masking is applied in the BI tool only. Can analysts with SQL access still see raw PII?", ["No", "Yes — enforce masking at the data layer too", "Never", "Only admins"], 1, "Defence in depth."),
    q(E, "Is governance just a tool you install?", ["Yes", "No — tools support it, but roles, processes and policies are essential", "Only Purview", "Only on AWS"], 1, "People and process."),
    q(E, "Why log who accessed sensitive datasets?", ["Storage", "Auditing and detecting misuse; often a compliance requirement", "Speed", "Billing"], 1, "Access audit trails."),
    q(E, "A metric is defined differently by finance and sales. Best approach?", ["Let both exist unnamed", "Agree an owner and a glossary definition, or name them distinctly", "Average them", "Hide it"], 1, "One version of the truth."),
    q(E, "What should happen to data past its retention period?", ["Keep forever", "Delete or archive it according to policy", "Move to Gold", "Copy to dev"], 1, "Retention enforcement."),
    q(B, "What is a data dictionary?", ["A glossary of slang", "A description of each table and column: meaning, type and allowed values", "A backup", "An index"], 1, "Column-level documentation."),
    q(D, "What does HIPAA regulate?", ["Payments", "Protected health information in the United States", "EU personal data", "Credit cards"], 1, "PCI DSS covers card data."),
  ],
};
