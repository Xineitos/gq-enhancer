import type { Topic } from "./data";

// Topic list taken from the GQ taxonomy (Data Engineer – AWS and Java Engineer roles,
// plus the SQL domain). Content behind these is skeleton only for now.

export const dataEngineerAwsTopics: Topic[] = [
  // ETL Testing & Validation
  { slug: "source-to-target-validation", title: "Source-to-Target Validation", subject: "data-engineer-aws", area: "ETL Testing & Validation", description: "Reconcile row counts, column values and transformations between source and target." },
  { slug: "data-quality-rules", title: "Data Quality Rules", subject: "data-engineer-aws", area: "ETL Testing & Validation", description: "Null checks, referential integrity, business rules and anomaly detection." },
  { slug: "incremental-loads-cdc", title: "Incremental Loads & CDC", subject: "data-engineer-aws", area: "ETL Testing & Validation", description: "Watermarks, change data capture, updates/deletes and idempotent pipelines." },
  // Python Programming
  { slug: "python-fundamentals", title: "Python Fundamentals", subject: "data-engineer-aws", area: "Python Programming", description: "Control flow, error handling, file I/O and OOP for data engineering." },
  { slug: "python-data-structures", title: "Python Data Structures", subject: "data-engineer-aws", area: "Python Programming", description: "Lists, dicts, sets, tuples and comprehensions for in-memory transformation." },
  { slug: "python-functions-generators", title: "Functions & Generators", subject: "data-engineer-aws", area: "Python Programming", description: "Reusable functions, generators, decorators and functional patterns." },
  // AWS Services
  { slug: "aws-iam-security", title: "IAM & Security", subject: "data-engineer-aws", area: "AWS Services", description: "Roles, policies, least privilege and encryption for data pipelines." },
  { slug: "aws-compute", title: "Compute Services", subject: "data-engineer-aws", area: "AWS Services", description: "EC2, Lambda, ECS and EMR — choosing compute for data workloads." },
  { slug: "aws-storage", title: "Storage Services", subject: "data-engineer-aws", area: "AWS Services", description: "S3, EBS and EFS — storage classes, lifecycle policies and data lakes." },
  // AWS Data Services
  { slug: "aws-glue-etl", title: "AWS Glue ETL", subject: "data-engineer-aws", area: "AWS Data Services", description: "Crawlers, job bookmarks and PySpark transformations in Glue." },
  { slug: "aws-redshift-athena", title: "Redshift & Athena", subject: "data-engineer-aws", area: "AWS Data Services", description: "Warehouse design, distribution strategies and serverless queries." },
  { slug: "aws-streaming-migration", title: "Streaming & Migration", subject: "data-engineer-aws", area: "AWS Data Services", description: "Kinesis Data Streams, Firehose and DMS migrations." },
  { slug: "aws-data-governance", title: "Data Governance", subject: "data-engineer-aws", area: "AWS Data Services", description: "Lake Formation access control and the Glue Data Catalog." },
  // Data Modeling
  { slug: "dimensional-modeling", title: "Dimensional Modeling", subject: "data-engineer-aws", area: "Data Modeling", description: "Star and snowflake schemas, slowly changing dimensions and conformed dimensions." },
  { slug: "data-vault-modeling", title: "Data Vault Modeling", subject: "data-engineer-aws", area: "Data Modeling", description: "Hubs, links and satellites for auditable warehouses." },
  { slug: "normalization-denormalization", title: "Normalization & Denormalization", subject: "data-engineer-aws", area: "Data Modeling", description: "Balancing integrity against query performance." },
  // Workflow Orchestration
  { slug: "airflow-orchestration", title: "Airflow Orchestration", subject: "data-engineer-aws", area: "Workflow Orchestration", description: "DAGs, dependencies, branching and MWAA integration." },
  { slug: "step-functions-workflows", title: "Step Functions Workflows", subject: "data-engineer-aws", area: "Workflow Orchestration", description: "State machines, retries, parallel processing and error handling." },
  { slug: "pipeline-monitoring", title: "Pipeline Monitoring", subject: "data-engineer-aws", area: "Workflow Orchestration", description: "CloudWatch, SNS and custom metrics for SLAs and data freshness." },
];

export const javaTopics: Topic[] = [
  // Java Fundamentals
  { slug: "java-syntax-basics", title: "Syntax & Basic Operations", subject: "java", area: "Java Fundamentals", description: "Data types, operators, variables and basic operations." },
  { slug: "java-control-flow", title: "Control Flow & Enums", subject: "java", area: "Java Fundamentals", description: "Conditionals, switch, loops and type-safe enums." },
  { slug: "java-oop", title: "Object-Oriented Programming", subject: "java", area: "Java Fundamentals", description: "Inheritance, polymorphism, encapsulation and abstraction." },
  // Advanced Java Features
  { slug: "java-interfaces", title: "Interfaces & Default Methods", subject: "java", area: "Advanced Java Features", description: "Interfaces, default and static methods, backward compatibility." },
  { slug: "java-generics", title: "Generics", subject: "java", area: "Advanced Java Features", description: "Type-safe reusable components, bounds, wildcards and erasure." },
  { slug: "java-collections-streams", title: "Collections & Streams", subject: "java", area: "Advanced Java Features", description: "Collections Framework and the Stream API: map, filter, reduce." },
  { slug: "java-concurrency", title: "Multithreading", subject: "java", area: "Advanced Java Features", description: "Threads, synchronization, locks and java.util.concurrent." },
];

export const sqlTopics: Topic[] = [
  { slug: "sql-fundamentals", title: "SQL Fundamentals", subject: "sql", area: "Core SQL", description: "SELECT, filtering, sorting, data types and NULL behaviour." },
  { slug: "sql-joins", title: "Joins", subject: "sql", area: "Core SQL", description: "Inner, outer, self and cross joins and their effect on row counts." },
  { slug: "sql-aggregation", title: "Aggregation & Grouping", subject: "sql", area: "Core SQL", description: "GROUP BY, HAVING and aggregate functions." },
  { slug: "sql-advanced-queries", title: "Advanced Queries", subject: "sql", area: "Advanced SQL", description: "Window functions, CTEs, subqueries and set operators." },
  { slug: "sql-performance-tuning", title: "Performance Tuning", subject: "sql", area: "Advanced SQL", description: "Execution plans, indexes and partitioning." },
];

export const previewTopics: Topic[] = [...dataEngineerAwsTopics, ...javaTopics, ...sqlTopics];
