import type { Lesson } from "../types";

// Custom course (not GQ): Datadog Zero to Hero. Written from the course document provided by the team.
// Generated from structured data — edit the lesson text here directly.
export const datadogLessons: Lesson[] = [
  {
    "slug": "observability-fundamentals",
    "title": "Observability Fundamentals",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Observability means you can answer \"what is broken and why?\" from the data your systems emit, without logging into servers and guessing. Use case 1: Checkout errors spike at 2 am and the on-call engineer finds the cause from a trace instead of SSHing into ten servers. Use case 2: Only iPhone users in Brazil are slow, a problem nobody wrote an alert for, and tags let you slice the data to find it. Use case 3: Leadership asks whether the service meets its reliability target, and an SLO answers in one number. Everything else in this course builds on these fundamentals."
      },
      {
        "heading": "How to use this course",
        "content": "This is a self-study version of the Udemy course \"Datadog Zero to Hero: Production Observability\" (17 sections, 66 lectures, about 9 hours), rewritten for a total beginner, with Java examples and a hands-on lab per module. By the end you will be able to connect Datadog to AWS, GCP and Kubernetes, use APM, tracing and the profiler to find slow code, CPU spikes and memory leaks, build dashboards and low-noise alerts, monitor user journeys with Synthetics and automate fixes with Workflow Automation. For each module: read the concepts (15 to 30 minutes), do the lab in your own environment (do not skip it; Datadog is learned by clicking and breaking things), take the topic test, and write 3 lines in a notebook: what you did, what broke and how you fixed it. Plan on 6 to 8 hours a week over 8 weeks, or 12 to 15 hours a week on a 4-week fast track. Start your 14-day Datadog trial on the day you begin the lab setup module, not before, so the trial-heavy modules (APM, profiler, logs, Synthetics) fall inside it."
      },
      {
        "heading": "What you need",
        "content": "A Datadog account (14-day free trial), an AWS account (free-tier credits or free-tier-eligible instances cover most labs; what's included depends on when your account was created, so check the AWS Free Tier page), an optional GCP account (only for the GCP module; new users get $300 credit), a laptop with a terminal, Java 17+ and Maven for the APM, profiler and custom metric labs, Docker and kind or minikube for Kubernetes labs, and a GitHub account for the CI/CD and AIOps labs."
      },
      {
        "heading": "Words you will see everywhere",
        "content": "Host: a server or VM. Agent: Datadog's collector program. Metric: a number over time. Log: a text line an app writes. Trace: the path one request takes through your services. Span: one step inside a trace. Tag: a key:value label such as env:prod."
      },
      {
        "heading": "How Datadog fits together",
        "content": "Everything in Datadog is one of four stages: collecting data (Agent, integrations, tracers), storing and processing it, visualizing it (dashboards, notebooks), and acting on it (monitors, alerts, automation). When you feel lost, ask: am I collecting, storing, or acting?"
      },
      {
        "heading": "The three pillars (plus one)",
        "content": "1. Metrics — numbers sampled over time, such as CPU 92% or 340 requests/sec; they answer \"is something wrong?\". 2. Logs — timestamped text events, such as ERROR Payment failed: timeout; they answer \"what exactly happened?\". 3. Traces — one request's path across services, such as checkout > payment > DB taking 2.4 s; they answer \"where is it slow?\". 4. Profiles — which code uses CPU and memory, such as OrderService.calc() at 60% CPU; they answer \"which line of code?\"."
      },
      {
        "heading": "Key ideas to remember",
        "content": "Golden signals: latency, traffic, errors and saturation. If you monitor nothing else, monitor these: together they show whether users are being served, and almost every outage moves at least one of them. Tags are the glue: env:prod, service:checkout and team:payments let you filter and group everything. Bad tagging is the number one beginner mistake: if one service says env:prod and another environment:production, a filter on env:prod silently leaves the second one out. Monitoring vs observability: monitoring tells you a known thing broke (disk full); observability helps with unknown problems, because rich, tagged data lets you ask new questions you never wrote an alert for. SLI and SLO: an SLI is a measurement (99.2% of requests under 500 ms); an SLO is the target (99% over 30 days)."
      },
      {
        "heading": "Hands-on lab: no account needed",
        "content": "1. Draw your own version of the four-stage picture for an app you know, even a hobby project. 2. For that app, list one metric, one log line and one trace you would want during an outage. 3. Write three tags you would put on everything, for example env, service and team. 4. Refresh the basics if needed: SSH into a Linux box, run top, df -h and systemctl status, and run a Spring Boot hello-world with mvn spring-boot:run."
      }
    ]
  },
  {
    "slug": "lab-setup-aws-vm-and-datadog-account",
    "title": "Lab Setup: AWS VM & Datadog Account",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Every later lab needs a VM sending data to a correctly configured Datadog account. Use case 1: An install command points at the wrong Datadog site and no data ever appears. Use case 2: Someone pastes an application key where an API key belongs and wonders why the Agent cannot send data. Use case 3: A lab VM is open to the whole internet on SSH because the security group was left wide open. Getting the account, keys and VM right once saves hours of confusion later."
      },
      {
        "heading": "Concepts",
        "content": "Datadog site: your account lives in one region (US1 datadoghq.com, EU datadoghq.eu, US3, US5 and others). Every install command must use your site, or data is rejected or sent to the wrong region. Find it in the URL after you log in. API key vs application key: the API key lets agents send data; the application key lets scripts read and change your account (dashboards, monitors). Treat both like passwords: anyone holding your API key can send data that lands in (and is billed to) your account, and an application key paired with it can read or delete your dashboards and monitors. EC2 basics: a VM with a key pair (for SSH) and a security group (a firewall). Agents only make outbound HTTPS calls, so you do not need to open any inbound ports for Datadog."
      },
      {
        "heading": "Hands-on lab: account and VM",
        "content": "1. Sign up for the Datadog free trial, pick the site closest to you and note it. 2. Go to Organization Settings > API Keys and create a key named lab-key, then copy it somewhere safe. 3. In AWS, launch an EC2 instance: Ubuntu 22.04 or 24.04, t3.small (2 GB RAM; t2.micro is too small for the Agent plus a Java app), a new key pair, and a security group allowing SSH (port 22) from My IP only. 4. SSH in with your key. 5. Install Java and Maven for later labs. 6. Add tags to the instance in AWS: env=lab and team=learning, which Datadog picks up in the AWS module. Check yourself: you can SSH in, java -version prints 17, and the Datadog home page shows no hosts yet.",
        "code": "ssh -i lab.pem ubuntu@<public-ip>\nsudo apt update && sudo apt install -y openjdk-17-jdk maven"
      }
    ]
  },
  {
    "slug": "aws-integration",
    "title": "AWS Integration",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The AWS integration pulls metrics, logs and events from more than 90 AWS services without installing anything on them. Use case 1: RDS, Lambda and load balancers cannot run the Agent, but you still need their metrics next to your app's. Use case 2: The Datadog bill jumps because every AWS namespace was enabled by default. Use case 3: Lambda errors are only visible in CloudWatch logs until you ship them to Datadog. Most production systems run on managed cloud services, so this integration is usually the first thing you connect."
      },
      {
        "heading": "Agentless vs Agent",
        "content": "The integration reads CloudWatch through an IAM role, which is good for RDS, S3, Lambda and ELB where you cannot install anything. The Agent runs inside a VM and gives much richer data: metrics every 15 seconds (CloudWatch's are usually 1 to 5 minutes apart and polled every 10), plus per-process data and traces that CloudWatch does not give you. Use both: the integration for services that cannot run the Agent, the Agent for your own VMs."
      },
      {
        "heading": "How it connects",
        "content": "Datadog's CloudFormation template creates an IAM role in your account that Datadog's AWS account is allowed to assume. You never hand over access keys, so there are no long-lived keys to leak."
      },
      {
        "heading": "Metric polling vs Metric Streams",
        "content": "By default Datadog polls CloudWatch about every 10 minutes. CloudWatch Metric Streams push metrics through Kinesis Firehose in 2 to 3 minutes, but cost more on the AWS side, so skip them in labs."
      },
      {
        "heading": "Controlling metric flow and cost",
        "content": "Every namespace you enable creates metrics, and Datadog bills for hosts and custom metrics; for example, each EC2 instance the integration discovers counts as a billable host even without the Agent. Turn off namespaces you do not use, and limit collection by tag, for example only instances tagged datadog:monitored."
      },
      {
        "heading": "CloudWatch logs",
        "content": "The Datadog Forwarder Lambda (or a Firehose delivery stream) subscribes to CloudWatch log groups and ships them to Datadog."
      },
      {
        "heading": "Hands-on lab: connect AWS",
        "content": "1. In Datadog go to Integrations > Amazon Web Services > Add AWS Account, choose the CloudFormation quick-create option, pick your region, paste your API key and launch the stack in the AWS console. 2. Wait 10 to 15 minutes, then open Infrastructure > Host Map; your EC2 instance should appear with an AWS icon and your env:lab tag. 3. Open the integration's Metric Collection tab and disable every service you do not use in the lab (keep EC2, Lambda and later RDS). 4. Add a tag filter so only EC2 instances tagged env:lab are collected. 5. Create a tiny Python hello-world Lambda, run it 5 times, set up the Forwarder for its log group /aws/lambda/<name>, and find the logs under Logs > Explorer with source:lambda. 6. Open the out-of-the-box AWS EC2 Overview dashboard. Check yourself: your VM shows in the Host Map, aws.ec2.cpuutilization has data and the Lambda logs are searchable."
      }
    ]
  },
  {
    "slug": "gcp-integration",
    "title": "GCP Integration",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Many companies run on more than one cloud, and Datadog brings them into one place. Use case 1: A team runs its data jobs on GCP and its web app on AWS, and wants one dashboard for both. Use case 2: Security forbids downloading service account key files, so you need a keyless way to connect. Use case 3: GCP logs need to reach Datadog for search and alerting. The GCP integration works like AWS: read-only access to Cloud Monitoring, without handing over keys. This module is optional if you only use AWS."
      },
      {
        "heading": "Concepts",
        "content": "Service account impersonation: you create a GCP service account, grant it read-only roles, and allow Datadog's own principal to impersonate it. No JSON key file leaves your project, so there is nothing to leak or rotate. Roles needed: Compute Viewer, Monitoring Viewer and Cloud Asset Viewer at minimum (Datadog's setup guide also asks for Browser on the service account's own project, so it can list projects). GCP logs are exported through a Pub/Sub topic (or Dataflow) that Datadog subscribes to. Same rule as AWS: limit which projects, services and labels are collected to control cost."
      },
      {
        "heading": "Hands-on lab: connect GCP",
        "content": "1. In GCP, create a project dd-lab and enable the Cloud Monitoring, Compute Engine and Cloud Resource Manager APIs. 2. Create a service account named datadog-integration and grant it the three viewer roles. 3. In Datadog go to Integrations > Google Cloud Platform > Add GCP Account, copy the Datadog principal shown, and grant it Service Account Token Creator on your service account. 4. Launch a small e2-small VM and, after 10 to 15 minutes, filter the Host Map by cloud_provider:gcp. 5. Stop or delete the VM when done."
      }
    ]
  },
  {
    "slug": "datadog-agent-on-linux-and-windows",
    "title": "Datadog Agent on Linux & Windows",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The Agent is a small program on each host that collects system metrics, logs and traces and sends them to Datadog over HTTPS. Use case 1: A host is missing from Datadog and you need to know whether it is the API key, the site or the firewall. Use case 2: An integration stops reporting after someone edits its YAML with the wrong indentation. Use case 3: Support asks for a flare to debug your Agent. Almost every Datadog feature depends on a healthy Agent, so knowing how to install and troubleshoot it is essential."
      },
      {
        "heading": "Parts of Agent 7",
        "content": "The core collector (metrics and checks), the trace agent (APM, port 8126), DogStatsD (custom metrics, UDP port 8125), the process agent and the log agent."
      },
      {
        "heading": "Config files and checks",
        "content": "On Linux the main file is /etc/datadog-agent/datadog.yaml, and integrations live in /etc/datadog-agent/conf.d/<name>.d/conf.yaml. On Windows they are under C:\\ProgramData\\Datadog\\. Each integration (nginx, postgres, JVM) is a \"check\" that runs every 15 seconds by default. In real companies the Agent is installed by Ansible, Chef, Puppet, Terraform or a golden image, never by hand on 500 servers: hand installs take days and drift apart, so one server ends up with a typo'd key or missing tags that nobody notices."
      },
      {
        "heading": "Hands-on lab: install and break the Agent",
        "content": "1. Open Integrations > Agent > Ubuntu in Datadog, copy the one-line install command (below) and run it on your VM. 2. Check health with sudo datadog-agent status and read the Collector, Forwarder and APM sections. 3. Add host tags, logs and process collection in datadog.yaml (see the next section). 4. Restart with sudo systemctl restart datadog-agent; you should now see your VM's processes in Infrastructure > Processes. 5. Troubleshooting practice: put a wrong API key in datadog.yaml, restart, find the 403 error in the status output and /var/log/datadog/agent.log, then fix it. 6. Run sudo datadog-agent configcheck and sudo datadog-agent flare to see them; a flare is what support asks for. 7. Optional Windows: launch a small Windows Server 2022 EC2, install the Agent MSI with your API key and open the Datadog Agent Manager GUI.",
        "code": "DD_API_KEY=<key> DD_SITE=\"<your site>\" bash -c \"$(curl -L https://install.datadoghq.com/scripts/install_script_agent7.sh)\"\nsudo datadog-agent status"
      },
      {
        "heading": "Agent configuration",
        "content": "Host tags, log collection and process collection in /etc/datadog-agent/datadog.yaml. After any change, restart the Agent: it reads its config files only when it starts, so forgetting to restart is the most common reason a change does nothing.",
        "code": "tags:\n  - env:lab\n  - team:learning\nlogs_enabled: true\nprocess_config:\n  process_collection:\n    enabled: true"
      },
      {
        "heading": "Troubleshooting cheat sheet",
        "content": "1. Host not showing — check the API key and site in datadog.yaml, and that outbound 443 is allowed. 2. Integration not reporting — check the check section of datadog-agent status and the YAML indentation. 3. No logs — check logs_enabled: true and file permissions for the dd-agent user. 4. No traces — check APM is enabled and the app is sending to port 8126."
      }
    ]
  },
  {
    "slug": "apm-and-distributed-tracing",
    "title": "APM & Distributed Tracing",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "APM shows how long each request takes, where the time goes and which requests fail, across every service a request touches. This is the core of the course. Use case 1: Checkout takes 3 seconds and the flame graph shows 2.6 of them in the payment service's database call. Use case 2: A new release doubles p99 latency, and unified service tagging lets you compare version 1.0 with 1.1. Use case 3: An error in a downstream service shows up in the upstream trace with the full stack trace attached. Tracing turns \"the app is slow\" into \"this service and this method are slow\"."
      },
      {
        "heading": "Traces, spans and flame graphs",
        "content": "A trace is one request end to end; each span is one operation inside it (an HTTP call, a SQL query, a method). Spans nest like a family tree, shown as a flame graph."
      },
      {
        "heading": "Instrumentation",
        "content": "Automatic instrumentation: the Java tracer dd-java-agent.jar attaches with -javaagent and auto-instruments Spring, Servlet, JDBC, Kafka, HTTP clients and more, with no code changes. Context propagation: when service A calls service B, the tracer adds headers (Datadog and W3C traceparent) so B's spans join A's trace. This is what makes tracing distributed. There are three ways to instrument: auto-instrumentation (tracer only), custom instrumentation (you add spans with @Trace or the API), and OpenTelemetry (the vendor-neutral SDK; Datadog accepts OTLP)."
      },
      {
        "heading": "Unified service tagging, RED metrics and sampling",
        "content": "Set DD_ENV, DD_SERVICE and DD_VERSION on every service. This links traces to logs, metrics and deployments, and enables release comparison. Every service page shows RED metrics: Requests, Errors and Duration (p50, p95, p99). Watch p99, not averages, because averages hide the slow requests real users feel. High-traffic services do not keep every trace, because storing millions of near-identical successful requests costs a lot and adds little: ingestion controls decide what is kept, and error and slow traces are favored, since those are the ones you investigate."
      },
      {
        "heading": "Hands-on lab: two Java services talking to each other",
        "content": "1. Make sure APM is on in the Agent (it is by default on Linux; apm_config: enabled: true). 2. Download the Java tracer on your VM. 3. Create two Spring Boot apps at start.spring.io (Spring Web): order-service on port 8080 calling payment-service on port 8081 with RestTemplate or RestClient, and add a random 50 to 800 ms sleep in payment that throws an exception 10% of the time. 4. Run each with the tracer and unified service tags (below). 5. Generate traffic with a curl loop. 6. Open APM > Services, then APM > Service Map, and confirm order-service calls payment-service. 7. Open a slow trace and find which span took the time in the flame graph, then open an error trace and read the stack trace. 8. Add a custom span: add the dd-trace-api dependency, put @Trace(operationName = \"payment.validate\") on a method, redeploy and find the new span. Check yourself: you can explain, using one flame graph, exactly which service and method made a request slow.",
        "code": "wget -O dd-java-agent.jar 'https://dtdg.co/latest-java-tracer'\n\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -Ddd.logs.injection=true \\\n  -jar order-service.jar\n\nfor i in $(seq 1 500); do curl -s localhost:8080/order > /dev/null; done"
      }
    ]
  },
  {
    "slug": "kubernetes-observability",
    "title": "Kubernetes Observability",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Most modern services run on Kubernetes, where pods come and go every minute. Use case 1: A pod keeps restarting and you need its logs, metrics and events together. Use case 2: Fifty node Agents all hammer the Kubernetes API until the Cluster Agent takes over. Use case 3: The platform team will not let you rebuild every image to add the Java tracer, so you inject it with a label. In Kubernetes the Agent runs as a DaemonSet plus a Cluster Agent, and the tracer can be injected automatically."
      },
      {
        "heading": "Concepts",
        "content": "Node Agent (DaemonSet): one Agent pod on each node collects container, pod and node metrics, logs and traces. Cluster Agent: one per cluster; it talks to the Kubernetes API so the node Agents do not all hammer it, and powers cluster-level checks and events. Two install methods: the Datadog Operator (you apply a DatadogAgent custom resource) or the Helm chart (datadog/datadog with a values.yaml). Companies use both, so learn both. Autodiscovery: the Agent finds services in pods using annotations or labels and configures checks automatically. Tracer injection: you add a label to a pod and the Cluster Agent's admission controller injects the Java tracer as the pod starts, without changing the Docker image (Single Step Instrumentation does the same for a whole cluster or namespace without per-pod labels)."
      },
      {
        "heading": "Helm values",
        "content": "A values.yaml for a local kind or minikube cluster. The kubelet TLS setting is only needed for kind and minikube.",
        "code": "datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: true }\n  kubelet: { tlsVerify: false }   # needed for kind/minikube only\nclusterAgent:\n  enabled: true"
      },
      {
        "heading": "Hands-on lab: Datadog on a local cluster",
        "content": "1. Create a cluster with kind. 2. Store your API key in a Kubernetes secret. 3. Add the Datadog Helm repo, create values.yaml (above) and install the chart. 4. Check the pods with kubectl get pods, then open Infrastructure > Kubernetes in Datadog. 5. Build your two Java services into images, load them into kind, and deploy them with the labels tags.datadoghq.com/service, tags.datadoghq.com/env, tags.datadoghq.com/version and admission.datadoghq.com/enabled: \"true\", plus the annotation admission.datadoghq.com/java-lib.version: \"latest\" (pin a version in real life). 6. Send traffic and confirm traces appear with kube_namespace and pod_name tags. 7. Operator method (stretch): uninstall the Helm release, install datadog/datadog-operator and apply a DatadogAgent YAML with the same settings.",
        "code": "kind create cluster --name dd-lab\nkubectl create secret generic datadog-secret --from-literal api-key=<KEY>\nhelm repo add datadog https://helm.datadoghq.com && helm repo update\nhelm install datadog-agent -f values.yaml datadog/datadog\nkind load docker-image order-service:1.0.0 --name dd-lab"
      }
    ]
  },
  {
    "slug": "database-monitoring",
    "title": "Database Monitoring",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Slow apps are very often slow databases. Use case 1: One query called a million times a day costs more than the slow report everyone complains about, and sorting by total time reveals it. Use case 2: A trace shows a 2-second span and you jump straight to the exact SQL and its explain plan. Use case 3: An unindexed LIKE query does a sequential scan over 100,000 rows until you add an index. Database Monitoring shows the actual slow queries, their explain plans and which service sent them."
      },
      {
        "heading": "Concepts",
        "content": "Integration vs DBM: the basic Postgres or MySQL integration gives health metrics (connections, cache hit rate, replication lag). DBM adds query-level data: normalized query samples, explain plans, wait events and active sessions. How it works: the Agent connects to the database as a read-only datadog user and reads system views such as pg_stat_statements and pg_stat_activity. APM link: with DD_DBM_PROPAGATION_MODE=full on the Java tracer, each SQL query carries the trace ID, so you can jump from a slow trace to the exact query and back (for prepared statements on Postgres, which Spring Data JPA uses, the Java tracer also needs DD_DBM_TRACE_PREPARED_STATEMENTS=true). What to watch: queries by total time (not just per-call time), lock waits, connection pool saturation, and rows examined vs rows returned."
      },
      {
        "heading": "Agent configuration for Postgres",
        "content": "The Postgres check with DBM turned on, in /etc/datadog-agent/conf.d/postgres.d/conf.yaml.",
        "code": "init_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    password: <password>\n    dbm: true\n    tags: [env:lab, service:orders-db]"
      },
      {
        "heading": "Hands-on lab: find and fix a slow query",
        "content": "1. Install Postgres on your VM, set shared_preload_libraries = 'pg_stat_statements' in postgresql.conf and restart Postgres. 2. Create the datadog user and grants from Datadog's Postgres DBM setup page, which gives you the exact SQL (CREATE USER datadog, GRANT pg_monitor TO datadog and an explain-plan function). 3. Configure the Postgres check (above). 4. Restart the Agent and confirm the postgres check is OK in sudo datadog-agent status. 5. Point order-service at Postgres with Spring Data JPA and add one deliberately bad query: a LIKE '%x%' on an unindexed column over 100,000 rows. 6. In APM > Database Monitoring, find the bad query, open its explain plan, see the sequential scan, add an index that can serve it and watch the duration drop. Because the pattern starts with %, an ordinary (B-tree) index can't be used — Postgres needs a trigram index here (CREATE EXTENSION pg_trgm, then a GIN index on the column with gin_trgm_ops). Search for a term of at least 3 characters: trigrams are 3-letter chunks, so a 1- or 2-letter pattern gets little help from the index."
      }
    ]
  },
  {
    "slug": "continuous-profiler",
    "title": "Continuous Profiler",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The profiler tells you which Java methods burn CPU, allocate memory or sit blocked, all the time, in production, at low overhead. Use case 1: CPU sits at 95% and the CPU flame graph points to one method using 60% of it. Use case 2: A service crashes with OutOfMemoryError every few hours and the live heap profile shows which class holds the memory. Use case 3: After a deploy, the comparison view proves the new version fixed a hot method. A profiler is better than adding timing logs because it is always on and shows every method without guessing."
      },
      {
        "heading": "The SRE debugging loop",
        "content": "1. Detect — an alert or dashboard shows a symptom (CPU 95%, p99 up, OOM restarts). 2. Scope — which service, which version, which hosts, since when? Use tags. 3. Correlate — line up metrics, traces, logs and deploy markers on one time range. 4. Find the root cause — profiler and traces down to the method or query. 5. Fix and verify — ship, then compare before vs after."
      },
      {
        "heading": "Profile types for Java",
        "content": "1. CPU — methods using CPU time; typical bugs are inefficient loops, regex in a hot path and JSON parsing. 2. Allocations — code creating the most objects; typical bugs are string concatenation in loops and big temporary lists. 3. Live heap — objects that stay in memory; typical bugs are memory leaks and unbounded caches. 4. Lock / thread — threads waiting on locks; typical bugs are a synchronized hot method or an exhausted thread pool. 5. Wall time / I/O — time waiting, not computing; typical bugs are slow downstream calls and blocking I/O. If a service has high latency but low CPU, check wall time or the lock profile first."
      },
      {
        "heading": "Hands-on lab: break it, then find it",
        "content": "Start your services with profiling on by adding -Ddd.profiling.enabled=true (or DD_PROFILING_ENABLED=true). 1. High CPU — add a /cpu endpoint that computes primes up to 5 million in a loop, hit it repeatedly, and find the method in the CPU flame graph under APM > Profiles. 2. Root cause of the spike — match the CPU spike to the endpoint with Endpoint Profiling and write down which endpoint, which method and what % of CPU. 3. OutOfMemoryError — add /leak that adds 1 MB byte arrays to a static List on every call, run with -Xmx256m, watch the live heap profile and the jvm.heap_memory metric climb until the crash, and find the class holding memory. 4. Blocked threads — add /lock where 20 requests share one synchronized method that sleeps 500 ms, and see the waiting threads in the lock profile. 5. Slow API — use Endpoint Profiling to rank endpoints by CPU and wall time. 6. Release regression — fix the /cpu method, ship it as dd.version=1.1.0, and use the Comparison view to confirm the method dropped between 1.0.0 and 1.1.0; the version tag is what makes this possible."
      }
    ]
  },
  {
    "slug": "live-debugging-and-dynamic-instrumentation",
    "title": "Live Debugging & Dynamic Instrumentation",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Sometimes you need one more log line in production, right now, and a redeploy takes an hour. Use case 1: Payments over $500 fail intermittently and you need to see the arguments without a restart. Use case 2: You want to count how often an exception is thrown, without shipping new code. Use case 3: A stack trace needs to point at the real source line in your Git repository. Dynamic Instrumentation adds log lines, captures variable values and adds spans and metrics to running Java code. After a one-time restart to switch it on, each new probe needs no redeploy or restart."
      },
      {
        "heading": "Concepts",
        "content": "Probes: you pick a method or a line in the Datadog UI and the tracer adds a temporary hook. Types are log probes (capture arguments, locals and return values), metric probes, span probes and span tag probes. Source code integration: link your Git repository and commit SHA (DD_GIT_REPOSITORY_URL and DD_GIT_COMMIT_SHA, or set automatically by build tooling) so stack traces and probes show real source lines. Requirements: Remote Configuration enabled on the Agent, and -Ddd.dynamic.instrumentation.enabled=true on the tracer. Safety: probes are rate-limited, expire, and sensitive values are redacted by default. Still, never capture passwords or card data."
      },
      {
        "heading": "Hands-on lab: probe a running service",
        "content": "1. Restart payment-service with -Ddd.dynamic.instrumentation.enabled=true and your Git tags. 2. In APM > Dynamic Instrumentation (Live Debugger in newer UIs), create a log probe on the payment method with the condition amount > 500, capturing the arguments. 3. Send requests with different amounts and read the snapshots: you see the variable values at the moment of the call, without a restart. 4. Add a metric probe that counts calls where the exception is thrown. 5. Delete the probes when done."
      }
    ]
  },
  {
    "slug": "custom-metrics",
    "title": "Custom Metrics",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "System metrics tell you the servers are fine; business metrics tell you the business is fine. Use case 1: CPU and latency look normal but orders dropped to zero, and only a custom orders.placed metric shows it. Use case 2: Someone tags a metric with user_id and the bill jumps by thousands of custom metrics. Use case 3: An app already exposes Prometheus metrics, and the Agent scrapes them without code changes. Custom metrics let you track business numbers next to system metrics, as long as you control their cost."
      },
      {
        "heading": "Concepts",
        "content": "Metric types: count (things that happened), gauge (a value right now), histogram and distribution (the spread of values, with percentiles). Use distributions for latencies. Three ways to send: DogStatsD (UDP port 8125 to the local Agent, fastest and most common, because the app fires the metric off without waiting for a reply), the HTTP API (from scripts or serverless), and OpenMetrics/Prometheus (the Agent scrapes a /metrics endpoint). Cardinality = cost: each unique combination of metric name and tag values is one billable custom metric. Tagging by user_id or order_id can create millions. Tag by low-cardinality things such as env, region and payment_method. Metrics without Limits lets you choose which tags stay queryable, to cut cost after the fact."
      },
      {
        "heading": "DogStatsD from Java",
        "content": "Add the dependency com.datadoghq:java-dogstatsd-client, then send a count, a gauge and a distribution from order-service. Find shop.orders.placed in Metrics > Explorer.",
        "code": "StatsDClient statsd = new NonBlockingStatsDClientBuilder()\n    .prefix(\"shop\").hostname(\"localhost\").port(8125).build();\n\nstatsd.incrementCounter(\"orders.placed\", \"payment_method:card\", \"env:lab\");\nstatsd.gauge(\"cart.items\", cartSize, \"env:lab\");\nstatsd.distribution(\"payment.amount\", amount, \"env:lab\");"
      },
      {
        "heading": "Sending a metric with the API",
        "content": "Send a gauge with curl. In the v2 series API, type 3 means gauge.",
        "code": "curl -X POST \"https://api.<your site>/api/v2/series\" \\\n  -H \"DD-API-KEY: $DD_API_KEY\" -H \"Content-Type: application/json\" \\\n  -d '{\"series\":[{\"metric\":\"lab.api.test\",\"type\":3,\"points\":[{\"timestamp\":'$(date +%s)',\"value\":42}],\"tags\":[\"env:lab\"]}]}'"
      },
      {
        "heading": "Hands-on lab: three ways to send metrics",
        "content": "1. DogStatsD — add the Java client and send shop.orders.placed, cart.items and payment.amount (above), then find them in Metrics > Explorer. 2. API — send lab.api.test with curl (above). 3. OpenMetrics — add Spring Boot Actuator and micrometer-registry-prometheus, expose /actuator/prometheus, and configure conf.d/openmetrics.d/conf.yaml with openmetrics_endpoint: http://localhost:8080/actuator/prometheus, namespace: orders and metrics: [\".*\"] (narrow this in real life). 4. Open Metrics > Summary and check how many custom metrics you created, then try a bad tag like user_id on purpose and watch the count jump."
      }
    ]
  },
  {
    "slug": "dashboards",
    "title": "Dashboards",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A good dashboard answers one question fast: \"is my service healthy, and if not, where is it broken?\" Use case 1: During an incident the on-call engineer sees in five seconds that errors spiked right after a deploy marker. Use case 2: One dashboard with template variables replaces forty copies, one per service and environment. Use case 3: An executive needs SLO status and error budget, not 30 timeseries graphs. Dashboards are where most people experience your monitoring, so design matters."
      },
      {
        "heading": "Design rules",
        "content": "One audience per dashboard: on-call engineer, team lead or executive; mixing them produces clutter. Top to bottom is summary to detail: the first row is the golden signals and SLO status, and lower rows break down by endpoint, host and dependency. Use the same time range, units and colors everywhere; red means bad everywhere. Template variables ($env, $service, $region) turn one dashboard into hundreds; this is the \"single pane of glass\" trick. Add context: deploy events as overlays, Notes widgets explaining what \"good\" looks like, and links to runbooks."
      },
      {
        "heading": "Widget types worth knowing",
        "content": "1. Timeseries — trends over time, such as latency and traffic. 2. Query value — one big number, such as the error rate now. 3. Top list — the worst endpoints or busiest hosts. 4. Heatmap / distribution — the latency spread and outliers, not just an average. 5. Service map / topology — how services connect. 6. SLO — status and error budget left. 7. Table — many services side by side. 8. Monitor summary — which alerts are firing."
      },
      {
        "heading": "AI-based monitoring",
        "content": "Watchdog runs automatically and flags anomalies (latency jumps, error spikes) without any configuration. Bits AI can answer questions about your data in plain English where your plan includes it. Use them as a second pair of eyes, not a replacement for dashboards."
      },
      {
        "heading": "Hands-on lab: build a service health dashboard",
        "content": "1. Clone the out-of-the-box JVM Metrics dashboard and look at how it is laid out. 2. Build \"Orders: Service Health\" from scratch: row 1 is requests/sec, error % and p95 latency as query values; row 2 is timeseries of the same; row 3 is a top list of the slowest endpoints and shop.orders.placed by payment_method. 3. Add template variables env and service and switch between order-service and payment-service. 4. Add an event overlay for deployments (tags:version). 5. Add a Notes widget: \"Healthy = p95 < 300 ms, errors < 1%\". 6. Open Watchdog and see whether it flagged anything from your earlier break-it labs."
      }
    ]
  },
  {
    "slug": "notebooks-and-scheduled-reports",
    "title": "Notebooks & Scheduled Reports",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Dashboards are for watching; notebooks are for explaining. Use case 1: After an incident you write a postmortem with live graphs, a trace list and logs from the exact time window. Use case 2: A capacity review mixes metrics with written conclusions others can follow. Use case 3: Leadership wants a weekly health summary in their inbox without logging into Datadog. Notebooks mix live graphs and text, so an investigation tells a story, and scheduled reports deliver dashboards to people who never log in."
      },
      {
        "heading": "Concepts",
        "content": "Notebooks vs dashboards: dashboards are for watching; notebooks are for investigating and explaining (incident timelines, capacity reviews, runbooks). Spreadsheet-style analysis: notebook cells can pull logs or metrics into a table where you filter, group and calculate without writing queries. Scheduled reports: dashboards can be emailed as a PDF on a schedule, for example every Monday at 9:00 to leadership. Leaders and stakeholders who will not log in get something easy to read and forward."
      },
      {
        "heading": "Hands-on lab: write an investigation notebook",
        "content": "1. Create a notebook \"Investigation: /cpu slowdown\" and add a markdown cell explaining what happened, then a timeseries of CPU, a trace list filtered to /cpu, and a log stream from the same window. 2. Add a conclusion cell with the root cause, the fix and the follow-up. 3. On your Orders dashboard, set up a weekly scheduled report to your own email."
      }
    ]
  },
  {
    "slug": "log-management",
    "title": "Log Management",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Logs answer \"what exactly happened?\", but at scale they are also the biggest monitoring cost. Use case 1: From a failing trace you jump straight to the exact log lines for that request. Use case 2: Health-check logs make up 40% of volume, and an exclusion filter stops paying to index them. Use case 3: Card numbers appear in a debug log and Sensitive Data Scanner masks them before anyone sees them. Datadog's log pipeline is: collect, parse and enrich, decide what to index, then search, alert and turn logs into metrics."
      },
      {
        "heading": "Ingest vs index",
        "content": "You pay to ingest every log, and pay more to index (make searchable) it. Exclusion filters on an index drop noisy logs (health checks, debug) from indexing while still letting you generate metrics from them."
      },
      {
        "heading": "Pipelines and processors",
        "content": "A pipeline matches logs by a filter, for example source:java. Processors inside it parse and transform: the Grok parser turns a text line into attributes, plus the date remapper, status remapper, attribute remapper, URL parser, category processor and lookup processor. Structured logging wins: JSON logs need almost no parsing. In Java, use Logback with logstash-logback-encoder."
      },
      {
        "heading": "Correlation, access and cost",
        "content": "With dd.logs.injection=true, every log line gets dd.trace_id and dd.span_id, so you can jump from a trace to its exact logs. Restriction queries and roles decide who can see which logs (for example only the payments team sees service:payment), and Sensitive Data Scanner masks card numbers and emails. Logs to metrics: generate a metric (count of status:error by service) and keep it 15 months while the raw logs expire with the index (for example after 15 days; retention depends on your plan), for cheap long-term trends. Flex Logs and archives to S3 keep logs searchable or rehydratable at lower cost."
      },
      {
        "heading": "Tailing log files",
        "content": "Tell the Agent to tail your JSON log files in conf.d/java.d/conf.yaml, and give the dd-agent user read access to the folder.",
        "code": "logs:\n  - type: file\n    path: /var/log/shop/*.log\n    service: order-service\n    source: java"
      },
      {
        "heading": "A Grok parsing rule",
        "content": "For a plain-text line such as \"Payment failed for order 1234 in 812 ms\", this Grok rule extracts order_id and duration as attributes.",
        "code": "payment_failed Payment failed for order %{integer:order_id} in %{integer:duration} ms"
      },
      {
        "heading": "Hands-on lab: the full log pipeline",
        "content": "1. Switch both Java services to JSON logging (Logback plus the logstash encoder) writing to /var/log/shop/*.log. 2. Tell the Agent to tail them (above). 3. In Logs > Explorer, search service:order-service status:error, click a log, then View Trace. 4. Write one plain-text log line too, and build a pipeline with the Grok rule above. 5. Add a status remapper and a category processor that labels duration > 500 as slow. 6. Create an exclusion filter that drops GET /actuator/health logs from the index. 7. Generate a metric shop.logs.errors counting status:error, grouped by service. 8. Create a restriction query so a test role only sees env:lab logs."
      }
    ]
  },
  {
    "slug": "alerting-without-the-noise",
    "title": "Alerting Without the Noise",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A good alert is actionable, urgent and rare: if nobody needs to do anything right now, it should not page anyone. Use case 1: The team ignores alerts because CPU 80% pages them every night and nothing is actually wrong. Use case 2: Sales silently drop to zero on a Tuesday afternoon and an anomaly monitor catches it. Use case 3: A maintenance window triggers fifty alerts that a scheduled downtime would have silenced. Noisy alerts get ignored, so good alerting is about fewer, better alerts."
      },
      {
        "heading": "Alert coverage strategy",
        "content": "Alert on symptoms users feel (error rate, latency, availability), not on every cause (CPU 80%); causes go on dashboards. Use two levels: page (wake someone up: SLO burn, site down) and notify (Slack or a ticket: disk 80%, certificate expires in 14 days). Every alert has an owner, a runbook link and a clear title saying what, where and how bad. Reduce noise with evaluation windows longer than one blip, recovery thresholds, no-data handling (deciding whether a metric that stops reporting should alert, so a dead host isn't silently ignored), grouping (multi-alert by service instead of one alert per host) and downtimes during maintenance."
      },
      {
        "heading": "Monitor types",
        "content": "1. Metric (threshold / change) — CPU, queue depth, custom business metrics. 2. Anomaly — traffic that is unusual for this time of day. 3. Forecast — the disk will be full in 3 days. 4. Outlier — one host behaving differently from its group. 5. APM — error rate and p95 latency per service or endpoint. 6. Log — the count of error logs matching a query. 7. Composite — alert only when A and B are both true. 8. SLO / burn rate — the error budget is burning too fast. 9. Synthetic, process and host — an endpoint down, a process gone or a host not reporting."
      },
      {
        "heading": "Alert message template",
        "content": "A message that says what is wrong, where and how bad, links the runbook and notifies the right channel, with a separate recovery message.",
        "code": "{{#is_alert}}Order errors at {{value}}% on {{env.name}}. Runbook: <link> @slack-alerts{{/is_alert}}\n{{#is_recovery}}Order errors back to normal.{{/is_recovery}}"
      },
      {
        "heading": "Hands-on lab: build low-noise monitors",
        "content": "1. Connect a notification channel: Slack (Integrations > Slack) or your email. 2. Create an APM monitor: order-service error rate above 5% over 5 minutes, warning at 2%, with the message above. 3. Create a metric monitor: jvm.heap_memory above 85% of max, multi-alert by host. 4. Create an anomaly monitor on shop.orders.placed to catch a silent drop in sales. 5. Create a composite monitor: high latency AND high error rate. 6. Create an SLO: 99% of order-service requests succeed over 7 days, plus a burn-rate alert. 7. Trigger the error monitor with your 10%-failure payment code, then schedule a 30-minute downtime and confirm it stays quiet."
      }
    ]
  },
  {
    "slug": "synthetic-monitoring",
    "title": "Synthetic Monitoring",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Synthetic tests are robots that call your endpoints or click through your website from locations around the world, on a schedule, so you find outages before users do. Use case 1: The login API breaks at 3 am and a synthetic test alerts before the first customer wakes up. Use case 2: An SSL certificate would have expired on a Sunday, but an SSL test warned 30 days earlier. Use case 3: An internal admin app is not on the internet, so a private location tests it from inside the network. Synthetics prove the critical user journeys work, all the time."
      },
      {
        "heading": "Test types",
        "content": "1. HTTP API — status, latency, body and headers, e.g. GET /health returns 200 under 500 ms. 2. API (TCP, DNS, gRPC, WebSocket) — lower-level availability, e.g. DNS resolves or port 5432 is open. 3. Multistep API — a chained workflow passing values between steps, e.g. login, get token, create order, fetch order. 4. SSL — certificate validity and expiry, e.g. alert 30 days before expiry. 5. Browser — real Chrome clicking through pages, e.g. home > search > add to cart > checkout."
      },
      {
        "heading": "Concepts",
        "content": "Locations: managed public locations around the world, or a private location (a Docker container you run) to test internal apps. Frequency and retries: test every 1 to 5 minutes for critical paths, and require 2 failing locations before alerting to avoid false alarms: a network blip near one test location fails the test there even though your app is fine. APM link: synthetic requests produce real traces, so a failed test opens straight into the backend trace. Cost: billed per test run. A browser test every minute from 5 locations is about 216,000 runs a month, so start slow."
      },
      {
        "heading": "Hands-on lab: API, multistep, SSL and browser tests",
        "content": "1. Expose order-service publicly for the lab (or use a public demo site) and create an HTTP test on /order: status 200, response time under 1 s, every 15 minutes, from 2 locations. 2. Create a multistep API test: step 1 POSTs an order and extracts orderId from the JSON; step 2 GETs /order/{{ orderId }} and asserts it exists. 3. Create an SSL test on an HTTPS domain you own (or a public one) that alerts 30 days before expiry. 4. Install the Datadog test recorder Chrome extension, record a browser test of a 3-page flow on a demo shop and run it once manually. 5. Break the API on purpose, watch the test fail and open the linked trace. 6. Pause or delete all tests at the end of the lab."
      }
    ]
  },
  {
    "slug": "ci-cd-visibility-and-dora-metrics",
    "title": "CI/CD Visibility & DORA Metrics",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Datadog can watch your build pipelines and measure how fast and safely your team ships. Use case 1: Builds take 25 minutes and CI Visibility shows one integration step takes 18 of them. Use case 2: A test fails one run in ten, and Test Optimization flags it as flaky instead of blaming the last commit. Use case 3: Leadership asks whether the team is shipping faster than last quarter, and DORA metrics answer with data. Delivery speed and safety are part of observability too."
      },
      {
        "heading": "CI Visibility and Test Optimization",
        "content": "CI Visibility shows every pipeline, job and step (GitHub Actions, GitLab, Jenkins and others), their duration and failure rate, so you can find slow and flaky stages. Test Optimization reports each test's result and flakiness across runs, for Java via the same tracer."
      },
      {
        "heading": "DORA metrics",
        "content": "1. Deployment frequency — how often you ship to production; elite teams deploy on demand, many times per day. 2. Lead time for changes — commit to production; elite teams take under one day. 3. Change failure rate — deploys that cause an incident; elite teams are low, roughly 0 to 15%. 4. Time to restore service — incident to recovery; elite teams take under one hour. These are DORA's classic elite bands; newer DORA reports regroup teams each year and rename the last metric (failed deployment recovery time), so treat the numbers as rough targets. Datadog calculates them from deployment events (from CI or the datadog-ci CLI), Git metadata and incidents (from Datadog Incident Management or PagerDuty). Change failure rate needs both deployments and incidents."
      },
      {
        "heading": "Hands-on lab: pipelines and DORA",
        "content": "1. Push your two Java services to a GitHub repo with a GitHub Actions workflow that runs mvn test and builds a JAR. 2. In Datadog go to Software Delivery > CI Visibility > Add provider > GitHub and connect the repo. 3. Run the workflow a few times, make one test fail on purpose, then find the failed run and the slowest step. 4. Add a final workflow step that marks a deployment with the datadog-ci CLI (datadog-ci dora deployment, with DD_API_KEY and the service and env set from repository secrets), then check the DORA page."
      }
    ]
  },
  {
    "slug": "event-management-and-aiops-automation",
    "title": "Event Management & AIOps Automation",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "AIOps here means two things: cut alert noise by correlating related events, and let automated workflows fix common problems before a human has to. Use case 1: One bad deploy fires 40 alerts, and Event Management groups them into a single case. Use case 2: A memory leak triggers a monitor, and a workflow reboots the instance and posts the result to Slack. Use case 3: An AI step summarizes the alert, recent errors and the failing endpoint into a likely cause and next step. Modern systems produce far more signals than a team can read; correlation and automation keep humans for the decisions only they can make."
      },
      {
        "heading": "Event Management",
        "content": "Event Management takes alerts and events from Datadog and third-party tools, deduplicates repeats and correlates related ones into a single case. Deduplication merges identical alerts; correlation groups different but related alerts."
      },
      {
        "heading": "Workflow Automation and guardrails",
        "content": "Workflow Automation is a visual builder with triggers (a monitor fires, a schedule, a manual button) and actions (AWS, Kubernetes, GitHub, Slack, Microsoft Teams, HTTP and AI). Connections store credentials safely. Guardrails: automate safe, reversible fixes first (restart, scale up) because a mistake is easy to undo. Keep a human approval step for anything destructive. After every automated action, notify humans and log what it did. Never send secrets, credentials or customer personal data to an external AI model."
      },
      {
        "heading": "Hands-on labs: routing plus four automations",
        "content": "1. Teams or Slack alerts — install the Microsoft Teams (or Slack) integration and route your error monitor to a channel with @teams-<channel> or @slack-<channel>. 2. Auto-restart an EC2 instance — create an AWS connection (an IAM role with ec2:RebootInstances on lab-tagged instances only), build a workflow triggered by a monitor that gets the host, reboots the instance, waits 3 minutes and posts the result, add @workflow-<name> to your heap monitor's message, and trigger the leak. 3. AI alert analysis — add a step that sends the alert title, recent error logs and the top failing endpoint to an AI action (Datadog's built-in AI action or an HTTP call to an LLM API) and posts the likely cause and next step into the alert channel. 4. GitHub PR management — connect GitHub and build a workflow that, when the release-regression monitor fires, opens an issue with the comparison profile link or comments on the PR that introduced the version. 5. Self-heal Kubernetes pods — monitor pods in CrashLoopBackOff or with more than 3 restarts in 10 minutes, trigger a GitHub Actions workflow (workflow_dispatch) that runs kubectl rollout restart deployment/<name>, post the result, and add an approval step before it runs in production."
      }
    ]
  },
  {
    "slug": "monitoring-and-testing-tools-at-a-glance",
    "title": "Monitoring & Testing Tools at a Glance",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Datadog is a large product, and interviews and real jobs use tools the core course only mentions. Use case 1: A customer reports a JavaScript error and Session Replay shows exactly what they saw. Use case 2: A deploy is blocked automatically because a synthetic test failed in CI. Use case 3: Kafka consumers fall behind and Data Streams Monitoring shows the lag between two services. Knowing every tool, and when to reach for it, makes you useful on any team that runs Datadog."
      },
      {
        "heading": "Monitoring tools covered in this course",
        "content": "Infrastructure monitoring (Host Map, Processes), cloud integrations (AWS, GCP), container and Kubernetes monitoring, APM and distributed tracing, the Continuous Profiler, Database Monitoring, Log Management, Monitors and SLOs, Watchdog, Event Management, and CI Visibility with DORA."
      },
      {
        "heading": "Monitoring tools added beyond the course",
        "content": "1. Real User Monitoring (RUM) and Session Replay — real browser and mobile users: page load, Core Web Vitals, JS errors and replays of sessions. 2. Error Tracking — groups similar exceptions into issues, with first seen, regressions and assignees. 3. Cloud Network Monitoring (formerly NPM) — traffic, latency and retransmits between services, hosts and zones. 4. Serverless monitoring — Lambda cold starts, duration and traces. 5. Universal Service Monitoring — RED metrics for services with no tracer, using the Agent only. 6. Data Streams Monitoring — Kafka, SQS and RabbitMQ pipeline latency and consumer lag. 7. Incident Management and On-Call — declaring incidents, paging rotations, timelines and postmortems. 8. Cloud Cost Management — cloud spend next to the metrics that drive it."
      },
      {
        "heading": "Testing tools",
        "content": "Covered in the course: HTTP and API tests, multistep API tests, browser tests, SSL tests and private locations. Added beyond the course: Continuous Testing (runs your synthetic tests inside CI and blocks a bad deploy), Test Optimization (JUnit results, flaky tests, slow tests and test impact analysis), Mobile App Testing on real iOS and Android devices, load testing with k6, Gatling or JMeter watched in Datadog, and chaos testing with Chaos Mesh, AWS FIS or Gremlin to check that alerts and self-healing work. Synthetics are robots on a schedule that find issues before users; RUM measures real users and shows the actual experience. Load and chaos tests create the stress, and Datadog shows what broke, where, and whether your alerts and automation reacted."
      },
      {
        "heading": "More Datadog products to know",
        "content": "PR Gates and Deployment Gates block a pull request or deploy when checks or monitors fail. Code Coverage shows which code your tests run. Feature Flags turn features on for some users with built-in monitoring. Status Pages publish status during incidents. Change Tracking shows deploys and config changes next to the graphs they affected. Observability Pipelines filter and route logs before they reach Datadog to cut cost. Data Observability watches data pipelines and table quality. Agent Observability and GPU Monitoring cover AI agents, LLM calls and GPUs. End User Device Monitoring covers employee laptops. Cloud SIEM, Cloud Security, Code Security and App and API Protection handle security. Bits AI investigates alerts and answers questions about your data."
      },
      {
        "heading": "Mini-labs for the added tools",
        "content": "1. RUM — create a Browser app in Digital Experience > RUM, add the snippet to a simple page served by order-service, click around, open a Session Replay, and turn on allowedTracingUrls so a browser click links to the backend trace. 2. Error Tracking — with the 10% payment exceptions still running, open APM > Error Tracking, find the issue and assign it to yourself. 3. Cloud Network Monitoring — enable network_config in system-probe.yaml, restart and open Infrastructure > Network. 4. Serverless — add the Datadog Lambda extension layer to your Lambda and view cold starts and traces. 5. Universal Service Monitoring — enable service_monitoring_config in system-probe.yaml and confirm a service without the tracer still shows RED metrics. 6. Data Streams Monitoring — run Kafka in Docker, produce and consume order-created events with -Ddd.data.streams.enabled=true, and view latency and consumer lag. 7. Incident Management and On-Call — create an On-Call team, route your error monitor to it, declare an incident and generate a postmortem. 8. Continuous Testing — add a step after deploy that runs your synthetic tests with the datadog-ci CLI, break the API and watch the pipeline fail. 9. Test Optimization — run mvn test with the Java tracer attached in CI, add a randomly failing test and check it is flagged as flaky. 10. Load testing — write a k6 script that hits /order with 50 virtual users for 5 minutes and watch p95, CPU and heap on your dashboard. 11. Chaos testing — run a Chaos Mesh PodChaos experiment that kills payment-service pods every 2 minutes and confirm your restart monitor and self-heal workflow respond.",
        "code": "npx @datadog/datadog-ci synthetics run-tests --public-id <test-id>"
      },
      {
        "heading": "Official Datadog guides",
        "content": "Datadog's Getting Started docs (docs.datadoghq.com/getting_started) have a short official guide for most modules: the UI, the Datadog site, integrations, the Agent, tags, APM tracing, OpenTelemetry, containers, Database Monitoring, the profiler, the API, dashboards, notebooks, search, logs, monitors, Synthetic Monitoring, Continuous Testing, CI Visibility, Test Optimization, Test Impact Analysis, Workflow Automation, Incident Management, serverless, Session Replay, Teams and the Learning Center. Read the matching guide before each lab: it has the current menu names and install commands, which change between releases."
      }
    ]
  },
  {
    "slug": "capstone-project-and-cost-control",
    "title": "Capstone Project & Cost Control",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The capstone proves you can set up, debug and automate a small production-like system on your own. Use case 1: In a DevOps or SRE interview you walk through your own service map, dashboards and an incident notebook. Use case 2: A lab account racks up a bill because test VMs and an EKS cluster were left running. Use case 3: At work, indexed logs and custom metrics turn out to be the top cost drivers, and you know how to cut them. Finishing with a real project and good cost habits is what makes the course count."
      },
      {
        "heading": "Capstone: observe a mini shop end to end",
        "content": "Budget about 6 hours and put the result on GitHub with screenshots. Build three Java services on Kubernetes (kind): order-service, payment-service and inventory-service, plus Postgres. Install Datadog with Helm with APM, profiling, logs, DBM and unified service tagging on everything."
      },
      {
        "heading": "Deliverables checklist",
        "content": "1. Service map — shows all three services and the database. 2. Logs — JSON logs correlated with traces, with one Grok pipeline and one log-based metric. 3. Custom metrics — two business metrics via DogStatsD (orders placed, payment failures). 4. Dashboard — \"Shop Health\" with template variables and deploy overlays. 5. Monitors — error rate, p95 latency, heap, an anomaly on orders, and a synthetic API test. 6. SLO — one SLO with a burn-rate alert. 7. Synthetics — one multistep synthetic test of place-order. 8. Automation — one workflow that restarts a crashing deployment and posts to Slack or Teams. 9. Incident notebook — for one injected failure (CPU, leak or slow query): timeline, root cause, fix and a before/after comparison. 10. README — explaining the architecture and what each alert means. Self-grading: 9 to 10 boxes ticked means you are ready to use Datadog on a real team; under 7, repeat the modules behind the missing boxes."
      },
      {
        "heading": "Cost-saving tips: Datadog",
        "content": "Start the 14-day trial on the day you start the lab setup module and follow the schedule so the APM, profiler, logs and Synthetics labs fall inside it. After the trial, the free plan (limited hosts, short metric retention) is enough to keep practising Agent and dashboard basics. Keep custom metric tags low-cardinality (never user_id or request_id). Add an exclusion filter for health-check and debug logs from day one. Run Synthetics every 15 to 60 minutes in labs from 1 or 2 locations, and pause them when you finish a module. Turn off AWS and GCP namespaces you are not using."
      },
      {
        "heading": "Cost-saving tips: AWS and GCP",
        "content": "Use one t3.small (or a free-tier-eligible micro instance, such as t3.micro or t2.micro depending on your region and account, for non-Java labs) and stop it when you are not studying; stopped instances only cost for disk. Set an AWS Budget alert and a GCP budget alert at $5 on day one. Run Kubernetes labs locally with kind or minikube instead of EKS or GKE (EKS control planes cost about $0.10 per hour even when idle, and on both you also pay for the worker VMs). Skip CloudWatch Metric Streams in labs. In the final week, delete the Forwarder Lambda, log subscriptions, the CloudFormation stack and test VMs."
      },
      {
        "heading": "Good habits at work",
        "content": "Review Plan & Usage monthly; the top cost drivers are usually indexed logs, custom metrics and APM hosts. Use log archives to S3 and generate metrics from logs instead of indexing everything. Use Metrics without Limits to drop unused tag combinations. Tag everything with team so each team sees its own bill. Aim for the Datadog Fundamentals certification after finishing the course, and use the free Datadog Learning Center labs for extra practice."
      }
    ]
  }
];
