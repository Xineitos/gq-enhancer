import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "datadog-observability",
  "domain": "apm-kubernetes-and-databases",
  "idPrefix": "dd.m.apm",
  "questions": ([
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "A trace shows a 900 ms span for a SQL query inside a 1 s request. Conclusion?",
      "options": ["The network is idle between the services", "The JVM is fine, so the span can be ignored", "The database query is the bottleneck", "The Agent is broken and timing is wrong"],
      "correct": 2,
      "explanation": "Longest span."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "What is the root span?",
      "options": ["The slowest span in the whole trace", "A log line written at the request's start", "A metric recording the request count", "The first span representing the whole request entry"],
      "correct": 3,
      "explanation": "Entry point."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Child spans represent what?",
      "options": ["Work done inside the parent, like DB or HTTP calls", "Other users' requests made at the same time", "Logs written by the parent operation", "Dashboards that display the trace"],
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
      "options": ["By email between the two services", "Through a shared database table", "HTTP headers carry trace and span IDs", "Through cookies only, set in browsers"],
      "correct": 2,
      "explanation": "Propagation."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Which header standard is supported for propagation?",
      "options": ["X-Colour and X-Theme headers", "Content-Type and Content-Length", "W3C traceparent (and Datadog headers)", "Accept and Accept-Encoding"],
      "correct": 2,
      "explanation": "Standards."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Waterfall view shows what?",
      "options": ["Spans laid out in time order", "Billing for each service in the trace", "Log lines only, with no timings", "The list of hosts the request touched"],
      "correct": 0,
      "explanation": "Timeline."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "An error span is marked how?",
      "options": ["Red with error type and message", "Green, with no extra detail shown", "Hidden from the trace by default", "Deleted after the trace is stored"],
      "correct": 0,
      "explanation": "Errors."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Service map shows what?",
      "options": ["CPU usage broken down per core", "Services and the calls between them", "Billing for each service per month", "Log pipelines for each service"],
      "correct": 1,
      "explanation": "Topology."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "How do you auto-instrument a Java app?",
      "options": ["Rewrite the code to call the tracer", "Add -javaagent:dd-java-agent.jar at startup", "Install a browser plugin on clients", "Use JMeter to record the traffic"],
      "correct": 1,
      "explanation": "Java agent."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Where does the Java tracer send traces?",
      "options": ["Directly to an S3 bucket", "To a Slack channel", "The local Agent on port 8126", "To port 22 on the host"],
      "correct": 2,
      "explanation": "Trace Agent."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Which property sets the service name in Java?",
      "options": ["-Dservice=order-service", "-Ddd.service=order-service", "-Xservice=order-service", "-Dname=order-service"],
      "correct": 1,
      "explanation": "Service."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Which property connects logs to traces?",
      "options": ["-Ddd.logs.injection=false", "-Dtrace.logs.enabled=true", "-Xlog:trace=info", "-Ddd.logs.injection=true"],
      "correct": 3,
      "explanation": "Log injection."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Custom span for business logic in Java?",
      "options": ["It isn't possible to add custom spans", "@Trace (dd-trace-api) or the OpenTelemetry API", "Only by writing extra log lines", "Only through code comments"],
      "correct": 1,
      "explanation": "Manual spans."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Single Step Instrumentation does what?",
      "options": ["Deletes apps that aren't instrumented", "Installs Java on every host", "Instruments apps when the Agent is installed", "Writes tracing code into the source"],
      "correct": 2,
      "explanation": "Auto setup."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Can Datadog accept OpenTelemetry traces?",
      "options": ["No — only Datadog's own tracers work", "Only OpenTelemetry metrics, not traces", "Only OpenTelemetry logs, not traces", "Yes, via the Agent's OTLP intake or the Collector"],
      "correct": 3,
      "explanation": "OTel."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Which libraries are traced automatically in Java?",
      "options": ["None — every library must be manual", "Only your own custom code", "Common ones: Spring, JDBC, HTTP clients", "Only CSS and front-end assets"],
      "correct": 2,
      "explanation": "Integrations."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Where is apm_config usually enabled by default?",
      "options": ["Never — APM must be switched on before any traces", "Only on Windows hosts, through the installer", "Traces are accepted on localhost:8126 by default", "Only on GCP virtual machines, via metadata"],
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
      "options": ["To compare deploys and spot regressions", "To colour graphs by release number", "To split the APM bill by version", "There's no real reason to set it"],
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
      "options": ["Only the traces that were kept", "Only the requests that errored", "All requests (computed before sampling)", "Only a 1% sample of requests"],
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
      "options": ["Which dashboards exist for each service", "Who can log in to view traces", "How many traces are sent from tracers to Datadog", "How large each host must be"],
      "correct": 2,
      "explanation": "Ingestion."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Retention filters decide what?",
      "options": ["Which hosts are allowed to report traces", "Which Agent version collects the traces", "Which ingested spans are searchable for 15 days", "Which currency the APM bill is in"],
      "correct": 2,
      "explanation": "Retention."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Are error and slow traces kept by default?",
      "options": ["No, never — they're sampled like others", "Yes — a share of errors and rare traces is kept", "Only on Sundays, when traffic is low", "Only in staging, never in production"],
      "correct": 1,
      "explanation": "Default retention."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Environment variables for UST?",
      "options": ["ENV, NAME and VERSION", "DD_HOST and DD_HOST_IP", "DD_ENV, DD_SERVICE, DD_VERSION", "JAVA_HOME and the PATH"],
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
      "options": ["One Python app with a worker", "A static site served by nginx", "order-service calling payment-service", "None — the lab uses sample data"],
      "correct": 2,
      "explanation": "Two services."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: how do you see both services in one trace?",
      "options": ["Merge the two services' code into one app", "Headers carry context from order to payment", "Copy the trace ID across between services manually", "It isn't possible once a request crosses services"],
      "correct": 1,
      "explanation": "Distributed trace."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: you add a sleep to payment-service. What appears?",
      "options": ["Nothing — sleeps aren't traced", "A faster order-service response", "A new host on the Host Map", "A long payment span in the order trace"],
      "correct": 3,
      "explanation": "Latency injection."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: payment returns 500. What shows in APM?",
      "options": ["Nothing — APM ignores 500 responses", "Error spans and higher error rates on both", "Lower latency on both services", "Only CPU changes on the hosts"],
      "correct": 1,
      "explanation": "Errors."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: how do you jump from a trace to its logs?",
      "options": ["The Logs tab in the trace (via trace_id)", "Search Slack for the trace ID from the alert", "It isn't possible to go from a trace to logs", "Restart the service and retry the request"],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Hands-on lab: two Java services talking to each other",
      "question": "Lab: how do you generate traffic?",
      "options": ["Wait for real users to arrive", "A curl loop or script hitting /order", "Nothing — sample data is used", "Email the team to click links"],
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
      "options": ["All hosts running the service", "Billing for the service's spans", "Dashboards that show the service", "Failing requests for that service"],
      "correct": 3,
      "explanation": "Search."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Where do you download dd-java-agent.jar?",
      "options": ["A random mirror found online", "Maven Central, as an app dependency", "It isn't available for download", "Datadog's official link (dtdg.co)"],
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
      "options": ["Billing for each URL called", "Filtering and grouping traces", "Encryption of the URL values", "Nothing useful for traces"],
      "correct": 1,
      "explanation": "Facets."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Instrumentation",
      "question": "Java tracer start with Spring Boot jar?",
      "options": ["java -javaagent:dd-java-agent.jar -jar app.jar", "java -jar dd-java-agent.jar app.jar --trace", "mvn dd:run -Dapp=app.jar -Dtrace=true", "spring-boot run --agent dd --jar app.jar"],
      "correct": 0,
      "explanation": "Command."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Unified service tagging, RED metrics and sampling",
      "question": "Apdex in APM uses what?",
      "options": ["CPU usage of the service's hosts over time", "Disk usage of the service's hosts over time", "A response time threshold for satisfaction", "Log volume written by the service over time"],
      "correct": 2,
      "explanation": "Satisfaction."
    },
    {
      "topic": "apm-and-distributed-tracing",
      "section": "Traces, spans and flame graphs",
      "question": "Service page 'Endpoints' list shows what?",
      "options": ["Hosts running the service, with their CPU", "Billing totals for each endpoint per month", "Resources like GET /order, latency, errors", "Dashboards that include the service's graphs"],
      "correct": 2,
      "explanation": "Resources."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "How is the Agent deployed on Kubernetes nodes?",
      "options": ["One Agent pod for the whole cluster", "Inside every application container", "As a DaemonSet, one Agent pod per node", "It isn't possible on Kubernetes"],
      "correct": 2,
      "explanation": "DaemonSet."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "What does the Cluster Agent do?",
      "options": ["Replaces the node Agents running on each node", "Collects cluster data and serves node Agents metadata", "Runs the applications deployed to the cluster", "Stores the logs from every pod in the cluster"],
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
      "options": ["CPU time spent inside each method of each pod", "Object state: deployments, replicas, pod phases", "Log lines written by each pod in the cluster", "Traces for each deployment rolled out to pods"],
      "correct": 1,
      "explanation": "State metrics."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Pod in CrashLoopBackOff. What does it mean?",
      "options": ["The pod is healthy and serving all its traffic", "The pod is scaling up normally under load", "The container keeps crashing and restarting", "The pod is idle because it has no traffic"],
      "correct": 2,
      "explanation": "Crash loop."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "OOMKilled status means what?",
      "options": ["Container exceeded its memory limit", "The node's disk is full", "The pod's network is down", "The container's CPU is idle"],
      "correct": 0,
      "explanation": "Memory limit."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "How do apps in pods reach the node Agent for traces?",
      "options": ["Always localhost, in every setup", "Over the public internet to Datadog", "It isn't possible from pods", "Via the host IP or a Unix socket"],
      "correct": 3,
      "explanation": "Node Agent."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Autodiscovery does what?",
      "options": ["Deletes pods that aren't annotated", "Scales nodes when checks fail", "Writes YAML for each new pod", "Configures integrations from pod annotations"],
      "correct": 3,
      "explanation": "Auto config."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Annotation prefix for Autodiscovery?",
      "options": ["ad.datadoghq.com/<container>.checks", "k8s.io/datadog.<container>.checks", "dd/check.<container>.config", "datadog.yaml on each node"],
      "correct": 0,
      "explanation": "Annotations."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "How do you tag pods with UST?",
      "options": ["By the pods' automatically generated names", "tags.datadoghq.com/env, service and version labels", "With labels on the nodes only, not on pods", "It isn't possible for pods on Kubernetes"],
      "correct": 1,
      "explanation": "UST labels."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Where do you see pods, nodes and deployments visually?",
      "options": ["Kubernetes Explorer (Orchestrator)", "Notebooks with pod and node graphs", "The billing usage page by container", "Synthetics test results per cluster"],
      "correct": 0,
      "explanation": "K8s views."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Requests vs limits?",
      "options": ["They're the same setting", "Limits reserve; requests cap usage", "Requests cap usage; limits do nothing", "Requests reserve for scheduling; limits cap use"],
      "correct": 3,
      "explanation": "Resources."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "CPU throttling happens when?",
      "options": ["The container's memory is full", "A container hits its CPU limit", "The node's disk is full", "Never — Kubernetes doesn't throttle"],
      "correct": 1,
      "explanation": "CPU limit."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Which metric shows container restarts?",
      "options": ["kubernetes.containers.restarts", "system.cpu.idle", "aws.ec2.cpuutilization", "trace.servlet.request.hits"],
      "correct": 0,
      "explanation": "Restarts."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Pending pods usually mean what?",
      "options": ["The pod is healthy and running normally", "The pod has finished its job successfully", "Not enough cluster resources to schedule", "The pod crashed as soon as it started"],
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
      "options": ["In plain text inside a public Git repository", "In the name of the Agent pod on each node", "Nowhere — the chart doesn't need an API key", "A Kubernetes secret, referenced in values"],
      "correct": 3,
      "explanation": "Secrets."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm value to enable APM?",
      "options": ["apm: off, so traces go direct", "datadog.apm.portEnabled: true", "trace: 0 for unlimited traces", "datadog.logs: false to free ports"],
      "correct": 1,
      "explanation": "APM."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm values to collect all container logs?",
      "options": ["logs: false, with collection still turned on", "collectNone: true set on every container", "logs.enabled and containerCollectAll: true", "logs.disable: false set on each pod's spec"],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm value to enable live processes?",
      "options": ["process: off on each node", "ps: 1 in the Agent config", "processAgent.processCollection: true", "datadog.live: no on the chart"],
      "correct": 2,
      "explanation": "Processes."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Helm value for cluster name?",
      "options": ["cluster.id", "datadog.clusterName", "k8s.name", "cluster.label"],
      "correct": 1,
      "explanation": "Cluster name."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Is the Cluster Agent enabled in the chart by default?",
      "options": ["No — it must be enabled", "Only on GKE clusters", "Yes (clusterAgent.enabled: true)", "It isn't available in Helm"],
      "correct": 2,
      "explanation": "Default."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Command to install the Datadog chart?",
      "options": ["kubectl install datadog -f values.yaml datadog/agent", "apt install datadog-k8s-agent on every node", "helm install datadog -f values.yaml datadog/datadog", "npm install -g datadog-helm && datadog-helm up"],
      "correct": 2,
      "explanation": "Helm."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Command to apply changed values?",
      "options": ["helm delete datadog -f values.yaml datadog/datadog", "kubectl rollout restart daemonset/datadog", "helm upgrade datadog -f values.yaml datadog/datadog", "helm new datadog -f values.yaml datadog/datadog"],
      "correct": 2,
      "explanation": "Upgrade."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "First lab step?",
      "options": ["Create a local cluster with kind", "Buy and set up an EKS cluster", "Install Windows nodes in a cluster", "Write the monitors before anything"],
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
      "options": ["ls pods inside the namespace's folder", "helm status, and nothing more than that", "kubectl get pods in the Datadog namespace", "docker ps on each node, and nothing else"],
      "correct": 2,
      "explanation": "Pods."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Lab: deploy a pod with a tiny memory limit. Expected result?",
      "options": ["Nothing — limits are only advisory", "OOMKilled restarts visible in Datadog", "The pod starts and runs faster", "A billing alert for the pod"],
      "correct": 1,
      "explanation": "Break it."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Lab: a pod crashes on start. Where do you see why?",
      "options": ["The billing page for the pod", "The notebook list for the lab", "Profiles for the pod's service", "Container logs and events in Datadog"],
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
      "options": ["kubectl exec -it <pod> -- agent status", "helm status datadog-agent --show-desc", "kubectl agent status --all-namespaces", "docker exec datadog-agent agent status"],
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
      "options": ["It isn't possible with HPA", "Through email notifications", "The Cluster Agent's external metrics", "Only on CPU, never on metrics"],
      "correct": 2,
      "explanation": "Custom scaling."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Helm values",
      "question": "Why use the Operator instead of Helm?",
      "options": ["It manages config as a custom resource", "Helm isn't supported any more", "It makes the pods start faster", "There's no real reason to use it"],
      "correct": 0,
      "explanation": "CRD."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Container image tags help Datadog how?",
      "options": ["Show which version is running", "They lower monitoring cost", "Nothing — tags are ignored", "They set fonts on dashboards"],
      "correct": 0,
      "explanation": "Version."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Readiness probe failing means?",
      "options": ["The pod is deleted from the node", "The pod leaves service endpoints until ready", "The node is removed from the cluster", "Nothing — readiness is informational"],
      "correct": 1,
      "explanation": "Readiness."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Liveness probe failing means?",
      "options": ["Kubelet restarts the container", "The pod is scaled out", "Nothing — it's informational", "The node reboots itself"],
      "correct": 0,
      "explanation": "Liveness."
    },
    {
      "topic": "kubernetes-observability",
      "section": "Concepts",
      "question": "Which Datadog view lists containers and their resource usage?",
      "options": ["Synthetics test results by container", "Notebooks with container graphs", "The billing usage page by container", "Containers view (Live Containers)"],
      "correct": 3,
      "explanation": "Containers."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "What does Database Monitoring add beyond integration metrics?",
      "options": ["Only CPU usage of the database host", "Nothing beyond the integration's metrics", "Only the database's own server logs", "Query metrics, samples and explain plans"],
      "correct": 3,
      "explanation": "Query insight."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Which databases does DBM support?",
      "options": ["Only Excel workbooks on shared drives", "Only Redis caches, not SQL databases", "Postgres, MySQL, SQL Server, Oracle, more", "None — DBM is only in private preview"],
      "correct": 2,
      "explanation": "Engines."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Which Postgres extension does DBM need?",
      "options": ["postgis, for spatial stats", "uuid-ossp, for query ids", "hstore, for key/value stats", "pg_stat_statements"],
      "correct": 3,
      "explanation": "Query stats."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Why create a dedicated datadog database user?",
      "options": ["Least privilege and auditability", "AWS requires a datadog user", "Queries run faster as datadog", "There's no real reason"],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Query metrics show what?",
      "options": ["Calls, total time and latency per query", "Billing totals for each query per month", "Host tags attached to each query run", "Dashboards that use each query's data"],
      "correct": 0,
      "explanation": "Normalized queries."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Query samples show what?",
      "options": ["Single executions with text and plan", "CPU usage taken by each query execution", "Logs written by each query execution", "Nothing beyond the count of queries run"],
      "correct": 0,
      "explanation": "Samples."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "What is an explain plan?",
      "options": ["A billing statement for the database", "A dashboard of database health", "A trace of a single request", "How the database runs a query"],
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
      "options": ["They don't link to each other at all", "Through the billing page for both products", "Traces link to the queries they ran", "Only through weekly email reports"],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Setting that propagates trace info into SQL comments?",
      "options": ["DD_SQL_TRACING=on", "DD_DBM_LINK=true", "DD_DBM_PROPAGATION_MODE=full", "None — it's automatic"],
      "correct": 2,
      "explanation": "Propagation."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Where do you see blocking queries and waits?",
      "options": ["The Host Map, by database host", "Notebooks with wait graphs", "Synthetics database tests", "DBM Active Connections / Waits views"],
      "correct": 3,
      "explanation": "Waits."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Is query text with literals sent to Datadog?",
      "options": ["Always, with every literal value included", "Queries are obfuscated to strip literal values", "Never — no query text is sent at all", "Only the passwords used in each query"],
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
      "options": ["Averages are always wrong for SQL queries", "Datadog requires sorting by total time", "A fast query run millions of times costs most", "There's no real reason to sort that way"],
      "correct": 2,
      "explanation": "Total impact."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Config file location for Postgres check?",
      "options": ["datadog.yaml only, under postgres:", "conf.d/postgres.d/conf.yaml", "/etc/postgresql/postgres.yaml", "pg_hba.conf, beside auth rules"],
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
      "options": ["Only the host name", "Only the API key", "Nothing — it auto-detects", "host, port, username and password"],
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
      "options": ["A secrets backend or an ENC[] reference", "Plain text committed to a public repo", "A comment inside the check's YAML file", "The connection URL printed in the logs"],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Postgres setting to load pg_stat_statements?",
      "options": ["max_connections = 200 in postgresql.conf", "work_mem = '64MB' in postgresql.conf", "shared_preload_libraries = 'pg_stat_statements'", "port = 5432 in postgresql.conf"],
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
      "options": ["datadog-agent check postgres (or status)", "psql -c \"status datadog\" on the host", "pg_ctl check postgres -D /var/lib/pg", "helm status postgres --namespace db"],
      "correct": 0,
      "explanation": "Verify."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Explain plans need which function in the DB?",
      "options": ["None — explain plans need no database setup", "A datadog.explain_statement function", "The built-in pg_cancel_backend() function", "The now() function called inside each query"],
      "correct": 1,
      "explanation": "Explain."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: which table becomes slow?",
      "options": ["An empty table that has no rows in it yet", "A large orders table filtered without an index", "A users table that has a single row in it", "None — every table in the lab stays fast"],
      "correct": 1,
      "explanation": "Lab table."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: how do you find the slow query?",
      "options": ["Sort DBM query metrics by latency", "Guess from the order service's code", "Read every query by hand in the code", "Restart the database and watch again"],
      "correct": 0,
      "explanation": "Sort."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: explain plan shows Seq Scan. Fix?",
      "options": ["DROP TABLE and reload it", "Restart the database server", "Add more RAM to the host only", "CREATE INDEX on the filtered column"],
      "correct": 3,
      "explanation": "Index."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: how do you prove the fix?",
      "options": ["Assume it worked once the change deploys", "Delete the query from the DBM views", "Nothing — DBM proves the fix by itself", "Latency drops; the plan shows Index Scan"],
      "correct": 3,
      "explanation": "Verify."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: how do you see which service calls the slow query?",
      "options": ["Ask everyone on the team", "It isn't possible from DBM", "The billing page for DBM", "Linked APM traces from the sample"],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Lab: generate load for the query with?",
      "options": ["Nothing — it runs by itself", "A loop calling the service endpoint", "An email to the database team", "A notebook with a query cell"],
      "correct": 1,
      "explanation": "Traffic."
    },
    {
      "topic": "database-monitoring",
      "section": "Why should you know this?",
      "question": "Why do SREs value DBM?",
      "options": ["Databases are never the slow part", "Billing totals for each query run", "There's no real reason to value it", "Most slow requests trace back to queries"],
      "correct": 3,
      "explanation": "Common bottleneck."
    },
    {
      "topic": "database-monitoring",
      "section": "Why should you know this?",
      "question": "DBM helps which team members?",
      "options": ["Only accountants on finance", "Only designers on the UI team", "Developers, DBAs and SREs", "Nobody uses it in practice"],
      "correct": 2,
      "explanation": "Shared view."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Host-level DB integration metrics vs DBM?",
      "options": ["They're the same thing", "Integration: DB health. DBM: per-query detail", "DBM shows host metrics only", "The integration shows explain plans"],
      "correct": 1,
      "explanation": "Depth."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Managed RDS Postgres with DBM requires?",
      "options": ["The Agent runs elsewhere and connects to RDS", "The Agent installed directly inside RDS", "It isn't possible with managed RDS", "Only CloudWatch metrics are supported"],
      "correct": 0,
      "explanation": "Remote."
    },
    {
      "topic": "database-monitoring",
      "section": "Agent configuration for Postgres",
      "question": "Why set collect_schemas or relations settings?",
      "options": ["To see table sizes, indexes and schemas", "To bill each team for its own schema", "To make the database run faster", "There's no real reason to set them"],
      "correct": 0,
      "explanation": "Schemas."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Missing index symptom in metrics?",
      "options": ["Low disk usage on the host", "Fast queries on every table", "Nothing visible in metrics", "High rows read per row returned"],
      "correct": 3,
      "explanation": "Rows examined."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "N+1 queries show how in traces?",
      "options": ["One big span for the whole request", "Many repeated small DB spans in one request", "No spans at all for the queries", "Only log lines, never spans"],
      "correct": 1,
      "explanation": "Pattern."
    },
    {
      "topic": "database-monitoring",
      "section": "Concepts",
      "question": "Fix for N+1 queries?",
      "options": ["More threads in the app", "A bigger JVM heap", "Batch or join the queries", "Nothing — it's harmless"],
      "correct": 2,
      "explanation": "Batching."
    },
    {
      "topic": "database-monitoring",
      "section": "Hands-on lab: find and fix a slow query",
      "question": "Why not just add indexes everywhere?",
      "options": ["Indexes are free to add and keep", "Postgres requires an index on every column", "Indexes slow writes and use storage", "There's no real reason not to add them"],
      "correct": 2,
      "explanation": "Trade-off."
    },
    {
      "topic": "database-monitoring",
      "section": "Why should you know this?",
      "question": "Which interview skill does the DBM lab demonstrate?",
      "options": ["Writing CSS for the dashboard", "Designing logos for the shop", "Nothing useful for interviews", "Fixing a slow query with evidence"],
      "correct": 3,
      "explanation": "Skill."
    },

    // 2026-12-12: replacement set.
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"The trace below took 1,000 ms. Which change would save the most time on this request?","options":["Replace the 14 sequential item queries with fewer calls","Speed up payment-service's INSERT query, the slowest span","Make payment.validate faster, since it runs inside /pay","Shrink the root servlet.request span, the widest one"],"correct":0,"explanation":"Each item query is short, but 14 of them in a row cost about 630 ms, more than the whole 280 ms payment call. Reading span counts and durations together shows where the time really goes.","code":"Trace 4c21  GET /order  1,000 ms\nspan                            service           duration\nservlet.request GET /order      order-service     1,000 ms\n  postgresql.query SELECT item  order-service        45 ms\n  (the line above repeats 14 times, one call after another)\n  http.request POST /pay        order-service       280 ms\n    servlet.request POST /pay   payment-service     270 ms\n      payment.validate          payment-service      30 ms\n      postgresql.query INSERT   payment-service     190 ms"},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Both services run with the Java tracer. What does this span table most likely show?","options":["Request 5102 never called payment-service, so 9930 is unrelated","Trace 9930 was a sampled-out copy of trace 5102's payment span","On request 5102, trace context did not reach payment-service","Payment-service ran without the tracer for request 5102"],"correct":2,"explanation":"Span 5 is an outgoing call with no child, and at the same time payment-service starts a new trace. That is what a lost propagation header looks like; with the headers, payment's spans would join trace 5102.","code":"trace_id  span_id  parent  service          name\n5101      1        -       order-service    servlet.request\n5101      2        1       order-service    http.request\n5101      3        2       payment-service  servlet.request\n5102      4        -       order-service    servlet.request\n5102      5        4       order-service    http.request\n9930      6        -       payment-service  servlet.request\n9930      7        6       payment-service  payment.validate\n# span 5 and span 6 started within 2 ms of each other"},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"Traffic flows and every order succeeds, but APM shows only order-service. Why?","options":["The two services share env:lab, so APM merges them into one","Payment-service was started without -javaagent, so no tracer runs","The -Ddd.* flags must come after -jar for the tracer to read them","Payment-service needs @Trace on its controller to report spans"],"correct":1,"explanation":"The -Ddd.* properties only configure a tracer; without -javaagent:./dd-java-agent.jar nothing is attached to payment-service, so it sends no spans at all.","code":"# start-order.sh\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -Ddd.logs.injection=true \\\n  -jar order-service.jar --server.port=8080 &\n\n# start-payment.sh\njava -Ddd.service=payment-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -Ddd.logs.injection=true \\\n  -jar payment-service.jar --server.port=8081 &"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"You filter APM by env:lab. What do you see for the requests below?","options":["Both services, because env only affects logs, not traces","Nothing at all, because a trace must have one env value","Both services, because the caller's env tag is copied to callees","Order-service's spans only; payment's spans are tagged env:prod"],"correct":3,"explanation":"Each service reports the env it was given. Payment-service says env:prod, so an env:lab filter hides it; unified tagging only works when every service gets the right DD_ENV.","code":"# order-service\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -jar order-service.jar\n\n# payment-service (copied from the prod run book)\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=payment-service -Ddd.env=prod -Ddd.version=1.0.0 \\\n  -jar payment-service.jar"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"Release 1.1 shipped on Tuesday, yet release comparison shows only one version. Why?","options":["Release comparison needs a new service name per release","The jar file name must match -Ddd.version exactly","The new jar still reports version 1.0.0 to the tracer","Versions only appear after the old one has no traffic"],"correct":2,"explanation":"Datadog knows the version only from DD_VERSION / -Ddd.version. The Tuesday command reuses 1.0.0, so both releases look like one version and cannot be compared.","code":"# deploy log, Monday\njava -javaagent:./dd-java-agent.jar -Ddd.service=checkout \\\n  -Ddd.env=prod -Ddd.version=1.0.0 -jar checkout-1.0.jar\n\n# deploy log, Tuesday (new code)\njava -javaagent:./dd-java-agent.jar -Ddd.service=checkout \\\n  -Ddd.env=prod -Ddd.version=1.0.0 -jar checkout-1.1.jar\n\n# APM > checkout > versions: 1.0.0"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"The team's latency alert fires when the average is above 500 ms. What does this service page show?","options":["About 1 in 100 requests takes 2.4 s and the alert never sees it","The service is healthy, because the average is well under 500 ms","p99 is an outlier from one request and can be safely ignored","Half of all requests take more than 2.4 s, hidden by the average"],"correct":0,"explanation":"p99 = 2.4 s means the slowest 1% of requests take about 2.4 s or more. The average of 140 ms hides that tail, which is why the lesson says to watch p99, not averages.","code":"APM > Services > order-service   (last 24 h)\n\nRequests     118 req/s\nErrors       0.3 %\nDuration     avg 140 ms\n             p50  90 ms\n             p95 210 ms\n             p99 2,400 ms\n\nMonitor \"order-service avg latency > 500 ms\": OK for 30 days"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"What does this program print?","options":["158.0 100","100.0 3000","130.0 3000","158.0 3000"],"correct":3,"explanation":"The average is (98 x 100 + 2 x 3000) / 100 = 158.0, which looks fine, while the 99th value of the sorted array is 3000. Two slow requests barely move the average but dominate p99.","code":"import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] ms = new int[100];\n        Arrays.fill(ms, 100);\n        ms[98] = 3000;\n        ms[99] = 3000;\n        double avg = Arrays.stream(ms).average().orElse(0);\n        Arrays.sort(ms);\n        int p99 = ms[(int) Math.ceil(0.99 * ms.length) - 1];\n        System.out.println(avg + \" \" + p99);\n    }\n}"},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"The build fails as shown. What fixes it?","options":["Start the app with -javaagent so the annotation resolves","Add the dd-trace-api dependency to the project's pom.xml","Replace @Trace with @Span, the annotation the tracer reads","Set DD_SERVICE before running mvn so the package is found"],"correct":1,"explanation":"@Trace lives in the dd-trace-api library, which must be a compile-time dependency. The -javaagent flag only matters at run time, after the code compiles.","code":"import datadog.trace.api.Trace;\n\n@Service\npublic class PaymentService {\n    @Trace(operationName = \"payment.validate\")\n    public void validate(Payment p) { /* card checks */ }\n}\n\n$ mvn package\n[ERROR] PaymentService.java:[1,26] package datadog.trace.api does not exist\n[ERROR] PaymentService.java:[5,6] cannot find symbol: class Trace"},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"After redeploying, which new span name do you look for in payment-service's flame graph?","options":["payment.validate","checkCard","CardChecks.checkCard","payment.sleepRandom"],"correct":0,"explanation":"operationName sets the name of the custom span, so it appears as payment.validate. sleepRandom has no @Trace, so it gets no span of its own.","code":"@Service\npublic class CardChecks {\n\n    @Trace(operationName = \"payment.validate\")\n    public boolean checkCard(String number) {\n        sleepRandom();\n        return number.length() == 16;\n    }\n\n    public void sleepRandom() { /* 50 to 800 ms */ }\n}"},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"After the 500-request curl loop, what should payment-service's RED view roughly show?","options":["About 10% errors, with durations from 50 to 751 ms","About 1% errors, with durations from 50 to 800 ms","About 10% errors, with durations from 50 to 800 ms","No errors, because Spring turns exceptions into responses"],"correct":2,"explanation":"nextInt(751) returns 0 to 750, so the sleep is 50 to 800 ms, and nextInt(10) == 0 is true one time in ten. The thrown exception makes those requests errors in the trace.","code":"@RestController\npublic class PayController {\n    private final Random random = new Random();\n\n    @PostMapping(\"/pay\")\n    public String pay() throws Exception {\n        int ms = 50 + random.nextInt(751);\n        Thread.sleep(ms);\n        if (random.nextInt(10) == 0) {\n            throw new IllegalStateException(\"card declined\");\n        }\n        return \"ok\";\n    }\n}"},
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"A user's order failed. Where is the root cause according to this error trace?","options":["In order-service, whose root span is marked as an error","In payment-service, PayController.pay at line 31","In the database, since the INSERT span was never reached","In the network between the two services, as both show 500"],"correct":1,"explanation":"The error starts at the deepest failing span, in payment-service, and its stack trace points to PayController.java line 31. The upstream spans are errors only because they received that 500.","code":"servlet.request POST /order    order-service    status 500  error\n  http.request POST /pay       order-service    status 500  error\n    servlet.request POST /pay  payment-service  status 500  error\n      error.type     java.lang.IllegalStateException\n      error.message  card declined\n      error.stack    at PayController.pay(PayController.java:31)\n                     at jdk.internal.reflect...\n  postgresql.query INSERT      order-service    not reached"},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"The tracer is attached and the apps log no errors, but no traces ever arrive. What is the cause?","options":["logs_enabled must be false for traces to be collected","process_collection takes the port the tracer sends to","The site must be set per service with -Ddd.site","APM is switched off in the Agent, so it drops the spans"],"correct":3,"explanation":"The lab's first step is to make sure apm_config enabled is true. Here someone set it to false, so the Agent does not accept traces from the tracers.","code":"# /etc/datadog-agent/datadog.yaml\napi_key: <KEY>\nsite: datadoghq.com\nhostname: lab-vm-01\nlogs_enabled: true\napm_config:\n  enabled: false\nprocess_config:\n  process_collection:\n    enabled: true"},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"Payment-service appears in APM, but the Service Map shows no order-service to payment-service edge. Why?","options":["The edge appears only after 1,000 requests have been traced","POST requests are not traced, so the call is invisible","The loop calls payment-service directly, so order-service never runs","curl strips the trace headers, so the edge is dropped"],"correct":2,"explanation":"The loop sends traffic to port 8081, straight to payment-service. Order-service never handles a request, so there is no call between the two to draw; the lab loop targets localhost:8080/order.","code":"# both services run with the tracer and unified tags\n# order-service  :8080  GET /order  -> calls POST :8081/pay\n# payment-service:8081  POST /pay\n\nfor i in $(seq 1 500); do\n  curl -s -X POST localhost:8081/pay > /dev/null\ndone\n\n# APM > Services: payment-service 500 hits\n# APM > Services: order-service   0 hits"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"From an order-service trace, \"View related logs\" finds nothing. Which flag is missing?","options":["-Ddd.logs.injection=true","-Ddd.trace.enabled=true","-Ddd.version=1.0.1","-Ddd.service.mapping=logs"],"correct":0,"explanation":"The lab command adds -Ddd.logs.injection=true so the tracer writes the trace ID into each log line. Without it the logs arrive but cannot be linked to the trace they belong to.","code":"$ java -javaagent:./dd-java-agent.jar \\\n    -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n    -jar order-service.jar\n\n# order-service.log\n2026-12-12 10:01:02 INFO  OrderController - order 812 created\n2026-12-12 10:01:03 ERROR OrderController - payment failed for 812\n2026-12-12 10:01:04 INFO  OrderController - order 813 created\n\n# logs reach Datadog, but carry no trace ID"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"What will APM show after both services start like this?","options":["Two services, named after the two jar files","Two services, since the ports 8080 and 8081 differ","No services, because two apps cannot share a name","One service, order-service, holding the spans of both apps"],"correct":3,"explanation":"The service name comes from -Ddd.service, not from the jar or port. Both processes say order-service, so APM reports them as one service and the Service Map cannot show the call between them.","code":"# start-order.sh\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -jar order-service.jar --server.port=8080 &\n\n# start-payment.sh (copied from start-order.sh)\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -jar payment-service.jar --server.port=8081 &"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"A teammate says tracing is broken: most traces are missing and errors are over-represented. Best reply?","options":["A fault: the Agent must keep every trace, so it should be restarted at once","Normal: on busy services ingestion controls keep a subset, favouring errors and slow traces","A fault: errors are double-counted, so the real error rate is near 33%","Normal: only error traces are ever kept, and slow ones are a coincidence"],"correct":1,"explanation":"High-traffic services do not keep every trace. Ingestion controls decide what is kept and favour error and slow traces, which is why they make up a large share of kept traces while RED metrics still count all requests.","code":"APM > Services > checkout   (last 1 h)\n\nrequests received          1,200,000\ntraces kept                   18,400\n  of which with an error       6,100\n  of which slow (p99+)         4,900\n\nservice error rate              0.5 %"},
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"In this flame graph (width = time), which operation should the team look at first?","options":["Payment-service's SQL query, which takes 2,600 of the 3,000 ms","The root servlet.request span, because it is the widest bar","OrderController.checkout, because it holds 2,950 ms itself","The http.request span, because network calls are always slow"],"correct":0,"explanation":"Each bar includes its children, so the wide parents are wide only because of what is under them. The deepest wide bar is the payment-service SQL query at 2,600 ms, where the time is really spent.","code":"[================ servlet.request GET /checkout  3,000 ms ================]\n[================ OrderController.checkout       2,950 ms ===============]\n[auth 120 ][====== http.request POST /pay  2,700 ms ======][ save 80 ]\n           [====== servlet.request POST /pay  2,690 ms ====]\n           [val 40][== postgresql.query SELECT  2,600 ms ==]\n                    (payment-service)\n# bars are drawn to scale; each bar includes its children\n# auth and save are order-service methods"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"Version 1.5.0 went out yesterday. What is the right conclusion from this comparison?","options":["No regression, because p50 and errors barely changed","1.5.0 is faster overall, because it served fewer requests","1.5.0 made the slowest requests much slower, despite a similar p50","The data is unusable, because both versions ran at once"],"correct":2,"explanation":"p50 moved 5 ms but p99 jumped from 410 ms to 1.9 s, so the tail users feel got much worse. Comparing by version is exactly what DD_VERSION enables.","code":"APM > checkout > Deployments   env:prod\n\nversion   req/s   errors   p50     p95      p99\n1.4.0     310     0.2 %    80 ms   190 ms   410 ms\n1.5.0     305     0.2 %    85 ms   240 ms   1,900 ms\n\n# both versions ran side by side for 6 hours\n# DD_VERSION was set on every deploy"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"Which capability does this container setup lose compared with full unified service tagging?","options":["Linking traces to logs, since DD_ENV is set inside the image","Comparing one release with another, since every build says latest","Seeing payment-service in APM, since the tag uses a variable","Auto-instrumenting Spring, since the tracer is copied as a file"],"correct":1,"explanation":"DD_VERSION is there but never changes, so every release reports latest. Release comparison needs each release to carry its own version value.","code":"FROM eclipse-temurin:17\nCOPY dd-java-agent.jar /dd-java-agent.jar\nCOPY target/payment-service.jar /app.jar\n\nENV DD_SERVICE=payment-service \\\n    DD_ENV=prod \\\n    DD_VERSION=latest\n\nENTRYPOINT [\"java\", \"-javaagent:/dd-java-agent.jar\", \"-jar\", \"/app.jar\"]"},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"With only the Java tracer attached, which spans should order-service produce for an order with 3 items?","options":["A request span with 1 SQL span, since queries are merged","A request span only; SQL and HTTP need custom spans","A request span with 4 SQL spans; HTTP calls need @Trace","A request span with 4 SQL spans and 1 outgoing HTTP span"],"correct":3,"explanation":"The tracer auto-instruments Spring, JDBC and HTTP clients, so each of the 4 queries (1 order + 3 items) and the call to payment-service gets its own span with no code changes.","code":"@GetMapping(\"/order\")\npublic Order order(@RequestParam long id) {\n    Order o = jdbc.queryForObject(\n        \"SELECT * FROM orders WHERE id = ?\", orderMapper, id);\n    for (long itemId : o.itemIds()) {      // 3 items\n        o.add(jdbc.queryForObject(\n            \"SELECT * FROM items WHERE id = ?\", itemMapper, itemId));\n    }\n    rest.postForObject(\"http://localhost:8081/pay\", o, String.class);\n    return o;\n}"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"What does the p95 value in this table tell you about payment-service?","options":["Its average request took 760 ms over the hour","95 of its requests in the hour took exactly 760 ms","95% of its requests finished in 760 ms or less","5% of its requests finished in 760 ms or less"],"correct":2,"explanation":"p95 is the duration that 95% of requests stay under; only the slowest 5% took longer than 760 ms. It is not an average.","code":"APM > Services   env:lab   (last 1 h)\n\nservice           req/s   errors   p50      p95      p99\norder-service     8.2     10.4 %   520 ms   870 ms   960 ms\npayment-service   8.2     10.1 %   430 ms   760 ms   795 ms\n\n# payment sleeps 50-800 ms and fails 10% of the time\n# about 29,500 requests per service in the hour"},
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"In this trace the parent span is much longer than its children. What is the best next step?","options":["Add @Trace to the methods inside QuoteService to see where 800 ms goes","Speed up the tax call, since it is the slowest child span","Add an index for the rates query, since queries are usually slow","Increase sampling, since the missing 800 ms are dropped spans"],"correct":0,"explanation":"800 ms is spent in the service's own code, which auto-instrumentation does not break down. Custom spans with @Trace on the inner methods make that time visible in the flame graph.","code":"span                              service          duration\nservlet.request GET /quote        pricing-service  1,000 ms\n  postgresql.query SELECT rates   pricing-service     60 ms\n  http.request GET /tax           pricing-service    140 ms\n\n# children cover 200 ms; nothing else is shown\n# QuoteService.calculate() does in-memory pricing math\n# the app runs with the tracer only, no custom spans"},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Order-service sent this request to payment-service. What are the last two headers for?","options":["They authenticate order-service to payment-service's API","They send the spans straight to Datadog, bypassing the Agent","They ask payment-service to sample this request at 100%","They carry trace context so payment's spans join order's trace"],"correct":3,"explanation":"Context propagation adds Datadog and W3C traceparent headers to outgoing calls. Payment-service's tracer reads them, so its spans become children in the same distributed trace.","code":"POST /pay HTTP/1.1\nHost: localhost:8081\nContent-Type: application/json\nContent-Length: 41\nx-datadog-trace-id: 2958412367129034410\nx-datadog-parent-id: 7134402266514003117\ntraceparent: 00-0af7651916cd43dd8448eb211c80319c-b7ad6b7169203331-01\n\n{\"orderId\": 812, \"amount\": 42.50}"},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Which way of instrumenting does each fragment use?","options":["A custom, B automatic, C OpenTelemetry","A automatic, B custom, C OpenTelemetry","A automatic, B OpenTelemetry, C custom","A automatic, B custom, C not accepted by Datadog"],"correct":1,"explanation":"The tracer alone is automatic instrumentation, @Trace is custom instrumentation, and spans built with the vendor-neutral OpenTelemetry SDK and sent over OTLP are the third way, which Datadog accepts.","code":"// A: no tracing code; started with\n//    java -javaagent:./dd-java-agent.jar -jar app.jar\n\n// B:\n@Trace(operationName = \"invoice.render\")\npublic byte[] render(Invoice i) { ... }\n\n// C:\nSpan span = otelTracer.spanBuilder(\"invoice.render\").startSpan();\ntry { render(i); } finally { span.end(); }\n// exported over OTLP to Datadog"},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Spans named kafka.produce and kafka.consume appear in this trace. How were they created?","options":["The tracer auto-instruments Kafka, so no code change was needed","Someone added @Trace to placeOrder and ship in another branch","Kafka spans come from OpenTelemetry, which Datadog adds by itself","The Agent reads the Kafka topic and creates the spans afterwards"],"correct":0,"explanation":"Kafka is in the list of libraries the Java tracer instruments automatically, and the code has no Datadog imports, so the spans must come from auto-instrumentation.","code":"// order-service\npublic void placeOrder(Order o) {\n    kafkaTemplate.send(\"orders\", o.id(), o);   // spring-kafka\n}\n\n// shipping-service\n@KafkaListener(topics = \"orders\")\npublic void ship(Order o) { labels.print(o); }\n\n// both started with: java -javaagent:./dd-java-agent.jar ... -jar app.jar\n// no Datadog imports anywhere in the code"},
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"Which span's speed-up would shorten this request the most?","options":["GET /stock, because its time adds to the /pay call","The INSERT, because it is the last span before the end","POST /pay, because /stock runs alongside it and ends earlier","GET /stock and POST /pay equally, as both start at 10 ms"],"correct":2,"explanation":"/stock and /pay run in parallel; the request waits for the longer one. Cutting /stock changes nothing, while cutting /pay shortens the request until /stock becomes the longer of the two.","code":"Trace 88e0  GET /order  900 ms\n\nspan                          start      duration\nservlet.request GET /order    0 ms       900 ms\n  http.request GET /stock     10 ms      300 ms\n  http.request POST /pay      10 ms      850 ms\n  postgresql.query INSERT     865 ms      30 ms\n\n# /stock and /pay start at the same moment"},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"Which line in this lab script would stop the custom span from ever appearing?","options":["Step 1, because the latest tracer does not support @Trace","Step 3, because the jar that runs was built before the @Trace change","Step 4, because the loop calls order-service, not payment-service","Step 2, because dd-trace-api replaces the -javaagent tracer"],"correct":1,"explanation":"The lab says to redeploy after adding @Trace. Running the old jar means the annotated method is not in the running code, so no payment.validate span can appear.","code":"# 1. tracer\nwget -O dd-java-agent.jar 'https://dtdg.co/latest-java-tracer'\n# 2. code: @Trace(operationName = \"payment.validate\") added,\n#    dd-trace-api added to pom.xml\n# 3. run the old build\njava -javaagent:./dd-java-agent.jar \\\n  -Ddd.service=payment-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n  -jar payment-service-old.jar\n# 4. traffic\nfor i in $(seq 1 500); do curl -s localhost:8080/order > /dev/null; done"},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"Which statement about RED metrics is false?","options":["R is the number of requests the service handles","E is the number or share of requests that fail","D is shown as percentiles such as p50, p95 and p99","D is best read as the average, since it covers all requests"],"correct":3,"explanation":"Every service page shows Requests, Errors and Duration (p50, p95, p99). The lesson warns to watch p99, not averages, because averages hide the slow requests real users feel."},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"A platform team wants tracing that does not lock them into one vendor. What fits the lesson best?","options":["Use dd-java-agent.jar, since it is the only way Datadog accepts traces","Write @Trace on every method, since annotations are vendor-neutral","Instrument with the OpenTelemetry SDK; Datadog accepts OTLP data","Send logs only, since traces cannot leave the Datadog format"],"correct":2,"explanation":"OpenTelemetry is the vendor-neutral SDK and is one of the three ways to instrument; Datadog accepts its data over OTLP."},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Which statement about automatic instrumentation with dd-java-agent.jar is false?","options":["It needs @Trace on each controller before any span appears","It is attached with the -javaagent flag when the JVM starts","It instruments Spring, Servlet, JDBC, Kafka and HTTP clients","It adds trace headers to outgoing calls to other services"],"correct":0,"explanation":"Automatic instrumentation needs no code changes; @Trace is only for extra custom spans on your own methods."},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Why is it called \"distributed\" tracing rather than just timing each service?","options":["Because each service sends its traces to a different Agent","Because traces are spread over several Datadog sites for safety","Because sampling splits one request's spans across several traces","Because propagated headers join spans from many services into one trace"],"correct":3,"explanation":"Context propagation passes trace headers from service to service, so B's spans join A's trace and one request can be followed across every service it touches."},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"You need yesterday's trace for one fast, successful request on a very busy service and cannot find it. Most likely reason?","options":["The tracer only records requests slower than one second","Busy services keep only some traces, favouring errors and slow ones","Successful requests are recorded as logs, not as traces at all","Traces older than one hour are always deleted by the Agent"],"correct":1,"explanation":"High-traffic services do not keep every trace. Error and slow traces are favoured, so an ordinary fast success is the kind most likely to have been dropped."},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"Which three settings must go on every service to get unified service tagging?","options":["DD_ENV, DD_SERVICE and DD_VERSION","DD_SITE, DD_API_KEY and DD_ENV","DD_SERVICE, DD_HOST and DD_TEAM","DD_ENV, DD_SERVICE and DD_LOGS"],"correct":0,"explanation":"Unified service tagging is DD_ENV, DD_SERVICE and DD_VERSION on every service; it links traces to logs, metrics and deployments and enables release comparison."},
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"A user complains \"the app is slow\". What does tracing give you that a CPU graph does not?","options":["The CPU percentage of the host that served the request","A count of all requests received in the last minute","Which service and which operation made that request slow","A list of every user who saw a slow page"],"correct":2,"explanation":"A trace follows one request through every service, and its spans show where the time went, turning \"the app is slow\" into \"this service and this method are slow\"."},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"Which piece of code would NOT get its own span from the Java tracer alone?","options":["A Spring controller method handling GET /order","A private pricing method doing in-memory math","A JDBC query sent to Postgres","An outgoing call made with RestTemplate"],"correct":1,"explanation":"The tracer instruments frameworks and libraries such as Spring, JDBC and HTTP clients. Your own plain methods need custom instrumentation (@Trace or the API) to appear."},
    {"topic":"apm-and-distributed-tracing","section":"Traces, spans and flame graphs","question":"One checkout request touches the web app, payment-service and the database. How many traces and spans does it produce?","options":["Three traces, one per service, each with one span","One span, holding a trace for each service it called","As many traces as there are SQL queries in the request","One trace, with several spans for the operations inside it"],"correct":3,"explanation":"A trace is one request end to end; each operation inside it (HTTP call, SQL query, method) is a span in that single trace."},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"You attached the tracer, but no traces show up. What should you check first, per the lab?","options":["That the curl loop runs at least 10,000 requests","That both services use the same port number","That APM is enabled in the Agent (apm_config: enabled: true)","That @Trace is on every controller method"],"correct":2,"explanation":"Step 1 of the lab is making sure APM is on in the Agent; it is on by default on Linux, but if it was disabled no tracer can deliver spans."},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"Order-service calls payment-service, which fails. Where will you see payment's stack trace?","options":["In the upstream order-service trace, on payment's error span","Only in payment-service's own log file on the VM","Only after adding @Trace to order-service's methods","Nowhere, as stack traces are not sent with spans"],"correct":0,"explanation":"A downstream error shows up inside the upstream trace with the full stack trace attached, because both services' spans are part of the same distributed trace."},
    {"topic":"apm-and-distributed-tracing","section":"Unified service tagging, RED metrics and sampling","question":"Unified service tagging links traces to several other things. Which is NOT one of them?","options":["Logs from the same service","Metrics from the same service","Deployments, to compare releases","The source code repository's history"],"correct":3,"explanation":"DD_ENV, DD_SERVICE and DD_VERSION link traces to logs, metrics and deployments, and enable release comparison; the lesson ties them to nothing about source history."},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"Which skill is the APM lab's \"check yourself\" goal?","options":["Rebuilding the Datadog Agent from its own source code","Naming the slow service and method from one flame graph","Setting the sampling rate of every service by hand","Writing one monitor for every span in a trace"],"correct":1,"explanation":"The lab's \"check yourself\" is explaining, using one flame graph, exactly which service and method made a request slow."},
    {"topic":"apm-and-distributed-tracing","section":"Instrumentation","question":"You need a span around an important business method that no library covers. Which approach fits?","options":["Custom instrumentation, with @Trace or the tracer API","Rebuild the JVM with the tracer compiled in","Use W3C traceparent headers inside the method","Raise the sampling rate for that service to 100%"],"correct":0,"explanation":"Custom instrumentation is how you add spans for your own code: @Trace on the method or the API, on top of what the tracer does automatically."},
    {"topic":"apm-and-distributed-tracing","section":"Hands-on lab: two Java services talking to each other","question":"Order-service's own code never throws, yet its error rate matches payment's. Why?","options":["The tracer copies payment's error tag onto order's service","Both services share one error counter because env is lab","Payment's failed calls make the matching orders fail too","RED errors count client timeouts, not exceptions"],"correct":2,"explanation":"When payment-service throws, the call from order-service fails and is not caught, so that order request fails as well. The error shows up in both services, and in the upstream trace with payment's stack trace.","code":"@GetMapping(\"/order\")\npublic String order() {\n    // no try/catch around the call\n    String r = rest.postForObject(\"http://localhost:8081/pay\", null, String.class);\n    return \"order placed: \" + r;\n}\n\nservice           req/s   errors\norder-service     8.2     10.4 %\npayment-service   8.2     10.1 %"},
    {"topic":"kubernetes-observability","section":"Helm values","question":"The Agent pods start but report a missing API key. What is wrong?","options":["values.yaml points at datadog-secret, but the secret is dd-secret","The key must be pasted into values.yaml as apiKey instead","The secret must be created after helm install, not before","clusterName must match the secret's name for the key to load"],"correct":0,"explanation":"apiKeyExistingSecret names the Kubernetes secret that holds the key. The secret was created as dd-secret, so the chart looks for a secret that does not exist.","code":"$ kubectl create secret generic dd-secret --from-literal api-key=<KEY>\nsecret/dd-secret created\n\n# values.yaml\ndatadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }\nclusterAgent:\n  enabled: true"},
    {"topic":"kubernetes-observability","section":"Helm values","question":"Logs arrive from only a handful of pods. Which change to these values collects them from every container?","options":["Set clusterAgent.enabled to false so node Agents read logs","Set apm.portEnabled to false to free the log port","Set containerCollectAll to true under datadog.logs","Move logs: up to the top level, next to clusterAgent"],"correct":2,"explanation":"logs.enabled turns log collection on, and containerCollectAll: true is what collects logs from all containers, as in the lesson's values.yaml.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: dd-lab\n  logs:\n    enabled: true\n    containerCollectAll: false\n  apm: { portEnabled: true }\nclusterAgent:\n  enabled: true"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"The platform team reports the Kubernetes API server is overloaded by Datadog after scaling to 50 nodes. What change fits these values?","options":["Turn off logs, since log collection is what calls the API server","Enable the Cluster Agent so it, not every node Agent, queries the API","Run the node Agent as a Deployment with one replica instead","Add a second clusterName so the load is split across two names"],"correct":1,"explanation":"Without the Cluster Agent, every node Agent talks to the Kubernetes API itself. The Cluster Agent is the one per-cluster component that talks to the API so the node Agents do not all hammer it.","code":"# values.yaml, 50-node production cluster\ndatadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: prod-eu\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: true }\nclusterAgent:\n  enabled: false\n# API server audit: 50 datadog-agent pods polling it"},
    {"topic":"kubernetes-observability","section":"Helm values","question":"These values were copied from the lab into a production EKS cluster. Which line should not have been copied?","options":["apm: { portEnabled: true }, which is only for local clusters","clusterAgent enabled, which is only needed on kind","apiKeyExistingSecret, which is only for test clusters","kubelet: { tlsVerify: false }, which is only for kind and minikube"],"correct":3,"explanation":"The lesson marks the kubelet TLS setting as needed for kind and minikube only. A real cluster should keep kubelet TLS verification on.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: prod-eks\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: true }\n  kubelet: { tlsVerify: false }\nclusterAgent:\n  enabled: true"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Traces from this pod have the right service tags but the tracer was never injected. Why?","options":["The java-lib.version annotation must be a label, not an annotation","The image tag must be latest to match the library version","The admission.datadoghq.com/enabled: \"true\" label is missing","The tags.datadoghq.com labels must be annotations instead"],"correct":2,"explanation":"The admission controller injects the tracer only into pods labelled admission.datadoghq.com/enabled: \"true\". The annotation then picks the library version.","code":"  template:\n    metadata:\n      labels:\n        app: order-service\n        tags.datadoghq.com/service: order-service\n        tags.datadoghq.com/env: lab\n        tags.datadoghq.com/version: \"1.0.0\"\n      annotations:\n        admission.datadoghq.com/java-lib.version: \"latest\"\n    spec:\n      containers:\n        - name: order-service\n          image: order-service:1.0.0"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"The team deployed new code. What version will APM show for these pods?","options":["1.0.0, because the version label was not updated","1.1.0, because the version is read from the image tag","latest, because the java-lib.version annotation says so","No version, because the label and image disagree"],"correct":0,"explanation":"The tags.datadoghq.com/version label feeds unified service tagging. It still says 1.0.0, so the new code is reported as 1.0.0 and release comparison is wrong.","code":"  template:\n    metadata:\n      labels:\n        tags.datadoghq.com/service: order-service\n        tags.datadoghq.com/env: lab\n        tags.datadoghq.com/version: \"1.0.0\"\n        admission.datadoghq.com/enabled: \"true\"\n      annotations:\n        admission.datadoghq.com/java-lib.version: \"latest\"\n    spec:\n      containers:\n        - name: order-service\n          image: order-service:1.1.0"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"A fourth worker node joins this cluster. What happens to the Datadog pods?","options":["The cluster agent gains a second replica for the new node","Nothing until you run helm upgrade with the new node count","One of the three agent pods moves over to the new node","A fourth datadog-agent pod starts on the new node by itself"],"correct":3,"explanation":"The node Agent runs as a DaemonSet, which keeps one Agent pod on each node, so a new node gets its own Agent automatically. The Cluster Agent stays one per cluster.","code":"$ kubectl get pods\nNAME                                         READY   STATUS\ndatadog-agent-4m8kq                          3/3     Running\ndatadog-agent-9wz2t                          3/3     Running\ndatadog-agent-tq7lc                          3/3     Running\ndatadog-agent-cluster-agent-6c9f7d-x2lpz     1/1     Running\norder-service-5d8f6b9c7-hk2ws                1/1     Running\n\n# 3 worker nodes, one datadog-agent pod on each"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Which of these pods talks to the Kubernetes API for cluster-level checks and events?","options":["datadog-agent-9wz2t, on the same node as the cluster agent","datadog-agent-cluster-agent-6c9f7d-x2lpz","All three datadog-agent pods, each for its own node","datadog-agent-4m8kq, the first pod the DaemonSet created"],"correct":1,"explanation":"The Cluster Agent is the one pod per cluster that talks to the Kubernetes API and powers cluster-level checks and events, so node Agents do not all hammer the API.","code":"$ kubectl get pods -o wide\nNAME                                       READY   NODE\ndatadog-agent-4m8kq                        3/3     worker1\ndatadog-agent-9wz2t                        3/3     worker2\ndatadog-agent-tq7lc                        3/3     worker3\ndatadog-agent-cluster-agent-6c9f7d-x2lpz   1/1     worker2\norder-service-5d8f6b9c7-hk2ws              1/1     worker1\npayment-service-7c4b8d6f5-q8rtn            1/1     worker3\n\n# one row per pod"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"The install fails as shown. Which fix is right?","options":["Run helm repo add datadog https://helm.datadoghq.com and helm repo update first","Rename the release from datadog-agent to datadog so it matches the repo","Create the secret inside the datadog namespace, then rerun the install","Replace datadog/datadog with values.yaml as the chart argument"],"correct":0,"explanation":"datadog/datadog means \"chart datadog from repo datadog\". Helm only knows the repo after helm repo add (and update), which the lab does before helm install.","code":"$ kind create cluster --name dd-lab\n$ kubectl create secret generic datadog-secret --from-literal api-key=<KEY>\nsecret/datadog-secret created\n$ helm install datadog-agent -f values.yaml datadog/datadog\nError: INSTALLATION FAILED: repo datadog not found\n\n# values.yaml is the one from the lesson\n# helm is installed and on the PATH"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"The two Java images were built on the laptop. Which step is missing?","options":["helm install for each image, using the Datadog chart","kubectl create secret for each image's pull credentials","kind load docker-image for each image, with --name dd-lab","Label the pods with admission.datadoghq.com/enabled: \"true\""],"correct":2,"explanation":"Images built locally are not inside the kind cluster's nodes. The lab loads them with kind load docker-image ... --name dd-lab before deploying.","code":"$ docker build -t order-service:1.0.0 ./order-service\n$ docker build -t payment-service:1.0.0 ./payment-service\n$ kubectl apply -f order.yaml -f payment.yaml\n$ kubectl get pods\nNAME                               READY   STATUS\norder-service-5d8f6b9c7-hk2ws      0/1     ErrImagePull\npayment-service-7c4b8d6f5-q8rtn    0/1     ErrImagePull\n\n# cluster created with: kind create cluster --name dd-lab"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"What install method does this file belong to, and what must be installed before applying it?","options":["The Helm method; pass this file to helm install with -f","The Operator method; install datadog/datadog-operator first","The Operator method; install the datadog/datadog chart first","The Helm method; apply it once helm repo update has run"],"correct":1,"explanation":"A DatadogAgent custom resource is how the Datadog Operator is configured. The lab's stretch step installs datadog/datadog-operator and then applies the DatadogAgent YAML.","code":"apiVersion: datadoghq.com/v2alpha1\nkind: DatadogAgent\nmetadata:\n  name: datadog\nspec:\n  global:\n    clusterName: dd-lab\n    site: datadoghq.com\n    credentials:\n      apiSecret:\n        secretName: datadog-secret\n        keyName: api-key"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Which tags on this trace came from the Agent's view of Kubernetes rather than from your pod labels?","options":["service, env, version and kube_cluster_name","env, version, kube_namespace and pod_name","service, pod_name and kube_cluster_name","kube_namespace, pod_name and kube_cluster_name"],"correct":3,"explanation":"service, env and version come from the tags.datadoghq.com labels you set. The namespace, pod and cluster tags are added from Kubernetes itself; the lab checks for kube_namespace and pod_name.","code":"Trace 3f1e  GET /order  412 ms\ntags:\n  service:order-service\n  env:lab\n  version:1.0.0\n  kube_namespace:default\n  pod_name:order-service-5d8f6b9c7-hk2ws\n  kube_cluster_name:dd-lab\n\n# pod labels set: tags.datadoghq.com/service, /env, /version"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"What does this annotation on a Redis pod rely on?","options":["The admission controller, which injects the Java tracer into Redis","The Cluster Agent, which runs Redis checks from the API server","Autodiscovery, which finds the pod and sets up the check by itself","A Helm values change, which must list every Redis pod by name"],"correct":2,"explanation":"Autodiscovery lets the Agent find services in pods through annotations or labels and configure checks automatically, which suits pods that come and go.","code":"apiVersion: v1\nkind: Pod\nmetadata:\n  name: redis\n  annotations:\n    ad.datadoghq.com/redis.checks: |\n      {\"redisdb\": {\"instances\": [{\"host\": \"%%host%%\", \"port\": \"6379\"}]}}\nspec:\n  containers:\n    - name: redis\n      image: redis:7"},
    {"topic":"kubernetes-observability","section":"Helm values","question":"A pod keeps restarting. Datadog shows its metrics and Kubernetes events but no logs. Why?","options":["logs.enabled is false, so no logs are collected at all","containerCollectAll needs the Cluster Agent turned off","Restarting pods never send logs, only events","kubelet tlsVerify false blocks the log files"],"correct":0,"explanation":"containerCollectAll only matters when log collection is on; logs.enabled: false turns it off entirely, so metrics and events arrive but logs do not.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: dd-lab\n  logs: { enabled: false, containerCollectAll: true }\n  apm: { portEnabled: true }\n  kubelet: { tlsVerify: false }\nclusterAgent:\n  enabled: true"},
    {"topic":"kubernetes-observability","section":"Helm values","question":"Metrics and logs arrive from the cluster, but no pod's traces reach Datadog. Which line explains it?","options":["logs: { containerCollectAll: true }","kubelet: { tlsVerify: false }","clusterAgent: { enabled: true }","apm: { portEnabled: false }"],"correct":3,"explanation":"The lesson's values set apm portEnabled to true so pods can send traces to the node Agent. With it false, the Agent has no APM port for the tracers.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: false }\n  kubelet: { tlsVerify: false }\nclusterAgent:\n  enabled: true"},
    {"topic":"kubernetes-observability","section":"Helm values","question":"The Agent pods are Running, yet the cluster never appears in the team's Datadog account. What is the likely cause?","options":["clusterName must match the account name in the URL","site points to datadoghq.com, not the team's datadoghq.eu site","The EU site needs the Operator instead of Helm","Logs and APM must be off on the first install"],"correct":1,"explanation":"The lesson's values have site: <your site>; it must be the site of your account. Here the Agent sends data to datadoghq.com while the team's account lives on datadoghq.eu.","code":"# team account URL: https://app.datadoghq.eu\ndatadog:\n  apiKeyExistingSecret: datadog-secret\n  site: datadoghq.com\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: true }\n  kubelet: { tlsVerify: false }\nclusterAgent:\n  enabled: true"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"After the Operator stretch step, every node has two Agent pods. What was skipped?","options":["Uninstalling the Helm release before installing the Operator","Running helm repo update before installing the Operator","Deleting datadog-secret so the Operator makes its own","Scaling the DaemonSet to one pod per two nodes"],"correct":0,"explanation":"The stretch step starts by uninstalling the Helm release. Skipping it leaves the Helm-installed Agents running beside the Operator's Agents, so each node has two.","code":"$ helm install datadog-operator datadog/datadog-operator\n$ kubectl apply -f datadog-agent.yaml\n$ kubectl get pods\nNAME                                   READY   STATUS\ndatadog-agent-4m8kq                    3/3     Running\ndatadog-agent-9wz2t                    3/3     Running\ndatadog-agent-f2kpb                    3/3     Running\ndatadog-agent-p7xzc                    3/3     Running\ndatadog-operator-6b8c7d5f9-l4m2s       1/1     Running\n# 2-node cluster"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"The order-service image was never rebuilt, yet its pods now produce traces. How did the tracer get in?","options":["The Dockerfile's base image ships with the Datadog tracer","The node Agent attached it by reading the jar from disk","The admission controller injected it into the pod at start","Helm rebuilt the image with the tracer during install"],"correct":2,"explanation":"Single Step Instrumentation and the admission controller inject the Java tracer into labelled pods, without changing the Docker image.","code":"# Dockerfile (unchanged for months)\nFROM eclipse-temurin:17\nCOPY target/order-service.jar /app.jar\nENTRYPOINT [\"java\", \"-jar\", \"/app.jar\"]\n\n# deployment pod template\nlabels:\n  admission.datadoghq.com/enabled: \"true\"\nannotations:\n  admission.datadoghq.com/java-lib.version: \"latest\""},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Nothing in the code changed, but after Monday's restart the pods run a different tracer version. Why?","options":["The version label must be bumped for every tracer release","latest picks up each new library release; pin a version instead","The admission controller upgrades the tracer every weekend","Restarts always take the newest tracer, even when pinned"],"correct":1,"explanation":"The lab uses \"latest\" for convenience but says to pin a version in real life, so new pods do not silently pick up a different tracer.","code":"  template:\n    metadata:\n      labels:\n        tags.datadoghq.com/service: order-service\n        tags.datadoghq.com/env: prod\n        tags.datadoghq.com/version: \"2.3.0\"\n        admission.datadoghq.com/enabled: \"true\"\n      annotations:\n        admission.datadoghq.com/java-lib.version: \"latest\"\n# Friday: tracer 1.40 injected\n# Monday: tracer 1.41 injected"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Which Agent pod receives the traces from payment-service?","options":["datadog-agent-cluster-agent, the one per cluster","datadog-agent-4m8kq, next to the cluster agent","Whichever Agent pod has the lowest load at the time","datadog-agent-tq7lc, the node Agent on worker3"],"correct":3,"explanation":"Each node's Agent pod collects the metrics, logs and traces of the pods on its node. payment-service runs on worker3, so the Agent on worker3 receives its traces.","code":"$ kubectl get pods -o wide\nNAME                                       NODE\ndatadog-agent-4m8kq                        worker1\ndatadog-agent-9wz2t                        worker2\ndatadog-agent-tq7lc                        worker3\ndatadog-agent-cluster-agent-6c9f7d-x2lpz   worker1\norder-service-5d8f6b9c7-hk2ws              worker1\npayment-service-7c4b8d6f5-q8rtn            worker3\n\n# Helm values: apm: { portEnabled: true }"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"On the kind cluster, the Agent pods log errors and Infrastructure > Kubernetes stays empty. Which fix fits?","options":["Turn off logs so the Agent stops calling the kubelet","Recreate datadog-secret with the kubelet's certificate","Add kubelet: { tlsVerify: false } under datadog, as for kind","Disable the Cluster Agent so node Agents use the API"],"correct":2,"explanation":"On kind and minikube the kubelet certificate cannot be verified, which is why the lesson's values set kubelet tlsVerify to false for those local clusters only.","code":"$ kubectl logs datadog-agent-4m8kq -c agent | tail -3\n... kubelet: x509: certificate signed by unknown authority\n... unable to reach kubelet, retrying\n... kubelet: x509: certificate signed by unknown authority\n\n# values.yaml\ndatadog:\n  apiKeyExistingSecret: datadog-secret\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Two copies of order-service run in different namespaces with the same labels. How do you tell their traces apart?","options":["Filter on the kube_namespace tag added to their traces","Filter on version, which Datadog suffixes per namespace","You cannot, because identical labels merge the pods","Filter on service, which is renamed per namespace"],"correct":0,"explanation":"Traces from pods carry kube_namespace and pod_name tags, so the shop and shop-canary copies can be separated even though their unified service tags match.","code":"# namespace: shop\nlabels:\n  tags.datadoghq.com/service: order-service\n  tags.datadoghq.com/env: lab\n  tags.datadoghq.com/version: \"1.0.0\"\n\n# namespace: shop-canary\nlabels:\n  tags.datadoghq.com/service: order-service\n  tags.datadoghq.com/env: lab\n  tags.datadoghq.com/version: \"1.0.0\""},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Traces from this pod show the wrong service name. Read the labels carefully: what is wrong?","options":["The app label overrides the service label and must be removed","The library version must be latest for labels to be read","env and version must be set as annotations, not labels","The service label is tags.datadog.com, not tags.datadoghq.com"],"correct":3,"explanation":"The lab's labels are tags.datadoghq.com/service, /env and /version. The service label has a typo in the domain, so it is ignored and the service name does not come from it.","code":"  template:\n    metadata:\n      labels:\n        app: order-service\n        tags.datadog.com/service: order-service\n        tags.datadoghq.com/env: lab\n        tags.datadoghq.com/version: \"1.0.0\"\n        admission.datadoghq.com/enabled: \"true\"\n      annotations:\n        admission.datadoghq.com/java-lib.version: \"v1.41.0\""},
    {"topic":"kubernetes-observability","section":"Concepts","question":"The Cluster Agent pod is crash-looping. Which data still reaches Datadog?","options":["Nothing, since node Agents send their data via the Cluster Agent","Node and pod metrics, logs and traces from the node Agents","Only cluster-level events, since those come from the API","Only traces, since logs need the Cluster Agent's API access"],"correct":1,"explanation":"Node Agents collect container, pod and node metrics, logs and traces on their own nodes. The Cluster Agent powers cluster-level checks and events, which are what suffer here.","code":"$ kubectl get pods\nNAME                                       READY   STATUS\ndatadog-agent-4m8kq                        3/3     Running\ndatadog-agent-9wz2t                        3/3     Running\ndatadog-agent-cluster-agent-6c9f7d-x2lpz   0/1     CrashLoopBackOff\norder-service-5d8f6b9c7-hk2ws              1/1     Running\n\n# values: logs on, apm port on, clusterAgent enabled\n# 2-node cluster"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Which component is the source of the \"Back-off restarting\" event shown next to this pod in Datadog?","options":["The Cluster Agent, which reads cluster events from the API","The node Agent, which reads the event from the container log","The Java tracer, which reports restarts as error spans","The admission controller, which logs each pod it starts"],"correct":0,"explanation":"Kubernetes events come from the API server. The Cluster Agent talks to the Kubernetes API and powers cluster-level checks and events, while node Agents bring the pod's metrics and logs.","code":"$ kubectl describe pod order-service-5d8f6b9c7-hk2ws\n...\nEvents:\n  Type     Reason   Message\n  Normal   Pulled   Container image \"order-service:1.0.0\" present\n  Normal   Started  Started container order-service\n  Warning  BackOff  Back-off restarting failed container\n\n# Datadog pod view: metrics, logs and this event together"},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"In this command, which part is the Helm release name that you would later uninstall?","options":["datadog/datadog","values.yaml","datadog-agent","datadog"],"correct":2,"explanation":"In helm install, the first name is the release (datadog-agent) and datadog/datadog is the chart from the datadog repo. The Operator stretch step uninstalls that release.","code":"$ helm repo add datadog https://helm.datadoghq.com\n$ helm repo update\n$ helm install datadog-agent -f values.yaml datadog/datadog\nNAME: datadog-agent\nSTATUS: deployed\n\n# stretch step: remove this install before the Operator\n# 2-node kind cluster\n# values.yaml from the lesson"},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Fifty node Agents all poll the Kubernetes API. What does the lesson give as the fix?","options":["Add more replicas of the node Agent on each node","Run the Cluster Agent, which talks to the API for them","Turn off Autodiscovery so the Agents stop polling","Switch from Helm to the Operator, which never calls the API"],"correct":1,"explanation":"The Cluster Agent is one per cluster and talks to the Kubernetes API so the node Agents do not all hammer it."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Which statement about the two install methods is false?","options":["The Operator is configured with a DatadogAgent custom resource","Helm uses the datadog/datadog chart with a values.yaml file","Companies use both methods, so it is worth learning both","Only Helm can deploy the Cluster Agent, not the Operator"],"correct":3,"explanation":"Both methods install the same Agents; the lab's Operator stretch step applies a DatadogAgent YAML \"with the same settings\". Nothing limits the Cluster Agent to Helm."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"The platform team refuses to rebuild images to add the Java tracer. What is the best approach?","options":["Copy dd-java-agent.jar into each running container by hand","Ask developers to add @Trace to every controller method","Label the pods so the admission controller injects the tracer","Install the tracer on each node through the DaemonSet"],"correct":2,"explanation":"Single Step Instrumentation and the admission controller inject the Java tracer into labelled pods without changing the Docker image."},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Why does the lesson say to pin the java-lib.version instead of using \"latest\" in real life?","options":["So pods do not pick up a new tracer release without review","latest is not accepted outside kind and minikube clusters","Because pinned versions also pin the service's DD_VERSION","Because the Cluster Agent only supports pinned versions"],"correct":0,"explanation":"\"latest\" pulls whatever tracer is newest when pods start, so behaviour can change on a restart. Pinning keeps the tracer version under your control."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Why is the node Agent deployed as a DaemonSet rather than a normal Deployment?","options":["So that one Agent pod serves every node in the cluster","So the Agent pods can be scaled up and down with traffic","So the Agent runs only on nodes that host Java services","So there is one Agent pod on each node, including new nodes"],"correct":3,"explanation":"A DaemonSet keeps one pod on each node, which is exactly what the node Agent needs to collect container, pod and node data everywhere."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Pods come and go every minute. Why does Autodiscovery matter here?","options":["It stops pods from restarting while the Agent is running","It finds services in new pods and configures checks by itself","It rebuilds images so every pod contains the Agent","It moves pods to nodes where an Agent is already running"],"correct":1,"explanation":"Autodiscovery uses pod annotations or labels to find services and configure checks automatically, so short-lived pods are monitored without editing Agent config."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Which job belongs to the node Agent rather than the Cluster Agent?","options":["Collecting the logs of the containers on its own node","Talking to the Kubernetes API for the whole cluster","Powering cluster-level checks for all nodes at once","Gathering cluster events, such as scheduling failures"],"correct":0,"explanation":"The node Agent collects container, pod and node metrics, logs and traces on its node. Cluster-wide API work, checks and events belong to the Cluster Agent."},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"After helm install, how does the lab confirm the Agent is working?","options":["Run kind load docker-image for the Agent image","helm repo update, then reinstall the chart with the same values","kubectl get pods, then Infrastructure > Kubernetes in Datadog","Check the order-service log file inside the pod for traces"],"correct":2,"explanation":"Step 4 of the lab checks the pods with kubectl get pods, then opens Infrastructure > Kubernetes in Datadog to see the cluster."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"A pod keeps restarting. What does a working Datadog Kubernetes setup give you that kubectl alone makes tedious?","options":["A way to stop the pod from restarting until you fix it","The pod's logs, metrics and events together in one place","A new image with the tracer built in for that pod","An automatic rollback to the previous image version"],"correct":1,"explanation":"The lesson's first use case: when a pod keeps restarting you need its logs, metrics and events together, which the node Agent and Cluster Agent provide."},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Which set of pod labels gives a Kubernetes service unified service tagging, as in the lab?","options":["datadoghq.com/service, datadoghq.com/env and datadoghq.com/version","admission.datadoghq.com/service, /env and /version","app, env and version, read by the Agent directly","tags.datadoghq.com/service, tags.datadoghq.com/env and tags.datadoghq.com/version"],"correct":3,"explanation":"The lab labels deployments with tags.datadoghq.com/service, /env and /version; these set service, env and version on the pod's telemetry."},
    {"topic":"kubernetes-observability","section":"Hands-on lab: Datadog on a local cluster","question":"Why does the lab move its two Java service images onto the nodes with kind load docker-image?","options":["Because kind cannot run Java images pulled from a registry","Because the admission controller only injects into loaded images","Because images built locally are not available inside the kind nodes","Because kind load also adds the unified service tags to the image"],"correct":2,"explanation":"The images exist only in the laptop's Docker; kind load copies them into the dd-lab cluster's nodes so the pods can start."},
    {"topic":"kubernetes-observability","section":"Helm values","question":"Why does the lab store the API key in a Kubernetes secret instead of writing it in values.yaml?","options":["So the key is not kept in plain text in a file you share and commit","Because Helm rejects any values.yaml that contains a key","Because the Cluster Agent can only read secrets, not values","So the key is rotated automatically every time pods restart"],"correct":0,"explanation":"values.yaml only references the secret by name (apiKeyExistingSecret), so the key itself stays in the cluster's secret and not in a file that gets shared."},
    {"topic":"kubernetes-observability","section":"Concepts","question":"Moving from Helm to the Operator, which order matches the lab's stretch step?","options":["Apply the DatadogAgent YAML, then install the Operator, then uninstall Helm","Install the Operator, apply DatadogAgent, and keep the Helm release","Uninstall the Operator, upgrade Helm, then apply DatadogAgent","Uninstall the Helm release, install the Operator, apply DatadogAgent"],"correct":3,"explanation":"The stretch step uninstalls the Helm release, installs datadog/datadog-operator and then applies a DatadogAgent YAML with the same settings."},
    {"topic":"database-monitoring","section":"Why should you know this?","question":"Which query does this report put first?","options":["SELECT * FROM items WHERE id = ?, with 2,000,000 ms in total","SELECT * FROM sales_report, with 360,000 ms in total","UPDATE carts SET qty = ?, with 600,000 ms in total","SELECT * FROM sales_report, with 9,000 ms in total"],"correct":0,"explanation":"Totals are 40 x 9000 = 360,000, 1,000,000 x 2 = 2,000,000 and 50,000 x 12 = 600,000 ms. The fast item lookup, called a million times, costs the most overall.","code":"SELECT query, calls, mean_ms, calls * mean_ms AS total_ms\nFROM query_stats\nORDER BY total_ms DESC\nLIMIT 1;\n\n-- query_stats (one day)\n-- query                                    calls     mean_ms\n-- SELECT * FROM sales_report WHERE ...     40        9000\n-- SELECT * FROM items WHERE id = ?         1000000   2\n-- UPDATE carts SET qty = ? WHERE id = ?    50000     12"},
    {"topic":"database-monitoring","section":"Concepts","question":"The team ran this to decide which query to tune first. What is the flaw?","options":["It ranks by calls, so the slow report query is missed","LIMIT 1 drops the report query, which is the real problem","It ranks by per-call time, so the costly frequent query is missed","mean_ms already includes calls, so the order is correct"],"correct":2,"explanation":"Sorting by mean puts the 9 s report first (360 s a day), while the 2 ms item lookup costs 2,000 s a day. The lesson says to watch queries by total time, not just per-call time.","code":"SELECT query, calls, mean_ms\nFROM query_stats\nORDER BY mean_ms DESC\nLIMIT 1;\n\n-- query_stats (one day)\n-- query                                    calls     mean_ms\n-- SELECT * FROM sales_report WHERE ...     40        9000\n-- SELECT * FROM items WHERE id = ?         1000000   2\n-- UPDATE carts SET qty = ? WHERE id = ?    50000     12"},
    {"topic":"database-monitoring","section":"Agent configuration for Postgres","question":"The check runs, and you see connections and cache hit rate, but no query samples or explain plans. Why?","options":["The tags line must include dbm:on to switch on DBM","dbm: true is missing, so only the basic integration runs","Explain plans need username postgres, not datadog","Port 5432 serves health metrics only; DBM needs its own port"],"correct":1,"explanation":"Without dbm: true the check gives only integration health metrics such as connections and cache hit rate. DBM adds query samples, explain plans, wait events and active sessions.","code":"# /etc/datadog-agent/conf.d/postgres.d/conf.yaml\ninit_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    password: <password>\n    tags: [env:lab, service:orders-db]\n\n# sudo datadog-agent status -> postgres: OK"},
    {"topic":"database-monitoring","section":"Agent configuration for Postgres","question":"Which line in this config goes against the lesson's guidance?","options":["dbm: true, since DBM must be switched on in postgresql.conf instead","host: localhost, since the Agent must connect over a public address","tags, since DBM data cannot be tagged with a service name","username: postgres, since the Agent should use a read-only datadog user"],"correct":3,"explanation":"The Agent connects as a read-only datadog user and only reads system views. Using the postgres superuser gives monitoring far more rights than it needs.","code":"# /etc/datadog-agent/conf.d/postgres.d/conf.yaml\ninit_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: postgres\n    password: <superuser password>\n    dbm: true\n    tags: [env:lab, service:orders-db]"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"pg_stat_statements is still not available. Which step went wrong?","options":["The library name must be pg_stat_activity instead","The datadog user must be created before editing the file","Postgres was reloaded, not restarted, after the change","The Agent must be restarted before Postgres reads the file"],"correct":2,"explanation":"The lab says to set shared_preload_libraries and restart Postgres. A preloaded library is only loaded when the server starts, so a reload leaves it missing.","code":"$ sudo nano /etc/postgresql/16/main/postgresql.conf\n    shared_preload_libraries = 'pg_stat_statements'\n$ sudo systemctl reload postgresql\n$ sudo -u postgres psql -c \"SELECT count(*) FROM pg_stat_statements;\"\nERROR:  pg_stat_statements must be loaded via \"shared_preload_libraries\"\n\n# the setting is saved in the file\n# no other errors in the Postgres log"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"What does this status output tell you to fix?","options":["The password in conf.yaml does not match the datadog user's","The datadog user needs the postgres superuser role to log in","dbm: true must be removed until the first run succeeds","The Agent needs a restart, as Total Runs is still low"],"correct":0,"explanation":"The check reaches Postgres but the login fails for user datadog, so the password in conf.yaml is not the one the user was created with.","code":"$ sudo datadog-agent status\n...\n  postgres (15.1.0)\n  -----------------\n    Instance ID: postgres:3a9e1b0c [ERROR]\n    Total Runs: 6\n    Error: FATAL: password authentication failed for user \"datadog\"\n    Metric Samples: Last Run: 0, Total: 0\n\n# conf.yaml uses username: datadog"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"What does this explain plan from DBM show?","options":["An index on notes found the 12 rows directly","The query returned 99,988 rows to the application","The plan was cut short after scanning 12 rows","Every row was read to return 12, a sequential scan"],"correct":3,"explanation":"Seq Scan means the whole table was read; 99,988 rows were removed by the filter and 12 returned. That is the lab's bad query, and the fix is an index.","code":"SELECT * FROM customers WHERE notes LIKE '%x%';\n\nSeq Scan on customers\n    (actual time=0.031..38.112 rows=12 loops=1)\n  Filter: (notes ~~ '%x%'::text)\n  Rows Removed by Filter: 99988\nPlanning Time: 0.104 ms\nExecution Time: 38.201 ms\n\n-- customers has 100,000 rows; notes has no index"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"Compare the two plans for the same query. What changed between them?","options":["The table shrank to 8 rows, so the scan got faster","An index on customer_id was added, so rows are looked up directly","The query now returns fewer rows than before","Postgres cached the result, so it skipped the scan"],"correct":1,"explanation":"The first plan reads all rows and filters them; the second uses orders_customer_id_idx to fetch the 8 rows directly, and the duration drops, just like the lab's fix.","code":"-- before, 10:00\nSeq Scan on orders  (actual rows=8 loops=1)\n  Filter: (customer_id = 42)\n  Rows Removed by Filter: 99992\nExecution Time: 31.4 ms\n\n-- after, 10:05\nIndex Scan using orders_customer_id_idx on orders\n  (actual rows=8 loops=1)\n  Index Cond: (customer_id = 42)\nExecution Time: 0.09 ms"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"Which statement fixes the sequential scan in this plan?","options":["CREATE INDEX orders_customer_idx ON orders (customer_id);","CREATE INDEX orders_total_idx ON orders (total);","CREATE INDEX orders_id_idx ON orders (id);","CREATE INDEX orders_created_idx ON orders (created_at);"],"correct":0,"explanation":"The filter is on customer_id, which has no index, so Postgres reads every row. An index on customer_id lets it find the 8 rows directly; id is already indexed.","code":"SELECT id, total FROM orders WHERE customer_id = ?;\n\nSeq Scan on orders  (actual rows=8 loops=1)\n  Filter: (customer_id = 42)\n  Rows Removed by Filter: 99992\nExecution Time: 31.4 ms\n\n-- orders(id PRIMARY KEY, customer_id, total, created_at)\n-- existing indexes: orders_pkey (id)"},
    {"topic":"database-monitoring","section":"Concepts","question":"From a slow trace you cannot jump to the matching query in DBM. What is missing?","options":["dbm: true on the tracer as well as in the Agent check","-Ddd.logs.injection=false, so SQL is not sent as logs","DD_DBM_PROPAGATION_MODE=full on the Java tracer","pg_stat_activity in shared_preload_libraries"],"correct":2,"explanation":"With DD_DBM_PROPAGATION_MODE=full on the tracer, each SQL query carries the trace ID, so you can jump from a slow trace to the exact query and back.","code":"# DBM is on in conf.yaml (dbm: true) and queries appear in DBM\n\n$ java -javaagent:./dd-java-agent.jar \\\n    -Ddd.service=order-service -Ddd.env=lab -Ddd.version=1.0.0 \\\n    -Ddd.logs.injection=true \\\n    -jar order-service.jar\n\n# trace shows: postgresql.query  2,040 ms\n# \"View in DBM\" finds no matching sample"},
    {"topic":"database-monitoring","section":"Concepts","question":"What does this active sessions view show?","options":["A missing index: the UPDATE scans the whole stock table","Lock waits: three sessions wait for 4101 to finish its transaction","Pool saturation: the app has run out of database connections","High CPU: four identical updates are competing for the processor"],"correct":1,"explanation":"Sessions 4102 to 4104 are waiting on a Lock wait event for the row 4101 changed and never committed. Lock waits are one of the signals the lesson says to watch.","code":"pid   state                 wait_event_type  wait_event     query\n4101  idle in transaction   Client           ClientRead     UPDATE stock SET qty = qty - 1 WHERE sku = 'A1'\n4102  active                Lock             transactionid  UPDATE stock SET qty = qty - 1 WHERE sku = 'A1'\n4103  active                Lock             transactionid  UPDATE stock SET qty = qty - 1 WHERE sku = 'A1'\n4104  active                Lock             transactionid  UPDATE stock SET qty = qty - 1 WHERE sku = 'A1'\n\n-- 4101 updated row A1 two minutes ago and has not committed\n-- 4102-4104 started after that\n-- database CPU: 4 %"},
    {"topic":"database-monitoring","section":"Concepts","question":"Orders time out. What is the bottleneck according to this data?","options":["A slow query: requests wait 30 s for a single SELECT","Lock waits: sessions block each other on the same rows","Database CPU: the server is too busy to answer quickly","Connection pool saturation: all 10 connections busy, 45 waiting"],"correct":3,"explanation":"The pool has 10 connections, all active, with 45 requests queued for one, while the database itself is idle and fast. That is connection pool saturation, one of the things to watch.","code":"order-service log:\n  HikariPool-1 - Connection is not available,\n  request timed out after 30000ms (total=10, active=10, idle=0, waiting=45)\n\nDBM, same minute:\n  active sessions        10\n  lock waits             0\n  database CPU           12 %\n  slowest query p99      40 ms"},
    {"topic":"database-monitoring","section":"Concepts","question":"Which query most likely needs an index?","options":["The carts count, reading 50,000 rows to return 1","The users lookup, which reads and returns only 1 row","The orders query, reading a million rows to return 20","The stock update, since writes always need an index"],"correct":2,"explanation":"Rows examined vs rows returned is a key signal. The orders query reads the whole table for 20 rows. The carts count must read every row to count them, so its ratio is expected.","code":"DBM > Query Metrics (last 1 h)\n\nquery                                       rows examined   rows returned\nSELECT * FROM orders WHERE status = ?       1,000,000       20\nSELECT * FROM users WHERE id = ?            1               1\nSELECT count(*) FROM carts                  50,000          1\nUPDATE stock SET qty = ? WHERE sku = ?      1               1\n\n-- orders has 1,000,000 rows; status is not indexed"},
    {"topic":"database-monitoring","section":"Concepts","question":"DBM groups these raw queries into normalized queries. How many distinct normalized queries are there?","options":["3","2","4","6"],"correct":0,"explanation":"Replacing literals gives SELECT * FROM users WHERE id = ?, SELECT * FROM orders WHERE customer_id = ? AND status = ?, and SELECT * FROM users WHERE email = ?: three shapes.","code":"SELECT * FROM users WHERE id = 17\nSELECT * FROM users WHERE id = 942\nSELECT * FROM orders WHERE customer_id = 17 AND status = 'PAID'\nSELECT * FROM users WHERE id = 3\nSELECT * FROM orders WHERE customer_id = 88 AND status = 'NEW'\nSELECT * FROM users WHERE email = 'a@x.com'\n\n-- 6 raw statements seen in pg_stat_activity\n-- normalizing replaces literal values with ?"},
    {"topic":"database-monitoring","section":"Agent configuration for Postgres","question":"The postgres check fails with \"connection refused\". What fixes it?","options":["Change host to 127.0.0.2 so a new address is tried","Remove dbm: true so the check uses the default port","Change username to postgres, which owns the port","Change port to 5432 to match the running server"],"correct":3,"explanation":"Postgres listens on 5432, as in the lesson's config, but the check points at 5433, where nothing is listening.","code":"$ sudo -u postgres psql -c \"SHOW port;\"\n port\n------\n 5432\n\n# conf.d/postgres.d/conf.yaml\ninstances:\n  - host: localhost\n    port: 5433\n    username: datadog\n    password: <password>\n    dbm: true"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"Why does the setup give the datadog user pg_monitor rather than making it a superuser?","options":["pg_monitor is faster than superuser at reading pg_stat_statements","Monitoring only needs to read system views, so read-only rights suffice","Superusers cannot log in from the Datadog Agent's host","pg_monitor lets the Agent create indexes when a query is slow"],"correct":1,"explanation":"The Agent connects as a read-only datadog user and reads views such as pg_stat_statements and pg_stat_activity; it needs no rights to change data.","code":"-- from Datadog's Postgres DBM setup page (abridged)\nCREATE USER datadog WITH password '<password>';\nGRANT pg_monitor TO datadog;\n-- plus an explain-plan function the Agent calls\n\n-- the Agent then reads:\n--   pg_stat_statements  (query statistics)\n--   pg_stat_activity    (active sessions)\n-- it never writes to application tables"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"The customer table holds 100,000 rows and notes has no index. What will DBM's explain plan show for this repository method?","options":["A sequential scan over the customer table, filtering on notes","An index scan on the primary key, since findById exists","No plan, since Spring Data JPA queries are not captured","A join, since the repository has two methods"],"correct":0,"explanation":"This is the lab's deliberately bad query: a LIKE '%x%' on an unindexed column over 100,000 rows, which shows up in DBM as a sequential scan.","code":"public interface CustomerRepo extends JpaRepository<Customer, Long> {\n\n    // called from GET /customers/search?text=...\n    @Query(\"select c from Customer c where c.notes like %:text%\")\n    List<Customer> search(@Param(\"text\") String text);\n\n    Optional<Customer> findById(Long id);\n}\n\n// Hibernate sends:\n// select ... from customer c1_0 where c1_0.notes like ?"},
    {"topic":"database-monitoring","section":"Agent configuration for Postgres","question":"You edited conf.yaml to add dbm: true an hour ago, yet DBM still shows nothing. What step was skipped?","options":["Restarting Postgres, so it reads the Agent's conf.yaml","Running the check twice, since DBM starts on run 2","Restarting the Agent, so it reloads the check's config","Waiting 24 hours, since DBM data is sent once a day"],"correct":2,"explanation":"The Agent has been up for 3 days, so it still runs the old config. The lab restarts the Agent after configuring the check, then checks datadog-agent status.","code":"$ sudo nano /etc/datadog-agent/conf.d/postgres.d/conf.yaml\n    (added: dbm: true)\n$ sudo datadog-agent status | grep -A3 postgres\n  postgres (15.1.0)\n    Instance ID: postgres:3a9e1b0c [OK]\n    Total Runs: 241\n    Database Monitoring: disabled\n\n# Agent uptime: 3 days"},
    {"topic":"database-monitoring","section":"Concepts","question":"What is this comment, added in front of an application's SQL, for?","options":["It tells Postgres which index to use for the query","It carries the trace ID so DBM can link the query and its trace","It is a leftover debug comment that the tracer forgot to remove","It authenticates order-service to the orders-db database"],"correct":1,"explanation":"With DD_DBM_PROPAGATION_MODE=full each SQL query carries the trace ID, so you can jump from a slow trace to the exact query and back.","code":"/*dddbs='orders-db',dde='lab',ddps='order-service',ddpv='1.0.0',\n  traceparent='00-0af7651916cd43dd8448eb211c80319c-b7ad6b7169203331-01'*/\nSELECT id, total FROM orders WHERE customer_id = 42;\n\n-- added by the Java tracer when it sends the query\n-- the application code contains only the SELECT\n-- seen in pg_stat_activity by the Agent\n-- order-service started with DD_DBM_PROPAGATION_MODE=full"},
    {"topic":"database-monitoring","section":"Why should you know this?","question":"A trace shows this span. Following the lesson, what is the quickest next step?","options":["Restart Postgres to clear its query cache","Add @Trace to the controller to split the 2,040 ms","Raise the connection pool size to speed up the query","Jump to the query in DBM and read its explain plan"],"correct":3,"explanation":"With the trace linked to DBM you can go straight from the 2-second span to the exact SQL and its explain plan, which shows why it is slow.","code":"Trace 91b2  GET /orders/history  2,310 ms\n\nspan                          service         duration\nservlet.request               order-service   2,310 ms\n  postgresql.query            order-service   2,040 ms\n    db.statement  SELECT ... FROM orders WHERE customer_id = ?\n  http.request GET /prices    order-service      90 ms\n\n-- DBM and DD_DBM_PROPAGATION_MODE=full are both on"},
    {"topic":"database-monitoring","section":"Agent configuration for Postgres","question":"Read the YAML carefully. Why does DBM stay off for this instance?","options":["init_config must be empty, so the whole check is ignored","tags must come before host for the instance to be read","dbm: true sits under init_config, not inside the instance","dbm only works when the port is left out of the file"],"correct":2,"explanation":"In the lesson's config dbm: true is a setting of the instance, next to host, port and username. Placed under init_config it does not turn DBM on for that instance.","code":"# /etc/datadog-agent/conf.d/postgres.d/conf.yaml\ninit_config:\n  dbm: true\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    password: <password>\n    tags: [env:lab, service:orders-db]"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"Query samples appear in DBM, but every explain plan fails as shown. What was left out of the setup?","options":["The explain-plan function from Datadog's DBM setup page","The pg_stat_activity library in shared_preload_libraries","DD_DBM_PROPAGATION_MODE=full on the Java tracer","A superuser login so the Agent can read samples"],"correct":0,"explanation":"The setup page gives CREATE USER datadog, GRANT pg_monitor and an explain-plan function. Samples work, so only the explain-plan part is missing.","code":"DBM > Query Samples > SELECT * FROM customers WHERE notes LIKE ?\n  Explain plan: unavailable\n  Error: permission denied for function explain_statement\n\n-- setup that was run:\nCREATE USER datadog WITH password '<password>';\nGRANT pg_monitor TO datadog;\n-- conf.yaml has dbm: true; the Agent was restarted\n-- postgresql.conf preloads pg_stat_statements"},
    {"topic":"database-monitoring","section":"Why should you know this?","question":"This trace shows a classic pattern. Which fix would help most?","options":["Index the orders table, since its query runs first","Cache the orders query, since it starts the request","Add more database CPU so each 22 ms call gets faster","Load the items for all 50 orders in one query instead of 50"],"correct":3,"explanation":"One 22 ms query called 50 times per page costs 1,100 ms, and across all requests it tops DBM's total time. Fewer calls helps more than tuning the 15 ms query.","code":"Trace 61d0  GET /orders  1,180 ms\n\nspan                                      count   each     total\nservlet.request GET /orders               1       -        1,180 ms\n  postgresql.query SELECT orders ...      1       15 ms       15 ms\n  postgresql.query SELECT items\n      WHERE order_id = ?                  50      22 ms    1,100 ms\n\n-- the page lists 50 orders and their items\n-- DBM: SELECT items WHERE order_id = ? is the top query by total time"},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"Which step in this lab run is out of order?","options":["Postgres must be restarted after the Agent, not before it","The datadog user is created after the Agent tries to log in as it","The bad query must be added before Postgres is installed","APM > Database Monitoring must be opened before step 2"],"correct":1,"explanation":"The lab sets up pg_stat_statements, then creates the datadog user and grants, then configures the check and restarts the Agent. Here the Agent tried to log in before the user existed.","code":"1. Install Postgres on the VM\n2. Write conf.d/postgres.d/conf.yaml with dbm: true\n3. Restart the Agent; datadog-agent status shows postgres OK\n4. Set shared_preload_libraries = 'pg_stat_statements', restart Postgres\n5. Run the CREATE USER datadog / GRANT pg_monitor SQL\n6. Add the LIKE '%x%' query to order-service\n7. Find the query in APM > Database Monitoring\n\n-- step 3 showed: password authentication failed"},
    {"topic":"database-monitoring","section":"Agent configuration for Postgres","question":"Which statement about this config is true?","options":["It turns on DBM and tags the data with env:lab and service:orders-db","It needs a second instance entry before DBM can be enabled","It makes the Agent connect as a superuser named datadog","It sends query samples only, without any health metrics"],"correct":0,"explanation":"This is the lesson's config: one instance on localhost:5432 as the read-only datadog user, with dbm: true and the two tags.","code":"# /etc/datadog-agent/conf.d/postgres.d/conf.yaml\ninit_config:\ninstances:\n  - host: localhost\n    port: 5432\n    username: datadog\n    password: <password>\n    dbm: true\n    tags: [env:lab, service:orders-db]"},
    {"topic":"database-monitoring","section":"Concepts","question":"The team must explain a slow period. Which items need DBM rather than the basic Postgres integration?","options":["1, 2 and 5","3 and 6 only","3, 4 and 6","2, 3, 4 and 6"],"correct":2,"explanation":"The integration gives health metrics such as connections, cache hit rate and replication lag. DBM adds normalized query samples, explain plans, wait events and active sessions.","code":"1. Number of open connections over the hour\n2. Cache hit rate dropping from 99% to 91%\n3. The explain plan of the slowest query\n4. Which wait events sessions were stuck on\n5. Replication lag on the read replica\n6. Normalized query samples with their durations\n\n-- conf.yaml currently has no dbm line\n-- the postgres check is OK in datadog-agent status"},
    {"topic":"database-monitoring","section":"Concepts","question":"Which signal does the lesson NOT list among the things to watch in DBM?","options":["Queries ranked by total time, not just per-call time","The number of tables in each schema","Lock waits between sessions","Connection pool saturation"],"correct":1,"explanation":"The lesson lists total time per query, lock waits, connection pool saturation, and rows examined vs rows returned."},
    {"topic":"database-monitoring","section":"Concepts","question":"Where does the Agent get DBM's query statistics and active sessions from?","options":["From the application's log files, parsed line by line","From the Java tracer, which copies each query to the Agent","From a copy of the database that the Agent keeps locally","From system views such as pg_stat_statements and pg_stat_activity"],"correct":3,"explanation":"The Agent connects as a read-only datadog user and reads system views such as pg_stat_statements and pg_stat_activity."},
    {"topic":"database-monitoring","section":"Why should you know this?","question":"A 9-second monthly report gets all the complaints, while a 3 ms lookup runs a million times a day. Which should you look at first?","options":["The report, because it is 3,000 times slower per call","Neither, since both are under the 10-second limit","The lookup, because its total time per day is far larger","The report, because rarely-run queries hide index problems"],"correct":2,"explanation":"Sorting by total time reveals the real cost: 3 ms x 1,000,000 = 3,000 s a day, against 9 s a month for the report."},
    {"topic":"database-monitoring","section":"Concepts","question":"A teammate turned on dbm: true but still cannot jump from traces to queries. What do you tell them?","options":["The Java tracer also needs DD_DBM_PROPAGATION_MODE=full","dbm: true must also be added to postgresql.conf","The tracer must use logs injection to carry SQL","Explain plans must be collected before links appear"],"correct":0,"explanation":"The APM link comes from the tracer: with DD_DBM_PROPAGATION_MODE=full each query carries the trace ID. dbm: true in the check only turns on DBM itself."},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"The explain plan shows a sequential scan over 100,000 rows for a lookup. What is the lab's fix?","options":["Move the database to a larger server","Raise the connection pool size in order-service","Restart Postgres to rebuild its statistics","Add an index and watch the query's duration drop"],"correct":3,"explanation":"The lab finds the bad query, sees the sequential scan in its explain plan, adds an index and watches the duration drop."},
    {"topic":"database-monitoring","section":"Concepts","question":"A query reads 2 million rows to return 15. What does this most likely point to?","options":["The application asked for too few rows per page","The database cannot find those rows directly, e.g. a missing index","The connection pool is too small for this query","The query is fine; rows examined always exceed rows returned"],"correct":1,"explanation":"A huge gap between rows examined and rows returned means the database scans far more than it needs, typically because no index fits the filter."},
    {"topic":"database-monitoring","section":"Concepts","question":"The app is slow, database CPU is at 10% and no query takes more than 50 ms, yet requests wait seconds before any SQL runs. What should you check?","options":["Connection pool saturation in the application","The explain plans of the fastest queries","Replication lag on the read replica","The number of rows in pg_stat_statements"],"correct":0,"explanation":"If requests wait before their SQL even runs while the database is idle and fast, they are waiting for a connection: connection pool saturation is on the lesson's watch list."},
    {"topic":"database-monitoring","section":"Why should you know this?","question":"Users report a slow app. Why does this course send you to Database Monitoring so early?","options":["Because databases are the only part that APM cannot trace","Because DBM replaces the need for traces and logs","Because slow apps are very often slow databases","Because database problems never appear in RED metrics"],"correct":2,"explanation":"The lesson opens with \"slow apps are very often slow databases\"; DBM shows the actual slow queries, their plans and which service sent them."},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"After configuring the check and restarting the Agent, how does the lab confirm the check works?","options":["By opening postgresql.conf and looking for dbm: true","By running sudo datadog-agent status and finding postgres OK","By running the bad query and waiting for an alert email","By restarting Postgres and checking that it starts again"],"correct":1,"explanation":"Step 4 of the lab restarts the Agent and confirms the postgres check is OK in sudo datadog-agent status."},
    {"topic":"database-monitoring","section":"Concepts","question":"Which statement about the basic Postgres integration versus DBM is false?","options":["The integration gives health metrics such as replication lag","DBM adds explain plans and normalized query samples","DBM adds wait events and active sessions","The integration alone shows each query's explain plan"],"correct":3,"explanation":"Explain plans are DBM data. The basic integration stops at health metrics such as connections, cache hit rate and replication lag."},
    {"topic":"database-monitoring","section":"Hands-on lab: find and fix a slow query","question":"Where in Datadog does the lab look for the deliberately bad query?","options":["Infrastructure > Kubernetes","Logs > Live Tail","APM > Database Monitoring","Dashboards > Postgres overview"],"correct":2,"explanation":"Step 6 of the lab opens APM > Database Monitoring, finds the bad query and opens its explain plan."},
    {"topic":"database-monitoring","section":"Concepts","question":"Why do normalized queries make DBM's statistics useful?","options":["They group calls that differ only in values into one entry","They remove slow queries so averages look stable","They rewrite queries so that they use the best index","They hide sensitive tables from the Datadog user"],"correct":0,"explanation":"Normalizing replaces literal values, so thousands of calls like WHERE id = 17 and WHERE id = 942 add up under one query whose total time you can rank."},
    {"topic":"database-monitoring","section":"Concepts","question":"A trace's 2-second DB span links to a DBM sample with a lock wait event. What does that tell you?","options":["The explain plan was wrong, so an index will fix it","The connection pool was empty, so the query never started","The trace is broken, since spans cannot have wait events","The query was slow because it waited for a lock, not because of its plan"],"correct":3,"explanation":"Wait events show what a session was waiting on. A lock wait means the time went to waiting for another session's lock, which an index would not fix."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
