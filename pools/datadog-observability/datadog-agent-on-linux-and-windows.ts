import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "datadog-agent-on-linux-and-windows",
  "idPrefix": "dd.agent",
  "questions": [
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
    }
  ]
};
