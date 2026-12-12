import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "event-management-and-aiops-automation",
  "idPrefix": "dd.aiops",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which part of the course's AIOps approach deals with this situation?","options":["Correlating the related alerts into a single case","A workflow that reboots each alerting instance","An AI step that writes a summary for each alert","A schedule trigger that retries the deploy hourly"],"correct":0,"explanation":"Cutting alert noise by correlating related events is one half of AIOps here: Event Management turns the 40 alerts from one bad deploy into a single case.","code":"14:02        deploy checkout v5.1\n14:03-14:09  40 monitor alerts fire:\n             checkout errors, cart latency, payments 5xx,\n             frontend JS errors, ...\non-call:     40 separate pages in 7 minutes"},
    {"section":"Why should you know this?","question":"Which statement about AIOps in this course is false?","options":["It cuts alert noise by correlating related events","It lets workflows fix common problems automatically","It aims to remove humans from every decision","It exists because systems emit more signals than teams can read"],"correct":2,"explanation":"Correlation and automation keep humans for the decisions only they can make; they don't replace them."},
    {"section":"Why should you know this?","question":"In the memory-leak use case, what does the workflow do once the monitor fires?","options":["Opens a GitHub issue and waits for a developer","Reboots the instance and posts the result to Slack","Scales the service down to save memory","Deletes the instance and launches a new one"],"correct":1,"explanation":"Use case 2: a memory leak triggers a monitor, and a workflow reboots the instance and posts the result to Slack."},
    {"section":"Why should you know this?","question":"Which AIOps use case does this alert-channel post come from?","options":["Event Management deduplicating repeats of the same alert","A workflow rebooting the instance after a memory leak","Event Management correlating 40 alerts into one case","An AI step summarizing the alert into a likely cause and next step"],"correct":3,"explanation":"Use case 3: an AI step turns the alert, recent errors and the failing endpoint into a likely cause and next step.","code":"AI analysis for alert \"checkout 5xx > 5%\"\ninputs: alert title, last 15 min of error logs, top failing endpoint\nlikely cause: NullPointerException in CartService since v5.1\nnext step: roll back checkout to v5.0\nposted to: #checkout-alerts"},
    {"section":"Event Management","question":"After deduplication only (no correlation), how many alerts are left?","options":["1","6","3","2"],"correct":2,"explanation":"Deduplication merges identical alerts, so the four High CPU repeats become one; the 5xx and latency alerts are different and stay. That leaves 3.","code":"10:01  [monitor]    High CPU on web-1\n10:02  [monitor]    High CPU on web-1\n10:03  [monitor]    High CPU on web-1\n10:03  [PagerDuty]  checkout API 5xx\n10:04  [monitor]    High CPU on web-1\n10:05  [monitor]    checkout p99 latency high"},
    {"section":"Event Management","question":"How should correlation group these alerts?","options":["The three orders alerts in one case, the backup on its own","All four in one case, as they arrived together","The two Datadog orders alerts only; third-party is separate","Each alert in its own case, as their titles differ"],"correct":0,"explanation":"Correlation groups different but related alerts, from Datadog and third-party tools alike. The billing backup is unrelated to the orders outage.","code":"alert                                     source\norders DB connections exhausted           Datadog monitor\norders API 5xx rate high                  Datadog monitor\norders frontend JS errors up              third-party tool\nbilling-db backup finished late           Datadog monitor"},
    {"section":"Event Management","question":"Which mechanism handles A, and which handles B?","options":["A correlation, B deduplication","Both are handled by deduplication","Both are handled by correlation","A deduplication, B correlation"],"correct":3,"explanation":"Deduplication merges identical alerts (A). Correlation groups different but related alerts (B) into one case.","code":"A: the payments 5xx monitor fires 12 times in 10 minutes,\n   same monitor, same host, same message\n   (12 identical notifications)\nB: payments 5xx, payments DB lock waits and checkout latency\n   all alert within two minutes of one deploy"},
    {"section":"Event Management","question":"Which statement about deduplication and correlation is false?","options":["Event Management accepts alerts from third-party tools","Correlation merges identical alerts into one count","Deduplication merges identical, repeated alerts","Related alerts can end up in a single case"],"correct":1,"explanation":"Merging identical alerts is deduplication. Correlation groups alerts that are different but related."},
    {"section":"Event Management","question":"What does this Event Management case show?","options":["Repeats merged and 6 related monitors grouped together","23 separate problems, each needing its own responder","Six identical alerts that were not deduplicated","An error, since PagerDuty alerts cannot join a case"],"correct":0,"explanation":"Deduplication folds repeats, and correlation groups the related monitors from Datadog and a third-party tool into a single case.","code":"Case #311  \"checkout degraded\"     status: open\n  alerts:   23, from 6 distinct monitors\n  sources:  Datadog monitors, PagerDuty\n  first alert 14:03     last alert 14:11\n  pages sent to on-call:  1"},
    {"section":"Event Management","question":"With deduplication on but correlation off, what does on-call see from this deploy?","options":["40 alerts, one per firing","1 case holding everything","4 alerts, one per monitor","30 alerts, minus the repeats of one"],"correct":2,"explanation":"Deduplication merges each monitor's identical repeats, leaving 4 different alerts. Grouping those into one case would take correlation.","code":"bad deploy at 14:02 fires:\n  checkout errors monitor    x10 (same alert repeating)\n  cart latency monitor        x8 (same alert repeating)\n  payments 5xx monitor       x12 (same alert repeating)\n  frontend errors monitor    x10 (same alert repeating)"},
    {"section":"Event Management","question":"With both deduplication and correlation on, what does on-call see from the same deploy?","options":["4 cases, one per monitor","1 case holding all four alerts","40 alerts in one long list","2 cases, errors and latency"],"correct":1,"explanation":"Deduplication leaves 4 alerts, and correlation groups those related alerts into one case, as in the 40-alerts use case.","code":"bad deploy at 14:02 fires:\n  checkout errors monitor    x10 (same alert repeating)\n  cart latency monitor        x8 (same alert repeating)\n  payments 5xx monitor       x12 (same alert repeating)\n  frontend errors monitor    x10 (same alert repeating)"},
    {"section":"Event Management","question":"Which alerts does deduplication merge?","options":["A and B only","A, B, D and E","All five","A, B and E"],"correct":3,"explanation":"Only identical alerts are deduplicated: A, B and E. D is a different environment and C a different alert, which correlation might group but not merge.","code":"A  [monitor]  checkout error rate > 5%   env:prod      10:01\nB  [monitor]  checkout error rate > 5%   env:prod      10:02\nC  [monitor]  checkout p99 latency > 2s  env:prod      10:02\nD  [monitor]  checkout error rate > 5%   env:staging   10:03\nE  [monitor]  checkout error rate > 5%   env:prod      10:04"},
    {"section":"Event Management","question":"On-call still gets 12 pages for the same failing disk check on one host. What cuts this down?","options":["Correlation of related alerts","A schedule trigger on the monitor","Deduplication of identical alerts","An AI action on every page"],"correct":2,"explanation":"Twelve copies of the same alert are identical repeats, which deduplication merges."},
    {"section":"Workflow Automation and guardrails","question":"Which guardrails does this workflow break?","options":["No approval for a destructive step, and no one is told","None, because a monitor trigger makes it safe","Only the trigger, which should be a schedule","Only the missing wait step after the drop"],"correct":0,"explanation":"Dropping a table is destructive, so it needs a human approval step, and every automated action should notify humans and log what it did.","code":"Workflow: clean-disk\nOwner: data-platform team\nTrigger: monitor \"orders-db disk > 90%\" fires\nStep 1: drop table audit_log_archive   (production database)\nStep 2: end"},
    {"section":"Workflow Automation and guardrails","question":"What should replace the keys pasted into this step?","options":["A comment in the step explaining the keys","The monitor message that triggers the flow","A dashboard widget that holds the keys","A connection that stores the credentials"],"correct":3,"explanation":"Connections store credentials safely, so keys never sit in plain text in a workflow step.","code":"Workflow: rotate-logs\nStep: HTTP request to the logging API\n  headers (pasted in):\n    X-Access-Key: AKIA4EXAMPLE7Q\n    X-Secret-Key: wJalrXUtnFEMI/K7MDENG"},
    {"section":"Workflow Automation and guardrails","question":"Which proposed automations may run without a human approval step?","options":["1, 2 and 3","1 and 2","Only 1","All four"],"correct":1,"explanation":"Restart and scale-up are safe and reversible. Deleting volumes and dropping tables are destructive and need human approval.","code":"Proposed automations for the orders service:\n1. restart the checkout pods\n2. scale the web tier from 3 to 5 instances\n3. delete old EBS volumes tagged temp\n4. drop the sessions table to free space"},
    {"section":"Workflow Automation and guardrails","question":"Which trigger fits each need?","options":["A schedule, B manual, C monitor","A monitor, B schedule, C manual","A manual, B monitor, C schedule","A schedule, B monitor, C manual"],"correct":0,"explanation":"Triggers are a monitor firing, a schedule or a manual button: nightly is a schedule, a button is manual and an alert is a monitor.","code":"Needs from the platform team (one trigger each):\n\nA  run a disk cleanup report every night at 02:00\nB  allow on-call to run a vetted fix from a button\nC  restart a service when its error monitor alerts"},
    {"section":"Workflow Automation and guardrails","question":"Which guardrail is this workflow missing?","options":["An approval step before the restart","A schedule trigger instead of a monitor","Notifying humans and logging what it did","An AI step before the restart"],"correct":2,"explanation":"A restart is safe and reversible, so it can run automatically, but after every automated action the workflow should notify humans and log it.","code":"Workflow: restart-api\nTrigger: monitor \"api memory > 90%\"\nStep 1: get host from the alert\nStep 2: restart the api service on that host\nStep 3: end"},
    {"section":"Workflow Automation and guardrails","question":"Which statement about workflow guardrails is false?","options":["Restart and scale-up are good first automations","A tested destructive fix can skip human approval","Workflows should notify humans after acting","Secrets must never go to an external AI model"],"correct":1,"explanation":"The guardrails keep a human approval step for anything destructive, tested or not."},
    {"section":"Workflow Automation and guardrails","question":"Why does the lesson say to automate restarts and scale-ups first?","options":["They are the only actions workflows can run","They are the fixes that need a connection","They need no notification afterwards","A mistake with them is easy to undo"],"correct":3,"explanation":"Safe, reversible fixes come first because if the automation gets it wrong, the change is easy to undo."},
    {"section":"Workflow Automation and guardrails","question":"Which fields may this workflow send to an external AI model?","options":["1, 2 and 3","Only 1","1 and 2","All four, if the AI model is trusted"],"correct":2,"explanation":"Never send secrets, credentials or customer personal data to an external AI model, so the address and the secret key stay out.","code":"Fields available to the AI step:\n  1  alert title\n  2  error log lines (stack traces only)\n  3  customer name and home address from the order\n  4  the AWS connection's secret key"},
    {"section":"Workflow Automation and guardrails","question":"Which guardrails does this run log show being followed?","options":["A reversible fix ran, and humans were told","A destructive fix ran with human approval","Credentials were sent to an AI model safely","No guardrails apply to monitor-triggered runs"],"correct":0,"explanation":"A reboot is a safe, reversible fix, and the run notified the channel and logged what it did.","code":"run 2026-11-03 02:14   workflow restart-api\n  trigger:  monitor api-memory\n  step reboot-instance   i-0ab12   ok\n  step notify            posted result to #ops-alerts\n  run log kept in Workflow Automation history"},
    {"section":"Workflow Automation and guardrails","question":"What do the guardrails say to add to this workflow?","options":["A second Slack post before step 1","A monitor trigger in place of the schedule","Nothing, as it already notifies humans","A human approval step before terminating"],"correct":3,"explanation":"Terminating instances is destructive, and destructive actions keep a human approval step. The notification alone isn't enough.","code":"Owner: platform team\nTrigger: schedule, every night at 23:00\nStep 1: list EC2 instances tagged env:dev\nStep 2: terminate them\nStep 3: post \"terminated N instances\" to Slack"},
    {"section":"Workflow Automation and guardrails","question":"What are connections for in Workflow Automation?","options":["Linking two workflows to run one after another","Storing the credentials that actions use safely","Joining related alerts into one case","Sending monitor alerts to Slack channels"],"correct":1,"explanation":"Connections store credentials safely for actions such as AWS, GitHub or HTTP calls."},
    {"section":"Hands-on labs: routing plus four automations","question":"What happens when this monitor alerts?","options":["It posts to Teams channel checkout-oncall and runs restart-checkout","It posts to Teams; workflows can't be started this way","It runs restart-checkout only; Teams needs @slack-","It emails checkout-oncall and logs restart-checkout"],"correct":0,"explanation":"@teams-<channel> routes the alert to that Teams channel, and @workflow-<name> in the message starts the workflow.","code":"Monitor: checkout error rate > 5%\nMessage text:\n  Checkout errors are above 5%.\n  cc @teams-checkout-oncall\n  cc @workflow-restart-checkout"},
    {"section":"Hands-on labs: routing plus four automations","question":"Why is nobody notified and no workflow started by this monitor?","options":["Monitors can't notify Slack and start workflows together","The channel must be written as #ops-alerts","It needs @slack-ops-alerts and @workflow-restart-api","Slack routing needs a connection inside the message"],"correct":2,"explanation":"Routing and workflows are triggered by mentions in the message: @slack-<channel> and @workflow-<name>.","code":"Monitor: api error rate > 2%\nMessage text:\n  API errors are high.\n  Notify: slack-ops-alerts\n  Run: restart-api"},
    {"section":"Hands-on labs: routing plus four automations","question":"Compared with the lab's EC2 reboot connection, what is wrong with this policy?","options":["It should allow ec2:TerminateInstances as well","It isn't limited to the lab-tagged instances","Effect should be Deny for a reboot workflow","It needs AdministratorAccess to reboot hosts"],"correct":1,"explanation":"The lab's IAM role allows ec2:RebootInstances on lab-tagged instances only, so the workflow can't reboot unrelated servers.","code":"{\n  \"Effect\": \"Allow\",\n  \"Action\": \"ec2:RebootInstances\",\n  \"Resource\": \"*\"\n}"},
    {"section":"Hands-on labs: routing plus four automations","question":"These steps are out of order. Which order does the lab use?","options":["Wait 3 min, get host, reboot, then post","Get host, wait 3 min, reboot, then post","Get host, post, reboot, then wait 3 min","Get host, reboot, wait 3 min, then post"],"correct":3,"explanation":"The lab's workflow gets the host, reboots the instance, waits 3 minutes and then posts the result. Rebooting before knowing the host can't work.","code":"Trigger: monitor \"heap usage > 85%\"\n1. reboot the instance\n2. get the host from the alert\n3. post the result to Slack\n4. wait 3 minutes"},
    {"section":"Hands-on labs: routing plus four automations","question":"Which lab step was skipped in this run?","options":["Getting the host from the monitor alert","Adding a human approval before the reboot","Waiting 3 minutes before posting the result","Rebooting the instance that the alert named"],"correct":2,"explanation":"The lab waits 3 minutes after the reboot so the instance is back before the result is posted; posting 3 seconds later reports a host still restarting.","code":"10:00:02  trigger: heap monitor alert on lab-api-1\n10:00:04  get host -> i-0a1b2c3d\n10:00:06  reboot instance i-0a1b2c3d   ok\n10:00:09  post to #lab-alerts: \"health check failed, host down\"\n10:00:10  workflow finished"},
    {"section":"Hands-on labs: routing plus four automations","question":"Which field must be removed before this goes to the AI action?","options":["db_password","top_endpoint","recent_errors","alert"],"correct":0,"explanation":"The lab sends the alert title, recent error logs and the top failing endpoint. Secrets and credentials must never go to an external AI model.","code":"{\n  \"alert\": \"checkout 5xx > 5%\",\n  \"recent_errors\": [\"NullPointerException in CartService\"],\n  \"top_endpoint\": \"POST /checkout\",\n  \"db_password\": \"s3cret!\"\n}"},
    {"section":"Hands-on labs: routing plus four automations","question":"Where does the lab's AI alert analysis step post its result?","options":["Into a new GitHub issue for the team","Into a dashboard widget for the service","Into the monitor's own query definition","Into the alert channel, as cause and next step"],"correct":3,"explanation":"Lab 3 posts the likely cause and next step into the alert channel."},
    {"section":"Hands-on labs: routing plus four automations","question":"In lab 4, what is step 2 of this workflow?","options":["Merge a revert of that PR automatically","Comment on that PR with the comparison profile link","Close the PR and delete its branch","Restart every checkout pod in production"],"correct":1,"explanation":"When the release-regression monitor fires, the lab opens an issue with the comparison profile link or comments on the PR that introduced the version.","code":"Connection: GitHub\nRepository: shop/checkout\nTrigger: monitor \"release regression: checkout p95 +40% after v2.8\"\nStep 1: find the PR that introduced v2.8\nStep 2: ?"},
    {"section":"Hands-on labs: routing plus four automations","question":"Which pods match the lab's self-heal monitor?","options":["cart-fghij and orders-klmno","cart-fghij and payments-pqrst","Only orders-klmno","cart-fghij, orders-klmno and payments-pqrst"],"correct":0,"explanation":"The rule is CrashLoopBackOff or more than 3 restarts in 10 minutes. payments has exactly 3, which is not more than 3.","code":"pod                     status             restarts (last 10 min)\ncart-7d9f-abcde         Running            1\ncart-7d9f-fghij         Running            4\norders-5c2a-klmno       CrashLoopBackOff   2\npayments-6b1e-pqrst     Running            3"},
    {"section":"Hands-on labs: routing plus four automations","question":"Which lab 5 requirements does this workflow not cover yet?","options":["A cron schedule so it runs every night","A push trigger so it runs on each commit","Posting the result, and approval before production","Deleting the namespace before the restart"],"correct":2,"explanation":"Lab 5 runs kubectl rollout restart through workflow_dispatch, then posts the result, with an approval step before it runs in production.","code":"name: self-heal\non: workflow_dispatch\njobs:\n  restart:\n    runs-on: ubuntu-latest\n    steps:\n      - run: kubectl rollout restart deployment/cart"},
    {"section":"Hands-on labs: routing plus four automations","question":"Why won't the Datadog workflow be able to start this GitHub Action as the lab intends?","options":["kubectl can't run inside GitHub Actions","It runs on push, not on workflow_dispatch","rollout restart needs a namespace argument","It needs a second job to wait 3 minutes"],"correct":1,"explanation":"The lab triggers the action with workflow_dispatch. On push, it would run on every commit and couldn't be triggered by the workflow.","code":"name: self-heal\non: push\njobs:\n  restart:\n    runs-on: ubuntu-latest\n    steps:\n      - run: kubectl rollout restart deployment/cart"},
    {"section":"Hands-on labs: routing plus four automations","question":"What is wrong with this self-heal step?","options":["It should run kubectl drain on the node instead","It needs on: push to start from Datadog","Nothing, as deleting forces the pods to restart","It deletes the deployment instead of a rollout restart"],"correct":3,"explanation":"The lab runs kubectl rollout restart deployment/<name>, a reversible fix. Deleting the deployment is destructive and removes the service.","code":"name: self-heal\non: workflow_dispatch\njobs:\n  restart:\n    runs-on: ubuntu-latest\n    steps:\n      - run: kubectl delete deployment cart"},
    {"section":"Hands-on labs: routing plus four automations","question":"What do you set up first for lab 1's alert routing?","options":["A GitHub connection with repository access","An AWS connection with an IAM role","The Microsoft Teams or Slack integration","An AI action with an LLM API key"],"correct":2,"explanation":"Lab 1 installs the Microsoft Teams (or Slack) integration, then routes the error monitor with @teams-<channel> or @slack-<channel>."},
    {"section":"Hands-on labs: routing plus four automations","question":"The leak triggered this monitor and Slack got the message, but nothing rebooted. Why?","options":["The message lacks @workflow-reboot-lab","The workflow needs a schedule trigger as well","Slack and workflows can't share one monitor","The heap monitor needs a 3-minute wait first"],"correct":0,"explanation":"In lab 2 you add @workflow-<name> to the heap monitor's message; without it the monitor never starts the workflow.","code":"Monitor: lab-api heap usage > 85%\nMessage text:\n  Heap is high on the lab API host.\n  cc @slack-lab-alerts\nWorkflow \"reboot-lab\" exists, trigger: monitor"},
    {"section":"Hands-on labs: routing plus four automations","question":"What would the lab do differently with this connection?","options":["Nothing, admin access means the reboot always works","Paste the admin keys into the step instead","Add iam:* so the workflow can fix its own role","Use a role with ec2:RebootInstances on lab-tagged instances"],"correct":3,"explanation":"The lab's AWS connection is an IAM role with ec2:RebootInstances on lab-tagged instances only, so the workflow can do nothing else.","code":"Connection: aws-prod-admin\n  role policy: AdministratorAccess\n  used by: workflow reboot-lab\nWorkflow step: reboot the EC2 instance from the alert\nInstances reachable: every instance in the account"},
    {"section":"Hands-on labs: routing plus four automations","question":"Only the Microsoft Teams integration is installed. Why doesn't this alert reach the channel?","options":["Teams alerts need @email- in front","It needs @teams-checkout-alerts for Teams","The message must include a workflow too","Teams only works with schedule triggers"],"correct":1,"explanation":"With the Teams integration, the route is @teams-<channel>; @slack-<channel> needs the Slack integration.","code":"Integrations installed: Microsoft Teams\nMonitor: checkout error rate > 5%\nMessage text:\n  Error rate on checkout is above 5%.\n  cc @slack-checkout-alerts"},
  ] as SeedQuestion[]).map(retireAt([10,12,13,18,27,28,30,31,33,35,39,40,43,45,48])),
};
