import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "lab-setup-aws-vm-and-datadog-account",
  "idPrefix": "dd.setup",
  "questions": [
    {
      "section": "Concepts",
      "question": "What is the Datadog site?",
      "options": ["Your company's public marketing website", "The region your account lives in, e.g. US1 or EU", "A dashboard that lists your monitored hosts", "The host name the Agent reports for the VM"],
      "correct": 1,
      "explanation": "Region."
    },
    {
      "section": "Concepts",
      "question": "US1 site domain?",
      "options": [
        "datadoghq.eu",
        "datadog.io",
        "dd.local",
        "datadoghq.com"
      ],
      "correct": 3,
      "explanation": "Default US site."
    },
    {
      "section": "Concepts",
      "question": "EU site domain?",
      "options": [
        "datadoghq.com",
        "datadoghq.eu",
        "datadog.eu.com",
        "eu.datadog.net"
      ],
      "correct": 1,
      "explanation": "EU region."
    },
    {
      "section": "Concepts",
      "question": "Install command uses datadoghq.com but the account is on datadoghq.eu. Result?",
      "options": ["It works perfectly either way", "Data is rejected or sent to the wrong region", "The data is duplicated in both sites", "The Agent upgrades itself to fix it"],
      "correct": 1,
      "explanation": "Site mismatch."
    },
    {
      "section": "Concepts",
      "question": "Where do you find your Datadog site?",
      "options": [
        "In the Agent logs only",
        "In AWS",
        "In the URL after you log in",
        "Nowhere"
      ],
      "correct": 2,
      "explanation": "Check the URL."
    },
    {
      "section": "Concepts",
      "question": "Which key does the Agent need to send data?",
      "options": [
        "Application key",
        "API key",
        "SSH key",
        "AWS secret key"
      ],
      "correct": 1,
      "explanation": "Send data."
    },
    {
      "section": "Concepts",
      "question": "What is the application key for?",
      "options": ["Sending metrics from the Agent to Datadog", "SSH access to the hosts running the Agent", "Scripts that read and change your account's config", "Encrypting logs before they leave the host"],
      "correct": 2,
      "explanation": "Read/write API."
    },
    {
      "section": "Concepts",
      "question": "How should API and application keys be treated?",
      "options": [
        "As public info",
        "As tags",
        "Like passwords",
        "As log lines"
      ],
      "correct": 2,
      "explanation": "Secrets."
    },
    {
      "section": "Concepts",
      "question": "Why don't you open inbound ports for the Agent?",
      "options": [
        "It only makes outbound HTTPS calls",
        "It uses no network",
        "Datadog connects in via SSH",
        "It uses email"
      ],
      "correct": 0,
      "explanation": "Outbound only."
    },
    {
      "section": "Concepts",
      "question": "What is an EC2 key pair for?",
      "options": [
        "Firewall rules",
        "Billing",
        "SSH access",
        "DNS"
      ],
      "correct": 2,
      "explanation": "Login."
    },
    {
      "section": "Concepts",
      "question": "What is a security group?",
      "options": ["A team of admins for the instance", "A firewall for the instance", "A dashboard for the instance", "A billing group for the instance"],
      "correct": 1,
      "explanation": "Network rules."
    },
    {
      "section": "Concepts",
      "question": "Which other Datadog sites exist?",
      "options": [
        "Only US1",
        "Only EU",
        "One per customer",
        "US3, US5 and others"
      ],
      "correct": 3,
      "explanation": "Multiple regions."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Where do you create an API key?",
      "options": ["APM > Services > Keys", "Logs > Explorer > Keys", "Integrations > AWS > Keys", "Organization Settings > API Keys"],
      "correct": 3,
      "explanation": "Key management."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "What is the lab API key named?",
      "options": [
        "prod-root",
        "lab-key",
        "admin",
        "default"
      ],
      "correct": 1,
      "explanation": "Lab naming."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which EC2 size does the lab use?",
      "options": [
        "t3.small",
        "t2.nano",
        "x1e.32xlarge",
        "p4d.24xlarge"
      ],
      "correct": 0,
      "explanation": "2 GB RAM."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Why not t2.micro for the lab VM?",
      "options": ["It's not available in every region", "It costs too much for a lab", "It has no public network access", "Too small for the Agent plus a Java app"],
      "correct": 3,
      "explanation": "Memory."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which OS does the lab VM use?",
      "options": ["Windows Server 2012", "macOS on a Mac instance", "Ubuntu 22.04 or 24.04", "Amazon Linux 1"],
      "correct": 2,
      "explanation": "Linux."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "SSH should be allowed from where?",
      "options": [
        "Anywhere (0.0.0.0/0)",
        "Nowhere",
        "Only Datadog",
        "My IP only"
      ],
      "correct": 3,
      "explanation": "Least access."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which port does SSH use?",
      "options": [
        "22",
        "80",
        "443",
        "8126"
      ],
      "correct": 0,
      "explanation": "SSH port."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which packages are installed for later labs?",
      "options": ["nginx only, for a web server", "php and composer", "openjdk-17-jdk and maven", "Nothing — it's done later"],
      "correct": 2,
      "explanation": "Java tooling."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which tags are added to the instance in AWS?",
      "options": ["prod=true and tier=web", "owner=root and admin=yes", "env=lab and team=learning", "None — tags aren't used"],
      "correct": 2,
      "explanation": "Picked up later."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "How do you SSH in?",
      "options": ["ssh -i lab.pem ubuntu@<public-ip>", "telnet ubuntu@<public-ip> 22", "ftp ubuntu@<public-ip>", "curl http://<public-ip>:22"],
      "correct": 0,
      "explanation": "Key-based SSH."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Check yourself: what should java -version print?",
      "options": [
        "8",
        "Nothing",
        "1.4",
        "17"
      ],
      "correct": 3,
      "explanation": "Java 17."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "After setup, how many hosts does Datadog show before installing anything?",
      "options": [
        "All AWS hosts",
        "One by default",
        "Hundreds",
        "None yet"
      ],
      "correct": 3,
      "explanation": "No data yet."
    },
    {
      "section": "Concepts",
      "question": "Who can see data if an API key leaks?",
      "options": ["Nobody — keys can only read data", "Only AWS, which issued the key", "Anyone could send data to your account", "Only you, from your own laptop"],
      "correct": 2,
      "explanation": "Rotate leaked keys."
    },
    {
      "section": "Concepts",
      "question": "Which key would a script that creates dashboards need?",
      "options": ["Only an SSH key for the host", "No key — scripts use your login", "An AWS access key and secret", "An application key (with an API key)"],
      "correct": 3,
      "explanation": "Write access."
    },
    {
      "section": "Concepts",
      "question": "Do agents need inbound firewall rules from Datadog?",
      "options": [
        "Yes, port 8126 inbound",
        "Yes, all ports",
        "No",
        "Only on Windows"
      ],
      "correct": 2,
      "explanation": "Outbound HTTPS."
    },
    {
      "section": "Concepts",
      "question": "Which protocol does the Agent use to send data?",
      "options": [
        "FTP",
        "Telnet",
        "HTTPS",
        "SMTP"
      ],
      "correct": 2,
      "explanation": "Encrypted outbound."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Why pick the Datadog site closest to you?",
      "options": ["It's always the cheapest option", "Lower latency and data residency", "AWS requires a matching region", "There's no real reason to choose"],
      "correct": 1,
      "explanation": "Region choice."
    },
    {
      "section": "Concepts",
      "question": "What happens if you mix up API and application keys in the Agent?",
      "options": [
        "Nothing",
        "It sends twice",
        "It deletes dashboards",
        "The Agent can't send data"
      ],
      "correct": 3,
      "explanation": "Wrong key type."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "What is 'My IP' in a security group rule?",
      "options": ["Any IP address on the internet", "Only addresses inside the VPC", "Only your current public IP can connect", "Datadog's intake IP addresses"],
      "correct": 2,
      "explanation": "Restricted access."
    },
    {
      "section": "Concepts",
      "question": "Where does the Agent connect?",
      "options": ["Datadog intake endpoints for your site", "Your laptop, through an SSH tunnel", "AWS CloudWatch only, as a proxy", "GitHub, for configuration updates"],
      "correct": 0,
      "explanation": "Site-specific intake."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Why tag the EC2 instance in AWS?",
      "options": ["To speed the instance up on boot", "AWS needs tags before it can boot", "Datadog's AWS integration imports those tags", "To change the instance's hourly price"],
      "correct": 2,
      "explanation": "Tag reuse."
    },
    {
      "section": "Concepts",
      "question": "Where should API keys never be stored?",
      "options": [
        "A secrets manager",
        "Environment variables",
        "A vault",
        "In public Git repos"
      ],
      "correct": 3,
      "explanation": "Leak risk."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which command updates package lists before install?",
      "options": [
        "sudo yum clean",
        "brew update",
        "sudo apt update",
        "apt purge"
      ],
      "correct": 2,
      "explanation": "Ubuntu."
    },
    {
      "section": "Concepts",
      "question": "A team in Germany wants data stored in the EU. Which site?",
      "options": ["US1 (datadoghq.com)", "EU (datadoghq.eu)", "US5 (us5.datadoghq.com)", "Any site; data stays local"],
      "correct": 1,
      "explanation": "Data residency."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "What does a key pair's .pem file do?",
      "options": [
        "Encrypts logs",
        "Stores metrics",
        "Authenticates your SSH login",
        "Sets the Datadog site"
      ],
      "correct": 2,
      "explanation": "Private key."
    },
    {
      "section": "Concepts",
      "question": "Can you rotate a Datadog API key?",
      "options": ["No — a key can never be changed", "Only once for each account", "Yes, create a new key and revoke the old one", "Only by contacting Datadog support"],
      "correct": 2,
      "explanation": "Key hygiene."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Where are API keys listed?",
      "options": [
        "Host Map",
        "Logs Explorer",
        "Organization Settings",
        "Service Map"
      ],
      "correct": 2,
      "explanation": "Settings."
    },
    {
      "section": "Concepts",
      "question": "A VM in a private subnet with outbound internet can still send data?",
      "options": [
        "No, needs a public IP",
        "No, needs inbound 443",
        "Yes, outbound HTTPS is enough",
        "Only with VPN"
      ],
      "correct": 2,
      "explanation": "Outbound only."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Which Ubuntu versions does the lab name?",
      "options": ["14.04 or 16.04", "22.04 or 24.04", "10.10 or 12.04", "8.04 or 9.10"],
      "correct": 1,
      "explanation": "Supported releases."
    },
    {
      "section": "Concepts",
      "question": "Application keys are tied to what?",
      "options": ["A host that the key was made on", "A tag on the hosts it can read", "A metric the key is allowed to send", "A user (or service account) and their rights"],
      "correct": 3,
      "explanation": "Identity."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Why install Maven in the setup lab?",
      "options": ["Datadog requires Maven on every host", "To run the SSH server on the VM", "To install the Datadog Agent package", "To build the Java apps in later labs"],
      "correct": 3,
      "explanation": "Later labs."
    },
    {
      "section": "Concepts",
      "question": "Your install command must use what?",
      "options": ["Your AWS secret access key", "Your Datadog login password", "Any site, since keys work everywhere", "Your Datadog site and API key"],
      "correct": 3,
      "explanation": "Correct config."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Free trial length?",
      "options": [
        "1 day",
        "1 year",
        "14 days",
        "90 days"
      ],
      "correct": 2,
      "explanation": "Trial."
    },
    {
      "section": "Concepts",
      "question": "Which is safer: API key in an environment variable or hard-coded in a script in Git?",
      "options": [
        "Hard-coded in Git",
        "Same risk",
        "Email it",
        "Environment variable"
      ],
      "correct": 3,
      "explanation": "Secret handling."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Datadog home page with no hosts means?",
      "options": ["The account is broken and needs support", "The trial has already expired", "The site is wrong, every time", "Setup is done; no data is sent yet"],
      "correct": 3,
      "explanation": "Expected state."
    },
    {
      "section": "Concepts",
      "question": "EC2 is what kind of service?",
      "options": [
        "Object storage",
        "DNS",
        "Serverless functions",
        "Virtual machines"
      ],
      "correct": 3,
      "explanation": "Compute."
    },
    {
      "section": "Concepts",
      "question": "What controls who can reach the VM over the network?",
      "options": [
        "Its security group",
        "The Datadog site",
        "The API key",
        "The AMI name"
      ],
      "correct": 0,
      "explanation": "Firewall."
    },
    {
      "section": "Hands-on lab: account and VM",
      "question": "Where should the lab key be copied?",
      "options": [
        "A public Slack channel",
        "Somewhere safe",
        "A GitHub README",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Secret storage."
    }
  ]
};
