// Learning paths. Two kinds:
//   GQ paths — taken from the GQ Roles Curriculum (GQ Academy Master TOC, taxonomy export
//     2026-08-18): Path (role) › Skill domain › Learning area › Topic + "What GQ expects".
//   Custom courses (custom: true) — our own courses, not linked to the GQ. Same structure and test
//     system; the second field of each topic is "what you'll learn" and no GQ wording is shown.

import { AREA_EXTRAS, TOPIC_LINKS, type TopicLink } from "./links";

export type PathId =
  | "dotnet-engineer"
  | "data-engineer"
  | "data-engineer-aws"
  | "full-stack-engineer"
  | "java-engineer"
  | "sdet"
  | "sql-server-dba"
  | "technical-project-manager"
  | "ui-engineer"
  | "jmeter-performance"
  | "datadog-observability"
  | "messaging-queues"
  | "fintech-banking"
  | "sdlc-delivery";

/** [topic title, what GQ expects] */
type RawTopic = [string, string];
/** [learning area, topics] */
type RawArea = [string, RawTopic[]];
/** [skill domain, learning areas] */
type RawDomain = [string, RawArea[]];

interface RawPath {
  id: PathId;
  label: string;
  /** Our own course, not linked to the GQ */
  custom?: boolean;
  domains: RawDomain[];
}

const RAW: RawPath[] = [
  {
    id: "dotnet-engineer",
    label: ".NET Engineer",
    domains: [
      ["C# Language", [
        ["C# Language Fundamentals", [
          ["Types, Memory & Value Semantics", "Understand value vs reference types, stack vs heap allocation, boxing/unboxing, and struct semantics to write memory-efficient code"],
          ["Nullability & Pattern Matching", "Apply nullable reference types, null-coalescing operators, and pattern matching to eliminate null reference exceptions"],
          ["Records, Generics & Equality", "Use records for immutable data models, implement generic constraints, and override equality correctly for value semantics"],
          ["Delegates & Events", "Implement delegates, events, and multicast patterns for decoupled component communication"],
          ["Exceptions & Resource Management", "Handle exceptions appropriately and manage unmanaged resources using IDisposable, using statements, and finalization"],
        ]],
        ["Asynchronous Programming & LINQ", [
          ["Async/Await Patterns & Pitfalls", "Apply async/await correctly, avoid blocking calls, handle cancellation tokens, and understand ConfigureAwait to prevent deadlocks"],
          ["LINQ & Deferred Execution", "Leverage LINQ query syntax and method chains while understanding deferred execution, multiple enumeration issues, and performance implications"],
        ]],
      ]],
      ["ASP.NET Core", [
        ["ASP.NET Core MVC", [
          ["Routing & Model Binding", "Configure attribute and convention-based routing, implement custom model binders, and handle complex parameter binding scenarios"],
          ["Action Results & Validation", "Return appropriate action results for different scenarios and implement server-side validation with data annotations and custom validators"],
          ["Views, Razor & Tag Helpers", "Create dynamic views using Razor syntax, partial views, view components, and custom tag helpers for reusable UI elements"],
          ["Security & Anti-forgery", "Implement anti-forgery tokens, prevent CSRF attacks, and apply authorization policies to protect endpoints"],
          ["Filters, Middleware & Pipeline", "Create action filters, result filters, and middleware components to handle cross-cutting concerns in the request pipeline"],
          ["Areas & Application Organization", "Organize large applications using Areas for logical separation of features and maintain clean project structure"],
        ]],
        [".NET Architecture & Configuration", [
          ["Dependency Injection & Service Lifetimes", "Register services with appropriate lifetimes (transient, scoped, singleton), resolve dependencies, and avoid common DI pitfalls like captive dependencies"],
          ["Configuration & Options Pattern", "Load configuration from multiple sources, bind to strongly-typed options classes, and implement the options pattern with validation"],
        ]],
        ["Web API & REST", [
          ["REST Principles & HTTP", "Apply REST principles, use appropriate HTTP methods (GET, POST, PUT, DELETE, PATCH), and return correct status codes"],
          ["API Controllers & Routing", "Create API controllers with attribute routing, implement action methods that return IActionResult, and handle request/response serialization"],
          ["API Validation & Error Handling", "Validate API inputs, return structured error responses, and implement global exception handling for APIs"],
          ["API Versioning & Documentation", "Implement API versioning strategies and generate API documentation using Swagger/OpenAPI"],
        ]],
      ]],
      ["SQL", [
        ["SQL Querying & Data Retrieval", [
          ["SQL Fundamentals & Basic Queries", "Write SELECT statements with WHERE clauses, ORDER BY, DISTINCT, and basic filtering to retrieve specific data"],
          ["Joins & Table Relationships", "Use INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN to combine data from multiple tables based on relationships"],
          ["Aggregation & Grouping", "Apply aggregate functions (COUNT, SUM, AVG, MIN, MAX) with GROUP BY and HAVING to summarize data"],
        ]],
      ]],
      ["JavaScript", [
        ["JavaScript Core Language", [
          ["Arrays & Higher-Order Functions", "Use map, filter, reduce, forEach, find, and other array methods to transform and process collections functionally"],
          ["Type System & Equality", "Understand JavaScript's type coercion, strict vs loose equality, truthy/falsy values, and typeof operator"],
          ["Syntax & Parsing", "Parse and manipulate strings, use template literals, and understand JavaScript syntax rules"],
          ["Regular Expressions", "Create and use regular expressions for pattern matching, validation, and text processing"],
          ["Execution Flow & Recursion", "Implement recursive functions, understand call stack behavior, and control program flow effectively"],
        ]],
        ["Advanced JavaScript Concepts", [
          ["Async, Promises & Event Loop", "Work with Promises, async/await, understand the event loop, microtasks vs macrotasks, and handle asynchronous operations correctly"],
          ["Closures & Scope", "Leverage closures for data privacy, understand lexical scope, and avoid common scope-related bugs"],
          ["this Keyword & Context", "Understand how 'this' binding works in different contexts and use call, apply, bind, and arrow functions appropriately"],
          ["Destructuring", "Use object and array destructuring for cleaner code, with default values and nested destructuring"],
          ["Classes & Inheritance", "Create classes with constructors, methods, inheritance using extends, and understand prototypal inheritance"],
          ["Modules & Dynamic Imports", "Organize code using ES6 modules with import/export, understand module scope, and use dynamic imports when needed"],
        ]],
      ]],
      ["Entity Framework Core", [
        ["Entity Framework Core", [
          ["EF Core Fundamentals", "Configure DbContext, define entities with data annotations and Fluent API, and understand change tracking behavior"],
          ["EF Relationships & Navigation", "Model one-to-many, many-to-many, and one-to-one relationships with navigation properties and foreign keys"],
          ["EF Migrations & Schema", "Create and apply migrations to evolve database schema, seed data, and handle migration conflicts"],
          ["EF Querying & Performance", "Write efficient LINQ queries that translate well to SQL, use eager/explicit/lazy loading appropriately, and avoid N+1 query problems"],
        ]],
      ]],
      ["Automated Testing for Engineers", [
        ["Testing Quality", [
          ["Unit Testing Fundamentals", "Write unit tests using xUnit or NUnit, structure tests with Arrange-Act-Assert, and use assertions effectively"],
          ["Mocking & Test Doubles", "Use Moq or NSubstitute to create mocks, stubs, and fakes for isolating units under test"],
          ["Integration Testing", "Write integration tests for APIs and data access layers using WebApplicationFactory and test databases"],
          ["TDD Practices", "Apply test-driven development by writing tests first, following red-green-refactor cycles, and designing testable code"],
        ]],
      ]],
    ],
  },
  {
    id: "data-engineer",
    label: "Data Engineer",
    domains: [
      ["Microsoft Azure", [
        ["Azure Identity & Access Management", [
          ["Entra ID & RBAC", "Authenticate services using managed identities, assign role-based permissions to data resources, and troubleshoot access issues in Azure data services"],
          ["Governance & Policies", "Apply Azure Policy to enforce naming conventions, resource tagging, and compliance requirements across data infrastructure"],
        ]],
        ["Azure Networking", [
          ["VNet & Private Endpoints", "Configure virtual networks for data services, implement private endpoints to secure data access, and integrate VNet service endpoints for Azure data resources"],
          ["NSG & Traffic Control", "Define network security group rules to control inbound and outbound traffic, implement subnet-level security, and diagnose network connectivity issues in data workflows"],
        ]],
        ["Azure Compute Services", [
          ["Serverless & Functions", "Build Azure Functions triggered by data events, configure function bindings for data sources, and implement durable functions for orchestrating complex data workflows"],
          ["App Service & VM Deployment", "Deploy data applications to App Service, configure scaling rules for compute resources, and manage VM-based data processing workloads"],
        ]],
      ]],
      ["Power BI", [
        ["Power BI Data Modeling", [
          ["Relationships & Schema Design", "Design star and snowflake schemas, configure relationship cardinality and cross-filter direction, resolve relationship ambiguity, and optimize model structure for query performance"],
          ["DAX Measures & Context", "Write DAX measures using filter context and row context, implement time intelligence calculations, create calculated columns and tables, and optimize DAX for performance"],
        ]],
        ["Power Query & ETL", [
          ["M Transformations & Optimization", "Write M code for custom transformations, implement query folding for performance, create parameters and functions for reusable logic, and handle errors in data refresh operations"],
        ]],
      ]],
      ["ETL Testing", [
        ["ETL Testing & Validation", [
          ["Source-to-Target Validation", "Compare row counts and aggregates between source and target systems, validate data transformations and business rules, identify and reconcile data discrepancies"],
          ["Data Quality Rules", "Define and implement data quality rules for completeness, accuracy, and consistency, create automated validation checks, and establish data quality metrics and monitoring"],
          ["Incremental Loads & CDC", "Test incremental load logic using watermark columns, validate change data capture processes, verify handling of updates and deletes, and ensure idempotency in data pipelines"],
        ]],
      ]],
      ["Data Architecture", [
        ["Data Architecture & Design", [
          ["Dimensional Modeling", "Design fact and dimension tables using Kimball methodology, implement slowly changing dimensions (SCD Type 1, 2, 3), create conformed dimensions, and optimize dimensional models for analytics"],
          ["Lakehouse & Warehouse Patterns", "Architect data lake zones (raw, curated, consumption), implement medallion architecture (bronze, silver, gold), design hybrid lakehouse solutions, and choose appropriate storage formats (Parquet, Delta Lake)"],
          ["Data Governance & Lineage", "Establish data governance policies and standards, implement data cataloging and metadata management, track data lineage from source to consumption, and ensure compliance with data privacy regulations"],
        ]],
      ]],
      ["Python", [
        ["Python Data Engineering", [
          ["Python Data Processing", "Use Pandas and PySpark for data manipulation, implement data transformations and aggregations, optimize DataFrame operations for performance, and handle large-scale data processing"],
          ["Python Pipeline Orchestration", "Build data pipelines using Apache Airflow or Prefect, create DAGs for workflow orchestration, implement error handling and retry logic, and monitor pipeline execution"],
          ["Python API Integration", "Connect to REST APIs for data extraction, handle authentication and rate limiting, parse JSON and XML responses, and implement incremental data pulls from external sources"],
        ]],
      ]],
      ["SQL", [
        ["SQL Advanced Optimization", [
          ["Advanced SQL Queries", "Write CTEs and recursive queries, use window functions for ranking and running totals, implement complex joins and subqueries, and handle hierarchical data structures"],
          ["SQL Performance Tuning", "Analyze query execution plans, create and optimize indexes, partition large tables for performance, and rewrite queries to reduce resource consumption"],
        ]],
      ]],
    ],
  },
  {
    id: "data-engineer-aws",
    label: "Data Engineer - AWS",
    domains: [
      ["ETL Testing", [
        ["ETL Testing & Validation", [
          ["Source-to-Target Validation", "Validate data accuracy and completeness between source systems and target destinations, implementing row count reconciliation, column-level data comparison, and transformation verification strategies"],
          ["Data Quality Rules", "Design and implement data quality frameworks including null checks, referential integrity validation, business rule enforcement, and anomaly detection mechanisms"],
          ["Incremental Loads & CDC", "Test and validate incremental data loading patterns, change data capture implementations, handling of updates/deletes, and ensuring idempotency in data pipelines"],
        ]],
      ]],
      ["Python", [
        ["Python Programming", [
          ["Python Fundamentals", "Apply core Python concepts including variables, control flow, error handling, file I/O, and object-oriented programming principles to build maintainable data engineering solutions"],
          ["Data Structures", "Leverage Python's built-in data structures (lists, dictionaries, sets, tuples) and comprehensions to efficiently manipulate and transform data in memory"],
          ["Functions & Generators", "Design reusable functions, implement generators for memory-efficient data processing, use decorators for cross-cutting concerns, and apply functional programming patterns"],
        ]],
      ]],
      ["SQL", [
        ["SQL", [
          ["SQL Fundamentals", "Write efficient SELECT statements with filtering, sorting, and subqueries to extract and manipulate data from relational databases and data warehouses"],
          ["Joins", "Construct complex multi-table queries using various join types (INNER, LEFT, RIGHT, FULL OUTER, CROSS) and understand their performance implications on large datasets"],
          ["Aggregation & Grouping", "Perform data aggregation using GROUP BY, HAVING, and aggregate functions, and apply window functions for advanced analytical queries and ranking operations"],
        ]],
      ]],
      ["AWS", [
        ["AWS Services", [
          ["IAM & Security", "Configure IAM roles, policies, and permissions following least privilege principles, implement encryption at rest and in transit, and secure data pipelines using AWS security services"],
          ["Compute Services", "Deploy and manage data processing workloads using EC2, Lambda, ECS, and EMR, selecting appropriate compute services based on workload characteristics and cost considerations"],
          ["Storage Services", "Design data storage solutions using S3, EBS, and EFS, implementing appropriate storage classes, lifecycle policies, and access patterns for data lakes and data warehouses"],
        ]],
        ["AWS Data Services", [
          ["AWS Glue ETL", "Build and orchestrate ETL jobs using AWS Glue, including crawlers for schema discovery, job bookmarks for incremental processing, and PySpark transformations for large-scale data processing"],
          ["AWS Redshift & Athena", "Design data warehouse solutions with Redshift including cluster sizing, distribution strategies, and query optimization, and implement serverless analytics using Athena with partitioning and columnar formats"],
          ["AWS Streaming & Migration", "Implement real-time data pipelines using Kinesis Data Streams and Firehose, and execute database migrations using DMS with minimal downtime and data validation"],
          ["AWS Data Governance", "Establish data lake governance using Lake Formation for fine-grained access control, data cataloging with Glue Data Catalog, and compliance with data privacy regulations"],
        ]],
      ]],
      ["Data Architecture", [
        ["Data Modeling", [
          ["Dimensional Modeling", "Design star and snowflake schemas with fact and dimension tables, implement slowly changing dimensions (SCD Types 1-3), and create conformed dimensions for enterprise data warehouses"],
          ["Data Vault Modeling", "Apply data vault methodology including hubs, links, and satellites for scalable and auditable data warehouse architectures that support agile development and historical tracking"],
          ["Normalization & Denormalization", "Balance normalization for data integrity with denormalization for query performance, understanding when to apply each approach based on workload characteristics and business requirements"],
        ]],
      ]],
      ["Workflow Orchestration", [
        ["Workflow Orchestration", [
          ["Airflow Orchestration", "Build DAGs in Apache Airflow or AWS MWAA with proper task dependencies, dynamic task generation, branching logic, and integration with AWS services for end-to-end pipeline orchestration"],
          ["Step Functions Workflows", "Design state machines using AWS Step Functions for serverless workflow orchestration, implementing error handling, retry strategies, parallel processing, and integration with Lambda and other AWS services"],
          ["Pipeline Monitoring", "Implement comprehensive monitoring and alerting for data pipelines using CloudWatch, SNS, and custom metrics, tracking SLAs, data quality, and pipeline performance"],
        ]],
      ]],
    ],
  },
  {
    id: "full-stack-engineer",
    label: "Full Stack Engineer",
    domains: [
      ["Java", [
        ["Java Fundamentals", [
          ["OOP & Inheritance", "Apply object-oriented principles including inheritance hierarchies, method overriding, polymorphism, and abstract classes to create maintainable Java applications"],
          ["Control Flow & Enums", "Implement control flow logic using conditionals, loops, and enums to manage program execution paths and type-safe constants"],
          ["Strings & Collections", "Manipulate strings and utilize Java Collections Framework (List, Set, Map) to efficiently store, retrieve, and process data structures"],
          ["Concurrency & Threading", "Implement thread-safe concurrent operations using Java threading primitives and synchronization mechanisms"],
        ]],
      ]],
      ["JavaScript", [
        ["JavaScript Core Concepts", [
          ["Arrays & Higher-Order Functions", "Transform and process arrays using map, filter, reduce, and other higher-order functions to write declarative, functional-style JavaScript"],
          ["Type Conversion & Syntax", "Navigate JavaScript's type system including type coercion, equality operators, and syntax nuances to write predictable code"],
          ["Execution Flow & Regex", "Control program execution using conditionals, loops, and regular expressions for pattern matching and text validation"],
        ]],
        ["Advanced JavaScript", [
          ["Async & Promises", "Handle asynchronous operations using Promises, async/await, and error handling patterns to manage API calls and concurrent operations"],
          ["Closures & Scope", "Leverage closures and lexical scope to create private variables, factory functions, and maintain state across function calls"],
          ["Modern ES6+ Features", "Apply ES6+ features including destructuring, spread/rest operators, template literals, and arrow functions to write modern, concise JavaScript"],
        ]],
      ]],
      ["Unix", [
        ["Unix & Shell Scripting", [
          ["Text Processing & Pipelines", "Process and transform text files using grep, sed, awk, and command pipelines to extract, filter, and manipulate data from logs and configuration files"],
          ["File Operations & Permissions", "Navigate filesystems, manage file permissions, and perform file operations using commands like find, chmod, and tar for system administration tasks"],
          ["Process & Network Management", "Monitor and manage system processes and network connections using ps, top, netstat, and related tools to troubleshoot application issues"],
          ["Shell Scripting & Environment", "Write shell scripts with variables, conditionals, and loops to automate deployment tasks and configure shell environments"],
        ]],
      ]],
      ["React", [
        ["React Fundamentals", [
          ["JSX & Rendering", "Write JSX to declaratively describe UI structure and understand React's rendering process including reconciliation and conditional rendering"],
          ["State & Core Hooks", "Manage component state using useState, useEffect, and other core hooks to create interactive components with side effects and lifecycle behavior"],
          ["Event Handling", "Handle user interactions through React's synthetic event system to create responsive, interactive user interfaces"],
        ]],
        ["Advanced React Patterns", [
          ["Performance Optimization", "Optimize React application performance using React.memo, useMemo, and useCallback to prevent unnecessary re-renders and expensive computations"],
          ["Context & Refs", "Share state across component trees using Context API and access DOM elements directly with useRef for imperative operations"],
          ["Error Boundaries & Custom Hooks", "Implement error boundaries for graceful error handling and create custom hooks to encapsulate and reuse stateful logic across components"],
        ]],
      ]],
      ["HTML & CSS", [
        ["CSS Responsive Design", [
          ["CSS Layout Systems", "Build flexible layouts using Flexbox and CSS Grid to create responsive page structures that adapt to different viewport sizes"],
          ["CSS Responsive Patterns", "Implement responsive design patterns using media queries, relative units, and mobile-first approaches to ensure usability across devices"],
          ["CSS Component Styling", "Style React components using CSS Modules, styled-components, or other modern approaches while maintaining specificity and avoiding conflicts"],
        ]],
      ]],
      ["HTTP & REST APIs", [
        ["HTTP & REST APIs", [
          ["HTTP Fundamentals", "Apply HTTP methods (GET, POST, PUT, DELETE), status codes, and headers correctly to build standards-compliant web APIs"],
          ["REST API Design", "Design RESTful API endpoints following resource-oriented principles with proper URL structure, versioning, and response formats"],
          ["API Integration", "Integrate with third-party APIs handling authentication (tokens, OAuth), rate limiting, pagination, and error responses gracefully"],
        ]],
      ]],
      ["SQL", [
        ["Databases & SQL", [
          ["SQL Queries", "Write SQL queries using SELECT, JOIN, WHERE, GROUP BY, and aggregate functions to retrieve and analyze data from relational databases"],
          ["Database Design", "Design normalized database schemas with appropriate tables, relationships, primary keys, foreign keys, and indexes for data integrity and performance"],
          ["ORM Data Access", "Use ORMs (Sequelize, TypeORM, Hibernate) to map objects to database tables and perform CRUD operations with transactions and migrations"],
        ]],
      ]],
      ["Automated Testing for Engineers", [
        ["Testing Quality", [
          ["Unit Testing", "Write unit tests for functions and modules using Jest or similar frameworks with proper assertions, mocking, and test coverage"],
          ["Component Testing", "Test React components using React Testing Library focusing on user behavior, accessibility, and integration with hooks and context"],
          ["Integration & API Testing", "Write integration tests for API endpoints and database interactions, testing complete request/response cycles with test databases"],
        ]],
      ]],
    ],
  },
  {
    id: "java-engineer",
    label: "Java Engineer",
    domains: [
      ["Java", [
        ["Java Fundamentals", [
          ["Syntax and Basic Operations", "Master Java syntax including data types, operators, variable declarations, and basic operations to write clean, compilable code."],
          ["Control Flow and Enums", "Implement control flow structures (if-else, switch, loops) and use enums effectively to manage program logic and type-safe constants."],
          ["Object-Oriented Programming", "Apply object-oriented principles including inheritance, polymorphism, encapsulation, and abstraction to design maintainable class hierarchies."],
        ]],
        ["Advanced Java Features", [
          ["Interfaces and Default Methods", "Design flexible interfaces with default and static methods to provide common functionality while maintaining backward compatibility."],
          ["Generics", "Create type-safe, reusable components using generics with proper bounds and wildcards to eliminate casting and catch type errors at compile time."],
          ["Collections and Streams", "Leverage Java Collections Framework and Stream API to process data efficiently using functional programming patterns like map, filter, and reduce."],
          ["Multithreading", "Implement thread-safe concurrent applications using synchronization, locks, concurrent collections, and modern concurrency utilities from java.util.concurrent."],
        ]],
      ]],
      ["Spring Framework", [
        ["Spring Core Concepts", [
          ["Spring Annotations and Stereotypes", "Use Spring stereotype annotations (@Component, @Service, @Repository, @Controller) to define beans and understand their semantic differences in application architecture."],
          ["Dependency Injection", "Implement dependency injection using constructor, setter, and field injection patterns, understanding when to use each approach and how Spring resolves dependencies."],
          ["Bean Scopes and Lifecycle", "Configure bean scopes (singleton, prototype, request, session) appropriately and manage bean lifecycle using initialization and destruction callbacks."],
          ["Configuration and Profiles", "Create Java-based configuration classes using @Configuration and @Bean, and manage environment-specific settings using profiles and property sources."],
        ]],
        ["Spring Web Development", [
          ["Spring MVC", "Build RESTful controllers using @RestController, @RequestMapping, and related annotations to handle HTTP requests and return JSON responses."],
          ["Validation", "Implement input validation using Bean Validation annotations (@Valid, @NotNull, @Size) and create custom validators for complex business rules."],
          ["Exception Handling", "Create centralized exception handling using @ControllerAdvice and @ExceptionHandler to return consistent error responses with appropriate HTTP status codes."],
        ]],
        ["Spring Data and Security", [
          ["Spring Data JPA", "Create repository interfaces extending JpaRepository to perform database operations using derived query methods and custom JPQL queries."],
          ["Transaction Management", "Manage transactions declaratively using @Transactional annotation, understanding propagation levels and rollback rules for data consistency."],
          ["Aspect-Oriented Programming", "Implement cross-cutting concerns like logging, auditing, and performance monitoring using aspect-oriented programming with @Aspect and advice annotations."],
          ["Spring Security", "Configure Spring Security for authentication and authorization, implementing user authentication, role-based access control, and securing REST endpoints."],
        ]],
      ]],
      ["Unix", [
        ["Unix Text Processing", [
          ["Text Manipulation Commands", "Use text manipulation commands (sed, awk, cut, tr) to extract, transform, and reformat text data from files and command output."],
          ["Filtering and Sorting", "Filter and sort text using grep for pattern matching, sort for ordering data, and uniq for removing duplicates or counting occurrences."],
        ]],
        ["Unix System Operations", [
          ["File Operations", "Manage files and directories using commands like cp, mv, rm, find, and tar for copying, moving, searching, and archiving files."],
          ["Process Management", "Monitor and control processes using ps, top, kill, and background/foreground job control to manage system resources and application execution."],
          ["File Permissions", "Understand and modify file permissions using chmod, chown, and umask to control access to files and directories for security and collaboration."],
          ["Networking Commands", "Use networking commands like curl, wget, netstat, and ssh to test connectivity, transfer files, and troubleshoot network issues."],
        ]],
        ["Unix Shell Scripting", [
          ["Shell Scripting Basics", "Create shell scripts with variables, control structures (if/else, loops), functions, and command substitution to automate system administration and deployment tasks."],
          ["Pipes and Redirects", "Chain commands using pipes to pass output between programs, redirect input/output to files, and handle standard output, error, and input streams effectively."],
        ]],
      ]],
    ],
  },
  {
    id: "sdet",
    label: "SDET",
    domains: [
      ["QA Foundations & Test Management", [
        ["QA Fundamentals", [
          ["Test Levels and Types", "Understand unit, integration, system, and acceptance testing levels, plus functional vs non-functional test types"],
          ["Verification and Validation", "Differentiate between verification (building right) and validation (building the right thing)"],
          ["Software Testing Life Cycle", "Navigate the Software Testing Life Cycle phases from requirement analysis through test closure"],
        ]],
        ["Test Management", [
          ["Test Artifacts", "Create and maintain test plans, test cases, test scripts, and test reports"],
          ["Requirements Traceability", "Establish bidirectional traceability between requirements, test cases, and defects"],
          ["Defect Management", "Follow defect lifecycle, write clear defect reports, and understand severity vs priority"],
        ]],
      ]],
      ["Test Design & Automation", [
        ["Test Design Techniques", [
          ["Equivalence Partitioning", "Divide input domains into equivalence classes to reduce test cases while maintaining coverage"],
          ["Boundary Value Analysis", "Identify and test boundary values where defects commonly occur"],
          ["Decision Tables", "Model complex business rules with multiple conditions using decision tables"],
          ["Risk-Based Testing", "Prioritize testing efforts based on risk assessment of features and components"],
        ]],
      ]],
      ["Java", [
        ["Java Fundamentals", [
          ["Strings and Basic Operations", "Manipulate strings using String and StringBuilder, understand immutability and common string operations"],
          ["Control Flow and Enums", "Use if-else, switch statements, loops, and enums for program flow control"],
          ["Classes and Constructors", "Define classes, create constructors, and understand object instantiation"],
        ]],
        ["Java OOP and Interfaces", [
          ["Interfaces and Default Methods", "Define interfaces, implement multiple interfaces, and use default methods for backward compatibility"],
          ["Access Modifiers and Inheritance", "Apply public, private, protected, and package-private modifiers to control access and enable inheritance"],
        ]],
        ["Java Advanced Features", [
          ["Generics", "Create and use generic classes and methods for type safety and code reusability"],
          ["Collections Framework", "Work with List, Set, Map interfaces and their implementations for data management"],
          ["Streams API", "Use Stream API for functional-style operations on collections including filter, map, and reduce"],
          ["Threads and Concurrency", "Understand threads, synchronization, and concurrent execution for parallel test runs"],
        ]],
      ]],
      ["Performance Testing with LoadRunner", [
        ["LoadRunner Performance Testing", [
          ["VuGen Scripting", "Record and develop VuGen scripts for various protocols, understanding script structure and replay"],
          ["Script Enhancement", "Parameterize test data, correlate dynamic values, add transactions, and implement think time"],
          ["Scenario Design and Execution", "Design load scenarios with virtual users, configure load profiles, execute tests, and analyze performance metrics"],
        ]],
      ]],
      ["BDD with Cucumber", [
        ["Cucumber BDD", [
          ["Gherkin Syntax", "Write scenarios using Given-When-Then format with proper Gherkin keywords and structure"],
          ["Feature Files and Step Definitions", "Organize feature files and implement step definitions that map Gherkin steps to automation code"],
          ["Tags and Test Organization", "Use tags to categorize scenarios and configure test execution with tag expressions"],
        ]],
      ]],
      ["Selenium & Automation Framework Design", [
        ["Test Automation Frameworks", [
          ["Selenium WebDriver", "Automate web applications using Selenium WebDriver with element locators, waits, and browser interactions"],
          ["TestNG & JUnit", "Structure tests with TestNG or JUnit annotations, assertions, test suites, and parallel execution"],
          ["Framework Patterns", "Implement Page Object Model, Page Factory, and other design patterns for maintainable automation"],
          ["Data-Driven Testing", "Externalize test data using Excel, CSV, or databases and parameterize tests for multiple data sets"],
        ]],
      ]],
      ["API Test Automation with REST Assured", [
        ["API Testing", [
          ["REST API Fundamentals", "Understand REST principles, HTTP methods (GET, POST, PUT, DELETE), status codes, and headers"],
          ["REST Assured", "Write API tests using REST Assured library with request specifications and response validations"],
          ["JSON & XML Validation", "Parse and validate JSON and XML response payloads using JsonPath and XmlPath"],
          ["API Authentication", "Handle authentication mechanisms including Basic Auth, OAuth, and API keys in automated tests"],
        ]],
      ]],
      ["Containers & CI/CD", [
        ["CI/CD Integration", [
          ["Version Control", "Use Git for version control of test code, branching strategies, and pull request workflows"],
          ["Jenkins & GitLab CI", "Configure CI/CD pipelines to trigger automated tests on commits, merges, or schedules"],
          ["Test Reporting", "Generate and publish test reports (HTML, Allure, ExtentReports) in CI/CD dashboards"],
          ["Containerization", "Run tests in Docker containers for consistent execution environments"],
        ]],
      ]],
    ],
  },
  {
    id: "sql-server-dba",
    label: "SQL Server DBA Engineer",
    domains: [
      ["Data Architecture", [
        ["Data Architecture & Modeling", [
          ["Dimensional Modeling (Star/Snowflake)", "Apply dimensional modeling techniques to design SQL Server data warehouses with fact and dimension tables optimized for analytical queries"],
          ["Lakehouse & Warehouse Patterns", "Understand modern data architecture patterns and how SQL Server integrates with data lakes, PolyBase, and external data sources"],
          ["Data Governance & Lineage", "Implement data classification, auditing, and compliance features in SQL Server including Dynamic Data Masking, Row-Level Security, and Always Encrypted"],
        ]],
      ]],
      ["SQL", [
        ["SQL", [
          ["SQL Fundamentals", "Master T-SQL syntax, data types, constraints, and DDL/DML operations specific to SQL Server environments"],
          ["Joins", "Implement efficient join strategies (nested loops, merge, hash) and understand their performance implications in SQL Server"],
          ["Aggregation & Grouping", "Build complex aggregations using GROUP BY, HAVING, ROLLUP, CUBE, and GROUPING SETS for reporting and analytics"],
        ]],
      ]],
      ["AWS", [
        ["AWS", [
          ["IAM & Security", "Configure IAM roles, security groups, and VPC settings for secure SQL Server deployments on AWS"],
          ["Compute Services", "Deploy SQL Server on EC2 instances with appropriate instance types, storage configurations, and performance optimization"],
          ["Storage Services", "Implement backup and recovery strategies using EBS snapshots, S3 storage, and RDS automated backups for SQL Server databases"],
        ]],
      ]],
      ["Java", [
        ["Java", [
          ["Core Language Features", "Use Java fundamentals to build database utilities, automation scripts, and monitoring tools for SQL Server administration tasks"],
          ["Collections & Streams", "Process large result sets efficiently using Java collections and streams for data transformation and ETL operations"],
          ["OOP & Advanced Concepts", "Design object-oriented database access layers with proper exception handling, resource management, and connection pooling patterns"],
        ]],
      ]],
      ["SQL Server Administration", [
        ["SQL Server Administration", [
          ["High Availability Disaster Recovery", "Configure Always On Availability Groups, Failover Cluster Instances, log shipping, and database mirroring for business continuity"],
          ["Backup Recovery", "Implement full, differential, and transaction log backup strategies with proper retention policies and test recovery procedures"],
          ["Performance Monitoring", "Monitor SQL Server performance using DMVs, Performance Monitor, Extended Events, and Query Store to identify and resolve bottlenecks"],
          ["Security Compliance", "Manage server and database-level permissions, implement SQL Server Audit, configure TDE, and maintain compliance with security policies"],
        ]],
      ]],
      ["Database Performance Tuning", [
        ["Database Performance Tuning", [
          ["Execution Plan Analysis", "Read and interpret actual and estimated execution plans to identify performance bottlenecks and optimization opportunities"],
          ["Index Maintenance", "Manage index fragmentation through rebuilds and reorganizations, identify missing indexes, and remove unused indexes"],
          ["Statistics Management", "Maintain accurate statistics for query optimizer decisions, understand histogram analysis, and implement appropriate update strategies"],
          ["Wait Statistics Analysis", "Analyze wait types to diagnose performance issues related to I/O, CPU, memory, and locking contention"],
        ]],
      ]],
    ],
  },
  {
    id: "technical-project-manager",
    label: "Technical Project Manager",
    domains: [
      ["Requirements & Process Modeling", [
        ["Project Scope & Requirements Management", [
          ["Requirements Definition & Clarification", "Techniques for eliciting, documenting, and validating technical requirements from diverse stakeholders, including user stories, acceptance criteria, and functional specifications."],
          ["Scope Control & Change Management", "Methods for establishing project boundaries, managing scope creep through formal change control processes, and balancing stakeholder requests against project constraints."],
        ]],
      ]],
      ["Project Planning & Estimation", [
        ["Project Planning & Estimation", [
          ["Estimation Techniques & Uncertainty", "Approaches for estimating technical work including story points, t-shirt sizing, three-point estimation, and handling uncertainty through buffers and confidence intervals."],
          ["Capacity Planning & Resource Allocation", "Methods for assessing team capacity, accounting for availability and velocity, allocating resources across competing priorities, and balancing workload distribution."],
          ["Project Scheduling & Critical Path", "Techniques for creating realistic project schedules, identifying critical path dependencies, managing parallel work streams, and adjusting timelines based on constraints."],
        ]],
        ["Risk & Dependency Management", [
          ["Risk Identification & Mitigation", "Processes for identifying technical and organizational risks, assessing likelihood and impact, developing mitigation strategies, and monitoring risk triggers throughout the project lifecycle."],
          ["Dependency Coordination & Sequencing", "Techniques for mapping dependencies between teams, systems, and deliverables; coordinating handoffs; and managing the sequencing of interdependent work to prevent bottlenecks."],
        ]],
      ]],
      ["People Management & Leadership", [
        ["People Management & Leadership", [
          ["Employee Onboarding & Development", "Strategies for integrating new team members into technical projects, creating learning paths, providing mentorship, and accelerating time-to-productivity."],
          ["Performance Management & Feedback", "Techniques for setting clear expectations, providing regular constructive feedback, conducting performance reviews, and coaching team members to improve technical and collaboration skills."],
          ["Team Leadership & Delegation", "Approaches for delegating technical tasks effectively, empowering team members with appropriate autonomy, and building leadership capacity within the team."],
          ["Conflict Resolution & Employee Relations", "Methods for identifying team conflicts early, facilitating difficult conversations, mediating disputes, and maintaining team cohesion under project pressure."],
        ]],
      ]],
      ["Talent Management & HR for Technical Leaders", [
        ["Talent Management & HR", [
          ["Recruitment & Selection", "Best practices for defining role requirements, screening candidates, conducting technical interviews, assessing cultural fit, and making hiring recommendations."],
          ["Compensation & Benefits", "Understanding of compensation philosophy, salary bands, equity and bonus structures, and how to advocate for fair compensation for team members."],
          ["Diversity & Legal Compliance", "Principles of building diverse teams, recognizing unconscious bias, ensuring equitable treatment, and understanding relevant employment laws and HR policies."],
        ]],
      ]],
      ["Organisational Strategy & Stakeholder Management", [
        ["Organizational Strategy & Structure", [
          ["Organizational Structure & Design", "Understanding how organizational structures impact project execution, navigating matrix organizations, and working effectively across functional boundaries."],
          ["Strategic Planning & Goal Setting", "Connecting project objectives to broader organizational goals, contributing to strategic planning processes, and ensuring project outcomes deliver business value."],
          ["Stakeholder Management & Communication", "Identifying and analyzing stakeholders, tailoring communication to different audiences, managing expectations, and building influential relationships across the organization."],
        ]],
        ["Decision Making & Governance", [
          ["Critical Decision Making Under Pressure", "Frameworks for making high-stakes decisions under uncertainty, evaluating trade-offs, knowing when to escalate, and communicating decisions effectively."],
          ["Budget Management & Financial Control", "Creating and managing project budgets, tracking expenditures, forecasting costs, managing vendor contracts, and reporting financial status to stakeholders."],
        ]],
      ]],
      ["Process Improvement & Change Management", [
        ["Operational Excellence & Process Management", [
          ["Process Improvement & Optimization", "Methods for analyzing existing workflows, identifying bottlenecks and inefficiencies, implementing process improvements, and measuring the impact of changes."],
          ["Quality Management & Control", "Establishing quality standards, implementing testing strategies, conducting code reviews, managing technical debt, and ensuring deliverables meet acceptance criteria."],
          ["Change Management & Adoption", "Planning for organizational change, managing user adoption of new systems, training stakeholders, and ensuring smooth transitions from old to new processes or technologies."],
        ]],
      ]],
      ["Technical Architecture for Delivery Leaders", [
        ["Technical Architecture Systems", [
          ["System Architecture Understanding", "Fundamental knowledge of system architecture patterns, microservices vs monoliths, API design, database design, and how architectural decisions impact project scope and timeline."],
          ["Technical Feasibility Assessment", "Ability to evaluate technical proposals for feasibility, assess technical debt implications, and understand when technical complexity requires additional time or resources."],
          ["Integration Dependencies", "Understanding of how systems integrate, API contracts, data flows between services, and the project implications of technical integration points."],
        ]],
      ]],
      ["Agile Delivery", [
        ["Agile Delivery Methodologies", [
          ["Agile Ceremonies Facilitation", "Running effective sprint planning, daily standups, sprint reviews, and retrospectives; adapting ceremonies to team needs while maintaining Agile principles."],
          ["Backlog Management", "Maintaining a prioritized product backlog, writing and refining user stories, managing technical debt items, and balancing feature work with operational needs."],
          ["Agile Metrics Velocity", "Tracking and interpreting Agile metrics like velocity, burndown, cycle time, and throughput to forecast delivery and identify process improvements."],
        ]],
      ]],
    ],
  },
  {
    id: "ui-engineer",
    label: "UI Engineer",
    domains: [
      ["React", [
        ["React Fundamentals", [
          ["JSX & Rendering", "Write JSX syntax with proper element composition, conditional rendering, list rendering with keys, and fragment usage"],
          ["Component State & useState", "Manage component state using useState hook, understanding state updates, batching, and functional updates"],
          ["Effects & Lifecycle", "Control side effects and component lifecycle using useEffect with proper dependency arrays and cleanup functions"],
          ["Event Handling", "Handle user interactions with synthetic events, event delegation, and proper event handler patterns in React"],
        ]],
        ["React Hooks", [
          ["useCallback & useMemo", "Optimize component performance using useCallback to memoize functions and useMemo to memoize expensive computations"],
          ["useReducer", "Manage complex state logic with useReducer, defining actions, reducers, and handling state transitions predictably"],
          ["useContext", "Share state across component trees using useContext and Context API without prop drilling"],
          ["Custom Hooks", "Extract and reuse stateful logic by creating custom hooks that encapsulate behavior and side effects"],
        ]],
        ["Advanced React Patterns", [
          ["Refs & forwardRef", "Access DOM nodes and component instances using useRef, and expose component APIs using forwardRef and useImperativeHandle"],
          ["Error Boundaries", "Implement error boundaries to catch JavaScript errors in component trees and display fallback UIs"],
        ]],
      ]],
      ["HTML & CSS", [
        ["HTML Semantics & Accessibility", [
          ["Semantic HTML", "Structure content with semantic HTML5 elements like header, nav, main, article, section, and aside for meaningful document structure"],
          ["Accessibility & ARIA", "Implement accessibility best practices using ARIA roles, states, and properties, keyboard navigation, focus management, and screen reader compatibility"],
        ]],
        ["CSS Layout & Responsive Design", [
          ["Flexbox", "Build flexible one-dimensional layouts using Flexbox with proper alignment, distribution, wrapping, and ordering of flex items"],
          ["CSS Grid", "Create complex two-dimensional layouts with CSS Grid using grid templates, areas, auto-placement, and responsive grid patterns"],
          ["Responsive Design", "Design responsive interfaces using mobile-first approach, media queries, fluid typography, flexible images, and container queries"],
        ]],
      ]],
      ["JavaScript", [
        ["JavaScript Core Concepts", [
          ["Syntax & Compilation", "Understand JavaScript syntax rules, parsing, compilation phases, hoisting, and temporal dead zone behavior"],
          ["Type Conversion & Equality", "Master type coercion rules, implicit and explicit conversion, equality operators (== vs ===), and truthiness/falsiness"],
          ["Execution Flow", "Understand execution contexts, scope chain, lexical scope, and how JavaScript code executes line by line"],
          ["this Keyword", "Determine this binding in different contexts including global, function, method, constructor, and arrow function contexts"],
        ]],
        ["JavaScript Functional Programming", [
          ["Array Methods", "Transform and manipulate arrays using functional methods like map, filter, reduce, find, some, every, and method chaining"],
          ["Closures", "Create and use closures for data privacy, function factories, partial application, and maintaining state in functional patterns"],
        ]],
        ["Modern JavaScript Features", [
          ["Async & Promises", "Handle asynchronous operations using Promises, async/await syntax, error handling with try/catch, and managing concurrent operations"],
          ["Destructuring", "Extract values from objects and arrays using destructuring syntax with default values, rest patterns, and nested destructuring"],
          ["Classes", "Create object-oriented structures using ES6 class syntax with constructors, methods, inheritance, and static members"],
          ["Modules", "Organize code using ES6 modules with import/export syntax, named and default exports, and module bundling concepts"],
          ["Regular Expressions", "Match and manipulate text patterns using regular expressions with proper syntax, flags, and methods like test, match, and replace"],
        ]],
      ]],
      ["Design Systems & Component Libraries", [
        ["Design Systems", [
          ["Design Tokens", "Define and implement design tokens for colors, typography, spacing, and other design primitives that ensure visual consistency"],
          ["Component API Design", "Design flexible component APIs with props, composition patterns, render props, and compound components for maximum reusability"],
          ["Theming & Variants", "Implement theming systems with CSS variables, theme providers, and component variants for different contexts and brands"],
          ["Component Documentation", "Document components with usage examples, prop tables, accessibility guidelines, and interactive playgrounds using tools like Storybook"],
        ]],
      ]],
      ["Web Performance & Build Tooling", [
        ["Performance Optimization", [
          ["Code Splitting & Lazy Loading", "Implement code splitting with dynamic imports and React.lazy to reduce initial bundle size and load code on demand"],
          ["Bundle Optimization", "Analyze and optimize bundle size using webpack bundle analyzer, tree shaking, and proper dependency management"],
          ["Asset Optimization", "Optimize images, fonts, and other assets using compression, modern formats (WebP, AVIF), lazy loading, and CDN delivery"],
          ["Performance Monitoring", "Measure and monitor performance metrics like Core Web Vitals (LCP, FID, CLS), Time to Interactive, and implement performance budgets"],
        ]],
      ]],
      ["Client-Side State Management", [
        ["State Management", [
          ["Global State Patterns", "Manage global application state using libraries like Redux, Zustand, or Jotai with proper action patterns and state normalization"],
          ["Server State Management", "Handle server state and data fetching using libraries like React Query or SWR with caching, invalidation, and optimistic updates"],
          ["Form State Management", "Manage complex form state using libraries like React Hook Form or Formik with validation, submission handling, and error management"],
          ["URL State & Routing", "Synchronize application state with URL using React Router or similar, managing query parameters, route parameters, and navigation state"],
        ]],
      ]],
      ["Automated Testing for Engineers", [
        ["Testing Quality", [
          ["Component Testing", "Write unit and integration tests for React components using React Testing Library with user-centric queries and assertions"],
          ["User Interaction Testing", "Test user interactions, form submissions, and async behavior using testing library utilities and proper async handling"],
          ["Mocking Strategies", "Mock API calls, modules, and external dependencies using Jest mocks, MSW, or similar tools for isolated testing"],
          ["E2E Testing", "Write end-to-end tests using Cypress or Playwright to test critical user journeys and cross-browser compatibility"],
        ]],
      ]],
    ],
  },
  // ---------------------------------------------------------------------------------------------
  // Custom courses (not GQ). Topic text = what you'll learn.
  {
    id: "jmeter-performance",
    label: "JMeter Performance Testing",
    custom: true,
    domains: [
      ["Performance Testing Foundations", [
        ["Week 1: Foundations", [
          ["Performance Test Types & KPIs", "Explain what performance testing measures, choose the right test type (load, stress, spike, soak, volume, scalability, baseline) and report the right KPIs"],
          ["Workload Modelling, Little's Law & NFRs", "Turn a vague business ask into a workload model, size virtual users with Little's Law, and write pass/fail NFRs"],
        ]],
        ["Week 2: JMeter Essentials", [
          ["Test Plan Elements & Execution Order", "Build a JMeter test plan, know what each element does, the order elements run in and how scope works"],
          ["Recording, CLI Runs & HTML Reports", "Record a flow with the HTTP(S) Test Script Recorder, clean it up, and run it in CLI mode to produce the HTML dashboard"],
        ]],
      ]],
      ["Scripting & Correlation", [
        ["Week 3: Test Design & Correlation", [
          ["Correlation, Regex & Extractors", "Capture dynamic server values with the right extractor and regular expressions so scripts run for many users"],
          ["Parameterization & Test Design", "Feed per-user data with CSV and functions, control think time and pacing, and build modular, environment-independent scripts"],
        ]],
        ["Week 4: Advanced JMeter & Groovy", [
          ["Groovy & JSR223 Scripting", "Use JSR223 elements with Groovy for logic the GUI cannot handle, using vars, props, prev, sampler and log correctly"],
          ["Logic Controllers, Thread Groups & Workload Models", "Control flow with logic controllers, pick the right thread group, and understand open vs closed workload models"],
        ]],
      ]],
      ["APIs, CI & Monitoring", [
        ["Week 5: API Testing & CI", [
          ["API Performance Testing", "Load test REST APIs with auth, chaining, assertions and token handling"],
          ["Performance Testing in CI/CD", "Run performance tests in a pipeline and fail the build when NFRs are missed"],
        ]],
        ["Week 6: Monitoring & Analysis", [
          ["Server Monitoring & Bottleneck Analysis", "Watch server metrics during a test, read the HTML report and find the first bottleneck"],
          ["Client-Side Performance", "Measure what the browser user feels with Lighthouse, Core Web Vitals and the WebDriver Sampler"],
        ]],
      ]],
      ["Scaling & Performance Engineering", [
        ["Week 7: Cloud & Distributed Testing", [
          ["Distributed Load Testing on AWS", "Generate more load than one machine can with a JMeter controller and workers on AWS EC2, safely and cheaply"],
        ]],
        ["Week 8: Performance Engineering", [
          ["JVM Basics & Thread Dump Analysis", "Understand the JVM heap and GC, take thread dumps and diagnose lock contention, deadlocks, pool exhaustion and high CPU"],
          ["Heap Dumps, Memory Leaks & GC Logs", "Take and analyze heap dumps and GC logs to prove and fix memory leaks"],
        ]],
      ]],
      ["AI, Capstone & Career", [
        ["Week 9: AI in Performance", [
          ["AI in Performance Testing & Engineering", "Use AI assistants and agents to speed up modelling, scripting, analysis and RCA while verifying every number"],
        ]],
        ["Week 10: Capstone & Career", [
          ["Capstone Project, Interviews & Career", "Prove everything in one portfolio project, then turn it into interview stories and a strong resume"],
        ]],
      ]],
    ],
  },
  {
    id: "datadog-observability",
    label: "Datadog Zero to Hero",
    custom: true,
    domains: [
      ["Foundations & Setup", [
        ["Fundamentals & Lab Setup", [
          ["Observability Fundamentals", "Explain observability, the signals (metrics, logs, traces, profiles), golden signals, tags and SLIs/SLOs"],
          ["Lab Setup: AWS VM & Datadog Account", "Set up a Datadog account on the right site, manage API and application keys, and launch a lab VM"],
        ]],
        ["Cloud Integrations", [
          ["AWS Integration", "Connect AWS to Datadog with an IAM role, control CloudWatch metric flow and cost, and ship CloudWatch logs"],
          ["GCP Integration", "Connect Google Cloud with service account impersonation and collect metrics and logs"],
        ]],
        ["The Datadog Agent", [
          ["Datadog Agent on Linux & Windows", "Install, configure and troubleshoot Agent 7 and its checks on Linux and Windows"],
        ]],
      ]],
      ["APM, Kubernetes & Databases", [
        ["Tracing", [
          ["APM & Distributed Tracing", "Trace requests across Java services, read flame graphs, and use unified service tagging and RED metrics"],
        ]],
        ["Kubernetes & Databases", [
          ["Kubernetes Observability", "Run Datadog on Kubernetes with Helm or the Operator, and inject the Java tracer without rebuilding images"],
          ["Database Monitoring", "Find slow queries, explain plans and waits with Database Monitoring, linked to traces"],
        ]],
      ]],
      ["Production Debugging & Custom Metrics", [
        ["Debugging in Production", [
          ["Continuous Profiler", "Use the Java profiler to find CPU hot spots, memory leaks, lock contention and release regressions"],
          ["Live Debugging & Dynamic Instrumentation", "Add probes to running Java code to capture values, metrics and spans without a redeploy"],
        ]],
        ["Custom Metrics", [
          ["Custom Metrics", "Send business metrics with DogStatsD, the API and OpenMetrics, and control cardinality and cost"],
        ]],
      ]],
      ["Dashboards, Notebooks & Logs", [
        ["Visualizing Data", [
          ["Dashboards", "Design dashboards that answer one question fast, with the right widgets and template variables"],
          ["Notebooks & Scheduled Reports", "Use notebooks for investigations and postmortems, and schedule dashboard reports"],
        ]],
        ["Logs", [
          ["Log Management", "Collect, parse, index, secure and turn logs into metrics, correlated with traces"],
        ]],
      ]],
      ["Alerting, Testing & Automation", [
        ["Alerting & Synthetics", [
          ["Alerting Without the Noise", "Build actionable, low-noise monitors and SLOs with the right monitor types"],
          ["Synthetic Monitoring", "Test endpoints and user journeys from around the world with API, multistep, SSL and browser tests"],
        ]],
        ["Delivery & Automation", [
          ["CI/CD Visibility & DORA Metrics", "Watch build pipelines and measure delivery with the four DORA metrics"],
          ["Event Management & AIOps Automation", "Correlate alerts into cases and automate safe fixes with Workflow Automation"],
        ]],
        ["Tools & Capstone", [
          ["Monitoring & Testing Tools at a Glance", "Know every Datadog monitoring and testing tool, including RUM, Error Tracking, Continuous Testing and more"],
          ["Capstone Project & Cost Control", "Observe a mini shop end to end and keep Datadog and cloud costs under control"],
        ]],
      ]],
    ],
  },
  {
    id: "messaging-queues",
    label: "Messaging Queues & Event Streaming",
    custom: true,
    domains: [
      ["Messaging Foundations", [
        ["Messaging Fundamentals", [
          ["Introduction to Messaging Queues", "Explain what a messaging queue is, why teams use one, synchronous vs asynchronous communication, point-to-point vs publish/subscribe and the core terms"],
        ]],
        ["Messaging Architecture", [
          ["Messaging Architecture & Message Structure", "Follow a message from producer to consumer and describe what a message contains"],
          ["Delivery Guarantees, Persistence & Ordering", "Explain at-most-once, at-least-once and exactly-once delivery, idempotency, persistence and message ordering"],
        ]],
      ]],
      ["IBM MQ & MSMQ", [
        ["IBM MQ", [
          ["IBM MQ Architecture & Queues", "Describe queue managers, local, remote, transmission and dead-letter queues, channels and listeners"],
          ["IBM MQ Administration & Troubleshooting", "Use MQSC commands and the sample programs to create queues, send and receive messages, and troubleshoot common MQ problems"],
        ]],
        ["Microsoft MSMQ", [
          ["Microsoft Message Queuing (MSMQ)", "Work with private, public and transactional MSMQ queues using PowerShell and .NET, and troubleshoot common MSMQ problems"],
        ]],
      ]],
      ["Apache Kafka", [
        ["Kafka", [
          ["Kafka Fundamentals & Topics", "Explain Kafka's architecture and topics, and create, produce to and consume from a topic with the command-line tools"],
          ["Partitions, Consumer Groups, Offsets & Retention", "Explain how partitions, keys, consumer groups, offsets and retention work together"],
        ]],
      ]],
      ["Operations, Design & Capstone", [
        ["Operations", [
          ["Messaging Operations & Troubleshooting", "Diagnose queue build-up, poison messages, duplicates and consumer lag, handle dead-letter queues and retries, and monitor message flow"],
        ]],
        ["Design & Capstone", [
          ["Choosing IBM MQ, MSMQ or Kafka", "Compare IBM MQ, MSMQ and Kafka and choose the right one for a business need"],
          ["Capstone: Enterprise Order Processing", "Design, build and troubleshoot a messaging solution for an order, payment and inventory system"],
        ]],
      ]],
    ],
  },
  {
    id: "fintech-banking",
    label: "Fintech: Banking & Transaction Processing",
    custom: true,
    domains: [
      ["Banking Foundations", [
        ["Banks and Products", [
          ["Introduction to Banking and Financial Services", "Explain money, the types of banks and financial institutions, and who regulates them"],
          ["How Banks Operate", "Explain how banks earn money, read a bank balance sheet, and describe the main banking departments"],
          ["Banking Products and Customer Accounts", "Describe accounts, loans, cards and wallets, and the customer and account lifecycle"],
        ]],
        ["Transactions and Ledgers", [
          ["Introduction to Financial Transactions", "Classify transactions by type, direction, channel and financial impact"],
          ["Transaction Processing Fundamentals", "Trace a transaction from initiation through authorization, posting, clearing and settlement"],
          ["Banking Accounting and Ledgers", "Record transactions with double-entry bookkeeping and explain ledger and available balances"],
        ]],
      ]],
      ["Payments, Settlement & Compliance", [
        ["Payment Rails", [
          ["Payment Systems and Payment Rails", "Compare ACH, RTGS, wires, instant payments and card networks, and choose the right rail"],
          ["Card Payment Processing", "Follow a card payment across merchant, acquirer, network and issuer, including fees and chargebacks"],
          ["Bank Transfers and Cross-Border Payments", "Explain domestic transfers, SWIFT, ISO 20022, correspondent banking, FX and sanctions screening"],
        ]],
        ["Operations and Compliance", [
          ["Clearing, Settlement and Reconciliation", "Distinguish clearing from settlement and reconcile ledger, processor and settlement records"],
          ["Transaction Exceptions and Dispute Management", "Investigate failed, duplicate and stuck transactions, refunds, reversals and disputes"],
          ["Financial Risk, Fraud and Regulatory Compliance", "Identify financial risks, fraud patterns and KYC, AML, sanctions and PCI DSS requirements"],
        ]],
      ]],
      ["Financial Systems Engineering", [
        ["Architecture and Reliability", [
          ["Core Banking Systems and Financial Architecture", "Describe core banking components, legacy and modern architectures, and open banking"],
          ["Advanced Transaction Processing and Reliability", "Prevent double spending with idempotency, state machines, sagas and precise money handling"],
          ["Financial Messaging and Systems Integration", "Work with ISO 8583, ISO 20022 and SWIFT messages, and integrate payment systems safely"],
        ]],
        ["Security, Testing and Innovation", [
          ["Financial System Security and Fraud Detection", "Apply access controls, maker-checker, tokenization, key management and fraud detection"],
          ["Financial System Testing and Production Readiness", "Test ledger integrity, payments and recovery, and prepare a financial system for production"],
          ["Emerging Fintech Technologies and Financial Innovation", "Evaluate open finance, real-time payments, AI in banking, blockchain and CBDCs"],
        ]],
      ]],
    ],
  },
  {
    id: "sdlc-delivery",
    label: "SDLC: Integration to Production Readiness",
    custom: true,
    domains: [
      ["SDLC Foundations", [
        ["Lifecycle and Integration", [
          ["Introduction to the Software Development Lifecycle", "Explain SDLC stages, methodologies, roles, requirements and environments"],
          ["Introduction to Software Integration", "Connect frontend, backend and database through APIs, HTTP and data contracts"],
        ]],
        ["Testing and Documentation", [
          ["Software Testing Fundamentals", "Test an application, cover edge cases and write clear defect reports"],
          ["Documentation Fundamentals", "Write a README and guides that let another engineer install and run the application"],
        ]],
      ]],
      ["Integration, Testing & UAT", [
        ["Integration and QA", [
          ["Application and System Integration", "Integrate frontend, backend, database and external services, and troubleshoot failures"],
          ["Integration Testing and Quality Assurance", "Build automated integration, API and end-to-end tests, and manage regression and defects"],
        ]],
        ["Acceptance and Documentation", [
          ["User Acceptance Testing", "Plan and run UAT with Given/When/Then scenarios, traceability and formal sign-off"],
          ["Technical and Functional Documentation", "Produce requirements, diagrams, API docs, ADRs, test reports and release notes"],
        ]],
      ]],
      ["Reliability, Release & Ownership", [
        ["Reliability and Governance", [
          ["Advanced Integration and System Reliability", "Build resilient integrations with async messaging, retries, idempotency and tracing"],
          ["Advanced Testing and UAT Governance", "Lead risk-based testing and UAT with entry and exit criteria and go/no-go decisions"],
        ]],
        ["Release and Ownership", [
          ["Release Management and Production Readiness", "Release safely with CI/CD, quality gates, feature flags, migrations and rollback"],
          ["Documentation Governance and Engineering Ownership", "Own documentation, runbooks and handover so another team can run the system"],
        ]],
      ]],
    ],
  },
];

// Learning areas with 0 GQ bank questions ("Gap area" in GQ). Topics in these areas are
// shown as "Not covered in the GQ as yet".
const GAP_AREAS: Partial<Record<PathId, string[]>> = {
  "dotnet-engineer": ["Entity Framework Core", "Web API & REST", "Testing Quality"],
  "data-engineer": ["Python Data Engineering", "SQL Advanced Optimization"],
  "data-engineer-aws": ["AWS Data Services", "Data Modeling", "Workflow Orchestration"],
  "full-stack-engineer": ["CSS Responsive Design", "HTTP & REST APIs", "Databases & SQL", "Testing Quality"],
  sdet: ["Test Automation Frameworks", "API Testing", "CI/CD Integration"],
  "sql-server-dba": ["SQL Server Administration", "Database Performance Tuning"],
  "technical-project-manager": ["Technical Architecture Systems", "Agile Delivery Methodologies"],
  "ui-engineer": ["Design Systems", "Performance Optimization", "State Management", "Testing Quality"],
};

// ---------------------------------------------------------------------------
// Derived shapes

export interface PathTopic {
  slug: string;
  title: string;
  expects: string;
  domain: string;
  area: string;
  /** True when GQ has no bank questions for this topic yet. */
  notCovered: boolean;
  /** Set when an existing JavaScript / React topic covers this one (real content, keeps progress). */
  link?: TopicLink;
  /** Position in the GQ curriculum listing (before study ordering). Master quotas use this order, so
   *  re-ordering topics for study never changes how many questions each topic gets. */
  curriculumIndex: number;
}

export interface PathArea {
  name: string;
  notCovered: boolean;
  /** Existing JavaScript / React topics shown as extra cards in this area. */
  extras: TopicLink[];
  topics: PathTopic[];
}

export interface PathDomain {
  name: string;
  areas: PathArea[];
}

export interface LearningPath {
  id: PathId;
  label: string;
  /** Our own course, not linked to the GQ — show "what you'll learn" and no GQ wording */
  custom: boolean;
  domains: PathDomain[];
  topics: PathTopic[];
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function build(raw: RawPath): LearningPath {
  const used = new Set<string>();
  const gaps = new Set(GAP_AREAS[raw.id] ?? []);
  const links = TOPIC_LINKS[raw.id] ?? {};
  const extras = AREA_EXTRAS[raw.id] ?? {};
  const topics: PathTopic[] = [];
  const domains: PathDomain[] = raw.domains.map(([domainName, areas]) => ({
    name: domainName,
    areas: areas.map(([areaName, rawTopics]) => ({
      name: areaName,
      notCovered: gaps.has(areaName),
      extras: extras[areaName] ?? [],
      topics: rawTopics.map(([title, expects]) => {
        // Slugs are unique within a path; prefix with the domain if a title repeats.
        let slug = slugify(title);
        if (used.has(slug)) slug = `${slugify(domainName)}-${slug}`;
        used.add(slug);
        const t: PathTopic = {
          slug,
          title,
          expects,
          domain: domainName,
          area: areaName,
          notCovered: gaps.has(areaName),
          link: links[title],
          curriculumIndex: topics.length,
        };
        topics.push(t);
        return t;
      }),
    })),
  }));
  return { id: raw.id, label: raw.label, custom: Boolean(raw.custom), domains, topics };
}

/**
 * Study order: the order students should work through each path's skill domains (listed domains
 * first, in this order; any others keep their place after them), and topics within an area. The raw
 * data above follows the GQ curriculum's listing order. Applied after build, so slugs never change.
 */
const STUDY_ORDER: Partial<Record<PathId, string[]>> = {
  "ui-engineer": ["HTML & CSS", "JavaScript", "React"],
  "full-stack-engineer": ["HTML & CSS", "JavaScript", "React", "Java", "SQL", "HTTP & REST APIs", "Unix"],
  "dotnet-engineer": ["C# Language", "SQL", "ASP.NET Core", "JavaScript"],
  "data-engineer": ["SQL", "Python", "Data Architecture", "ETL Testing", "Power BI", "Microsoft Azure"],
  "data-engineer-aws": ["SQL", "Python", "Data Architecture", "ETL Testing", "AWS"],
  "sql-server-dba": ["SQL", "Data Architecture", "AWS", "Java"],
};
const TOPIC_STUDY_ORDER: Partial<Record<PathId, Record<string, string[]>>> = {
  "dotnet-engineer": {
    "JavaScript Core Language": ["Syntax & Parsing", "Type System & Equality", "Execution Flow & Recursion", "Arrays & Higher-Order Functions", "Regular Expressions"],
    "Advanced JavaScript Concepts": ["Closures & Scope", "this Keyword & Context", "Destructuring", "Classes & Inheritance", "Async, Promises & Event Loop", "Modules & Dynamic Imports"],
  },
  "full-stack-engineer": {
    "JavaScript Core Concepts": ["Type Conversion & Syntax", "Execution Flow & Regex", "Arrays & Higher-Order Functions"],
    "Advanced JavaScript": ["Closures & Scope", "Modern ES6+ Features", "Async & Promises"],
  },
  "ui-engineer": {
    "Modern JavaScript Features": ["Destructuring", "Classes", "Modules", "Async & Promises", "Regular Expressions"],
  },
};

const rank = (order: string[], name: string) => {
  const i = order.indexOf(name);
  return i < 0 ? order.length : i;
};

function inStudyOrder(path: LearningPath): LearningPath {
  const order = STUDY_ORDER[path.id] ?? [];
  const topicOrder = TOPIC_STUDY_ORDER[path.id] ?? {};
  const domains = [...path.domains]
    .map((d, i) => ({ d, i }))
    .sort((x, y) => rank(order, x.d.name) - rank(order, y.d.name) || x.i - y.i)
    .map(({ d }) => ({
      ...d,
      areas: d.areas.map((a) => {
        const o = topicOrder[a.name];
        if (!o) return a;
        const topics = a.topics.map((t, i) => ({ t, i })).sort((x, y) => rank(o, x.t.title) - rank(o, y.t.title) || x.i - y.i).map(({ t }) => t);
        return { ...a, topics };
      }),
    }));
  const topics = domains.flatMap((d) => d.areas.flatMap((a) => a.topics));
  return { ...path, domains, topics };
}

export const learningPaths: LearningPath[] = RAW.map(build).map(inStudyOrder);

if (process.env.NODE_ENV !== "production") {
  for (const [id, map] of Object.entries(AREA_EXTRAS)) {
    const path = learningPaths.find((p) => p.id === id);
    for (const name of Object.keys(map ?? {})) {
      if (!path?.domains.some((d) => d.areas.some((a) => a.name === name))) {
        console.warn(`[learning paths] extras area not found: ${id} / ${name}`);
      }
    }
  }
  for (const [id, map] of Object.entries(TOPIC_LINKS)) {
    const path = learningPaths.find((p) => p.id === id);
    for (const title of Object.keys(map ?? {})) {
      if (!path?.topics.some((t) => t.title === title)) {
        console.warn(`[learning paths] linked topic not found: ${id} / ${title}`);
      }
    }
  }
  for (const [id, names] of Object.entries(GAP_AREAS)) {
    const path = learningPaths.find((p) => p.id === id);
    for (const n of names ?? []) {
      if (!path?.domains.some((d) => d.areas.some((a) => a.name === n))) {
        console.warn(`[learning paths] gap area not found: ${id} / ${n}`);
      }
    }
  }
}

export function getLearningPath(id: string): LearningPath | undefined {
  return learningPaths.find((p) => p.id === id);
}
