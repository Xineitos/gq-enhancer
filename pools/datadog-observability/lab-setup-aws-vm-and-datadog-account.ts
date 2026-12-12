import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "lab-setup-aws-vm-and-datadog-account",
  "idPrefix": "dd.setup",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Concepts","question":"What happens when this install command runs?","options":["It works, since the API key picks the region","Data is rejected or sent to the wrong region","It works, but only for metrics and not logs","The account is moved over to the US1 site"],"correct":1,"explanation":"The account lives on the EU site (datadoghq.eu); every install command must use your own site.","code":"# Browser address bar after logging in\nhttps://app.datadoghq.eu/dashboard/lists\n# Agent install commands run on the VM\nexport DD_API_KEY=<api-key>\nexport DD_SITE=\"datadoghq.com\"\nbash -c \"$(curl -L https://install.datadoghq.com/scripts/install_script_agent7.sh)\""},
    {"section":"Concepts","question":"Which of these need an application key?","options":["1 and 4","Only 2","All four","2 and 3"],"correct":3,"explanation":"The API key lets agents send data; the application key lets scripts read and change the account (dashboards, monitors).","code":"# Who uses which key?\n1. Agent on web-01 sending metrics\n2. Script that creates 20 monitors\n3. Script that edits dashboards nightly\n4. Agent on web-02 sending logs"},
    {"section":"Concepts","question":"Which line of this wiki page contradicts the lesson?","options":["Line 2, about the API key and agents","Line 3, about the application key","Line 4, about pasting the API key","Line 5, about scripts and monitors"],"correct":2,"explanation":"Both keys must be treated like passwords, so the API key never goes into a public channel.","code":"# Team wiki: Datadog keys\nAPI key          : lets agents send data\nApplication key  : lets scripts read and change the account\nAPI key          : fine to paste in a public chat channel\nApplication key  : used by scripts that manage monitors"},
    {"section":"Concepts","question":"Which change does the lesson point to for this security group?","options":["Keep both rules; Datadog connects in on 443","Block outbound traffic; agents only listen","SSH from My IP only, and drop the 443 rule","Drop the SSH rule only; keep 443 for Datadog"],"correct":2,"explanation":"Agents only make outbound HTTPS calls, so no inbound port is needed for Datadog, and SSH should be open to My IP only.","code":"Inbound rules for sg-lab\nType   Port  Source\nSSH    22    0.0.0.0/0\nHTTPS  443   0.0.0.0/0    # \"for Datadog\"\nOutbound: all traffic allowed"},
    {"section":"Concepts","question":"Four teams log in at these URLs. Which statement is true?","options":["All teams can share team-a's install command","Only team-b needs a site; US teams share one","Each team's install commands must use its own site","The site only matters for building dashboards"],"correct":2,"explanation":"Each account lives in one site (US1, EU, US3, US5…), and every install command must use that site.","code":"Login URLs of four teams\nteam-a  https://app.datadoghq.com\nteam-b  https://app.datadoghq.eu\nteam-c  https://us3.datadoghq.com\nteam-d  https://us5.datadoghq.com"},
    {"section":"Concepts","question":"What is the most likely cause in this ticket?","options":["The site should be datadoghq.eu instead","Inbound port 443 has to be opened first","An application key was used, not the API key","Outbound HTTPS should be blocked instead"],"correct":2,"explanation":"The site matches and outbound HTTPS is open; the Agent sends data with an API key, not an application key.","code":"Ticket: \"Agent installed but host never appears\"\n- Site in login URL : datadoghq.com\n- DD_SITE used      : datadoghq.com\n- Key used          : copied from the Application Keys page\n- Outbound HTTPS    : allowed\n- Inbound ports     : none open"},
    {"section":"Concepts","question":"Which DD_SITE value belongs in this account's install command?","options":["datadoghq.com","us3.datadoghq.com","datadoghq.eu","us5.datadoghq.com"],"correct":1,"explanation":"You find your site in the URL after you log in; this account is on US3.","code":"# Browser address bar after logging in\nhttps://us3.datadoghq.com/monitors/manage\n# Install command template\nexport DD_API_KEY=<api-key>\nexport DD_SITE=\"<your site>\"\nbash -c \"$(curl -L https://install.datadoghq.com/scripts/install_script_agent7.sh)\""},
    {"section":"Concepts","question":"What does Datadog need for the arrow marked ???","options":["An inbound HTTPS 443 rule from Datadog","An SSH rule so Datadog can log in","A public IP so Datadog can reach the VM","Nothing; Datadog never connects into the VM"],"correct":3,"explanation":"Agents only make outbound HTTPS calls, so no inbound ports are opened for Datadog.","code":"VM in AWS (security group sg-lab)\n  inbound : SSH 22 from My IP\n  outbound: HTTPS 443 to anywhere\nAgent    --HTTPS-->  Datadog (your site)\nDatadog  --???--->   VM"},
    {"section":"Concepts","question":"What could someone do with the leaked DD_APP_KEY?","options":["Only send metrics into your account","SSH into the team's EC2 instances","Read and change dashboards and monitors","Move the account to another site"],"correct":2,"explanation":"The application key lets scripts read and change your account, such as dashboards and monitors.","code":"# config.env, pushed to a GitHub repo anyone can read\nDD_API_KEY=3f1c...a9\nDD_APP_KEY=77ab...c2\nDD_SITE=datadoghq.com\n# both keys belong to the team's production account"},
    {"section":"Concepts","question":"Which statement is false?","options":["The API key lets agents send data","Every install command must use your site","An EC2 key pair is used for SSH access","Agents need an inbound port open for Datadog"],"correct":3,"explanation":"Agents only make outbound HTTPS calls, so no inbound ports are needed for Datadog."},
    {"section":"Concepts","question":"In the lesson's EC2 basics, what does a VM come with?","options":["A key pair for SSH and a security group as firewall","An API key for SSH and a site as its firewall","A security group for SSH and a key pair as firewall","An application key and a Datadog site of its own"],"correct":0,"explanation":"An EC2 VM has a key pair (for SSH) and a security group (a firewall)."},
    {"section":"Concepts","question":"The lesson gives one reason an Agent cannot send data. Which?","options":["The wrong instance type was picked","Inbound port 443 was left closed","An application key was pasted for the API key","The instance had no env or team tags"],"correct":2,"explanation":"The use case: someone pastes an application key where an API key belongs, so the Agent cannot send data."},
    {"section":"Concepts","question":"The account URL is https://app.datadoghq.eu. Which install command is right?","options":["A","B","C","D"],"correct":2,"explanation":"C uses the API key and the EU site; A has the wrong site, B an application key and D a made-up domain.","code":"# account URL: https://app.datadoghq.eu\nA  DD_API_KEY=<api-key> DD_SITE=\"datadoghq.com\" bash -c \"$(curl ...)\"\nB  DD_API_KEY=<app-key> DD_SITE=\"datadoghq.eu\"  bash -c \"$(curl ...)\"\nC  DD_API_KEY=<api-key> DD_SITE=\"datadoghq.eu\"  bash -c \"$(curl ...)\"\nD  DD_API_KEY=<api-key> DD_SITE=\"eu.datadog.net\" bash -c \"$(curl ...)\""},
    {"section":"Concepts","question":"Which purposes fill the blanks, in order?","options":["SSH, firewall, agents send data, scripts change the account","Firewall, SSH, agents send data, scripts change the account","SSH, firewall, scripts change the account, agents send data","Agents send data, firewall, SSH, scripts change the account"],"correct":0,"explanation":"Key pair = SSH, security group = firewall, API key = agents send data, application key = scripts read and change the account.","code":"Item              Purpose\nkey pair          ________\nsecurity group    ________\nAPI key           ________\napplication key   ________"},
    {"section":"Concepts","question":"Your VM runs in an EU AWS region, but you log in at app.datadoghq.com. Which site does the install use?","options":["datadoghq.eu, to match the VM's region","datadoghq.com, the account's own site","Either one; the Agent picks the nearest","Both, so data reaches both regions"],"correct":1,"explanation":"The install must use the site your Datadog account lives in, not the region the VM happens to run in."},
    {"section":"Concepts","question":"Why does this script need APP_KEY as well as API_KEY?","options":["The API key alone can already create monitors","APP_KEY tells the script which site to call","Creating a monitor changes the account's config","APP_KEY is what lets the script SSH to the VM"],"correct":2,"explanation":"The application key lets scripts read and change your account, such as dashboards and monitors.","code":"# create_monitor.py, run from a laptop\nimport requests\nbody = {\"name\": \"High CPU on web-01\", \"type\": \"metric alert\"}\nheaders = {\"DD-API-KEY\": API_KEY, \"DD-APPLICATION-KEY\": APP_KEY}\nrequests.post(f\"https://api.{SITE}/api/v1/monitor\", json=body, headers=headers)"},
    {"section":"Concepts","question":"Where does a Datadog account's data live?","options":["In every Datadog region at once","In the AWS region of each VM","In the region of the user's laptop","In one region: the account's site"],"correct":3,"explanation":"Your account lives in one region (US1, EU, US3, US5 and others): its site."},
    {"section":"Concepts","question":"Which key goes into the Agent install command?","options":["lab-key, from the API Keys page","ci-bot, from the Application Keys page","Both keys, joined with a colon","Either one; they do the same job"],"correct":0,"explanation":"Agents send data with the API key; application keys are for scripts that read and change the account.","code":"Organization Settings > API Keys\n  NAME       CREATED\n  lab-key    2026-12-01\nOrganization Settings > Application Keys\n  NAME       CREATED\n  ci-bot     2026-11-20"},
    {"section":"Concepts","question":"Which item breaks the lesson's advice?","options":["Item 1","Item 3","Item 4","Item 5"],"correct":0,"explanation":"Both keys should be treated like passwords; pasting the API key in a chat breaks that rule.","code":"# Security review of the lab account\n1. API key lab-key pasted in the team chat\n2. Application key kept in a password manager\n3. SSH key lab.pem kept in ~/.ssh on the laptop\n4. Security group: SSH from My IP\n5. No inbound ports open for Datadog"},
    {"section":"Hands-on lab: account and VM","question":"Which launch setting goes against the lab?","options":["Ubuntu 24.04; the lab needs 22.04","t2.micro; too small for Agent + Java app","SSH from My IP; it must be 0.0.0.0/0","A new key pair; you must reuse one"],"correct":1,"explanation":"The lab uses t3.small (2 GB RAM); t2.micro is too small for the Agent plus a Java app.","code":"Name           : dd-lab\nAMI            : Ubuntu 24.04\nInstance type  : t2.micro\nKey pair       : lab.pem, created today\nSG inbound     : SSH 22 from My IP"},
    {"section":"Hands-on lab: account and VM","question":"What should the last check show at the end of this module, and why?","options":["1 host, since the API key was created","1 host, since AWS tags sync right away","No hosts, since no Agent is installed yet","2 hosts: the lab VM and the laptop"],"correct":2,"explanation":"The check is: you can SSH in, java -version prints 17, and the Datadog home page shows no hosts yet.","code":"Check yourself, end of the lab setup module\n  ssh -i lab.pem ubuntu@<ip>   : OK\n  java -version                : 17.0.12\n  Datadog home page            : 1 host reporting\n# (the learner expected this last line)"},
    {"section":"Hands-on lab: account and VM","question":"What is the most likely fix?","options":["Open port 22 to 0.0.0.0/0","Update the SSH rule to My IP","Open inbound 443 for Datadog","Recreate the lab-key API key"],"correct":1,"explanation":"The rule allows SSH only from yesterday's IP; set it to your current IP again rather than opening SSH to the internet.","code":"$ ssh -i lab.pem ubuntu@3.91.20.7\nssh: connect to host 3.91.20.7 port 22: Connection timed out\n# SG inbound: SSH 22 from 81.2.69.160/32 (My IP, set yesterday)\n# laptop's public IP today: 81.2.70.14\n# key pair and user are correct"},
    {"section":"Hands-on lab: account and VM","question":"When does Datadog pick up these instance tags?","options":["At once, through the SSH session","When java -version first runs","In the AWS integration module","Never; Datadog uses its own tags"],"correct":2,"explanation":"The lab adds env=lab and team=learning in AWS, which Datadog picks up in the AWS module.","code":"AWS console > EC2 > Instances > dd-lab > Tags\n  Key    Value\n  Name   dd-lab\n  env    lab\n  team   learning"},
    {"section":"Hands-on lab: account and VM","question":"Which line matches the lab for this Ubuntu VM?","options":["A","B","C","D"],"correct":0,"explanation":"The lab runs apt on Ubuntu and installs openjdk-17-jdk and maven; C installs Java 11 and D skips Maven.","code":"# Install Java and Maven on the lab VM\nA  sudo apt update && sudo apt install -y openjdk-17-jdk maven\nB  sudo yum install -y java-17 maven\nC  sudo apt update && sudo apt install -y openjdk-11-jdk maven\nD  sudo apt update && sudo apt install -y openjdk-17-jdk"},
    {"section":"Hands-on lab: account and VM","question":"In what order does the lab do these steps?","options":["2, 1, 5, 4, 3","1, 4, 3, 2, 5","2, 5, 1, 4, 3","2, 5, 1, 3, 4"],"correct":2,"explanation":"Sign up, create lab-key, launch EC2, SSH in, then install Java and Maven (tags come last).","code":"# lab steps, shuffled\n1. Launch the EC2 instance\n2. Sign up for the trial and note the site\n3. Install Java and Maven\n4. SSH in with your key\n5. Create the API key lab-key"},
    {"section":"Hands-on lab: account and VM","question":"Which check fails, and what fixes it?","options":["mvn; reinstall Maven from source","java; install openjdk-17-jdk","The home page; install the Agent","None; Java 11 passes the check"],"correct":1,"explanation":"The check expects java -version to print 17; the lab installs openjdk-17-jdk.","code":"$ java -version\nopenjdk version \"11.0.22\"\n$ mvn -v\nApache Maven 3.6.3\n$ # Datadog home page: no hosts yet"},
    {"section":"Hands-on lab: account and VM","question":"Which \"check yourself\" item has this learner not confirmed?","options":["You can SSH into the VM","java -version prints 17","The site is noted down","The Datadog home has no hosts"],"correct":1,"explanation":"The check is SSH works, java -version prints 17 and no hosts yet; the Java check is missing.","code":"Datadog trial notes\n  Site picked   : EU (datadoghq.eu), closest to me\n  API key       : lab-key, saved somewhere safe\n  Instance tags : env=lab, team=learning\n  SSH           : works with lab.pem\n  Datadog home  : no hosts yet"},
    {"section":"Hands-on lab: account and VM","question":"Which instance does the lab pick, and why?","options":["t2.micro: enough for the Agent alone","t3.medium: the lab needs 4 GB of RAM","t2.micro: the only free-tier option","t3.small: 2 GB for Agent plus Java app"],"correct":3,"explanation":"The lab uses t3.small (2 GB RAM) because t2.micro is too small for the Agent plus a Java app.","code":"# EC2 instance types\ntype        vCPU   RAM\nt2.micro    1      1 GB\nt3.small    2      2 GB\nt3.medium   2      4 GB"},
    {"section":"Hands-on lab: account and VM","question":"What is missing from this command?","options":["The -i lab.pem key file option","An inbound 443 rule for Datadog","The Datadog API key lab-key","The root user instead of ubuntu"],"correct":0,"explanation":"The key pair is for SSH; the lab's command is ssh -i lab.pem ubuntu@<public-ip>.","code":"# SG: SSH 22 from My IP (correct)\n# key pair file on the laptop: lab.pem\n$ ssh ubuntu@3.91.20.7\nubuntu@3.91.20.7: Permission denied (publickey).\n$"},
    {"section":"Hands-on lab: account and VM","question":"Which part of lab step 1 did this learner skip?","options":["Creating the API key named lab-key","Picking the closest site and noting it","Opening SSH from My IP in AWS","Adding env=lab and team=learning"],"correct":1,"explanation":"Step 1 is to pick the site closest to you (EU here) and note it, since install commands must use it.","code":"Learner in Frankfurt signs up for the trial\n  Sites offered : US1, US3, US5, EU, ...\n  Site picked   : US1 (left at the default)\n  Site noted    : nothing written down\n# Next: Organization Settings > API Keys"},
    {"section":"Hands-on lab: account and VM","question":"Which statement about the lab VM is false?","options":["It runs Ubuntu 22.04 or 24.04","It is launched with a new key pair","It gets the env=lab and team=learning tags","Its SSH port is open to the whole internet"],"correct":3,"explanation":"The security group allows SSH (port 22) from My IP only; a VM open to the internet on SSH is the lesson's warning case."},
    {"section":"Hands-on lab: account and VM","question":"Compared with the lab, which tags are wrong?","options":["Only Name = dd-lab","env=labs and the key Team","Only team = learning","None; they match the lab"],"correct":1,"explanation":"The lab asks for exactly env=lab and team=learning.","code":"Instance dd-lab, Tags tab\n  Key    Value\n  Name   dd-lab\n  env    labs\n  Team   learning"},
    {"section":"Hands-on lab: account and VM","question":"Which list is the lab's \"check yourself\"?","options":["SSH works, java -version prints 17, no hosts yet","SSH works, the Agent runs, one host is reporting","java -version prints 11, Maven runs, no hosts yet","The Host Map shows the VM with the env:lab tag"],"correct":0,"explanation":"Check yourself: you can SSH in, java -version prints 17 and the Datadog home page shows no hosts yet."},
    {"section":"Hands-on lab: account and VM","question":"Which command does the lab run to fix this?","options":["sudo apt update && sudo apt install -y openjdk-17-jdk maven","sudo apt install openjdk-17-jre-headless, then nothing else","sudo yum install -y java-17-openjdk maven on the VM","sudo apt update && sudo apt install -y maven only"],"correct":0,"explanation":"The lab installs Java and Maven together with apt: openjdk-17-jdk and maven.","code":"# just logged in to the lab VM\nubuntu@ip-172-31-5-9:~$ java -version\nCommand 'java' not found, but can be installed with:\nsudo apt install openjdk-17-jre-headless\nubuntu@ip-172-31-5-9:~$"},
    {"section":"Hands-on lab: account and VM","question":"Why does the lab allow SSH from My IP only?","options":["So Datadog can reach the Agent on the VM","So the VM is not open to the internet on SSH","So the API key cannot be used from elsewhere","So the Agent can send data over port 22"],"correct":1,"explanation":"One use case is a lab VM open to the whole internet on SSH because the security group was left wide open."},
    {"section":"Hands-on lab: account and VM","question":"What is missing compared with the lab?","options":["A larger instance type","An inbound HTTPS rule","The team=learning tag","A second key pair"],"correct":2,"explanation":"The lab tags the instance with both env=lab and team=learning.","code":"dd-lab summary\n  OS          : Ubuntu 22.04\n  Type        : t3.small\n  Key pair    : lab.pem\n  SSH source  : My IP\n  Tags        : env=lab"},
    {"section":"Hands-on lab: account and VM","question":"What should you change in this launch wizard for the lab?","options":["Tick HTTPS so the Agent can send data","Tick both HTTP and HTTPS for Datadog","Set the SSH source to My IP; leave the rest","Nothing; Anywhere is fine for a lab VM"],"correct":2,"explanation":"The lab allows SSH from My IP only, and agents need no inbound ports because they only call out over HTTPS.","code":"EC2 launch wizard > Network settings\n  [x] Allow SSH traffic from   Anywhere 0.0.0.0/0\n  [ ] Allow HTTPS traffic from the internet\n  [ ] Allow HTTP traffic from the internet\n# no other rules"},
    {"section":"Hands-on lab: account and VM","question":"Which user does the lab's SSH command log in as?","options":["root","ec2-user","ubuntu","admin"],"correct":2,"explanation":"The lab's command is ssh -i lab.pem ubuntu@<public-ip>."},
    {"section":"Hands-on lab: account and VM","question":"Which step comes right after you SSH in with your key?","options":["Create the API key","Sign up for the trial","Launch the instance","Install Java and Maven"],"correct":3,"explanation":"Step 4 is SSH in; step 5 installs Java and Maven for later labs."},
    {"section":"Hands-on lab: account and VM","question":"How much RAM does the lab's instance type have?","options":["1 GB, on a t2.micro","2 GB, on a t3.small","4 GB, on a t3.small","2 GB, on a t2.micro"],"correct":1,"explanation":"The lab uses t3.small with 2 GB RAM."},
  ] as SeedQuestion[]).map(retireAt([15,19,23,25,28,29,34,36,38,41,42,45,46,48,50])),
};
