import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "gcp-integration",
  "idPrefix": "dd.gcp",
  "questions": [
    {
      "section": "Concepts",
      "question": "How does Datadog access GCP securely?",
      "options": [
        "Service account impersonation",
        "Uploading root passwords",
        "Public buckets",
        "SSH keys"
      ],
      "correct": 0,
      "explanation": "Keyless."
    },
    {
      "section": "Concepts",
      "question": "Why is impersonation safer than a key file?",
      "options": ["It's faster for Datadog to poll the APIs", "It's free, while key files cost extra", "It needs no IAM roles to be granted", "No JSON key leaves your project to leak or rotate"],
      "correct": 3,
      "explanation": "Quiz answer."
    },
    {
      "section": "Concepts",
      "question": "Which roles does the service account need at minimum?",
      "options": ["Owner on the project, for full access", "Editor only, on the whole project", "Billing Account Administrator", "Compute, Monitoring and Cloud Asset Viewer"],
      "correct": 3,
      "explanation": "Read-only roles."
    },
    {
      "section": "Concepts",
      "question": "Which GCP service carries logs to Datadog?",
      "options": [
        "Cloud DNS",
        "Pub/Sub (or Dataflow)",
        "BigQuery only",
        "Cloud Build"
      ],
      "correct": 1,
      "explanation": "Log export."
    },
    {
      "section": "Concepts",
      "question": "How do you control GCP metric volume?",
      "options": ["Enable every service and every label", "Limit projects, services and labels collected", "Use a bigger VM for the lab", "Move the project to another region"],
      "correct": 1,
      "explanation": "Cost control."
    },
    {
      "section": "Concepts",
      "question": "What does Datadog's principal need on your service account?",
      "options": ["Owner on the whole project", "Service Account Token Creator", "Storage Admin on every bucket", "Network Admin on the VPC"],
      "correct": 1,
      "explanation": "Allows impersonation."
    },
    {
      "section": "Concepts",
      "question": "GCP integration is similar to which other integration?",
      "options": [
        "AWS",
        "Kubernetes",
        "Postgres",
        "Synthetics"
      ],
      "correct": 0,
      "explanation": "Read-only cloud access."
    },
    {
      "section": "Concepts",
      "question": "What does the integration read?",
      "options": [
        "Source code",
        "Cloud Monitoring metrics",
        "Passwords",
        "Billing invoices"
      ],
      "correct": 1,
      "explanation": "Metrics."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Lab project name?",
      "options": [
        "prod-main",
        "default",
        "test123",
        "dd-lab"
      ],
      "correct": 3,
      "explanation": "Lab project."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Which APIs are enabled in the lab?",
      "options": ["Cloud Monitoring, Compute Engine, Resource Manager", "Only the Maps JavaScript API for the project", "Only the BigQuery API for the project", "None — no APIs need to be enabled at all"],
      "correct": 0,
      "explanation": "Required APIs."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Service account name in the lab?",
      "options": ["owner-service-account", "datadog-integration", "root-account", "admin-account"],
      "correct": 1,
      "explanation": "Lab name."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Where do you add the account in Datadog?",
      "options": ["Integrations > Google Cloud Platform > Add account", "APM > Services > Add Google Cloud service", "Logs > Archives > Add Google Cloud bucket", "Monitors > New monitor > Google Cloud"],
      "correct": 0,
      "explanation": "Integration tile."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Which VM size does the lab launch?",
      "options": [
        "n2-highmem-96",
        "a2-megagpu",
        "f1-huge",
        "e2-small"
      ],
      "correct": 3,
      "explanation": "Small VM."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "How do you filter the Host Map for GCP hosts?",
      "options": [
        "env:gcp-only",
        "cloud_provider:gcp",
        "provider=google",
        "gcp=true"
      ],
      "correct": 1,
      "explanation": "Tag filter."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "How long until GCP hosts appear?",
      "options": [
        "Instantly",
        "A month",
        "10 to 15 minutes",
        "Never"
      ],
      "correct": 2,
      "explanation": "Collection delay."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "What should you do with the VM after the lab?",
      "options": [
        "Leave it running",
        "Stop or delete it",
        "Make it public",
        "Upgrade it"
      ],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "section": "Concepts",
      "question": "Is the GCP module required if you only use AWS?",
      "options": [
        "Yes",
        "Only for exams",
        "Only for EU users",
        "No, it's optional"
      ],
      "correct": 3,
      "explanation": "Optional module."
    },
    {
      "section": "Concepts",
      "question": "What is a service account in GCP?",
      "options": ["A billing plan attached to a project", "A VM machine type for small workloads", "An identity for applications or services", "A firewall rule attached to a VPC"],
      "correct": 2,
      "explanation": "Machine identity."
    },
    {
      "section": "Concepts",
      "question": "Which permission level is appropriate for monitoring?",
      "options": [
        "Owner",
        "Read-only viewer roles",
        "Editor",
        "Security Admin"
      ],
      "correct": 1,
      "explanation": "Least privilege."
    },
    {
      "section": "Concepts",
      "question": "Who creates the service account?",
      "options": [
        "Datadog automatically in your org",
        "Google support",
        "You, in your GCP project",
        "AWS"
      ],
      "correct": 2,
      "explanation": "Your project."
    },
    {
      "section": "Concepts",
      "question": "A security team forbids key files. Which method fits?",
      "options": [
        "Service account impersonation",
        "JSON key upload",
        "Sharing the owner password",
        "Public API"
      ],
      "correct": 0,
      "explanation": "Keyless."
    },
    {
      "section": "Concepts",
      "question": "Pub/Sub is what kind of service?",
      "options": ["A managed database service", "A VM type for workers", "A CDN for static content", "Messaging (publish/subscribe)"],
      "correct": 3,
      "explanation": "Messaging."
    },
    {
      "section": "Concepts",
      "question": "Cloud Asset Viewer lets Datadog see what?",
      "options": ["Billing payments made by the project", "User passwords stored in the project", "Resource inventory metadata", "Source code in Cloud Source Repositories"],
      "correct": 2,
      "explanation": "Assets."
    },
    {
      "section": "Concepts",
      "question": "Monitoring Viewer lets Datadog read what?",
      "options": [
        "Logs only",
        "Cloud Monitoring metrics",
        "IAM policies to edit",
        "Billing"
      ],
      "correct": 1,
      "explanation": "Metrics access."
    },
    {
      "section": "Concepts",
      "question": "Compute Viewer lets Datadog read what?",
      "options": ["Objects stored in Cloud Storage", "Compute Engine resource info", "Data in Cloud SQL tables", "Secrets in Secret Manager"],
      "correct": 1,
      "explanation": "VM metadata."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "New GCP users get how much credit?",
      "options": [
        "$3",
        "$30,000",
        "$300",
        "None"
      ],
      "correct": 2,
      "explanation": "Free credit."
    },
    {
      "section": "Concepts",
      "question": "Why limit labels collected?",
      "options": ["Labels aren't allowed on GCP metrics", "Labels create more metric combinations and cost", "Too many labels break the GCP project", "There's no real reason to limit them"],
      "correct": 1,
      "explanation": "Cardinality."
    },
    {
      "section": "Concepts",
      "question": "Which is the multi-cloud benefit of Datadog?",
      "options": [
        "AWS and GCP data in one place",
        "It replaces both clouds",
        "It hosts apps",
        "It writes code"
      ],
      "correct": 0,
      "explanation": "Single pane."
    },
    {
      "section": "Concepts",
      "question": "Which service could process logs before Datadog?",
      "options": [
        "Cloud DNS",
        "Firebase Hosting",
        "Dataflow",
        "Cloud Storage only"
      ],
      "correct": 2,
      "explanation": "Stream processing."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "What do you copy from the Datadog GCP setup page?",
      "options": [
        "Your password",
        "A JSON key",
        "The Datadog principal",
        "Your billing ID"
      ],
      "correct": 2,
      "explanation": "For the IAM grant."
    },
    {
      "section": "Concepts",
      "question": "Datadog impersonation means Datadog acts as what?",
      "options": ["Your service account, with its read-only roles", "Your project owner's personal account", "Any user in your Google organisation", "A Google Cloud support engineer"],
      "correct": 0,
      "explanation": "Scoped access."
    },
    {
      "section": "Concepts",
      "question": "If you delete the service account, what happens?",
      "options": ["Nothing changes in Datadog", "The collected data doubles", "Billing increases for the project", "Datadog loses access to the project"],
      "correct": 3,
      "explanation": "Revocation."
    },
    {
      "section": "Concepts",
      "question": "Is rotating a key needed with impersonation?",
      "options": [
        "Yes, weekly",
        "Yes, daily",
        "No key to rotate",
        "Only for logs"
      ],
      "correct": 2,
      "explanation": "Keyless benefit."
    },
    {
      "section": "Concepts",
      "question": "What controls which projects Datadog collects?",
      "options": ["A random selection made by Datadog", "Google decides which projects to share", "The AWS integration's settings", "Which projects you connect and filters you set"],
      "correct": 3,
      "explanation": "Scope control."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Which resource confirms the integration works?",
      "options": ["A new confirmation email from Google", "A billing report showing Datadog usage", "A DNS record created in Cloud DNS", "The e2-small VM appearing in the Host Map"],
      "correct": 3,
      "explanation": "Verification."
    },
    {
      "section": "Concepts",
      "question": "Why enable the Cloud Resource Manager API?",
      "options": ["To host websites from the GCP project", "To store logs written by the lab VM", "So project and resource metadata can be read", "To run Kubernetes clusters in the project"],
      "correct": 2,
      "explanation": "Metadata API."
    },
    {
      "section": "Concepts",
      "question": "Granting Owner to Datadog's service account is…",
      "options": ["Too much access; use viewer roles", "Recommended for simplicity", "Required by Datadog", "Harmless, since it's read-only"],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "Concepts",
      "question": "Which integration method is shared by AWS and GCP setups?",
      "options": ["SSH access to every VM in the account", "Read-only access without handing over long-lived keys", "Root passwords shared with Datadog support", "Public buckets that Datadog can read from"],
      "correct": 1,
      "explanation": "Security pattern."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Which GCP product hosts the lab VM?",
      "options": [
        "Compute Engine",
        "App Engine only",
        "BigQuery",
        "Cloud Functions"
      ],
      "correct": 0,
      "explanation": "VMs."
    },
    {
      "section": "Concepts",
      "question": "GCP logs exported to Pub/Sub are pulled by whom?",
      "options": [
        "The Agent on your laptop",
        "AWS",
        "Datadog's subscription",
        "Nobody"
      ],
      "correct": 2,
      "explanation": "Subscription."
    },
    {
      "section": "Concepts",
      "question": "Cost rule for cloud integrations?",
      "options": [
        "Collect only what you need",
        "Collect everything",
        "Never collect",
        "Collect twice"
      ],
      "correct": 0,
      "explanation": "Same as AWS."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Why stop the lab VM?",
      "options": [
        "It breaks Datadog",
        "To avoid ongoing charges",
        "Required by Google",
        "To reset tags"
      ],
      "correct": 1,
      "explanation": "Cost."
    },
    {
      "section": "Concepts",
      "question": "Which GCP concept groups resources and billing?",
      "options": [
        "A region",
        "A project",
        "A label",
        "A role"
      ],
      "correct": 1,
      "explanation": "Project."
    },
    {
      "section": "Concepts",
      "question": "Which role allows creating short-lived tokens for a service account?",
      "options": ["Service Account Token Creator", "Viewer on the project", "Logs Writer on the project", "Billing Account User"],
      "correct": 0,
      "explanation": "Impersonation."
    },
    {
      "section": "Concepts",
      "question": "Does the GCP integration require installing the Agent?",
      "options": ["Yes — always, on every VM it monitors", "No — it's API based; the Agent adds VM detail", "Only for metrics; logs come from the API", "Only for logs; metrics come from the API"],
      "correct": 1,
      "explanation": "Agentless."
    },
    {
      "section": "Concepts",
      "question": "Labels in GCP are similar to what in Datadog?",
      "options": [
        "Monitors",
        "Dashboards",
        "Tags",
        "Spans"
      ],
      "correct": 2,
      "explanation": "key:value."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "In which order are steps done?",
      "options": ["Launch the VM first, then upload a key file to Datadog, and never grant any roles", "Create project and APIs, create service account, add in Datadog and grant impersonation, launch VM", "Upload a JSON key first, then create the project and the service account last", "Delete the default project, create a new one, then share the Owner role"],
      "correct": 1,
      "explanation": "Lab flow."
    },
    {
      "section": "Concepts",
      "question": "What does least privilege mean here?",
      "options": ["Give only the read roles needed", "Give everyone Owner", "Disable IAM checks", "Share keys with Datadog"],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Concepts",
      "question": "Which signal types can GCP send?",
      "options": [
        "Only profiles",
        "Only RUM",
        "Nothing",
        "Metrics and logs"
      ],
      "correct": 3,
      "explanation": "Integration scope."
    },
    {
      "section": "Hands-on lab: connect GCP",
      "question": "Which provider tag identifies GCP hosts?",
      "options": [
        "cloud_provider:gcp",
        "host:google",
        "region:gcp",
        "gcp:true"
      ],
      "correct": 0,
      "explanation": "Provider tag."
    }
  ]
};
