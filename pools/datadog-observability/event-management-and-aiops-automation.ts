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
      "options": ["Replacing on-call engineers with automated AI agents", "Cutting alert noise by correlation and automating fixes", "Only an AI chat assistant that answers questions", "Only cost and billing analysis for operations teams"],
      "correct": 1,
      "explanation": "Two parts."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does ITOps need AIOps?",
      "options": ["Alerts are rare, so teams lose practice handling them", "AI is cheap enough to replace most monitoring tools", "Systems produce more signals than teams can read", "There's no real reason; it's mainly a trend"],
      "correct": 2,
      "explanation": "Scale."
    },
    {
      "section": "Event Management",
      "question": "What does Event Management do?",
      "options": ["Deletes all alerts older than a day so lists stay short", "Creates dashboards automatically for each new alert", "Installs Agents on hosts that send alerts without one", "Deduplicates repeats and correlates related alerts into one case"],
      "correct": 3,
      "explanation": "Noise reduction."
    },
    {
      "section": "Event Management",
      "question": "Deduplication vs correlation?",
      "options": ["They're the same thing with two different names", "Correlation merges identical alerts into one count", "Dedup merges identical alerts; correlation groups related ones", "Deduplication groups different but related alerts"],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Event Management",
      "question": "One bad deploy fires 40 alerts. What does Event Management do?",
      "options": ["Groups them into a single case", "Sends all 40 pages so nothing is missed", "Deletes them once the deploy is rolled back", "Ignores them until a human acknowledges one"],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "section": "Event Management",
      "question": "Where can events come from?",
      "options": ["Datadog and third-party tools", "Only Datadog's own monitors and checks", "Only email alerts forwarded to Datadog", "Only Slack messages posted by bots"],
      "correct": 0,
      "explanation": "Multiple sources."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What is Workflow Automation?",
      "options": ["A log parser that turns lines into attributes", "A visual builder with triggers and actions", "A database for storing automation history", "A dashboard widget that shows run status"],
      "correct": 1,
      "explanation": "Automation."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which triggers start workflows?",
      "options": ["Only an email arriving in a shared inbox", "A monitor firing, a schedule or a manual button", "Only DNS changes to monitored domains", "Only billing thresholds being crossed"],
      "correct": 1,
      "explanation": "Triggers."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which actions can workflows run?",
      "options": ["AWS, Kubernetes, GitHub, Slack, Teams, HTTP and AI", "Only Slack messages to a single channel", "Only email notifications to on-call", "None — workflows can only log events"],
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
      "options": ["Deleting databases that use too much disk", "Dropping tables that grow unexpectedly", "Safe, reversible fixes like restart or scale up", "Rotating every key in every account"],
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
      "options": ["Stay silent so it doesn't add to the noise", "Delete the logs that triggered it", "Notify humans and log what it did", "Disable the monitor that triggered it"],
      "correct": 2,
      "explanation": "Quiz answer."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What must never be sent to an external AI model?",
      "options": ["Alert titles from the triggering monitor", "Error counts from the last hour", "Endpoint names involved in the alert", "Secrets, credentials and customer personal data"],
      "correct": 3,
      "explanation": "Data safety."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "How do you call a workflow from a monitor?",
      "options": ["Add @workflow-<name> to the monitor message", "Email the workflow's owner on alert", "Restart Datadog's monitor service", "Use a matching tag on the monitor only"],
      "correct": 0,
      "explanation": "Trigger handle."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "How do you route a monitor to Teams?",
      "options": ["@email-teams with the channel's address", "#teams-<channel> as a hashtag", "@teams-<channel> in the message", "It's not possible to route to Teams"],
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
      "options": ["ec2:RebootInstances on lab-tagged instances", "AdministratorAccess on the whole account", "s3:* on every bucket in the account", "iam:* so it can manage its own role"],
      "correct": 0,
      "explanation": "Least privilege."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Steps of the auto-restart workflow?",
      "options": ["Delete the host and launch a brand new one", "Email the CEO with the full error details", "Nothing — it only logs the alert and stops", "Get host, reboot it, wait 3 minutes, post result"],
      "correct": 3,
      "explanation": "Workflow steps."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which monitor triggers the reboot workflow in the lab?",
      "options": ["A billing monitor on monthly spend", "A DNS monitor on the shop domain", "None — it's started by hand only", "The heap monitor (via the leak)"],
      "correct": 3,
      "explanation": "Trigger."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What does the AI alert analysis step send?",
      "options": ["Customer passwords taken from the users table", "A full dump of the production database", "Alert title, recent errors and top failing endpoint", "The API and application keys for the account"],
      "correct": 2,
      "explanation": "Safe inputs."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What does the AI step post back?",
      "options": ["Likely cause and suggested next step", "A newly generated API key for the account", "A new dashboard for the incident", "Nothing — the result stays in the workflow"],
      "correct": 0,
      "explanation": "Summary."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What does the GitHub workflow do when the regression monitor fires?",
      "options": ["Merges the PR so the fix ships out faster", "Deletes the repository to stop any deploys", "Opens an issue (profile link) or comments on the PR", "Nothing — it only logs the regression event"],
      "correct": 2,
      "explanation": "PR management."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What triggers the Kubernetes self-heal workflow?",
      "options": ["CPU usage dropping below 1% for an hour", "A new commit pushed to the main branch", "CrashLoopBackOff, or >3 restarts in 10 minutes", "The monthly bill crossing a set budget"],
      "correct": 2,
      "explanation": "Pod health."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which command does the self-heal GitHub Action run?",
      "options": ["kubectl rollout restart deploy/<name>", "kubectl delete namespace <name> --wait", "helm uninstall <release> --keep-history", "kubectl drain <node> --force --delete-local-data"],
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
      "options": ["Responders see one problem, not dozens of pages", "To hide the problems from management reviews", "To bill customers more for each grouped case", "There's no real reason to group them at all"],
      "correct": 0,
      "explanation": "Clarity."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Why log every automated action?",
      "options": ["Auditing and understanding what happened", "To fill disk space with history", "Because HTTP requires a log", "There's no real reason to log it"],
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
      "options": ["Run automatically like any other remediation", "Run on every alert, to be safe", "Run weekly as scheduled maintenance", "Never run without strict human approval"],
      "correct": 3,
      "explanation": "High risk."
    },
    {
      "section": "Why should you know this?",
      "question": "Keeping humans for what decisions?",
      "options": ["Every restart of every service", "The ones only they can make", "Reading every log line by hand", "None — automate everything"],
      "correct": 1,
      "explanation": "Human judgment."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Which AI options can the alert analysis use?",
      "options": ["Only email-based analysis from the on-call lead", "Only SMS replies from the person paged", "None — AI analysis isn't supported in workflows", "Datadog's built-in AI action or an HTTP call to an LLM API"],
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
      "options": ["Only Datadog's own built-in monitors", "Other monitoring and alerting tools", "Only email alerts forwarded into Datadog", "Nowhere — third-party alerts aren't supported"],
      "correct": 1,
      "explanation": "Integrations."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "What scope should automation credentials have?",
      "options": ["Full admin, so workflows never fail", "Only what the workflow needs", "Root access on every host", "None — workflows need no credentials"],
      "correct": 1,
      "explanation": "Least privilege."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "Why tag-limit the reboot permission to lab instances?",
      "options": ["So the workflow can't reboot unrelated servers", "It makes reboots faster on lab hosts", "AWS requires tags on every permission", "There's no real reason for the limit"],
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
      "options": ["Automatic fixes only, with no human involved", "Billing reports run on demand by finance", "A button for on-call to run a vetted fix", "Nothing — manual triggers are rarely used"],
      "correct": 2,
      "explanation": "Human-initiated."
    },
    {
      "section": "Hands-on labs: routing plus four automations",
      "question": "What should the reboot workflow post at the end?",
      "options": ["Nothing — silence means it worked", "The result to Slack or Teams", "A password for the rebooted host", "A bill for the reboot action"],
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
      "options": ["A test case written for each monitor", "A billing case opened with Datadog", "A log file attached to the alert", "A grouped set of related alerts and events"],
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
      "options": ["To spam the repository with extra issues", "So the right team sees evidence immediately", "To close any open PRs automatically", "There's no real reason to do it at all"],
      "correct": 1,
      "explanation": "Fast feedback."
    },
    {
      "section": "Why should you know this?",
      "question": "What two outcomes does AIOps aim for?",
      "options": ["More alerts and more meetings for teams", "Higher monitoring cost but better reports", "No change to noise, only nicer dashboards", "Less noise and faster safe remediation"],
      "correct": 3,
      "explanation": "Goals."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Which channel types can workflows notify?",
      "options": ["Fax, through an email gateway", "Slack and Microsoft Teams", "Pager only, through PagerDuty", "None — workflows only log results"],
      "correct": 1,
      "explanation": "Messaging."
    },
    {
      "section": "Workflow Automation and guardrails",
      "question": "Why wait 3 minutes after a reboot in the lab workflow?",
      "options": ["To bill more time for the workflow run", "Slack requires a delay between messages", "So the instance is back before it reports", "There's no real reason for the wait"],
      "correct": 2,
      "explanation": "Verify recovery."
    },
    {
      "section": "Event Management",
      "question": "Deduplication reduces what?",
      "options": ["The number of unique incidents", "The volume of logs collected", "The number of traces sampled", "Repeated identical notifications"],
      "correct": 3,
      "explanation": "Repeats."
    }
  ]
};
