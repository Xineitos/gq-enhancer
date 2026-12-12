import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "gcp-integration",
  "idPrefix": "dd.gcp",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Concepts","question":"Which minimum role is the service account still missing?","options":["Cloud Asset Viewer","Service Account Token Creator","Project Owner","Pub/Sub Editor"],"correct":0,"explanation":"The minimum is Compute Viewer, Monitoring Viewer and Cloud Asset Viewer; Token Creator goes to Datadog's principal, not to this account.","code":"gcloud projects add-iam-policy-binding dd-lab \\\n  --member=\"serviceAccount:datadog-integration@dd-lab.iam.gserviceaccount.com\" \\\n  --role=\"roles/compute.viewer\"\n# the same command was run again with:\n#   --role=\"roles/monitoring.viewer\""},
    {"section":"Concepts","question":"Security forbids this step. What does the lesson do instead?","options":["Email key.json to Datadog's support team","Keep key.json in a private Cloud bucket","Let Datadog's principal impersonate the SA","Give Datadog's principal Owner on dd-lab"],"correct":2,"explanation":"With service account impersonation no JSON key file leaves your project, so there is nothing to leak or rotate.","code":"$ gcloud iam service-accounts keys create key.json \\\n    --iam-account=datadog-integration@dd-lab.iam.gserviceaccount.com\ncreated key [3f9c...] of type [json] as [key.json]\n# next: upload key.json to Datadog\n$"},
    {"section":"Concepts","question":"What does this command grant?","options":["Your account Token Creator on Datadog's principal","Datadog's principal Owner on the dd-lab project","Datadog a JSON key for datadog-integration","Datadog's principal the right to impersonate your account"],"correct":3,"explanation":"Service Account Token Creator on your service account lets Datadog's own principal impersonate it.","code":"gcloud iam service-accounts add-iam-policy-binding \\\n  datadog-integration@dd-lab.iam.gserviceaccount.com \\\n  --member=\"serviceAccount:<datadog-principal>\" \\\n  --role=\"roles/iam.serviceAccountTokenCreator\"\n# <datadog-principal> was copied from Datadog's GCP page"},
    {"section":"Concepts","question":"What is wrong with these roles?","options":["monitoring.viewer should be Editor","cloudasset.viewer is not needed","roles/owner should be Compute Viewer","Nothing; Datadog requires Owner"],"correct":2,"explanation":"The service account gets read-only roles: Compute Viewer, Monitoring Viewer and Cloud Asset Viewer, not Owner.","code":"# roles held by datadog-integration@dd-lab\nroles/owner\nroles/monitoring.viewer\nroles/cloudasset.viewer\n# Datadog principal: Token Creator on this account"},
    {"section":"Concepts","question":"What goes in the ??? step?","options":["A JSON key uploaded to Datadog","The Agent on every GCP VM","A Pub/Sub topic Datadog subscribes to","The Cloud Monitoring metrics API"],"correct":2,"explanation":"GCP logs are exported through a Pub/Sub topic (or Dataflow) that Datadog subscribes to.","code":"# How GCP logs reach Datadog\nCloud Logging\n  -> export (log sink)\n  -> ???\n  -> Datadog"},
    {"section":"Concepts","question":"Which change follows the lesson?","options":["Add a second integration per project","Switch to a JSON key for each project","Grant Owner so filters can be applied","Limit the projects, services and labels"],"correct":3,"explanation":"Same rule as AWS: limit which projects, services and labels are collected to control cost.","code":"GCP integration settings\n  Projects : all 42 projects in the org\n  Services : all\n  Labels   : all\n# the Datadog bill doubled after connecting"},
    {"section":"Concepts","question":"Which statement is false?","options":["You create the service account in your project","The service account gets read-only roles","Impersonation needs a JSON key uploaded to Datadog","GCP logs can go through a Pub/Sub topic"],"correct":2,"explanation":"Impersonation is keyless: no JSON key file leaves your project."},
    {"section":"Concepts","question":"Who gets which grant in the lesson's setup?","options":["Your SA: 3 viewer roles; Datadog: Token Creator on it","Your SA: Token Creator; Datadog: 3 viewer roles","Your SA: Owner; Datadog: Token Creator on the SA","Your SA: nothing; Datadog: the 3 viewer roles"],"correct":0,"explanation":"The service account gets the read-only viewer roles, and Datadog's principal gets Service Account Token Creator on it."},
    {"section":"Concepts","question":"What fills the ??? in this team's setup?","options":["Copying GCP metrics into CloudWatch first","A second Datadog account just for GCP","The GCP integration via impersonation","A JSON key added to the AWS integration"],"correct":2,"explanation":"The GCP integration brings GCP into the same Datadog, keyless through service account impersonation.","code":"Team setup\n  Web app   : AWS (EC2, RDS)        -> AWS integration\n  Data jobs : GCP (Compute Engine)  -> ???\n  Wanted    : one dashboard for both clouds\n# security: no key files may be downloaded"},
    {"section":"Concepts","question":"Which of these roles does the lesson grant to the service account itself?","options":["1, 2 and 3","All five","Only 4","1, 2 and 4"],"correct":0,"explanation":"The service account gets the three viewer roles; Token Creator is granted to Datadog's principal on the account.","code":"1. roles/compute.viewer\n2. roles/monitoring.viewer\n3. roles/cloudasset.viewer\n4. roles/iam.serviceAccountTokenCreator\n5. roles/pubsub.editor"},
    {"section":"Concepts","question":"What does this review show?","options":["Datadog can change resources in the project","Logs will need a JSON key to start flowing","Datadog's principal ends up holding Owner","A keyless, read-only setup as in the lesson"],"correct":3,"explanation":"Viewer roles, Token Creator for Datadog's principal, no key files and Pub/Sub for logs is exactly the lesson's setup.","code":"Security review: GCP access for Datadog\n  Key files downloaded        : 0\n  SA datadog-integration      : 3 viewer roles\n  Datadog principal on the SA : Token Creator\n  Logs                        : sink -> Pub/Sub topic"},
    {"section":"Concepts","question":"What does Datadog's own principal do in this setup?","options":["It owns your GCP project","It downloads your JSON key file","It runs as the Agent on your VMs","It impersonates your service account"],"correct":3,"explanation":"You allow Datadog's principal to impersonate the service account you created."},
    {"section":"Concepts","question":"Which role set is the lesson's minimum for the service account?","options":["A","B","C","D"],"correct":1,"explanation":"Compute Viewer, Monitoring Viewer and Cloud Asset Viewer at minimum; A and C are far more than read-only, D is too little.","code":"# candidate role sets\nA  roles/owner\nB  roles/compute.viewer, roles/monitoring.viewer, roles/cloudasset.viewer\nC  roles/editor, roles/monitoring.viewer\nD  roles/monitoring.viewer"},
    {"section":"Concepts","question":"Which path do GCP logs take in this setup?","options":["Sink to Pub/Sub topic to Datadog","Sink to JSON key file to Datadog","Agent to Pub/Sub to Cloud Monitoring","Datadog polls Cloud Logging directly"],"correct":0,"explanation":"Logs are exported to a Pub/Sub topic that Datadog subscribes to.","code":"gcloud pubsub topics create datadog-logs --project dd-lab\ngcloud logging sinks create datadog-sink \\\n  pubsub.googleapis.com/projects/dd-lab/topics/datadog-logs \\\n  --project dd-lab\n# Datadog subscribes to the topic"},
    {"section":"Concepts","question":"Which line of this design doc contradicts the lesson?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":1,"explanation":"Impersonation means no JSON key file leaves your project.","code":"# Design doc: GCP monitoring\n1. Datadog reads Cloud Monitoring with read-only access\n2. A service account key file is stored in Datadog\n3. Logs reach Datadog through a Pub/Sub topic\n4. We limit projects, services and labels to control cost"},
    {"section":"Concepts","question":"Datadog's principal has Token Creator, but the service account has no roles. What happens?","options":["Datadog reads everything through Token Creator","Datadog falls back to a JSON key file instead","Datadog gets Owner rights on the project","Datadog acts as the account, which can read nothing"],"correct":3,"explanation":"Datadog acts as your service account, so it only gets what the account's viewer roles allow; with no roles there is nothing to read."},
    {"section":"Concepts","question":"The service account has the 3 viewer roles, but Datadog's principal lacks Token Creator. What happens?","options":["Datadog cannot impersonate it, so no data","Datadog reads the data with the roles anyway","Datadog creates a JSON key to get in","Only logs arrive; the metrics are blocked"],"correct":0,"explanation":"Token Creator on the service account is what lets Datadog's principal impersonate it."},
    {"section":"Concepts","question":"Which statement does this chain show?","options":["Datadog acts as your SA, with its read-only roles","Datadog gets Owner by acting as the account","Your SA acts as Datadog to send it the data","Datadog needs a key file at each of the steps"],"correct":0,"explanation":"Datadog's principal impersonates the service account and gets only its read-only viewer roles.","code":"Datadog principal\n   | Service Account Token Creator\n   v\ndatadog-integration@dd-lab   (Compute, Monitoring, Cloud Asset Viewer)\n   | read-only\n   v\nCloud Monitoring and Compute Engine in dd-lab"},
    {"section":"Concepts","question":"Which change follows the lesson's cost rule?","options":["Collect more projects to spread the cost","Stop collecting labels nobody uses","Switch to a JSON key to cut costs","Grant Owner so labels are cheaper"],"correct":1,"explanation":"Limit which projects, services and labels are collected to control cost.","code":"metric: gcp.gce.instance.cpu.utilization\nlabels collected: project, zone, instance, env, team,\n                  build_id, commit_sha\n# series count went from 300 to 48,000 last week\n# only env and team are used in dashboards"},
    {"section":"Concepts","question":"Which answers fill the GCP column, in order?","options":["SA impersonation; Pub/Sub topic; none","JSON key file; Pub/Sub topic; one key","SA impersonation; Forwarder; none","IAM role; Cloud Monitoring; one key"],"correct":0,"explanation":"GCP uses service account impersonation, Pub/Sub (or Dataflow) for logs, and no keys are handed over.","code":"                  AWS                         GCP\nAccess            IAM role Datadog assumes    ________\nLogs              Forwarder or Firehose       ________\nKeys handed over  none                        ________\n# from the AWS and GCP modules"},
    {"section":"Concepts","question":"Which statement about the GCP setup is false?","options":["You grant the service account read-only roles","Datadog's principal impersonates the account","No JSON key leaves your project","Datadog's principal gets Owner on the project"],"correct":3,"explanation":"Datadog's principal only gets Token Creator on your service account; nobody gets Owner."},
    {"section":"Concepts","question":"What does Datadog subscribe to in order to receive GCP logs?","options":["A Cloud Storage bucket","A Pub/Sub topic","A Compute Engine VM","A service account key"],"correct":1,"explanation":"GCP logs are exported through a Pub/Sub topic (or Dataflow) that Datadog subscribes to."},
    {"section":"Concepts","question":"Which three things does the lesson say to limit to control GCP cost?","options":["Regions, zones and VMs","Projects, services and labels","Users, roles and keys","Logs, traces and profiles"],"correct":1,"explanation":"Same rule as AWS: limit which projects, services and labels are collected."},
    {"section":"Hands-on lab: connect GCP","question":"Which of the lab's APIs is missing here?","options":["BigQuery Data Transfer API","Cloud Pub/Sub messaging API","Cloud Resource Manager API","Cloud DNS management API"],"correct":2,"explanation":"Step 1 enables the Cloud Monitoring, Compute Engine and Cloud Resource Manager APIs.","code":"gcloud services enable \\\n  monitoring.googleapis.com \\\n  compute.googleapis.com \\\n  --project dd-lab\n# step 1 of the lab"},
    {"section":"Hands-on lab: connect GCP","question":"In what order does the lab do these steps?","options":["2, 5, 4, 1, 3","4, 2, 1, 5, 3","2, 4, 1, 5, 3","2, 4, 5, 1, 3"],"correct":3,"explanation":"Project and APIs, service account, copy Datadog's principal, grant it Token Creator, then launch the VM.","code":"# lab steps, shuffled\n1. Grant Token Creator to the Datadog principal\n2. Create project dd-lab and enable the APIs\n3. Launch an e2-small VM\n4. Create service account datadog-integration\n5. Copy the principal from Datadog's GCP page"},
    {"section":"Hands-on lab: connect GCP","question":"What should the learner do now?","options":["Upload a JSON key for the service account","Grant Owner to the Datadog principal","Wait; hosts show after 10 to 15 minutes","Install the Agent on dd-lab-vm first"],"correct":2,"explanation":"The lab says to filter the Host Map by cloud_provider:gcp after 10 to 15 minutes.","code":"14:00  Datadog principal granted Token Creator\n14:01  e2-small VM dd-lab-vm started\n14:04  Host Map, filter cloud_provider:gcp -> 0 hosts\n# 3 minutes since the VM started\n# GCP account added in Datadog at 13:58"},
    {"section":"Hands-on lab: connect GCP","question":"How does this command differ from the lab?","options":["The lab uses a small e2-small VM","The lab uses the default project","The lab needs a zone in Europe","Nothing; it matches the lab"],"correct":0,"explanation":"Step 4 launches a small e2-small VM.","code":"gcloud compute instances create dd-lab-vm \\\n  --project dd-lab \\\n  --zone us-central1-a \\\n  --machine-type e2-standard-8\n# step 4 of the lab"},
    {"section":"Hands-on lab: connect GCP","question":"Datadog still cannot use the account. What fixes it?","options":["Grant Owner to me@example.com","Use Datadog's principal as the member","Change the role to Monitoring Viewer","Download a key for me@example.com"],"correct":1,"explanation":"Step 3 grants Token Creator to the Datadog principal copied from the Datadog page, not to your own user.","code":"gcloud iam service-accounts add-iam-policy-binding \\\n  datadog-integration@dd-lab.iam.gserviceaccount.com \\\n  --member=\"user:me@example.com\" \\\n  --role=\"roles/iam.serviceAccountTokenCreator\"\n# Datadog's GCP page: cannot impersonate service account"},
    {"section":"Hands-on lab: connect GCP","question":"What does this Host Map show?","options":["Two separate Datadog accounts in use","The GCP VM running inside AWS","Two Agents installed on one VM","AWS and GCP hosts in one Datadog"],"correct":3,"explanation":"Datadog brings both clouds into one place, the lesson's multi-cloud use case.","code":"Infrastructure > Host Map\n  filter: cloud_provider:gcp\n    hosts: dd-lab-vm (e2-small)\n  filter: cloud_provider:aws\n    hosts: dd-lab (t3.small)"},
    {"section":"Hands-on lab: connect GCP","question":"The e2-small VM shows in the Host Map, but you never installed the Agent. Where does its data come from?","options":["The AWS integration's IAM role","A JSON key the lab downloaded","Cloud Monitoring, via impersonation","Pub/Sub, which carries all metrics"],"correct":2,"explanation":"The GCP integration has read-only access to Cloud Monitoring through the impersonated service account."},
    {"section":"Hands-on lab: connect GCP","question":"What is the next step in the lab?","options":["Download a JSON key for the account","Launch the e2-small VM right away","Delete the VM so no costs run up","Grant the account the three viewer roles"],"correct":3,"explanation":"Step 2 creates the datadog-integration service account and grants it the three viewer roles.","code":"gcloud projects create dd-lab\ngcloud services enable monitoring.googleapis.com compute.googleapis.com \\\n  cloudresourcemanager.googleapis.com --project dd-lab\ngcloud iam service-accounts create datadog-integration --project dd-lab\n# next step?"},
    {"section":"Hands-on lab: connect GCP","question":"Which lab step is done in Datadog rather than in GCP?","options":["Enabling the Cloud Monitoring API","Creating the datadog-integration account","Copying the principal from Add GCP Account","Launching and then stopping the VM"],"correct":2,"explanation":"Step 3: in Datadog go to Integrations > Google Cloud Platform > Add GCP Account and copy the principal shown."},
    {"section":"Hands-on lab: connect GCP","question":"Which role in this loop differs from the lab?","options":["roles/compute.viewer","roles/monitoring.editor","roles/cloudasset.viewer","None; all three match"],"correct":1,"explanation":"The lab grants three viewer roles; Monitoring Viewer, not an editor role, keeps access read-only.","code":"for ROLE in roles/compute.viewer roles/monitoring.editor roles/cloudasset.viewer; do\n  gcloud projects add-iam-policy-binding dd-lab \\\n    --member=\"serviceAccount:datadog-integration@dd-lab.iam.gserviceaccount.com\" \\\n    --role=\"$ROLE\"\ndone"},
    {"section":"Hands-on lab: connect GCP","question":"Which lab step is still open?","options":["Download a key for the SA","Grant Owner to the principal","Stop or delete the VM","Enable the Pub/Sub API"],"correct":2,"explanation":"Step 5 is to stop or delete the VM when done.","code":"[x] Project dd-lab with the three APIs\n[x] SA datadog-integration with three viewer roles\n[x] Datadog principal: Token Creator on the SA\n[x] e2-small VM seen with cloud_provider:gcp\n[ ] ..."},
    {"section":"Hands-on lab: connect GCP","question":"Which commands complete lab step 5?","options":["A or B","Only C","C or D","Only D"],"correct":0,"explanation":"Step 5 is to stop or delete the VM; describe and list only show information.","code":"A  gcloud compute instances stop dd-lab-vm --zone us-central1-a\nB  gcloud compute instances delete dd-lab-vm --zone us-central1-a\nC  gcloud compute instances describe dd-lab-vm --zone us-central1-a\nD  gcloud compute instances list --project dd-lab\n# step 5: you are done with the VM"},
    {"section":"Hands-on lab: connect GCP","question":"Why is dd-lab-vm missing from the Host Map?","options":["e2-small VMs are too small to be listed","The Agent was not installed on the VM","The filter should be cloud_provider:google","It was launched outside the dd-lab project"],"correct":3,"explanation":"No --project was given, so the VM went into my-default-project; the integration was set up for dd-lab.","code":"$ gcloud config get-value project\nmy-default-project\n$ gcloud compute instances create dd-lab-vm \\\n    --machine-type e2-small --zone us-central1-a\n# 20 minutes later: cloud_provider:gcp shows no dd-lab-vm"},
    {"section":"Hands-on lab: connect GCP","question":"Which lab step was skipped?","options":["Enabling the APIs in step 1","Granting Token Creator to Datadog","Creating the datadog-integration SA","Copying the principal from Datadog"],"correct":0,"explanation":"Step 1 enables the Cloud Monitoring, Compute Engine and Cloud Resource Manager APIs.","code":"$ gcloud compute instances create dd-lab-vm \\\n    --project dd-lab --machine-type e2-small\nERROR: (gcloud.compute.instances.create)\n  Compute Engine API has not been used in project dd-lab\n  before or it is disabled."},
    {"section":"Hands-on lab: connect GCP","question":"Which machine type does the lab launch?","options":["e2-micro","e2-medium","e2-small","n1-standard-1"],"correct":2,"explanation":"Step 4 launches a small e2-small VM."},
    {"section":"Hands-on lab: connect GCP","question":"What are the lab's project and service account called?","options":["Project datadog-integration, account dd-lab","Project dd-lab, account dd-lab-reader","Project datadog-lab, account integration","Project dd-lab, account datadog-integration"],"correct":3,"explanation":"Step 1 creates project dd-lab; step 2 creates service account datadog-integration."},
    {"section":"Hands-on lab: connect GCP","question":"Why do you copy the principal from Datadog's GCP page in step 3?","options":["It is the member that gets Token Creator","It is the name of the project to create","It is the JSON key that Datadog will use","It is the Host Map filter for the VM"],"correct":0,"explanation":"Step 3 copies the Datadog principal shown and grants it Service Account Token Creator on your service account."},
  ] as SeedQuestion[]).map(retireAt([7,13,15,17,22,23,26,28,33,41,42,43,46,47,49])),
};
