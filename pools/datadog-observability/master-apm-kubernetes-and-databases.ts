import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "apm-kubernetes-and-databases",
  "idPrefix": "dd.m.apm",
  "questions": [
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "A trace shows a 900 ms span for a SQL query inside a 1 s request. Conclusion?",
      "options": [
        "The network is idle",
        "JVM is fine so ignore",
        "The database query is the bottleneck",
        "The Agent is broken"
      ],
      "correct": 2,
      "explanation": "Longest span."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "What is the root span?",
      "options": [
        "The slowest span",
        "A log line",
        "A metric",
        "The first span representing the whole request entry"
      ],
      "correct": 3,
      "explanation": "Entry point."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Child spans represent what?",
      "options": [
        "Work done inside the parent, like DB or HTTP calls",
        "Other users",
        "Logs",
        "Dashboards"
      ],
      "correct": 0,
      "explanation": "Nested operations."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "A flame graph's width shows what?",
      "options": [
        "Memory",
        "Time spent in that span",
        "Error count",
        "Alphabetical order"
      ],
      "correct": 1,
      "explanation": "Duration."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "How does trace context pass between services?",
      "options": [
        "Email",
        "Shared database",
        "HTTP headers carry trace and span IDs",
        "Cookies only"
      ],
      "correct": 2,
      "explanation": "Propagation."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Which header standard is supported for propagation?",
      "options": [
        "X-Colour",
        "Content-Type",
        "W3C traceparent (and Datadog headers)",
        "Accept"
      ],
      "correct": 2,
      "explanation": "Standards."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Waterfall view shows what?",
      "options": [
        "Spans laid out in time order",
        "Billing",
        "Logs only",
        "Host list"
      ],
      "correct": 0,
      "explanation": "Timeline."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "An error span is marked how?",
      "options": [
        "Red with error type and message",
        "Green",
        "Hidden",
        "Deleted"
      ],
      "correct": 0,
      "explanation": "Errors."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Service map shows what?",
      "options": [
        "CPU per core",
        "Services and the calls between them",
        "Billing",
        "Log pipelines"
      ],
      "correct": 1,
      "explanation": "Topology."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "How do you auto-instrument a Java app?",
      "options": [
        "Rewrite the code",
        "Add -javaagent:dd-java-agent.jar at startup",
        "Install a browser plugin",
        "Use JMeter"
      ],
      "correct": 1,
      "explanation": "Java agent."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Where does the Java tracer send traces?",
      "options": [
        "Directly to S3",
        "To Slack",
        "The local Agent on port 8126",
        "To port 22"
      ],
      "correct": 2,
      "explanation": "Trace Agent."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Which property sets the service name in Java?",
      "options": [
        "-Dservice=",
        "-Ddd.service=order-service",
        "-Xservice",
        "-Dname="
      ],
      "correct": 1,
      "explanation": "Service."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Which property connects logs to traces?",
      "options": [
        "-Ddd.logs=false",
        "-Dtrace.logs",
        "-Xlog",
        "-Ddd.logs.injection=true"
      ],
      "correct": 3,
      "explanation": "Log injection."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Custom span for business logic in Java?",
      "options": [
        "Not possible",
        "@Trace annotation (dd-trace-api) or OpenTelemetry API",
        "Only logs",
        "Comments"
      ],
      "correct": 1,
      "explanation": "Manual spans."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Single Step Instrumentation does what?",
      "options": [
        "Deletes apps",
        "Installs Java",
        "Instruments apps automatically when the Agent is installed",
        "Writes code"
      ],
      "correct": 2,
      "explanation": "Auto setup."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Can Datadog accept OpenTelemetry traces?",
      "options": [
        "No",
        "Only metrics",
        "Only logs",
        "Yes, via the Agent's OTLP intake or the Collector"
      ],
      "correct": 3,
      "explanation": "OTel."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Which libraries are traced automatically in Java?",
      "options": [
        "None",
        "Only custom code",
        "Common ones like Spring, JDBC, HTTP clients",
        "Only CSS"
      ],
      "correct": 2,
      "explanation": "Integrations."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Where is apm_config usually enabled by default?",
      "options": [
        "Never",
        "Only on Windows",
        "The Agent accepts traces by default on 8126 (localhost)",
        "Only on GCP"
      ],
      "correct": 2,
      "explanation": "Default."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Unified service tagging uses which three tags?",
      "options": [
        "host, region, team",
        "user, session, id",
        "cpu, mem, disk",
        "env, service, version"
      ],
      "correct": 3,
      "explanation": "UST."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Why set version in unified tagging?",
      "options": [
        "To compare deploys and spot regressions",
        "Colours",
        "Billing",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Deploy tracking."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "RED stands for what?",
      "options": [
        "Rate, Errors, Duration",
        "Read, Edit, Delete",
        "Requests, Events, Data",
        "Redis, Elastic, Docker"
      ],
      "correct": 0,
      "explanation": "RED."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Are RED metrics from APM based on all requests or only kept traces?",
      "options": [
        "Only kept traces",
        "Only errors",
        "All requests (computed before sampling)",
        "Only 1%"
      ],
      "correct": 2,
      "explanation": "Accurate metrics."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Why sample traces?",
      "options": [
        "Keep cost and volume manageable",
        "To lose data on purpose only",
        "Required by Java",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Volume."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Ingestion controls decide what?",
      "options": [
        "Which dashboards exist",
        "Who logs in",
        "How many traces are sent from tracers to Datadog",
        "Host size"
      ],
      "correct": 2,
      "explanation": "Ingestion."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Retention filters decide what?",
      "options": [
        "Which hosts report",
        "Agent version",
        "Which ingested spans are indexed for search for 15 days",
        "Billing currency"
      ],
      "correct": 2,
      "explanation": "Retention."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Are error and slow traces kept by default?",
      "options": [
        "No, never",
        "Yes, Datadog keeps a share of errors and rare traces",
        "Only on Sundays",
        "Only in staging"
      ],
      "correct": 1,
      "explanation": "Default retention."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Environment variables for UST?",
      "options": [
        "ENV, NAME, VER",
        "DD_HOST, DD_IP",
        "DD_ENV, DD_SERVICE, DD_VERSION",
        "JAVA_HOME"
      ],
      "correct": 2,
      "explanation": "Env vars."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "p99 latency for a service lives where?",
      "options": [
        "Host Map",
        "Billing",
        "APM service page",
        "Notebook list"
      ],
      "correct": 2,
      "explanation": "Service page."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab services?",
      "options": [
        "One Python app",
        "A static site",
        "order-service calling payment-service",
        "None"
      ],
      "correct": 2,
      "explanation": "Two services."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: how do you see both services in one trace?",
      "options": [
        "Merge code",
        "Propagation headers flow from order to payment automatically",
        "Manual copying",
        "Not possible"
      ],
      "correct": 1,
      "explanation": "Distributed trace."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: you add a sleep to payment-service. What appears?",
      "options": [
        "Nothing",
        "Faster order",
        "A new host",
        "A long payment span in the order trace"
      ],
      "correct": 3,
      "explanation": "Latency injection."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: payment returns 500. What shows in APM?",
      "options": [
        "Nothing",
        "Error spans and higher error rate on both services' pages",
        "Lower latency",
        "Only CPU"
      ],
      "correct": 1,
      "explanation": "Errors."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: how do you jump from a trace to its logs?",
      "options": [
        "Logs tab in the trace (via injected trace_id)",
        "Search Slack",
        "Not possible",
        "Restart"
      ],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: how do you generate traffic?",
      "options": [
        "Wait for users",
        "A curl loop or load script hitting /order",
        "Nothing",
        "Email"
      ],
      "correct": 1,
      "explanation": "Traffic."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: where do you confirm the dependency between services?",
      "options": [
        "Notebook list",
        "Billing",
        "Service Map",
        "Agent log"
      ],
      "correct": 2,
      "explanation": "Map."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Trace search filters like service:order-service @http.status_code:500 find what?",
      "options": [
        "All hosts",
        "Billing",
        "Dashboards",
        "Failing requests for that service"
      ],
      "correct": 3,
      "explanation": "Search."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Where do you download dd-java-agent.jar?",
      "options": [
        "Random mirror",
        "Maven Central only for apps",
        "Not available",
        "Datadog's official download link (dtdg.co/latest-java-tracer)"
      ],
      "correct": 3,
      "explanation": "Official."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Deployment Tracking needs which tag?",
      "options": [
        "version",
        "host",
        "user",
        "region"
      ],
      "correct": 0,
      "explanation": "Deploys."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Span tags like @http.url help with what?",
      "options": [
        "Billing",
        "Filtering and grouping traces",
        "Encryption",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Facets."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Java tracer start with Spring Boot jar?",
      "options": [
        "java -javaagent:dd-java-agent.jar -jar app.jar",
        "java -jar dd.jar app.jar",
        "mvn dd",
        "spring dd"
      ],
      "correct": 0,
      "explanation": "Command."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Apdex in APM uses what?",
      "options": [
        "CPU",
        "Disk",
        "A response time threshold to score satisfaction",
        "Logs"
      ],
      "correct": 2,
      "explanation": "Satisfaction."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Service page 'Endpoints' list shows what?",
      "options": [
        "Hosts",
        "Billing",
        "Resources like GET /order with latency and errors",
        "Dashboards"
      ],
      "correct": 2,
      "explanation": "Resources."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "How is the Agent deployed on Kubernetes nodes?",
      "options": [
        "One pod per cluster only",
        "Inside every app container",
        "As a DaemonSet, one Agent pod per node",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "DaemonSet."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "What does the Cluster Agent do?",
      "options": [
        "Replaces node Agents",
        "Collects cluster-level data and serves metadata to node Agents",
        "Runs apps",
        "Stores logs"
      ],
      "correct": 1,
      "explanation": "Cluster level."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Recommended install method for Datadog on Kubernetes?",
      "options": [
        "Manual binaries per node",
        "Email",
        "Datadog Operator or Helm chart",
        "kubectl run agent"
      ],
      "correct": 2,
      "explanation": "Helm/Operator."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "What does kube-state-metrics provide?",
      "options": [
        "CPU per method",
        "Object state such as deployments, replicas and pod phases",
        "Logs",
        "Traces"
      ],
      "correct": 1,
      "explanation": "State metrics."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Pod in CrashLoopBackOff. What does it mean?",
      "options": [
        "Healthy",
        "Scaling up",
        "The container keeps crashing and restarting",
        "Idle"
      ],
      "correct": 2,
      "explanation": "Crash loop."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "OOMKilled status means what?",
      "options": [
        "Container exceeded its memory limit",
        "Disk full",
        "Network down",
        "CPU idle"
      ],
      "correct": 0,
      "explanation": "Memory limit."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "How do apps in pods reach the node Agent for traces?",
      "options": [
        "localhost only always",
        "Public internet",
        "Not possible",
        "Via the host IP (status.hostIP) or a Unix socket"
      ],
      "correct": 3,
      "explanation": "Node Agent."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Autodiscovery does what?",
      "options": [
        "Deletes pods",
        "Scales nodes",
        "Writes YAML",
        "Configures integrations automatically for containers using annotations"
      ],
      "correct": 3,
      "explanation": "Auto config."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Annotation prefix for Autodiscovery?",
      "options": [
        "ad.datadoghq.com/<container>.checks",
        "k8s.io/datadog",
        "dd/check",
        "datadog.yaml"
      ],
      "correct": 0,
      "explanation": "Annotations."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "How do you tag pods with UST?",
      "options": [
        "Pod names",
        "Labels tags.datadoghq.com/env, service, version",
        "Node labels only",
        "Not possible"
      ],
      "correct": 1,
      "explanation": "UST labels."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Where do you see pods, nodes and deployments visually?",
      "options": [
        "Kubernetes Explorer / Orchestrator view",
        "Notebooks",
        "Billing",
        "Synthetics"
      ],
      "correct": 0,
      "explanation": "K8s views."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Requests vs limits?",
      "options": [
        "Same",
        "Limits reserve",
        "Requests cap",
        "Requests reserve resources for scheduling; limits cap usage"
      ],
      "correct": 3,
      "explanation": "Resources."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "CPU throttling happens when?",
      "options": [
        "Memory is full",
        "A container hits its CPU limit",
        "Disk is full",
        "Never"
      ],
      "correct": 1,
      "explanation": "CPU limit."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Which metric shows container restarts?",
      "options": [
        "kubernetes.containers.restarts",
        "system.cpu.idle",
        "aws.ec2.cpu",
        "trace.hits"
      ],
      "correct": 0,
      "explanation": "Restarts."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Pending pods usually mean what?",
      "options": [
        "Healthy",
        "Finished",
        "Not enough cluster resources to schedule them",
        "Crashed"
      ],
      "correct": 2,
      "explanation": "Scheduling."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Why use kind or minikube for labs?",
      "options": [
        "Production grade",
        "Required",
        "Faster than cloud for prod",
        "Free local clusters"
      ],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Where do you put the API key for Helm installs?",
      "options": [
        "Plain text in public repo",
        "Pod name",
        "Nowhere",
        "A Kubernetes secret referenced in values (datadog.apiKeyExistingSecret)"
      ],
      "correct": 3,
      "explanation": "Secrets."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm value to enable APM?",
      "options": [
        "apm: off",
        "datadog.apm.portEnabled: true (or socketEnabled)",
        "trace: 0",
        "datadog.logs: false"
      ],
      "correct": 1,
      "explanation": "APM."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm values to collect all container logs?",
      "options": [
        "logs: false",
        "collectNone",
        "datadog.logs.enabled: true and containerCollectAll: true",
        "logs.disable"
      ],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm value to enable live processes?",
      "options": [
        "process: off",
        "ps: 1",
        "datadog.processAgent.processCollection: true",
        "datadog.live: no"
      ],
      "correct": 2,
      "explanation": "Processes."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm value for cluster name?",
      "options": [
        "cluster.id",
        "datadog.clusterName",
        "k8s.name",
        "None"
      ],
      "correct": 1,
      "explanation": "Cluster name."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Is the Cluster Agent enabled in the chart by default?",
      "options": [
        "No",
        "Only on GKE",
        "Yes (clusterAgent.enabled: true)",
        "Not available"
      ],
      "correct": 2,
      "explanation": "Default."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Command to install the Datadog chart?",
      "options": [
        "kubectl install datadog",
        "apt install datadog-k8s",
        "helm install datadog -f values.yaml datadog/datadog",
        "npm i datadog"
      ],
      "correct": 2,
      "explanation": "Helm."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Command to apply changed values?",
      "options": [
        "helm delete",
        "kubectl restart",
        "helm upgrade datadog -f values.yaml datadog/datadog",
        "helm new"
      ],
      "correct": 2,
      "explanation": "Upgrade."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "First lab step?",
      "options": [
        "Create a local cluster with kind",
        "Buy EKS",
        "Install Windows",
        "Write monitors"
      ],
      "correct": 0,
      "explanation": "Cluster."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Command to create a kind cluster?",
      "options": [
        "kubectl new",
        "kind create cluster",
        "helm cluster",
        "docker kind"
      ],
      "correct": 1,
      "explanation": "kind."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How do you check Agent pods are running?",
      "options": [
        "ls pods",
        "helm status only",
        "kubectl get pods (in the Datadog namespace)",
        "docker ps only"
      ],
      "correct": 2,
      "explanation": "Pods."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Lab: deploy a pod with a tiny memory limit. Expected result?",
      "options": [
        "Nothing",
        "OOMKilled restarts visible in Datadog",
        "Faster pod",
        "Billing alert"
      ],
      "correct": 1,
      "explanation": "Break it."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Lab: a pod crashes on start. Where do you see why?",
      "options": [
        "Billing",
        "Notebook list",
        "Profiles",
        "Container logs and events in Datadog"
      ],
      "correct": 3,
      "explanation": "Debug."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Command to see recent cluster events?",
      "options": [
        "kubectl logs all",
        "helm events",
        "docker events only",
        "kubectl get events"
      ],
      "correct": 3,
      "explanation": "Events."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Run Agent status inside an Agent pod?",
      "options": [
        "kubectl exec -it <agent-pod> -- agent status",
        "helm status agent",
        "kubectl agent",
        "docker agent"
      ],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Cleanup at the end?",
      "options": [
        "Leave it",
        "kind delete cluster",
        "helm upgrade",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Delete."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Node pressure (memory/disk) leads to what?",
      "options": [
        "Faster pods",
        "More nodes free",
        "Nothing",
        "Pod evictions"
      ],
      "correct": 3,
      "explanation": "Eviction."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Horizontal Pod Autoscaler can scale on Datadog metrics via?",
      "options": [
        "Not possible",
        "Email",
        "The Cluster Agent's external metrics provider",
        "Only CPU"
      ],
      "correct": 2,
      "explanation": "Custom scaling."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Why use the Operator instead of Helm?",
      "options": [
        "Manages Agent config as a Kubernetes custom resource",
        "Required",
        "Faster pods",
        "No reason"
      ],
      "correct": 0,
      "explanation": "CRD."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Container image tags help Datadog how?",
      "options": [
        "Show which version is running",
        "Cost",
        "Nothing",
        "Fonts"
      ],
      "correct": 0,
      "explanation": "Version."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Readiness probe failing means?",
      "options": [
        "Pod deleted",
        "Pod is removed from service endpoints until ready",
        "Node removed",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Readiness."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Liveness probe failing means?",
      "options": [
        "Kubelet restarts the container",
        "Pod scaled",
        "Nothing",
        "Node reboots"
      ],
      "correct": 0,
      "explanation": "Liveness."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Which Datadog view lists containers and their resource usage?",
      "options": [
        "Synthetics",
        "Notebooks",
        "Billing",
        "Containers view (Live Containers)"
      ],
      "correct": 3,
      "explanation": "Containers."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "What does Database Monitoring add beyond integration metrics?",
      "options": [
        "Only CPU",
        "Nothing",
        "Only logs",
        "Query-level metrics, samples and explain plans"
      ],
      "correct": 3,
      "explanation": "Query insight."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Which databases does DBM support?",
      "options": [
        "Only Excel",
        "Only Redis",
        "Postgres, MySQL, SQL Server, Oracle and more",
        "None"
      ],
      "correct": 2,
      "explanation": "Engines."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Which Postgres extension does DBM need?",
      "options": [
        "postgis",
        "uuid-ossp",
        "hstore",
        "pg_stat_statements"
      ],
      "correct": 3,
      "explanation": "Query stats."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Why create a dedicated datadog database user?",
      "options": [
        "Least privilege and auditability",
        "Required by AWS",
        "Faster",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Query metrics show what?",
      "options": [
        "Calls, total time and average latency per normalized query",
        "Billing",
        "Host tags",
        "Dashboards"
      ],
      "correct": 0,
      "explanation": "Normalized queries."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Query samples show what?",
      "options": [
        "Individual executions with full text and explain plan",
        "CPU only",
        "Logs only",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Samples."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "What is an explain plan?",
      "options": [
        "A billing statement",
        "A dashboard",
        "A trace",
        "How the database executes a query (scans, joins, indexes)"
      ],
      "correct": 3,
      "explanation": "Plan."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Seq Scan on a large table in a hot query suggests?",
      "options": [
        "Perfect query",
        "A missing index",
        "Network issue",
        "Agent bug"
      ],
      "correct": 1,
      "explanation": "Index."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "How does DBM connect to APM?",
      "options": [
        "They don't",
        "Through billing",
        "Traces link to the queries they ran",
        "Only via email"
      ],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Setting that propagates trace info into SQL comments?",
      "options": [
        "DD_SQL=on",
        "dbm.link",
        "DD_DBM_PROPAGATION_MODE=full",
        "None"
      ],
      "correct": 2,
      "explanation": "Propagation."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Where do you see blocking queries and waits?",
      "options": [
        "Host Map",
        "Notebooks",
        "Synthetics",
        "DBM Active Connections / Waits views"
      ],
      "correct": 3,
      "explanation": "Waits."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Is query text with literals sent to Datadog?",
      "options": [
        "Always with all values",
        "Queries are normalised/obfuscated to remove literal values",
        "Never any text",
        "Only passwords"
      ],
      "correct": 1,
      "explanation": "Obfuscation."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Lock contention in Postgres shows as?",
      "options": [
        "Lock waits in DBM",
        "CPU 0%",
        "Disk empty",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Locks."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Why sort queries by total time, not average only?",
      "options": [
        "Averages are wrong",
        "Required",
        "A fast query called millions of times can cost most",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Total impact."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Config file location for Postgres check?",
      "options": [
        "datadog.yaml only",
        "conf.d/postgres.d/conf.yaml",
        "/etc/postgres.yaml",
        "pg_hba.conf"
      ],
      "correct": 1,
      "explanation": "Check config."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Which setting enables DBM in the check?",
      "options": [
        "dbm: off",
        "query: yes",
        "explain: 0",
        "dbm: true"
      ],
      "correct": 3,
      "explanation": "DBM flag."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Fields required in the instance config?",
      "options": [
        "Only host",
        "Only API key",
        "Nothing",
        "host, port, username and password"
      ],
      "correct": 3,
      "explanation": "Connection."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Grant needed for monitoring stats?",
      "options": [
        "superuser always",
        "pg_monitor role",
        "owner of all tables",
        "nothing"
      ],
      "correct": 1,
      "explanation": "Role."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Where should the DB password come from ideally?",
      "options": [
        "A secrets backend or ENC[] reference",
        "Plain text in public repo",
        "A comment",
        "The URL"
      ],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Postgres setting to load pg_stat_statements?",
      "options": [
        "max_connections",
        "work_mem",
        "shared_preload_libraries = 'pg_stat_statements'",
        "port"
      ],
      "correct": 2,
      "explanation": "Preload."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "After changing shared_preload_libraries, what's required?",
      "options": [
        "Nothing",
        "Restart Postgres",
        "Reinstall Agent",
        "Delete DB"
      ],
      "correct": 1,
      "explanation": "Restart."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Command to confirm the Postgres check works?",
      "options": [
        "datadog-agent status (postgres section) or datadog-agent check postgres",
        "psql status",
        "pg check",
        "helm status"
      ],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Explain plans need which function in the DB?",
      "options": [
        "None",
        "A datadog.explain_statement function created during setup",
        "pg_cancel",
        "now()"
      ],
      "correct": 1,
      "explanation": "Explain."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: which table becomes slow?",
      "options": [
        "Empty table",
        "A large orders table queried by customer without an index",
        "Users with 1 row",
        "None"
      ],
      "correct": 1,
      "explanation": "Lab table."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: how do you find the slow query?",
      "options": [
        "Sort DBM query metrics by average/total latency",
        "Guess",
        "Read code",
        "Restart DB"
      ],
      "correct": 0,
      "explanation": "Sort."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: explain plan shows Seq Scan. Fix?",
      "options": [
        "DROP TABLE",
        "Restart",
        "Add RAM only",
        "CREATE INDEX on the filtered column"
      ],
      "correct": 3,
      "explanation": "Index."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: how do you prove the fix?",
      "options": [
        "Assume",
        "Delete the query",
        "Nothing",
        "Latency drops and plan shows Index Scan"
      ],
      "correct": 3,
      "explanation": "Verify."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: how do you see which service calls the slow query?",
      "options": [
        "Ask everyone",
        "Not possible",
        "Billing",
        "Linked APM traces from the query sample"
      ],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: generate load for the query with?",
      "options": [
        "Nothing",
        "A loop calling the service endpoint",
        "Email",
        "Notebook"
      ],
      "correct": 1,
      "explanation": "Traffic."
    },
    {
      "topic": "database-monitoring",
      "section": "Why should you know this?",
      "question": "Why do SREs value DBM?",
      "options": [
        "Databases never slow",
        "Billing",
        "No reason",
        "Most slow requests trace back to database queries"
      ],
      "correct": 3,
      "explanation": "Common bottleneck."
    },
    {
      "topic": "database-monitoring",
      "section": "Why should you know this?",
      "question": "DBM helps which team members?",
      "options": [
        "Only accountants",
        "Only designers",
        "Developers, DBAs and SREs",
        "Nobody"
      ],
      "correct": 2,
      "explanation": "Shared view."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Host-level DB integration metrics vs DBM?",
      "options": [
        "Same",
        "Integration shows DB health; DBM shows per-query detail",
        "DBM is host only",
        "Integration shows plans"
      ],
      "correct": 1,
      "explanation": "Depth."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Managed RDS Postgres with DBM requires?",
      "options": [
        "The Agent running elsewhere and connecting to RDS endpoint",
        "Agent inside RDS",
        "Not possible",
        "Only CloudWatch"
      ],
      "correct": 0,
      "explanation": "Remote."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Why set collect_schemas or relations settings?",
      "options": [
        "To see table sizes, indexes and schema details",
        "Billing",
        "Faster DB",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Schemas."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Missing index symptom in metrics?",
      "options": [
        "Low disk",
        "Fast queries",
        "Nothing",
        "High rows read per row returned"
      ],
      "correct": 3,
      "explanation": "Rows examined."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "N+1 queries show how in traces?",
      "options": [
        "One big span",
        "Many repeated small DB spans in one request",
        "No spans",
        "Only logs"
      ],
      "correct": 1,
      "explanation": "Pattern."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Fix for N+1 queries?",
      "options": [
        "More threads",
        "Bigger heap",
        "Batch or join the queries",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Batching."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Why not just add indexes everywhere?",
      "options": [
        "They're free",
        "Required",
        "Indexes slow writes and use storage",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Trade-off."
    },
    {
      "topic": "database-monitoring",
      "section": "Why should you know this?",
      "question": "Which interview skill does the DBM lab demonstrate?",
      "options": [
        "Writing CSS",
        "Designing logos",
        "Nothing",
        "Finding and fixing a slow query with evidence"
      ],
      "correct": 3,
      "explanation": "Skill."
    }
  ]
};
