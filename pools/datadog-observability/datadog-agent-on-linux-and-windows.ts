import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "datadog-agent-on-linux-and-windows",
  "idPrefix": "dd.agent",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What is the Datadog Agent?",
      "options": ["A dashboard that shows host metrics, logs and traces in the Datadog web app", "A cloud region where Datadog stores metrics, logs and traces for your account", "A database that holds the metrics, logs and traces collected from each host", "A program on each host that collects metrics, logs and traces and sends them over HTTPS"],
      "correct": 3,
      "explanation": "Collector."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which port does the trace agent listen on?",
      "options": [
        "8125",
        "443",
        "8126",
        "22"
      ],
      "correct": 2,
      "explanation": "APM."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which port does DogStatsD use?",
      "options": [
        "8126 TCP",
        "80",
        "8125 (UDP)",
        "3306"
      ],
      "correct": 2,
      "explanation": "Custom metrics."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which component collects metrics and runs checks?",
      "options": [
        "The trace agent",
        "The core collector",
        "DogStatsD only",
        "The log agent only"
      ],
      "correct": 1,
      "explanation": "Core."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which components make up Agent 7?",
      "options": ["Only a log shipper that tails files on disk", "Only the APM collector that receives traces", "Collector, trace, DogStatsD, process and log agents", "A browser extension that collects RUM data"],
      "correct": 2,
      "explanation": "Parts."
    },
    {
      "section": "Config files and checks",
      "question": "Main Agent config file on Linux?",
      "options": ["/etc/datadog-agent/datadog.yaml", "/var/log/datadog/datadog.yaml", "~/.datadog/datadog.json", "/opt/datadog/agent.ini"],
      "correct": 0,
      "explanation": "Main config."
    },
    {
      "section": "Config files and checks",
      "question": "Where do integration configs live on Linux?",
      "options": ["/etc/hosts, one line per integration", "/etc/datadog-agent/conf.d/<name>.d/conf.yaml", "/usr/bin/datadog/integrations.conf", "/tmp/datadog/<name>.yaml"],
      "correct": 1,
      "explanation": "Per-integration."
    },
    {
      "section": "Config files and checks",
      "question": "Where is Agent config on Windows?",
      "options": [
        "C:\\Windows\\System32",
        "C:\\Temp",
        "D:\\Agent",
        "C:\\ProgramData\\Datadog\\"
      ],
      "correct": 3,
      "explanation": "Windows path."
    },
    {
      "section": "Config files and checks",
      "question": "What is a check?",
      "options": ["A security scan that runs on each host", "A dashboard built for one integration", "A log line written by an integration", "An integration run periodically, e.g. postgres"],
      "correct": 3,
      "explanation": "Integration."
    },
    {
      "section": "Config files and checks",
      "question": "How often do checks run by default?",
      "options": [
        "Every hour",
        "Every 15 seconds",
        "Once a day",
        "Every millisecond"
      ],
      "correct": 1,
      "explanation": "Default interval."
    },
    {
      "section": "Config files and checks",
      "question": "How is the Agent installed in real companies?",
      "options": ["By hand, logging in to each server", "By emailing the installer to admins", "By the end users of each application", "Ansible, Chef, Puppet, Terraform or images"],
      "correct": 3,
      "explanation": "Automation."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Where do you get the one-line install command?",
      "options": ["APM > Services > Install", "Logs > Explorer > Add source", "Integrations > Agent > Ubuntu", "The AWS console's EC2 page"],
      "correct": 2,
      "explanation": "Install page."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Which command checks Agent health?",
      "options": [
        "sudo datadog-agent status",
        "datadog-agent delete",
        "systemctl kill datadog",
        "ls /etc"
      ],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Which sections of status do you read?",
      "options": ["Collector, Forwarder and APM", "Only the banner at the top", "Only the colour of each line", "None — status isn't useful"],
      "correct": 0,
      "explanation": "Health sections."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "How do you restart the Agent on Linux?",
      "options": ["sudo reboot -f on the host", "sudo datadog-agent format --all", "sudo systemctl restart datadog-agent", "sudo kill -9 1 to restart init"],
      "correct": 2,
      "explanation": "Restart."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "You changed datadog.yaml and nothing happened. What did you forget?",
      "options": [
        "Reinstalling Linux",
        "Restarting the Agent",
        "Buying a license",
        "Deleting logs"
      ],
      "correct": 1,
      "explanation": "Restart needed."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Which status code appears with a wrong API key?",
      "options": [
        "200",
        "301",
        "418",
        "403"
      ],
      "correct": 3,
      "explanation": "Forbidden."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Where is the Agent log on Linux?",
      "options": ["/etc/datadog-agent/agent.log", "/var/log/datadog/agent.log", "~/datadog/agent.txt", "/tmp/datadog/dd.log"],
      "correct": 1,
      "explanation": "Log file."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "What does datadog-agent configcheck show?",
      "options": ["Billing for the host's checks", "The loaded check configurations", "Network speed to Datadog", "Disk usage by each check"],
      "correct": 1,
      "explanation": "Config validation."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "What is a flare?",
      "options": ["A bundle of Agent logs and config for support", "A monitor that fires when the Agent stops", "An alert raised on Agent errors", "A dashboard of Agent health"],
      "correct": 0,
      "explanation": "Support bundle."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "After enabling process collection, where do you see processes?",
      "options": ["Logs > Pipelines", "Synthetics > Tests", "Infrastructure > Processes", "Notebooks > New"],
      "correct": 2,
      "explanation": "Process view."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Which Windows tool manages the Agent?",
      "options": [
        "Datadog Agent Manager GUI",
        "Task Scheduler only",
        "Paint",
        "Notepad"
      ],
      "correct": 0,
      "explanation": "Windows GUI."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "How is the Agent installed on Windows?",
      "options": ["apt install datadog-agent", "A Chrome extension on the server", "The Agent MSI with your API key", "Docker Desktop only"],
      "correct": 2,
      "explanation": "MSI installer."
    },
    {
      "section": "Agent configuration",
      "question": "Which setting enables log collection?",
      "options": [
        "logs: on",
        "logs_enabled: true",
        "enable_logs=1",
        "log_mode: all"
      ],
      "correct": 1,
      "explanation": "Log agent."
    },
    {
      "section": "Agent configuration",
      "question": "How do you add host tags?",
      "options": [
        "Renaming the host",
        "In the install URL only",
        "Via email",
        "A tags list in datadog.yaml"
      ],
      "correct": 3,
      "explanation": "Host tags.",
      "code": "tags:\n  - env:lab\n  - team:learning"
    },
    {
      "section": "Agent configuration",
      "question": "Which setting enables process collection?",
      "options": ["process_collection: all (in datadog.yaml)", "processes_enabled: true (in datadog.yaml)", "process_config.process_collection.enabled", "collect_processes: yes (in datadog.yaml)"],
      "correct": 2,
      "explanation": "Process agent."
    },
    {
      "section": "Agent configuration",
      "question": "Most common reason a config change does nothing?",
      "options": ["The wrong colour theme in the UI", "Too many tags on the host", "The Agent wasn't restarted", "Low disk space on the host"],
      "correct": 2,
      "explanation": "Restart."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Host not showing. First things to check?",
      "options": ["The CSS of the Datadog web app in the browser", "The JVM heap size of the application on the host", "API key and site in datadog.yaml, and port 443", "The DNS records for the application's own domain"],
      "correct": 2,
      "explanation": "Connectivity."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Integration not reporting. First check?",
      "options": ["The billing page for the account's integrations", "The host's colour on the Infrastructure Host Map", "The AWS tags attached to the EC2 instance", "The check section of agent status, and YAML"],
      "correct": 3,
      "explanation": "Check status."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "No logs. What to check?",
      "options": ["logs_enabled: true and dd-agent file access", "The APM port and the trace agent's settings", "Synthetic tests that target the same host", "The IAM role attached to the EC2 instance"],
      "correct": 0,
      "explanation": "Log access."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "No traces. What to check?",
      "options": ["APM enabled and the app sending to 8126", "Port 22 open for SSH access", "DNS records for the app's host", "Free disk space on the host"],
      "correct": 0,
      "explanation": "Trace path."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Which user must be able to read log files?",
      "options": [
        "root only",
        "dd-agent",
        "nobody",
        "www-data only"
      ],
      "correct": 1,
      "explanation": "Agent user."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Why might YAML indentation break an integration?",
      "options": ["YAML ignores spaces and tabs", "YAML structure depends on indentation", "Tabs are required for nesting", "It never breaks an integration"],
      "correct": 1,
      "explanation": "Whitespace matters."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which component sends custom metrics from apps?",
      "options": [
        "DogStatsD",
        "Process agent",
        "Trace agent",
        "Log agent"
      ],
      "correct": 0,
      "explanation": "StatsD protocol."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which component collects running process info?",
      "options": [
        "DogStatsD",
        "Trace agent",
        "Process agent",
        "Forwarder"
      ],
      "correct": 2,
      "explanation": "Processes."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Which environment variables does the install command set?",
      "options": [
        "AWS_KEY and PASSWORD",
        "DD_API_KEY and DD_SITE",
        "JAVA_HOME only",
        "PATH only"
      ],
      "correct": 1,
      "explanation": "Install config."
    },
    {
      "section": "Config files and checks",
      "question": "Where would the postgres check config go?",
      "options": ["/etc/postgresql/16/main/datadog.yaml", "/var/lib/postgresql/data/datadog.yaml", "/etc/datadog-agent/datadog.yaml (postgres:)", "/etc/datadog-agent/conf.d/postgres.d/conf.yaml"],
      "correct": 3,
      "explanation": "Check folder."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Agent status shows Forwarder errors. Likely issue?",
      "options": ["Network or API key problems sending data", "A bug in the application code", "Too many dashboards for the host", "A CSS issue in the Datadog UI"],
      "correct": 0,
      "explanation": "Forwarding."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Why break the Agent on purpose in the lab?",
      "options": [
        "To delete data",
        "To practise troubleshooting",
        "Required by Datadog",
        "For fun only"
      ],
      "correct": 1,
      "explanation": "Learning."
    },
    {
      "section": "Config files and checks",
      "question": "Can one host run several checks?",
      "options": ["No, only one check per host", "Only on Windows hosts", "Yes, one per integration", "Only when APM is enabled"],
      "correct": 2,
      "explanation": "Multiple checks."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Does the Agent need inbound ports opened from Datadog?",
      "options": [
        "No",
        "Yes, 8126",
        "Yes, 8125",
        "Yes, 22"
      ],
      "correct": 0,
      "explanation": "Outbound only; 8125/8126 are local."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "What does the install script download?",
      "options": ["JMeter for load testing", "Java for the tracer", "Agent 7 for your platform", "Postgres for checks"],
      "correct": 2,
      "explanation": "install_script_agent7.sh."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Integration YAML has a typo. Where's the error visible?",
      "options": ["datadog-agent status or configcheck", "The Host Map, as a red host", "The AWS console's EC2 events", "The billing page, as a failed check"],
      "correct": 0,
      "explanation": "Validation."
    },
    {
      "section": "Config files and checks",
      "question": "Why use automation tools to install the Agent?",
      "options": ["It's slower, but much more careful", "Consistent config across many servers", "Linux requires it for system services", "It avoids adding tags to the hosts"],
      "correct": 1,
      "explanation": "Scale."
    },
    {
      "section": "Agent configuration",
      "question": "Where are host tags set for all data from a host?",
      "options": [
        "datadog.yaml tags",
        "Each dashboard",
        "Each monitor",
        "The browser"
      ],
      "correct": 0,
      "explanation": "Host-level tags."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Is the Windows part of the lab optional?",
      "options": [
        "Yes",
        "No",
        "Only in EU",
        "Only on weekends"
      ],
      "correct": 0,
      "explanation": "Optional."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Outbound 443 blocked by a firewall causes?",
      "options": ["Faster data delivery", "No data reaching Datadog", "More logs being collected", "Better traces in APM"],
      "correct": 1,
      "explanation": "Connectivity."
    },
    {
      "section": "Parts of Agent 7",
      "question": "Which component handles APM data?",
      "options": [
        "Trace agent",
        "Process agent",
        "DogStatsD",
        "Cluster Agent"
      ],
      "correct": 0,
      "explanation": "Traces."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "What does sudo datadog-agent flare send?",
      "options": ["Your passwords and SSH keys from the host", "All of your customer data from the host's databases", "Diagnostics to support, after you confirm", "Nothing, ever, to anyone outside your company"],
      "correct": 2,
      "explanation": "Support."
    },
    {
      "section": "Config files and checks",
      "question": "Which file would you edit to change the Datadog site for the Agent?",
      "options": [
        "conf.d/nginx.d/conf.yaml",
        "/etc/hosts",
        "agent.log",
        "datadog.yaml"
      ],
      "correct": 3,
      "explanation": "site setting."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"An engineer kept this incident note. Which check from the lesson should come first?","options":["Check nginx in agent status and its YAML","Check the API key and site in datadog.yaml","Check that outbound port 443 is still allowed","Check that logs_enabled: true is still set"],"correct":0,"explanation":"Only the edited integration stopped while the host keeps reporting, so the key, site and network are fine; this is the \"integration stops after a YAML edit\" use case.","code":"09:02  edited conf.d/nginx.d/conf.yaml (re-indented the instances block)\n09:03  sudo systemctl restart datadog-agent\n09:05  nginx metrics stop arriving in Datadog\n09:06  host CPU and memory metrics still arriving\n09:07  other checks on the host still reporting"},
    {"section":"Why should you know this?","question":"A host is missing from Datadog. Which three causes does the lesson tell you to tell apart?","options":["The tracer version, the JVM heap size and the app port","The dashboard, the monitor and the notebook settings","The API key, the site and the firewall","The log file owner, the check interval and the host tags"],"correct":2,"explanation":"Use case 1 and the cheat sheet both point to the API key, the site and outbound 443 when a host does not show up."},
    {"section":"Why should you know this?","question":"Read this support ticket. What is the right reply?","options":["Run sudo datadog-agent configcheck and paste its output","Run sudo datadog-agent flare to send the diagnostic bundle","Restart with sudo systemctl restart datadog-agent first","Copy /etc/datadog-agent/datadog.yaml into the ticket"],"correct":1,"explanation":"A flare is the bundle support asks for when debugging your Agent (use case 3 and lab step 6).","code":"Ticket #4471 - Agent on web-07 behaving oddly\nFrom: Datadog Support\n\"Thanks for the details. To debug your Agent we need more\ninformation from the host itself. Please send us the\nusual diagnostic bundle and we will take a look.\""},
    {"section":"Why should you know this?","question":"Why does the lesson call a healthy Agent essential?","options":["It is the only way to view dashboards in the web app","It stores your metrics locally when Datadog is down","It replaces the need for an API key on each host","Almost every Datadog feature depends on the data it sends"],"correct":3,"explanation":"The Agent collects metrics, logs and traces on each host and sends them to Datadog, so nearly every feature depends on it."},
    {"section":"Parts of Agent 7","question":"Traces from this app never arrive. What is wrong with its settings?","options":["Traces must go to port 443, straight to Datadog","Both ports must be 8126 for any data to arrive","Traces go to 8125 (DogStatsD) instead of 8126","The log file path stops the trace agent working"],"correct":2,"explanation":"The trace agent listens on 8126; 8125 is DogStatsD for custom metrics, so the spans go to the wrong component.","code":"order_service:\n  agent_host: localhost\n  trace_port: 8125\n  metrics_port: 8125\n  log_file: /var/log/orders/app.log"},
    {"section":"Parts of Agent 7","question":"Which line of this study note is wrong?","options":["The log agent line","The trace agent line","The DogStatsD line","The core collector line"],"correct":0,"explanation":"The log agent collects logs; running process information is the process agent's job.","code":"trace agent    -> APM traces, port 8126\nDogStatsD      -> custom metrics, UDP port 8125\ncore collector -> metrics and checks\nlog agent      -> list of running processes\nprocess agent  -> information about running processes"},
    {"section":"Parts of Agent 7","question":"This app sends data to the local Agent in three ways. Which parts receive them, in order?","options":["DogStatsD, trace agent, log agent","Trace agent, process agent, log agent","Core collector, DogStatsD, process agent","Trace agent, DogStatsD, log agent"],"correct":3,"explanation":"Spans go to the trace agent on 8126, custom metrics to DogStatsD on UDP 8125, and log lines to the log agent.","code":"What order-service sends to the Agent on its host:\n1. spans for every request          -> localhost:8126\n2. a custom \"orders.placed\" counter -> localhost:8125 (UDP)\n3. lines written to app.log         -> tailed from disk\nAll three appear in Datadog under host lab-vm."},
    {"section":"Parts of Agent 7","question":"CPU and disk metrics arrive, but Infrastructure > Processes is empty. Which part is not doing its job?","options":["The trace agent, because APM is off on port 8126","The process agent, because process collection is off","DogStatsD, because UDP 8125 is blocked on the host","The core collector, because no checks are configured"],"correct":1,"explanation":"Host metrics come from the core collector; the process list needs the process agent with process collection enabled."},
    {"section":"Parts of Agent 7","question":"Which protocol and port does the lesson give for DogStatsD?","options":["UDP on port 8125","TCP on port 8126","HTTPS on port 443","UDP on port 8126"],"correct":0,"explanation":"DogStatsD receives custom metrics on UDP port 8125; 8126 is the trace agent."},
    {"section":"Parts of Agent 7","question":"Which part of Agent 7 runs integration checks such as nginx and postgres?","options":["The trace agent","The process agent","The core collector","DogStatsD"],"correct":2,"explanation":"The core collector handles metrics and checks."},
    {"section":"Parts of Agent 7","question":"An app needs to send its own business metric to Datadog. Which statement is correct?","options":["It writes the metric to datadog.yaml and the Agent reads it","It sends the metric to DogStatsD on UDP port 8125","It sends the metric to the trace agent on port 8126","It opens an inbound port that Datadog polls every 15 s"],"correct":1,"explanation":"DogStatsD is the Agent part for custom metrics, listening on UDP 8125."},
    {"section":"Config files and checks","question":"Which integration config in this Linux tree is in the wrong place?","options":["nginx.d/conf.yaml","jvm.d/conf.yaml","datadog.yaml","postgres.yaml"],"correct":3,"explanation":"Integrations live in conf.d/<name>.d/conf.yaml, so postgres needs conf.d/postgres.d/conf.yaml.","code":"/etc/datadog-agent/\n  datadog.yaml\n  conf.d/\n    nginx.d/conf.yaml\n    postgres.yaml\n    jvm.d/conf.yaml"},
    {"section":"Config files and checks","question":"These checks run with default settings. How many times does the postgres check run in one minute?","options":["1 time","3 times","4 times","15 times"],"correct":2,"explanation":"Each check runs every 15 seconds by default, which is 4 runs a minute, whatever other checks exist.","code":"$ ls /etc/datadog-agent/conf.d/\njvm.d  nginx.d  postgres.d\n$ ls /etc/datadog-agent/conf.d/postgres.d/\nconf.yaml\n# no interval changed anywhere"},
    {"section":"Config files and checks","question":"Which pair of files does each task belong in?","options":["A: datadog.yaml   B: conf.d/nginx.d/conf.yaml","A: conf.d/nginx.d/conf.yaml   B: datadog.yaml","A: datadog.yaml   B: datadog.yaml under nginx:","A: conf.d/tags.d/conf.yaml   B: conf.d/nginx.yaml"],"correct":0,"explanation":"Host tags live in the main datadog.yaml; each integration has its own conf.d/<name>.d/conf.yaml.","code":"Task A: add the tag team:learning to everything this host sends\nTask B: change the settings of the nginx check\nTask C: (none)\nHost OS: Ubuntu\nAgent: 7"},
    {"section":"Config files and checks","question":"A colleague added this to the main datadog.yaml. Where should the nginx part go instead?","options":["/etc/nginx/datadog.yaml, next to the nginx config","/var/log/datadog/nginx.yaml, next to agent.log","/etc/datadog-agent/nginx.d/datadog.yaml","/etc/datadog-agent/conf.d/nginx.d/conf.yaml"],"correct":3,"explanation":"Integration settings belong in conf.d/<name>.d/conf.yaml, not in the main datadog.yaml.","code":"api_key: <key>\nsite: <your site>\nlogs_enabled: true\nnginx:\n  instances:\n    - host: localhost"},
    {"section":"Config files and checks","question":"This PowerShell installed the Agent MSI on the Windows lab VM. Under which folder is its config?","options":["C:\\Program Files\\Datadog\\conf\\","C:\\ProgramData\\Datadog\\","C:\\Windows\\System32\\datadog\\","C:\\Users\\Administrator\\.datadog\\"],"correct":1,"explanation":"On Windows, datadog.yaml and the integration configs are under C:\\ProgramData\\Datadog\\.","code":"$msi = \"datadog-agent-7-latest.amd64.msi\"\n$argList = \"/qn /i $msi APIKEY=<key>\"\nStart-Process msiexec -Wait -ArgumentList $argList\nGet-Service datadogagent\nRestart-Service datadogagent"},
    {"section":"Config files and checks","question":"Read this rollout plan. What does the lesson say about it?","options":["Real companies use Ansible, Chef, Puppet, Terraform or an image","It is fine, as long as every server is restarted afterwards","It is fine for Linux, but Windows needs a golden image","It should use the Datadog Agent Manager GUI on each server"],"correct":0,"explanation":"The lesson says the Agent is installed by Ansible, Chef, Puppet, Terraform or a golden image, never by hand on 500 servers.","code":"Rollout plan - Datadog Agent\nHosts: 500 Linux servers\nStep 1: SSH into each server one by one\nStep 2: paste the one-line install command\nStep 3: hand-edit datadog.yaml on each server"},
    {"section":"Config files and checks","question":"Which statement about checks is false?","options":["nginx, postgres and JVM are each a check","A check runs every 15 seconds by default","A check runs only when you call datadog-agent status","Each check is configured in its own conf.d folder"],"correct":2,"explanation":"Checks run on their own every 15 seconds by default; status only shows their results."},
    {"section":"Hands-on lab: install and break the Agent","question":"After running these lab commands, what should the status output show?","options":["A 404 error, because the site cannot be found","A 403 error, because the API key is rejected","No error, because the old key is still cached","A YAML error in the Collector section"],"correct":1,"explanation":"Lab step 5: a wrong API key gives a 403 error in the status output and in /var/log/datadog/agent.log.","code":"sudo sed -i 's/^api_key:.*/api_key: wrongkey123/' \\\n  /etc/datadog-agent/datadog.yaml\nsudo systemctl restart datadog-agent\nsudo datadog-agent status\n# read the Forwarder section"},
    {"section":"Hands-on lab: install and break the Agent","question":"What does this output tell you, and what fixes it?","options":["Port 443 is blocked; open it in the firewall","The check YAML is mis-indented; fix conf.d","logs_enabled is off; set it to true and restart","The API key is wrong; fix it in datadog.yaml and restart"],"correct":3,"explanation":"A 403 in agent.log is the wrong-API-key symptom from the lab; fix the key in datadog.yaml and restart the Agent.","code":"$ sudo grep -i error /var/log/datadog/agent.log | tail -3\n... ERROR | forwarder | API Key invalid, 403 Forbidden\n... ERROR | forwarder | API Key invalid, 403 Forbidden\n... ERROR | forwarder | API Key invalid, 403 Forbidden\n$ sudo datadog-agent status | grep -c 403"},
    {"section":"Hands-on lab: install and break the Agent","question":"What does the first command in this lab snippet do?","options":["It downloads a flare bundle and sends it to support","It checks the API key without installing anything","It runs the Agent 7 install script with your key and site","It restarts an existing Agent with new tags"],"correct":2,"explanation":"This is the one-line install command from Integrations > Agent > Ubuntu; the env vars pass the API key and site.","code":"DD_API_KEY=<key> DD_SITE=\"<your site>\" \\\n  bash -c \"$(curl -L \\\n  https://install.datadoghq.com/scripts/install_script_agent7.sh)\"\n\nsudo datadog-agent status"},
    {"section":"Hands-on lab: install and break the Agent","question":"You just edited conf.d and want to see which check configurations the Agent actually loaded. Which command?","options":["sudo datadog-agent configcheck","sudo datadog-agent status","sudo datadog-agent flare","sudo systemctl restart datadog-agent"],"correct":0,"explanation":"configcheck shows the loaded check configurations; status shows health, flare builds a bundle for support.","code":"sudo datadog-agent status\nsudo datadog-agent configcheck\nsudo datadog-agent flare\nsudo systemctl restart datadog-agent\n# pick one"},
    {"section":"Hands-on lab: install and break the Agent","question":"The student ran these steps. Why are there still no processes in Infrastructure > Processes?","options":["Process collection only works on Windows hosts","The Forwarder section showed an error at step 2","Processes need APM enabled on port 8126 first","The Agent was not restarted after the change"],"correct":3,"explanation":"Lab step 4 restarts the Agent with systemctl after editing datadog.yaml; without it the change does nothing.","code":"1. ran the one-line install command\n2. sudo datadog-agent status   (Collector, Forwarder OK)\n3. added process_config.process_collection.enabled: true\n4. saved /etc/datadog-agent/datadog.yaml\n5. opened Infrastructure > Processes"},
    {"section":"Hands-on lab: install and break the Agent","question":"In the lab, after breaking the API key, where does the lesson say to find the error?","options":["In Infrastructure > Processes and the Host Map","In the status output and /var/log/datadog/agent.log","In conf.d/<name>.d/conf.yaml and configcheck","In the Datadog Agent Manager GUI only"],"correct":1,"explanation":"Step 5: find the 403 error in the status output and in /var/log/datadog/agent.log."},
    {"section":"Hands-on lab: install and break the Agent","question":"Which three parts of sudo datadog-agent status does the lab have you read first?","options":["Collector, Forwarder and APM","Logs, Processes and Tags","DogStatsD, Flare and Configcheck","Host Map, Monitors and Dashboards"],"correct":0,"explanation":"Lab step 2: read the Collector, Forwarder and APM sections of the status output."},
    {"section":"Hands-on lab: install and break the Agent","question":"What is the correct order for lab steps 3 to 5?","options":["a, e, c, b, d","c, d, b, a, e","c, b, d, a, e","b, c, d, a, e"],"correct":2,"explanation":"Configure datadog.yaml, restart, confirm processes, and only then break the API key, find the 403 and fix it.","code":"a) put a wrong API key in datadog.yaml and find the 403\nb) restart with sudo systemctl restart datadog-agent\nc) add host tags, logs and process collection in datadog.yaml\nd) see your processes in Infrastructure > Processes\ne) fix the API key"},
    {"section":"Agent configuration","question":"Metrics and processes arrive, but no logs. Which line explains it?","options":["process_collection is nested under process_config","logs_enabled: false","The tags list uses dashes","team:learning has no quotes"],"correct":1,"explanation":"Log collection needs logs_enabled: true; the rest of the file is valid as in the lesson.","code":"tags:\n  - env:lab\n  - team:learning\nlogs_enabled: false\nprocess_config:\n  process_collection:\n    enabled: true"},
    {"section":"Agent configuration","question":"After a restart, processes still don't show. What is wrong with this datadog.yaml?","options":["logs_enabled must come after process_config","The tags list needs a team: tag to be valid","enabled: true must be written as enabled: yes","process_collection is not indented under process_config"],"correct":3,"explanation":"The setting is process_config > process_collection > enabled; here process_collection sits at the top level, so the YAML no longer matches.","code":"tags:\n  - env:lab\nlogs_enabled: true\nprocess_config:\nprocess_collection:\n  enabled: true"},
    {"section":"Agent configuration","question":"Which edit to this datadog.yaml makes processes appear?","options":["Set enabled: true; the Agent reloads it on its own","Add processes_enabled: true at the top level","Set enabled: true, then restart the Agent","Move enabled: false under tags: and restart"],"correct":2,"explanation":"The flag must be true, and the Agent must be restarted, the most common reason a change does nothing.","code":"tags:\n  - env:lab\nlogs_enabled: true\nprocess_config:\n  process_collection:\n    enabled: false"},
    {"section":"Agent configuration","question":"This shell history shows a tag change. Why does the host still show only env:lab ten minutes later?","options":["The Agent was never restarted after the edit","configcheck reverted the file to its last version","Tags can only be set in the install command","team:learning must go in conf.d instead"],"correct":0,"explanation":"configcheck only shows check configs; without sudo systemctl restart datadog-agent the new tag is not used.","code":"$ sudo vi /etc/datadog-agent/datadog.yaml\n#   tags:\n#     - env:lab\n#     - team:learning      <- added this line\n$ sudo datadog-agent configcheck"},
    {"section":"Agent configuration","question":"You save this and restart the Agent. Which new result should you see in Datadog?","options":["Traces for every Java app on the host in APM","A flare automatically sent to Datadog support","Postgres query samples in Database Monitoring","The VM's processes in Infrastructure > Processes"],"correct":3,"explanation":"Process collection makes the host's processes appear in Infrastructure > Processes (lab step 4).","code":"tags:\n  - env:lab\n  - team:learning\nlogs_enabled: true\nprocess_config:\n  process_collection:\n    enabled: true"},
    {"section":"Agent configuration","question":"In which file does this block belong on a Linux host?","options":["/etc/datadog-agent/conf.d/agent.d/conf.yaml","/etc/datadog-agent/datadog.yaml","/var/log/datadog/datadog.yaml","/etc/datadog-agent/conf.d/logs.d/conf.yaml"],"correct":1,"explanation":"Host tags, log collection and process collection all go in the main /etc/datadog-agent/datadog.yaml.","code":"tags:\n  - env:lab\n  - team:learning\nlogs_enabled: true\nprocess_config:\n  process_collection:\n    enabled: true"},
    {"section":"Agent configuration","question":"Which statement about datadog.yaml changes is false?","options":["A change takes effect as soon as the file is saved","Host tags in it apply to the data the host sends","It is where logs_enabled: true is set","It is where process collection is turned on"],"correct":0,"explanation":"Changes only take effect after restarting the Agent; forgetting the restart is the most common reason a change does nothing."},
    {"section":"Troubleshooting cheat sheet","question":"logs_enabled is true and the Agent was restarted, but no logs arrive. What is the likely cause?","options":["The file is too large for the log agent","logs_enabled must be written as yes","The dd-agent user cannot read the file","Logs need APM enabled on port 8126"],"correct":2,"explanation":"The file is readable only by root; the cheat sheet says to check file permissions for the dd-agent user.","code":"$ grep logs_enabled /etc/datadog-agent/datadog.yaml\nlogs_enabled: true\n$ ls -l /var/log/orders/app.log\n-rw------- 1 root root 52K Dec 12 09:00 app.log\n$ sudo systemctl restart datadog-agent"},
    {"section":"Troubleshooting cheat sheet","question":"The app sends spans to localhost:8126, yet no traces appear. Which fix matches the cheat sheet?","options":["Set logs_enabled: false so the trace agent has room","Set apm_config enabled: true and restart the Agent","Change the app to send spans to port 8125","Add the tag apm:on under tags and restart"],"correct":1,"explanation":"No traces: check APM is enabled and the app sends to 8126. Here the app is right, but APM is turned off.","code":"tags:\n  - env:lab\nlogs_enabled: true\napm_config:\n  enabled: false"},
    {"section":"Troubleshooting cheat sheet","question":"The API key and site are correct, yet the host never appears. What does this firewall rule set need?","options":["Allow inbound 8126 so Datadog can poll the host","Allow inbound 8125 for DogStatsD from Datadog","Allow outbound 22 to the Datadog site","Allow outbound 443 so the Agent can send over HTTPS"],"correct":3,"explanation":"The Agent sends data to Datadog over HTTPS; the cheat sheet says to check outbound 443 is allowed.","code":"Outbound rules for lab-vm\n  TCP 22    0.0.0.0/0   allow\n  TCP 80    0.0.0.0/0   allow\n  UDP 53    0.0.0.0/0   allow\n  (everything else denied)"},
    {"section":"Troubleshooting cheat sheet","question":"Postgres metrics stopped after an edit to this file. What is the problem?","options":["init_config must have a value on the same line","host must be written without the leading dash","port is indented differently from host and username","The file must be named postgres.yaml to load"],"correct":2,"explanation":"YAML depends on indentation; port is one space off, so the instance is broken. The cheat sheet says to check the YAML indentation.","code":"init_config:\ninstances:\n  - host: localhost\n   port: 5432\n    username: datadog\n    password: <password>"},
    {"section":"Troubleshooting cheat sheet","question":"Which pairing in this study note is wrong?","options":["Pairing 1","Pairing 2","Pairing 3","Pairing 4"],"correct":0,"explanation":"For a missing host the cheat sheet says to check the API key and site in datadog.yaml and that outbound 443 is allowed.","code":"symptom                -> first thing to check\n1. host not showing    -> APM enabled, app sending to port 8126\n2. integration silent  -> check section of status, YAML indentation\n3. no logs             -> logs_enabled: true, dd-agent can read files\n4. no traces           -> APM enabled, app sending to port 8126"},
    {"section":"Troubleshooting cheat sheet","question":"An integration stopped reporting. Which is the first place the cheat sheet says to look?","options":["The Host Map colour for that host","The billing page for the integration","The AWS console's EC2 events","The check section of datadog-agent status"],"correct":3,"explanation":"Integration not reporting: check the check section of datadog-agent status and the YAML indentation."},
    {"section":"Troubleshooting cheat sheet","question":"Why does a working Agent not need any inbound port opened from Datadog?","options":["Datadog connects over SSH on port 22 instead","The Agent sends its data out to Datadog over HTTPS","Datadog reads the data from conf.d over the network","DogStatsD forwards data to Datadog over UDP 8125"],"correct":1,"explanation":"The Agent sends metrics, logs and traces outbound over HTTPS, which is why outbound 443 is what must be allowed."},
  ] as SeedQuestion[]).map(retireAt([13,14,16,17,22,33,39,40,41,42,44,45,46,47,49])),
};
