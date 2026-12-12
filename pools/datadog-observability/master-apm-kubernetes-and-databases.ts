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
    }
  ]
};
