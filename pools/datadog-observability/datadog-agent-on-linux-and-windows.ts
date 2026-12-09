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
      "options": [
        "A dashboard",
        "A cloud region",
        "A database",
        "A program on each host that collects metrics, logs and traces and sends them over HTTPS"
      ],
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
      "options": [
        "Only a log shipper",
        "Only APM",
        "Collector, trace agent, DogStatsD, process agent, log agent",
        "A browser extension"
      ],
      "correct": 2,
      "explanation": "Parts."
    },
    {
      "section": "Config files and checks",
      "question": "Main Agent config file on Linux?",
      "options": [
        "/etc/datadog-agent/datadog.yaml",
        "/var/log/datadog.yaml",
        "~/datadog.json",
        "/opt/agent.ini"
      ],
      "correct": 0,
      "explanation": "Main config."
    },
    {
      "section": "Config files and checks",
      "question": "Where do integration configs live on Linux?",
      "options": [
        "/etc/hosts",
        "/etc/datadog-agent/conf.d/<name>.d/conf.yaml",
        "/usr/bin/datadog",
        "/tmp/conf"
      ],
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
      "options": [
        "A security scan",
        "A dashboard",
        "A log line",
        "An integration that runs periodically, like nginx or postgres"
      ],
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
      "options": [
        "By hand on each server",
        "By email",
        "By the end users",
        "Ansible, Chef, Puppet, Terraform or golden images"
      ],
      "correct": 3,
      "explanation": "Automation."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "Where do you get the one-line install command?",
      "options": [
        "APM > Services",
        "Logs > Explorer",
        "Integrations > Agent > Ubuntu",
        "AWS console"
      ],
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
      "options": [
        "Collector, Forwarder and APM",
        "Only the banner",
        "Only colours",
        "None"
      ],
      "correct": 0,
      "explanation": "Health sections."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "How do you restart the Agent on Linux?",
      "options": [
        "reboot -f",
        "datadog-agent format",
        "sudo systemctl restart datadog-agent",
        "kill -9 1"
      ],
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
      "options": [
        "/etc/agent.log",
        "/var/log/datadog/agent.log",
        "~/agent.txt",
        "/tmp/dd.log"
      ],
      "correct": 1,
      "explanation": "Log file."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "What does datadog-agent configcheck show?",
      "options": [
        "Billing",
        "The loaded check configurations",
        "Network speed",
        "Disk usage"
      ],
      "correct": 1,
      "explanation": "Config validation."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "What is a flare?",
      "options": [
        "A bundle of Agent logs and config that support asks for",
        "A monitor",
        "An alert",
        "A dashboard"
      ],
      "correct": 0,
      "explanation": "Support bundle."
    },
    {
      "section": "Hands-on lab: install and break the Agent",
      "question": "After enabling process collection, where do you see processes?",
      "options": [
        "Logs > Pipelines",
        "Synthetics",
        "Infrastructure > Processes",
        "Notebooks"
      ],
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
      "options": [
        "apt install",
        "A Chrome extension",
        "The Agent MSI with your API key",
        "Docker only"
      ],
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
      "options": [
        "processes=all",
        "ps_enabled",
        "process_config: process_collection: enabled: true",
        "collect_ps: yes"
      ],
      "correct": 2,
      "explanation": "Process agent."
    },
    {
      "section": "Agent configuration",
      "question": "Most common reason a config change does nothing?",
      "options": [
        "Wrong colour",
        "Too many tags",
        "The Agent wasn't restarted",
        "Low disk"
      ],
      "correct": 2,
      "explanation": "Restart."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Host not showing. First things to check?",
      "options": [
        "CSS",
        "JVM heap",
        "API key and site in datadog.yaml, and outbound 443",
        "DNS of the app"
      ],
      "correct": 2,
      "explanation": "Connectivity."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Integration not reporting. First check?",
      "options": [
        "Billing page",
        "Host Map colour",
        "AWS tags",
        "The check section of datadog-agent status and YAML indentation"
      ],
      "correct": 3,
      "explanation": "Check status."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "No logs. What to check?",
      "options": [
        "logs_enabled: true and file permissions for dd-agent",
        "APM port",
        "Synthetics",
        "IAM role"
      ],
      "correct": 0,
      "explanation": "Log access."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "No traces. What to check?",
      "options": [
        "APM enabled and the app sending to port 8126",
        "Port 22",
        "DNS",
        "Disk space"
      ],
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
      "options": [
        "YAML ignores spaces",
        "YAML structure depends on indentation",
        "Tabs are required",
        "It never breaks"
      ],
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
      "options": [
        "/etc/postgres.yaml",
        "/var/lib/postgres",
        "datadog.yaml only",
        "/etc/datadog-agent/conf.d/postgres.d/conf.yaml"
      ],
      "correct": 3,
      "explanation": "Check folder."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Agent status shows Forwarder errors. Likely issue?",
      "options": [
        "Network or API key problems sending data",
        "App code bug",
        "Too many dashboards",
        "CSS"
      ],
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
      "options": [
        "No, only one",
        "Only on Windows",
        "Yes, one per integration",
        "Only with APM"
      ],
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
      "options": [
        "JMeter",
        "Java",
        "Agent 7 for your platform",
        "Postgres"
      ],
      "correct": 2,
      "explanation": "install_script_agent7.sh."
    },
    {
      "section": "Troubleshooting cheat sheet",
      "question": "Integration YAML has a typo. Where's the error visible?",
      "options": [
        "datadog-agent status / configcheck",
        "The Host Map only",
        "AWS console",
        "Billing"
      ],
      "correct": 0,
      "explanation": "Validation."
    },
    {
      "section": "Config files and checks",
      "question": "Why use automation tools to install the Agent?",
      "options": [
        "It's slower",
        "Consistent config across hundreds of servers",
        "Required by Linux",
        "To avoid tags"
      ],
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
      "options": [
        "Faster data",
        "No data reaching Datadog",
        "More logs",
        "Better traces"
      ],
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
      "options": [
        "Your passwords",
        "Customer data",
        "Diagnostics to Datadog support (after confirmation)",
        "Nothing ever"
      ],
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
