import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "kubernetes-observability",
  "idPrefix": "dd.k8s",
  "questions": [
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
      "options": [
        "Only billing",
        "Only DNS",
        "Only CSS",
        "Container, pod and node metrics, logs and traces"
      ],
      "correct": 3,
      "explanation": "Node-level data."
    },
    {
      "section": "Concepts",
      "question": "What does the Cluster Agent do?",
      "options": [
        "Runs on every node",
        "Talks to the Kubernetes API once for the cluster and runs cluster-level checks",
        "Replaces kubectl",
        "Hosts apps"
      ],
      "correct": 1,
      "explanation": "Cluster-level."
    },
    {
      "section": "Concepts",
      "question": "Why have a Cluster Agent?",
      "options": [
        "To store logs",
        "To build images",
        "To run DNS",
        "So node Agents don't all hammer the Kubernetes API"
      ],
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
      "options": [
        "DNS discovery of Datadog",
        "Finding new employees",
        "The Agent finds services in pods via annotations or labels and configures checks",
        "Discovering AWS keys"
      ],
      "correct": 2,
      "explanation": "Auto config."
    },
    {
      "section": "Concepts",
      "question": "How do you get the Java tracer into a pod without rebuilding the image?",
      "options": [
        "Rebuild the image",
        "SSH into the pod",
        "Restart the node",
        "Admission controller / Single Step Instrumentation labels"
      ],
      "correct": 3,
      "explanation": "Injection."
    },
    {
      "section": "Concepts",
      "question": "Which labels give a Kubernetes service unified service tagging?",
      "options": [
        "app=web only",
        "tags.datadoghq.com/env, /service, /version",
        "k8s.io/name",
        "owner=me"
      ],
      "correct": 1,
      "explanation": "UST labels."
    },
    {
      "section": "Concepts",
      "question": "Which label enables admission controller injection?",
      "options": [
        "inject=yes",
        "admission.datadoghq.com/enabled: \"true\"",
        "datadog=on",
        "trace: true"
      ],
      "correct": 1,
      "explanation": "Admission label."
    },
    {
      "section": "Concepts",
      "question": "Which annotation selects the Java library version?",
      "options": [
        "java.version",
        "dd/java",
        "lib=java",
        "admission.datadoghq.com/java-lib.version"
      ],
      "correct": 3,
      "explanation": "Library version."
    },
    {
      "section": "Concepts",
      "question": "Why pin a library version in real life instead of latest?",
      "options": [
        "Predictable, tested upgrades",
        "latest is illegal",
        "Pinning is slower",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Stability."
    },
    {
      "section": "Helm values",
      "question": "Which value references the API key secret?",
      "options": [
        "apiKey: plaintext-in-git",
        "secret: none",
        "apiKeyExistingSecret: datadog-secret",
        "key: public"
      ],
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
      "options": [
        "logs: off",
        "collect: none",
        "logs: { enabled: false }",
        "logs: { enabled: true, containerCollectAll: true }"
      ],
      "correct": 3,
      "explanation": "Log collection."
    },
    {
      "section": "Helm values",
      "question": "What does apm: { portEnabled: true } do?",
      "options": [
        "Exposes the APM port so pods can send traces",
        "Disables APM",
        "Enables billing",
        "Turns off logs"
      ],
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
      "options": [
        "nodeAgent: off",
        "cluster: none",
        "clusterAgent: enabled: true",
        "agents: 0"
      ],
      "correct": 2,
      "explanation": "Cluster Agent."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How do you create a local cluster?",
      "options": [
        "kubectl new cluster",
        "docker swarm init",
        "kind create cluster --name dd-lab",
        "helm create cluster"
      ],
      "correct": 2,
      "explanation": "kind."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "How is the API key stored?",
      "options": [
        "In a ConfigMap in plain text",
        "In the image",
        "kubectl create secret generic datadog-secret --from-literal api-key=<KEY>",
        "In a pod name"
      ],
      "correct": 2,
      "explanation": "Secret."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Which command adds the Datadog Helm repo?",
      "options": [
        "helm add dd",
        "helm repo add datadog https://helm.datadoghq.com",
        "kubectl repo add",
        "apt add datadog"
      ],
      "correct": 1,
      "explanation": "Repo."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Which command installs the chart?",
      "options": [
        "helm install datadog-agent -f values.yaml datadog/datadog",
        "kubectl run datadog",
        "helm delete datadog",
        "docker run datadog"
      ],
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
      "options": [
        "Logs > Archives",
        "Infrastructure > Kubernetes",
        "Synthetics",
        "CI Visibility"
      ],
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
      "options": [
        "aws_region only",
        "billing_id",
        "kube_namespace and pod_name",
        "none"
      ],
      "correct": 2,
      "explanation": "K8s tags."
    },
    {
      "section": "Hands-on lab: Datadog on a local cluster",
      "question": "Operator method stretch step does what?",
      "options": [
        "Deletes the cluster",
        "Installs Windows",
        "Uninstalls Helm and applies a DatadogAgent YAML with the Operator",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Second method."
    },
    {
      "section": "Concepts",
      "question": "A pod keeps restarting. What does Datadog give you together?",
      "options": [
        "Only billing",
        "Only DNS",
        "Its logs, metrics and events",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Correlated view."
    },
    {
      "section": "Concepts",
      "question": "Fifty node Agents hammer the API server. What fixes it?",
      "options": [
        "More nodes",
        "Bigger images",
        "Disabling logs",
        "Enabling the Cluster Agent"
      ],
      "correct": 3,
      "explanation": "Offload API calls."
    },
    {
      "section": "Concepts",
      "question": "Platform team won't let you rebuild images. How do you add tracing?",
      "options": [
        "Rebuild anyway",
        "Skip tracing",
        "Admission controller injection via labels",
        "SSH and copy jars"
      ],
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
      "options": [
        "kubelet.site",
        "clusterAgent.url",
        "datadog.site in values.yaml",
        "logs.site"
      ],
      "correct": 2,
      "explanation": "Site setting."
    },
    {
      "section": "Concepts",
      "question": "Why run kind or minikube for labs instead of EKS?",
      "options": [
        "EKS doesn't support Datadog",
        "kind is production",
        "Free and local; EKS control planes cost even when idle",
        "No reason"
      ],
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
      "options": [
        "nginx and redis",
        "mysql and php",
        "none",
        "order-service and payment-service"
      ],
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
      "options": [
        "A manual tutorial",
        "A logging pipeline",
        "Automatic tracer injection without code or image changes",
        "A billing feature"
      ],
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
      "options": [
        "A new cluster",
        "Traces with kube_namespace and pod_name tags",
        "A green pod name",
        "An email"
      ],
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
      "options": [
        "To compare releases and track deployments",
        "To speed pods",
        "Required by kubectl",
        "To change replicas"
      ],
      "correct": 0,
      "explanation": "UST version."
    },
    {
      "section": "Helm values",
      "question": "containerCollectAll: true means?",
      "options": [
        "Collect none",
        "Only Datadog pods",
        "Collect logs from all containers",
        "Only init containers"
      ],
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
      "options": [
        "helm repo add and helm repo update",
        "kubectl delete",
        "docker login only",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Repo setup."
    }
  ]
};
