import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "event-management-and-aiops-automation",
  "idPrefix": "dd.aiops",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What does AIOps mean in this course?",
      "options": [
        "Replacing engineers",
        "Cutting alert noise by correlation and automating fixes",
        "Only AI chat",
        "Only billing"
      ],
      "correct": 1,
      "explanation": "Two parts."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does ITOps need AIOps?",
      "options": [
        "Alerts are rare",
        "AI is cheap",
        "Systems produce more signals than teams can read",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Scale."
    },
    {
      "section": "Event Management",
      "question": "What does Event Management do?",
      "options": [
        "Deletes all alerts",
        "Creates dashboards",
        "Installs Agents",
        "Deduplicates repeats and correlates related alerts into one case"
      ],
      "correct": 3,
      "explanation": "Noise reduction."
    },
    {
      "section": "Event Management",
      "question": "Deduplication vs correlation?",
      "options": [
        "Same thing",
        "Correlation merges identical",
        "Deduplication merges identical alerts; correlation groups different but related alerts",
        "Dedup groups different"
      ],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Event Management",
      "question": "One bad deploy fires 40 alerts. What does Event Management do?",
      "options": [
        "Groups them into a single case",
        "Sends 40 pages",
        "Deletes them",
        "Ignores them"
      ],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "section": "Event Management",
      "question": "Where can events come from?",
      "options": [
        "Datadog and third-party tools",
        "Only Datadog",
        "Only email",
        "Only Slack"
      ],
      "correct": 0,
      "explanation": "Multiple sources."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What is Workflow Automation?",
      "options": [
        "A log parser",
        "A visual builder with triggers and actions",
        "A database",
        "A dashboard widget"
      ],
      "correct": 1,
      "explanation": "Automation."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which triggers start workflows?",
      "options": [
        "Only email",
        "A monitor firing, a schedule or a manual button",
        "Only DNS",
        "Only billing"
      ],
      "correct": 1,
      "explanation": "Triggers."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which actions can workflows run?",
      "options": [
        "AWS, Kubernetes, GitHub, Slack, Teams, HTTP and AI",
        "Only Slack",
        "Only email",
        "None"
      ],
      "correct": 0,
      "explanation": "Integrations."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Where are workflow credentials stored?",
      "options": [
        "In plain text steps",
        "In dashboards",
        "Connections",
        "In logs"
      ],
      "correct": 2,
      "explanation": "Safe storage."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which fixes should be automated first?",
      "options": [
        "Deleting databases",
        "Dropping tables",
        "Safe, reversible fixes like restart or scale up",
        "Rotating all keys"
      ],
      "correct": 2,
      "explanation": "Low risk."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Why automate reversible fixes first?",
      "options": [
        "They're more fun",
        "Required by Datadog",
        "They're slower",
        "A mistake is easy to undo"
      ],
      "correct": 3,
      "explanation": "Quiz answer."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What should destructive actions require?",
      "options": [
        "A human approval step",
        "Nothing",
        "Faster execution",
        "Two monitors"
      ],
      "correct": 0,
      "explanation": "Guardrail."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What should a workflow do after acting?",
      "options": [
        "Stay silent",
        "Delete logs",
        "Notify humans and log what it did",
        "Disable monitors"
      ],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What must never be sent to an external AI model?",
      "options": [
        "Alert titles",
        "Error counts",
        "Endpoint names",
        "Secrets, credentials and customer personal data"
      ],
      "correct": 3,
      "explanation": "Data safety."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "How do you call a workflow from a monitor?",
      "options": [
        "Add @workflow-<name> to the monitor message",
        "Email the workflow",
        "Restart Datadog",
        "Use a tag only"
      ],
      "correct": 0,
      "explanation": "Trigger handle."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "How do you route a monitor to Teams?",
      "options": [
        "@email-teams",
        "#teams",
        "@teams-<channel> in the message",
        "Not possible"
      ],
      "correct": 2,
      "explanation": "Routing."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "How do you route a monitor to Slack?",
      "options": [
        "@slack-<channel>",
        "#slack",
        "@channel only",
        "Not possible"
      ],
      "correct": 0,
      "explanation": "Routing."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which IAM permission does the EC2 reboot workflow need?",
      "options": [
        "ec2:RebootInstances on lab-tagged instances only",
        "AdministratorAccess",
        "s3:*",
        "iam:*"
      ],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Steps of the auto-restart workflow?",
      "options": [
        "Delete the host",
        "Email the CEO",
        "Nothing",
        "Get the host, reboot the instance, wait 3 minutes, post the result"
      ],
      "correct": 3,
      "explanation": "Workflow steps."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which monitor triggers the reboot workflow in the lab?",
      "options": [
        "A billing monitor",
        "A DNS monitor",
        "None",
        "The heap monitor (via the leak)"
      ],
      "correct": 3,
      "explanation": "Trigger."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What does the AI alert analysis step send?",
      "options": [
        "Customer passwords",
        "Full database",
        "Alert title, recent error logs and the top failing endpoint",
        "API keys"
      ],
      "correct": 2,
      "explanation": "Safe inputs."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What does the AI step post back?",
      "options": [
        "Likely cause and suggested next step",
        "A new API key",
        "A dashboard",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Summary."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What does the GitHub workflow do when the regression monitor fires?",
      "options": [
        "Merges the PR",
        "Deletes the repo",
        "Opens an issue with the comparison profile link or comments on the PR",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "PR management."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What triggers the Kubernetes self-heal workflow?",
      "options": [
        "CPU 1%",
        "A new commit",
        "CrashLoopBackOff or more than 3 restarts in 10 minutes",
        "Billing"
      ],
      "correct": 2,
      "explanation": "Pod health."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which command does the self-heal GitHub Action run?",
      "options": [
        "kubectl rollout restart deployment/<name>",
        "kubectl delete namespace",
        "helm uninstall",
        "rm -rf /"
      ],
      "correct": 0,
      "explanation": "Safe restart."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "How is the GitHub Action triggered?",
      "options": [
        "On every push",
        "workflow_dispatch",
        "Manually by email",
        "Cron yearly"
      ],
      "correct": 1,
      "explanation": "API trigger."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What must be added before self-heal runs in production?",
      "options": [
        "More replicas",
        "Nothing",
        "An approval step",
        "A dashboard"
      ],
      "correct": 2,
      "explanation": "Guardrail."
    },
    {
      "section": "Event Management",
      "question": "Why group related alerts into cases?",
      "options": [
        "Responders see one problem instead of dozens of pages",
        "To hide problems",
        "To bill more",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Clarity."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Why log every automated action?",
      "options": [
        "Auditing and understanding what happened",
        "To fill disk",
        "Required by HTTP",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Accountability."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Restarting a service is considered?",
      "options": [
        "Safe and reversible",
        "Destructive",
        "Illegal",
        "Unrecoverable"
      ],
      "correct": 0,
      "explanation": "Low risk."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Dropping a production table via automation should?",
      "options": [
        "Run automatically",
        "Run on every alert",
        "Run weekly",
        "Never run without strict human approval (ideally never be automated)"
      ],
      "correct": 3,
      "explanation": "High risk."
    },
    {
      "section": "Why should you know this?",
      "question": "Keeping humans for what decisions?",
      "options": [
        "Every restart",
        "The ones only they can make",
        "Reading every log",
        "None"
      ],
      "correct": 1,
      "explanation": "Human judgment."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which AI options can the alert analysis use?",
      "options": [
        "Only email",
        "Only SMS",
        "None",
        "Datadog's built-in AI action or an HTTP call to an LLM API"
      ],
      "correct": 3,
      "explanation": "AI step."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which workflow trigger runs on a timetable?",
      "options": [
        "Monitor",
        "Schedule",
        "Manual",
        "Webhook only"
      ],
      "correct": 1,
      "explanation": "Scheduled."
    },
    {
      "section": "Event Management",
      "question": "Third-party alerts in Event Management come from?",
      "options": [
        "Only Datadog",
        "Other monitoring and alerting tools",
        "Only email",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Integrations."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What scope should automation credentials have?",
      "options": [
        "Full admin",
        "Only what the workflow needs",
        "Root everywhere",
        "None"
      ],
      "correct": 1,
      "explanation": "Least privilege."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Why tag-limit the reboot permission to lab instances?",
      "options": [
        "So the workflow can't reboot unrelated servers",
        "Faster reboots",
        "Required by AWS",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Blast radius."
    },
    {
      "section": "Event Management",
      "question": "A storm of identical alerts from one host is reduced by?",
      "options": [
        "Correlation only",
        "Deduplication",
        "More monitors",
        "Deleting the host"
      ],
      "correct": 1,
      "explanation": "Identical alerts."
    },
    {
      "section": "Event Management",
      "question": "Alerts from DB, API and frontend about one outage are grouped by?",
      "options": [
        "Correlation",
        "Deduplication",
        "Tags only",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Related alerts."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What's a manual trigger useful for?",
      "options": [
        "Automatic fixes only",
        "Billing",
        "A button for on-call to run a vetted fix",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Human-initiated."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What should the reboot workflow post at the end?",
      "options": [
        "Nothing",
        "The result to Slack or Teams",
        "A password",
        "A bill"
      ],
      "correct": 1,
      "explanation": "Notify."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "AI suggestions in alerts should be treated as?",
      "options": [
        "Final answers",
        "Commands to run blindly",
        "Hints to verify, not facts",
        "Useless"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "section": "Event Management",
      "question": "What is a 'case' in Event Management?",
      "options": [
        "A test case",
        "A billing case",
        "A log file",
        "A grouped set of related alerts and events"
      ],
      "correct": 3,
      "explanation": "Grouping."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Kubernetes actions in workflows could do what safely?",
      "options": [
        "Restart or scale a deployment",
        "Delete the cluster",
        "Wipe volumes",
        "Remove namespaces blindly"
      ],
      "correct": 0,
      "explanation": "Reversible."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Why open a GitHub issue automatically on regression?",
      "options": [
        "To spam",
        "So the right team sees evidence immediately",
        "To close PRs",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Fast feedback."
    },
    {
      "section": "Why should you know this?",
      "question": "What two outcomes does AIOps aim for?",
      "options": [
        "More alerts and more meetings",
        "Higher cost",
        "No change",
        "Less noise and faster safe remediation"
      ],
      "correct": 3,
      "explanation": "Goals."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which channel types can workflows notify?",
      "options": [
        "Fax",
        "Slack and Microsoft Teams",
        "Pager only",
        "None"
      ],
      "correct": 1,
      "explanation": "Messaging."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Why wait 3 minutes after a reboot in the lab workflow?",
      "options": [
        "To bill more",
        "Required by Slack",
        "To give the instance time to come back before reporting",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Verify recovery."
    },
    {
      "section": "Event Management",
      "question": "Deduplication reduces what?",
      "options": [
        "Unique incidents",
        "Logs",
        "Traces",
        "Repeated identical notifications"
      ],
      "correct": 3,
      "explanation": "Repeats."
    }
  ]
};
