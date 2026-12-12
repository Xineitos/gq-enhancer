import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "kubernetes-observability",
  "idPrefix": "dd.k8s",
  "questions": ([
    {
      "section": "Concepts",
      "question": "How does the node Agent run in Kubernetes?",
      "options": [
        "As a single pod",
        "As a CronJob",
        "Outside the cluster only",
        "As a DaemonSet, one pod per node"
      ],
      "correct": 3,
      "explanation": "Per node."
    },
    {
      "section": "Concepts",
      "question": "What does the node Agent collect?",
      "options": ["Only billing usage data for the whole cluster", "Only DNS queries made by pods in each namespace", "Only CSS and static assets served by pods", "Container, pod and node metrics, logs, traces"],
      "correct": 3,
      "explanation": "Node-level data."
    },
    {
      "section": "Concepts",
      "question": "What does the Cluster Agent do?",
      "options": ["Runs on every node beside the node Agent", "Queries the Kubernetes API once and runs cluster checks", "Replaces kubectl for cluster operations", "Hosts the applications deployed to the cluster"],
      "correct": 1,
      "explanation": "Cluster-level."
    },
    {
      "section": "Concepts",
      "question": "Why have a Cluster Agent?",
      "options": ["To store container logs for the cluster", "To build container images for the apps", "To run DNS for the cluster's services", "So node Agents don't all hammer the Kubernetes API"],
      "correct": 3,
      "explanation": "API efficiency."
    },
    {
      "section": "Concepts",
      "question": "How many Cluster Agents per cluster?",
      "options": [
        "One",
        "One per node",
        "Zero",
        "One per pod"
      ],
      "correct": 0,
      "explanation": "Cluster-wide."
    },
    {
      "section": "Concepts",
      "question": "Two ways to install Datadog on Kubernetes?",
      "options": [
        "apt and yum",
        "Email and FTP",
        "Only kubectl apply of one pod",
        "Helm chart or Datadog Operator"
      ],
      "correct": 3,
      "explanation": "Install methods."
    },
    {
      "section": "Concepts",
      "question": "What does the Operator use?",
      "options": [
        "A Helm values file only",
        "A DatadogAgent custom resource",
        "A Dockerfile",
        "A cron job"
      ],
      "correct": 1,
      "explanation": "CRD."
    },
    {
      "section": "Concepts",
      "question": "Which Helm chart installs Datadog?",
      "options": [
        "datadog/datadog",
        "stable/nginx",
        "bitnami/postgres",
        "datadog/agent-old"
      ],
      "correct": 0,
      "explanation": "Chart name."
    },
    {
      "section": "Concepts",
      "question": "What is Autodiscovery?",
      "options": ["DNS-based discovery of Datadog's intake endpoints", "Finding new employees and giving them cluster access", "The Agent finds pod services via annotations and sets up checks", "Discovering AWS keys stored in Kubernetes secrets"],
      "correct": 2,
      "explanation": "Auto config."
    },
    {
      "section": "Concepts",
      "question": "How do you get the Java tracer into a pod without rebuilding the image?",
      "options": ["Rebuild the image with the tracer jar inside", "SSH into the pod and copy the jar there", "Restart the node so the tracer is loaded", "Admission controller / Single Step Instrumentation labels"],
      "correct": 3,
      "explanation": "Injection."
    },
    {
      "section": "Concepts",
      "question": "Which labels give a Kubernetes service unified service tagging?",
      "options": ["app=web and tier=backend on each pod", "tags.datadoghq.com/env, /service, /version", "k8s.io/name and k8s.io/instance", "owner=me and team=platform"],
      "correct": 1,
      "explanation": "UST labels."
    },
    {
      "section": "Concepts",
      "question": "Which label enables admission controller injection?",
      "options": ["inject.datadoghq.com/enabled: \"yes\"", "admission.datadoghq.com/enabled: \"true\"", "tracing.datadoghq.com/enabled: \"on\"", "admission.k8s.io/datadog: \"true\""],
      "correct": 1,
      "explanation": "Admission label."
    },
    {
      "section": "Concepts",
      "question": "Which annotation selects the Java library version?",
      "options": ["java.version on the container spec", "dd.java/version on the pod", "lib.datadoghq.com/java=v1", "admission.datadoghq.com/java-lib.version"],
      "correct": 3,
      "explanation": "Library version."
    },
    {
      "section": "Concepts",
      "question": "Why pin a library version in real life instead of latest?",
      "options": ["Predictable, tested upgrades", "latest isn't allowed in Helm", "Pinning makes pods start slower", "There's no real reason to pin"],
      "correct": 0,
      "explanation": "Stability."
    },
    {
      "section": "Helm values",
      "question": "Which value references the API key secret?",
      "options": ["apiKey: <plaintext key committed to git>", "apiKey: none, with a secret mounted manually", "apiKeyExistingSecret: datadog-secret", "key: public, read from the chart defaults"],
      "correct": 2,
      "explanation": "Secret reference."
    },
    {
      "section": "Helm values",
      "question": "Which setting is needed for kind/minikube only?",
      "options": [
        "apm: { portEnabled: true }",
        "logs: { enabled: true }",
        "clusterAgent: { enabled: true }",
        "kubelet: { tlsVerify: false }"
      ],
      "correct": 3,
      "explanation": "Local clusters."
    },
    {
      "section": "Helm values",
      "question": "Which values enable logs from all containers?",
      "options": ["logs: { enabled: true, containerCollectAll: false }", "logs: { collect: none, containerCollectAll: true }", "logs: { enabled: false, containerCollectAll: true }", "logs: { enabled: true, containerCollectAll: true }"],
      "correct": 3,
      "explanation": "Log collection."
    },
    {
      "section": "Helm values",
      "question": "What does apm: { portEnabled: true } do?",
      "options": ["Exposes the APM port so pods can send traces", "Disables APM tracing on every node Agent", "Enables usage-based billing for APM hosts", "Turns off log collection from containers"],
      "correct": 0,
      "explanation": "Trace intake."
    },
    {
      "section": "Helm values",
      "question": "Which value names the cluster?",
      "options": [
        "name: default",
        "host: dd",
        "clusterName: dd-lab",
        "id: 1"
      ],
      "correct": 2,
      "explanation": "Cluster name."
    },
    {
      "section": "Helm values",
      "question": "Which block enables the Cluster Agent?",
      "options": ["nodeAgent: enabled: false", "cluster: agent: none", "clusterAgent: enabled: true", "agents: replicas: 0"],
      "correct": 2,
      "explanation": "Cluster Agent."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How do you create a local cluster?",
      "options": ["kubectl create cluster dd-lab", "docker swarm init --name dd-lab", "kind create cluster --name dd-lab", "helm create cluster dd-lab"],
      "correct": 2,
      "explanation": "kind."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How is the API key stored?",
      "options": ["In a ConfigMap, stored as plain text in the cluster", "Baked into the Agent image when it's built", "A generic Kubernetes secret named datadog-secret", "In the name of a pod, read by the Agent"],
      "correct": 2,
      "explanation": "Secret."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Which command adds the Datadog Helm repo?",
      "options": ["helm add dd https://helm.datadoghq.com", "helm repo add datadog https://helm.datadoghq.com", "kubectl repo add datadog https://helm.datadoghq.com", "apt add-repository datadog-helm"],
      "correct": 1,
      "explanation": "Repo."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Which command installs the chart?",
      "options": ["helm install datadog-agent -f values.yaml datadog/datadog", "kubectl run datadog-agent --image=datadog/agent", "helm delete datadog-agent -f values.yaml", "docker run -d datadog/agent:latest"],
      "correct": 0,
      "explanation": "Install."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How do you check the Agent pods?",
      "options": [
        "helm ls only",
        "docker ps only",
        "kubectl get pods",
        "ls /pods"
      ],
      "correct": 2,
      "explanation": "Pod status."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Where do you see the cluster in Datadog?",
      "options": ["Logs > Archives", "Infrastructure > Kubernetes", "Synthetics > Tests", "CI Visibility > Pipelines"],
      "correct": 1,
      "explanation": "K8s view."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How are local images loaded into kind?",
      "options": [
        "kubectl push",
        "helm upload",
        "kind load docker-image ...",
        "docker export only"
      ],
      "correct": 2,
      "explanation": "Load images."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Which tags appear on traces from pods?",
      "options": ["aws_region and availability_zone", "billing_id and cost_center", "kube_namespace and pod_name", "None — pods don't add tags"],
      "correct": 2,
      "explanation": "K8s tags."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Operator method stretch step does what?",
      "options": ["Deletes the cluster and recreates it from scratch", "Installs Windows nodes into the existing cluster", "Swaps Helm for a DatadogAgent YAML via the Operator", "Nothing — it's only optional background reading"],
      "correct": 2,
      "explanation": "Second method."
    },
    {
      "section": "Concepts",
      "question": "A pod keeps restarting. What does Datadog give you together?",
      "options": ["Only its billing data for the month", "Only the DNS queries it made", "Its logs, metrics and events", "Nothing until it stops restarting"],
      "correct": 2,
      "explanation": "Correlated view."
    },
    {
      "section": "Concepts",
      "question": "Fifty node Agents hammer the API server. What fixes it?",
      "options": ["Add more nodes to the cluster", "Use bigger Agent images", "Disable logs on every node", "Enabling the Cluster Agent"],
      "correct": 3,
      "explanation": "Offload API calls."
    },
    {
      "section": "Concepts",
      "question": "Platform team won't let you rebuild images. How do you add tracing?",
      "options": ["Rebuild the images anyway, without asking", "Skip tracing for those services entirely", "Admission controller injection via labels", "SSH into each pod and copy the jars there"],
      "correct": 2,
      "explanation": "No rebuild."
    },
    {
      "section": "Concepts",
      "question": "What kind of Kubernetes object ensures one Agent pod per node?",
      "options": [
        "Deployment",
        "Job",
        "StatefulSet",
        "DaemonSet"
      ],
      "correct": 3,
      "explanation": "Per-node workload."
    },
    {
      "section": "Concepts",
      "question": "Companies use Helm or Operator?",
      "options": [
        "Only Helm",
        "Both, so learn both",
        "Only Operator",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Common practice."
    },
    {
      "section": "Concepts",
      "question": "Where should the API key never go?",
      "options": [
        "Plain text in Git",
        "A Kubernetes secret",
        "A vault",
        "An env var from a secret"
      ],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "section": "Helm values",
      "question": "Where do you set the Datadog site?",
      "options": ["kubelet.site in values.yaml", "clusterAgent.url in values.yaml", "datadog.site in values.yaml", "logs.site in values.yaml"],
      "correct": 2,
      "explanation": "Site setting."
    },
    {
      "section": "Concepts",
      "question": "Why run kind or minikube for labs instead of EKS?",
      "options": ["EKS doesn't support the Datadog chart", "kind is fully production-grade", "Free and local; EKS control planes cost when idle", "There's no reason; it's only preference"],
      "correct": 2,
      "explanation": "Cost."
    },
    {
      "section": "Concepts",
      "question": "Autodiscovery uses which metadata on pods?",
      "options": [
        "Pod IPs only",
        "Node names only",
        "Annotations or labels",
        "Image size"
      ],
      "correct": 2,
      "explanation": "Config source."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Which two Java services are deployed?",
      "options": ["nginx-proxy and redis-cache", "mysql-db and php-fpm-web", "None — only the Agent runs", "order-service and payment-service"],
      "correct": 3,
      "explanation": "Lab apps."
    },
    {
      "section": "Concepts",
      "question": "Cluster-level events like scheduling failures come via?",
      "options": [
        "Each node Agent separately",
        "Synthetics",
        "The Cluster Agent",
        "RUM"
      ],
      "correct": 2,
      "explanation": "Events."
    },
    {
      "section": "Concepts",
      "question": "What is Single Step Instrumentation?",
      "options": ["A manual tutorial for adding tracer jars by hand", "A logging pipeline that parses container output", "Auto tracer injection with no code or image change", "A billing feature that counts APM hosts per pod"],
      "correct": 2,
      "explanation": "Auto injection."
    },
    {
      "section": "Helm values",
      "question": "values.yaml is used by which tool?",
      "options": [
        "kind",
        "docker",
        "jcmd",
        "Helm"
      ],
      "correct": 3,
      "explanation": "Chart configuration."
    },
    {
      "section": "Concepts",
      "question": "Which Kubernetes namespace tag helps filter traces?",
      "options": [
        "host_ip",
        "kube_namespace",
        "aws_account",
        "user_id"
      ],
      "correct": 1,
      "explanation": "Namespace."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "What confirms tracing works in the cluster?",
      "options": ["A new cluster appears in the cluster list", "Traces with kube_namespace and pod_name tags", "Pod names turn green in the Kubernetes view", "An email arrives from Datadog support"],
      "correct": 1,
      "explanation": "Verification."
    },
    {
      "section": "Concepts",
      "question": "Container logs are collected by?",
      "options": [
        "The Cluster Agent only",
        "kubectl logs automatically to Datadog",
        "The node Agent",
        "Synthetics"
      ],
      "correct": 2,
      "explanation": "Per node."
    },
    {
      "section": "Concepts",
      "question": "Operator vs Helm: which is CRD-driven?",
      "options": [
        "Helm",
        "Both",
        "Operator",
        "Neither"
      ],
      "correct": 2,
      "explanation": "DatadogAgent CRD."
    },
    {
      "section": "Concepts",
      "question": "Why label deployments with version?",
      "options": ["To compare releases and track deployments", "To make pods start faster", "kubectl requires a version label", "To change the replica count"],
      "correct": 0,
      "explanation": "UST version."
    },
    {
      "section": "Helm values",
      "question": "containerCollectAll: true means?",
      "options": ["Collect logs from no containers", "Collect only Datadog's own pods", "Collect logs from all containers", "Collect only init containers"],
      "correct": 2,
      "explanation": "All logs."
    },
    {
      "section": "Concepts",
      "question": "Where do node-level CPU and memory metrics come from?",
      "options": [
        "The Cluster Agent only",
        "Synthetics",
        "The node Agent via the kubelet",
        "CI Visibility"
      ],
      "correct": 2,
      "explanation": "Kubelet metrics."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "What must happen before helm install can find the chart?",
      "options": ["helm repo add and helm repo update", "kubectl delete on the old chart", "docker login to the registry only", "Nothing — Helm finds it itself"],
      "correct": 0,
      "explanation": "Repo setup."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Concepts","question":"This lab cluster shows these Datadog pods. How many nodes does it most likely have?","options":["3, one node Agent pod per node","4, one per Datadog pod","1, because there is one Cluster Agent","6, two pods per node"],"correct":0,"explanation":"The node Agent is a DaemonSet with one pod per node; the Cluster Agent is a single pod for the whole cluster.","code":"$ kubectl get pods\nNAME                                          READY   STATUS\ndatadog-agent-4xk2p                           3/3     Running\ndatadog-agent-9fj3q                           3/3     Running\ndatadog-agent-tz81m                           3/3     Running\ndatadog-agent-cluster-agent-7d9c8b-x2x4z      1/1     Running"},
    {"section":"Concepts","question":"Read this incident note. What change does the lesson recommend?","options":["Remove the DaemonSet so only one node is monitored","Disable logs on every node to reduce API calls","Enable the Cluster Agent so it talks to the API for them","Install the Operator next to Helm on the same cluster"],"correct":2,"explanation":"The Cluster Agent is one per cluster and talks to the Kubernetes API so the node Agents do not all hammer it.","code":"Cluster: 50 nodes, Datadog installed with Helm\nSymptom: Kubernetes API server is slow and overloaded\nCause: every node Agent queries the API on its own\nvalues.yaml: clusterAgent: { enabled: false }\nGoal: keep cluster-level checks and events"},
    {"section":"Concepts","question":"Which component produces each item in this list?","options":["1-5 all come from the Cluster Agent","1, 2, 5 node Agent; 3, 4 Cluster Agent","1, 2, 5 Cluster Agent; 3, 4 node Agent","1, 2 node Agent; 3, 4, 5 Cluster Agent"],"correct":1,"explanation":"Node Agents collect container, pod and node metrics, logs and traces; the Cluster Agent powers cluster-level checks and events.","code":"1. CPU and memory of containers on node-a\n2. logs from a pod running on node-b\n3. Kubernetes events for the whole cluster\n4. cluster-level checks\n5. traces from a pod on node-c"},
    {"section":"Concepts","question":"What does the node Agent do when a new pod with these annotations starts?","options":["Nothing until someone edits the Agent's conf.d by hand","The Cluster Agent rebuilds the pod's image with a check","The pod is restarted so the check can attach","Autodiscovery finds it and configures the check itself"],"correct":3,"explanation":"Autodiscovery: the Agent finds services in pods through annotations or labels and configures checks automatically.","code":"apiVersion: v1\nkind: Pod\nmetadata:\n  name: web\n  annotations:\n    ad.datadoghq.com/nginx.checks: '{\"nginx\": {\"instances\": [{}]}}'"},
    {"section":"Concepts","question":"Which install method does this file belong to?","options":["The Helm chart, as its values.yaml","Single Step Instrumentation, as a pod label","The Datadog Operator, as its custom resource","Autodiscovery, as a pod annotation"],"correct":2,"explanation":"With the Operator you apply a DatadogAgent custom resource; Helm uses datadog/datadog with a values.yaml.","code":"apiVersion: datadoghq.com/v2alpha1\nkind: DatadogAgent\nmetadata:\n  name: datadog\nspec:\n  global:\n    clusterName: dd-lab"},
    {"section":"Concepts","question":"The image below has no tracer in it. How does the Java tracer get into the pod?","options":["The admission controller injects it because of the label","It can't; the jar must be added to the Dockerfile","The node Agent copies it in over SSH at startup","Autodiscovery rebuilds the image with the tracer"],"correct":0,"explanation":"Single Step Instrumentation and the admission controller label pods so the tracer is injected without changing the Docker image.","code":"FROM eclipse-temurin:21-jre\nCOPY order-service.jar /app.jar\nENTRYPOINT [\"java\", \"-jar\", \"/app.jar\"]\n# deployed with the label\n#   admission.datadoghq.com/enabled: \"true\""},
    {"section":"Concepts","question":"A pod keeps restarting. Which timeline shows what Datadog lets you see together?","options":["Only the restart event, since pods are short-lived","Only the logs, because metrics stop on restart","Only the metrics, because events need the Operator","Its logs, metrics and events in one place"],"correct":3,"explanation":"Use case 1: with a restarting pod you need its logs, metrics and events together.","code":"10:00  pod order-7c9 started\n10:02  container memory climbing on node-b\n10:03  log: OutOfMemoryError in order-service\n10:03  event: container restarted (count 4)\n10:04  pod order-7c9 running again"},
    {"section":"Concepts","question":"In Kubernetes, how does the Agent run, according to the lesson?","options":["As one Agent pod for the whole cluster only","As a DaemonSet plus a Cluster Agent","As a sidecar container inside every app pod","As a Helm chart with no pods of its own"],"correct":1,"explanation":"In Kubernetes the Agent runs as a DaemonSet plus a Cluster Agent, and the tracer can be injected automatically."},
    {"section":"Concepts","question":"Which statement about the two install methods is false?","options":["The Operator is only for kind and minikube clusters","The Operator uses a DatadogAgent custom resource","The Helm chart is datadog/datadog with a values.yaml","Companies use both, so it is worth learning both"],"correct":0,"explanation":"Nothing in the lesson ties either method to local clusters; it is the kubelet TLS setting that is only for kind and minikube."},
    {"section":"Concepts","question":"Why does the lesson say pods make monitoring harder than on a fixed VM?","options":["Pods cannot send data over HTTPS","Pods never write logs to stdout","Pods come and go every minute","Pods do not have any metrics"],"correct":2,"explanation":"Most services run on Kubernetes, where pods come and go every minute."},
    {"section":"Concepts","question":"Autodiscovery finds services in pods using what?","options":["The pod's IP address range","Annotations or labels on the pods","A list kept in datadog.yaml on each node","DNS names registered by each service"],"correct":1,"explanation":"The Agent finds services in pods using annotations or labels and configures checks automatically."},
    {"section":"Concepts","question":"Which job does the Cluster Agent not do?","options":["Talk to the Kubernetes API for the node Agents","Power cluster-level checks","Power Kubernetes events","Collect container logs on every node"],"correct":3,"explanation":"Container logs are collected by the node Agent on each node; the Cluster Agent handles the API, cluster checks and events."},
    {"section":"Concepts","question":"The platform team won't rebuild images. What makes tracer injection possible without them?","options":["Adding -javaagent to every Dockerfile","Running the node Agent as a Deployment","Labelling pods for the admission controller","Turning on containerCollectAll in values.yaml"],"correct":2,"explanation":"Single Step Instrumentation and the admission controller label pods so the Java tracer is injected without changing the image."},
    {"section":"Concepts","question":"Your team installs with Helm, but the next team uses the Operator. What does the lesson advise?","options":["Learn both, because companies use both","Learn only Helm, since the Operator is deprecated","Learn only the Operator, since Helm is for labs","Avoid both and install Agents on nodes by hand"],"correct":0,"explanation":"The lesson lists both install methods and says companies use both, so learn both."},
    {"section":"Helm values","question":"No container logs reach Datadog. Which line in these values is the cause?","options":["The apiKeyExistingSecret line","The clusterName line","The apm line","The logs line"],"correct":3,"explanation":"Logs must be enabled (enabled: true) for container log collection, as in the lesson's values.yaml.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: dd-lab\n  logs: { enabled: false, containerCollectAll: true }\n  apm: { portEnabled: true }\nclusterAgent:\n  enabled: true"},
    {"section":"Helm values","question":"The secret was created with the first command. Why can't the Agent pods authenticate?","options":["The secret must be a ConfigMap instead","values.yaml points at a secret named dd-secret","clusterName must match the secret name","The key must be stored as apiKey, not api-key"],"correct":1,"explanation":"apiKeyExistingSecret must name the secret you created, datadog-secret, as in the lesson.","code":"kubectl create secret generic datadog-secret --from-literal api-key=<KEY>\n# values.yaml\ndatadog:\n  apiKeyExistingSecret: dd-secret\n  site: <your site>\n  clusterName: dd-lab"},
    {"section":"Helm values","question":"You copy these lab values to the company's real cluster. Which line should you drop?","options":["kubelet: { tlsVerify: false }","clusterAgent: enabled: true","apm: { portEnabled: true }","logs: { enabled: true, containerCollectAll: true }"],"correct":0,"explanation":"The lesson says the kubelet TLS setting is only needed for kind and minikube.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  clusterName: prod-eu\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: true }\n  kubelet: { tlsVerify: false }\nclusterAgent:\n  enabled: true"},
    {"section":"Helm values","question":"This chart runs on a 50-node cluster. Which problem from the lesson will it cause?","options":["No node Agents start, so nothing is collected","Logs are only collected from one node","All 50 node Agents hammer the Kubernetes API","The API key secret is ignored"],"correct":2,"explanation":"With no Cluster Agent, each node Agent talks to the Kubernetes API itself; the Cluster Agent exists so they don't all hammer it.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: big-cluster\n  logs: { enabled: true, containerCollectAll: true }\nclusterAgent:\n  enabled: false"},
    {"section":"Helm values","question":"Pods send traces to the node Agent, but none arrive. Which value is missing?","options":["clusterAgent: { tracing: true }","apm: { portEnabled: true }","logs: { traces: true }","kubelet: { apm: true }"],"correct":1,"explanation":"The lesson's values.yaml turns on the APM port with apm: { portEnabled: true } so pods can send traces.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }\n  kubelet: { tlsVerify: false }\nclusterAgent:\n  enabled: true"},
    {"section":"Helm values","question":"Which cluster name will Infrastructure > Kubernetes show for this install?","options":["datadog-agent","datadog-secret","datadog/datadog","dd-lab"],"correct":3,"explanation":"The cluster is named by datadog.clusterName; datadog-agent is only the Helm release name.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: dd-lab\nclusterAgent:\n  enabled: true\n# installed as: helm install datadog-agent -f values.yaml datadog/datadog"},
    {"section":"Helm values","question":"What is wrong with this install command for these values?","options":["The chart name must be datadog/agent","The release name must equal the cluster name","It omits -f values.yaml, so the values are not used","helm install cannot read secrets"],"correct":2,"explanation":"The lesson installs with helm install datadog-agent -f values.yaml datadog/datadog; without -f the file is never read.","code":"# values.yaml is in the current folder\ndatadog:\n  apiKeyExistingSecret: datadog-secret\n  clusterName: dd-lab\n# command run:\nhelm install datadog-agent datadog/datadog"},
    {"section":"Helm values","question":"Which block in the lesson's values.yaml is outside the datadog: section?","options":["clusterAgent","logs","apm","clusterName"],"correct":0,"explanation":"clusterAgent starts at column 0, so it is a top-level key next to datadog, not inside it.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: dd-lab\n  logs: { enabled: true, containerCollectAll: true }\n  apm: { portEnabled: true }\nclusterAgent:\n  enabled: true"},
    {"section":"Helm values","question":"Why does the lesson's values.yaml use apiKeyExistingSecret instead of the key itself?","options":["Helm cannot read API keys from YAML files","The secret makes the Cluster Agent optional","Only secrets can hold the Datadog site","The key stays in a Kubernetes secret, not in the file"],"correct":3,"explanation":"The lab stores the API key in a Kubernetes secret (datadog-secret) and the values point at it."},
    {"section":"Helm values","question":"In the lesson's values.yaml, what does containerCollectAll: true sit next to?","options":["apm: { portEnabled: true }","logs: { enabled: true }","kubelet: { tlsVerify: false }","clusterAgent: { enabled: true }"],"correct":1,"explanation":"The logs block is { enabled: true, containerCollectAll: true }: log collection on, from all containers."},
    {"section":"Helm values","question":"For which clusters does the lesson say kubelet: { tlsVerify: false } is needed?","options":["Local kind and minikube clusters","Every production cluster","Clusters installed with the Operator","Clusters with more than 50 nodes"],"correct":0,"explanation":"The kubelet TLS setting is only needed for kind and minikube."},
    {"section":"Helm values","question":"Your account is on a different Datadog site from the default. Which key in these values do you set?","options":["clusterName","apiKeyExistingSecret","site","clusterAgent"],"correct":2,"explanation":"datadog.site in values.yaml is where the chart is told which Datadog site to send data to.","code":"datadog:\n  apiKeyExistingSecret: datadog-secret\n  site: <your site>\n  clusterName: dd-lab\n  apm: { portEnabled: true }\nclusterAgent:\n  enabled: true"},
    {"section":"Helm values","question":"Which chart reads the lesson's values.yaml?","options":["datadog/datadog-operator","datadog/datadog","datadog/cluster-agent","kind/datadog"],"correct":1,"explanation":"The Helm method installs datadog/datadog with a values.yaml; the Operator method uses a DatadogAgent resource instead."},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"What is the right order for these lab commands?","options":["c, b, a, d, e","b, c, a, d, e","b, a, d, c, e","b, d, c, a, e"],"correct":3,"explanation":"Create the cluster, store the key in a secret, add the Helm repo, install the chart, then check the pods.","code":"a) helm install datadog-agent -f values.yaml datadog/datadog\nb) kind create cluster --name dd-lab\nc) helm repo add datadog https://helm.datadoghq.com && helm repo update\nd) kubectl create secret generic datadog-secret --from-literal api-key=<KEY>\ne) kubectl get pods"},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"The second command fails to find the chart. What step was skipped?","options":["kind load docker-image for the Agent image","kubectl apply -f values.yaml","helm repo add datadog ... && helm repo update","helm install datadog-operator first"],"correct":2,"explanation":"Before installing datadog/datadog you add the Datadog Helm repo and update it.","code":"kind create cluster --name dd-lab\nkubectl create secret generic datadog-secret --from-literal api-key=<KEY>\nhelm install datadog-agent -f values.yaml datadog/datadog\n# Error: repo datadog not found\nkubectl get pods"},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Which command loads the image into the lab cluster correctly?","options":["kind load docker-image order-service:1.0.0 --name dd-lab","kind load docker-image order-service:1.0.0","kubectl load docker-image order-service:1.0.0 --name dd-lab","helm install order-service:1.0.0 --name dd-lab"],"correct":0,"explanation":"The lab loads images with kind load docker-image ... --name dd-lab so they go into the dd-lab cluster.","code":"docker build -t order-service:1.0.0 .\nkind get clusters\n# dd-lab\ndocker images | grep order-service\n# order-service   1.0.0"},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Traces from this deployment arrive without a tracer in the image. Which line makes that happen?","options":["tags.datadoghq.com/service: order-service","tags.datadoghq.com/env: lab","tags.datadoghq.com/version: \"1.0.0\"","admission.datadoghq.com/enabled: \"true\""],"correct":3,"explanation":"The admission.datadoghq.com/enabled label lets the admission controller inject the tracer; the tags.datadoghq.com labels are unified service tags.","code":"metadata:\n  labels:\n    tags.datadoghq.com/service: order-service\n    tags.datadoghq.com/env: lab\n    tags.datadoghq.com/version: \"1.0.0\"\n    admission.datadoghq.com/enabled: \"true\""},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"The lab says to change one line here before using it in real life. Which one?","options":["enabled: \"true\" should be enabled: \"latest\"","java-lib.version: \"latest\" should be a pinned version","the service label should move to annotations","the annotation should move to labels"],"correct":1,"explanation":"The lab uses \"latest\" for the Java library and tells you to pin a version in real life.","code":"metadata:\n  labels:\n    tags.datadoghq.com/service: payment-service\n    admission.datadoghq.com/enabled: \"true\"\n  annotations:\n    admission.datadoghq.com/java-lib.version: \"latest\""},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Which item in this deployment is an annotation, not a label?","options":["(1)","(3)","(4)","(5)"],"correct":3,"explanation":"The lab deploys with four labels and one annotation: admission.datadoghq.com/java-lib.version.","code":"tags.datadoghq.com/service: order-service      (1)\ntags.datadoghq.com/env: lab                    (2)\ntags.datadoghq.com/version: \"1.0.0\"            (3)\nadmission.datadoghq.com/enabled: \"true\"        (4)\nadmission.datadoghq.com/java-lib.version: \"latest\"  (5)"},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Read this trace's tags. Which lab step does it confirm?","options":["Step 2, the API key stored in a secret","Step 4, the Agent pods listed by kubectl","Step 6, traces arriving with Kubernetes tags","Step 7, the Operator method"],"correct":2,"explanation":"Step 6: send traffic and confirm traces appear with kube_namespace and pod_name tags.","code":"service:order-service\nenv:lab\nversion:1.0.0\nkube_namespace:default\npod_name:order-service-7c9d5b-qx2lp"},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"What does this command sequence do?","options":["Upgrades the Helm chart to a newer version","Switches from the Helm method to the Operator method","Installs the Operator next to the Helm release","Removes Datadog from the cluster for good"],"correct":1,"explanation":"Step 7: uninstall the Helm release, install datadog/datadog-operator and apply a DatadogAgent YAML with the same settings.","code":"helm uninstall datadog-agent\nhelm install datadog-operator datadog/datadog-operator\nkubectl apply -f datadog-agent.yaml\n# datadog-agent.yaml has kind: DatadogAgent\nkubectl get pods"},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"payment-service traces have no version to compare releases with. What is missing?","options":["admission.datadoghq.com/version: \"1.0.0\"","admission.datadoghq.com/java-lib.version: \"1.0.0\"","tags.datadoghq.com/release: \"1.0.0\"","tags.datadoghq.com/version: \"1.0.0\""],"correct":3,"explanation":"The lab deploys with tags.datadoghq.com/service, env and version; the version label is the one missing.","code":"metadata:\n  labels:\n    tags.datadoghq.com/service: payment-service\n    tags.datadoghq.com/env: lab\n    admission.datadoghq.com/enabled: \"true\"\n  annotations:\n    admission.datadoghq.com/java-lib.version: \"latest\""},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Where in Datadog does the lab check the cluster after the pods are running?","options":["APM > Service Map","Logs > Explorer","Infrastructure > Kubernetes","Infrastructure > Processes"],"correct":2,"explanation":"Step 4: check the pods with kubectl get pods, then open Infrastructure > Kubernetes."},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Which tool does the lab use to create the local cluster?","options":["kind","Helm","the Datadog Operator","the Cluster Agent"],"correct":0,"explanation":"Step 1: create a cluster with kind (kind create cluster --name dd-lab)."},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Why does the lab run kind load docker-image for the Java services?","options":["To push the images to Datadog's registry","To add the tracer jar to the images","To label the images for the admission controller","To get the local images into the kind cluster"],"correct":3,"explanation":"Step 5: build the services into images, load them into kind, and deploy them."},
    {"section":"Hands-on lab: Datadog on a local cluster","question":"Which chart does the Operator method install?","options":["datadog/datadog","datadog/datadog-operator","datadog/cluster-agent","datadog/admission-controller"],"correct":1,"explanation":"Step 7: uninstall the Helm release, install datadog/datadog-operator and apply a DatadogAgent YAML."},
  ] as SeedQuestion[]).map(retireAt([5,14,25,31,33,34,35,37,40,42,43,45,46,47,49])),
};
