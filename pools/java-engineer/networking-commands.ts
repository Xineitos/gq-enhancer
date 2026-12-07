import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "curl: Talk to HTTP APIs";
const B = "wget: Download Files";
const C = "netstat and ss: Ports and Connections";
const D = "ssh and scp: Remote Access";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "networking-commands",
  idPrefix: "je.net",
  questions: [
    q(A, "What does curl https://api.example.com/health do?", ["Downloads to a file", "Sends a GET request and prints the response body", "Pings the host", "Opens a browser"], 1, "GET is curl's default."),
    q(A, "What does curl -i add to the output?", ["Nothing", "The response status line and headers", "Timing", "Cookies"], 1, "-i includes headers with the body."),
    q(A, "What does curl -I do?", ["Ignores errors", "Fetches only the headers (a HEAD request)", "Inserts data", "Interactive mode"], 1, "Quick status and header check."),
    q(A, "Which flag sets the HTTP method, e.g. POST or DELETE?", ["-m", "-X", "-M", "-H"], 1, "-X DELETE, -X PUT ..."),
    q(A, "Which flag adds a request header?", ["-h", "-H", "-d", "-a"], 1, "e.g. -H \"Content-Type: application/json\"."),
    q(A, "What does -d '{\"qty\":2}' do?", ["Downloads", "Sends that data as the request body (and switches to POST)", "Deletes", "Debugs"], 1, "-d implies POST unless -X says otherwise."),
    q(A, "What does curl -v show?", ["Version only", "The full request and response exchange, including headers and TLS", "Nothing extra", "Only the body"], 1, "Great for debugging."),
    q(A, "What does curl -L do?", ["Lists files", "Follows redirects", "Limits speed", "Logs"], 1, "Without -L, curl stops at a 301/302."),
    q(A, "What does curl -o report.pdf URL do?", ["Opens the file", "Saves the response to report.pdf", "Outputs headers", "Overwrites the URL"], 1, "-o names the output file."),
    q(A, "What does curl -O URL do?", ["Same as -o with a name you choose", "Saves using the filename from the URL", "Opens it", "Outputs to stderr"], 1, "Capital O keeps the remote name."),
    q(A, "What does curl -s do?", ["Secure mode", "Silent — hides the progress meter and errors", "Saves", "Sorts"], 1, "Common in scripts."),
    q(A, "What does curl -f change?", ["Follows links", "Makes curl exit with an error code on HTTP errors like 404 or 500", "Forces HTTPS", "Formats JSON"], 1, "Otherwise curl 'succeeds' even on a 500."),
    q(A, "Why is curl -sf http://localhost:8080/health used in deploy scripts?", ["It's faster", "Quiet output plus a non-zero exit code on failure, so the script can react", "It restarts the app", "It logs requests"], 1, "Perfect for health checks."),
    q(A, "What does curl -u ana:s3cret URL do?", ["Uploads a file", "Sends HTTP Basic authentication credentials", "Sets the user agent", "Creates a user"], 1, "Use HTTPS when sending credentials."),
    q(A, "What does curl --max-time 5 URL do?", ["Retries 5 times", "Gives up if the whole request takes longer than 5 seconds", "Waits 5 seconds first", "Caches for 5 seconds"], 1, "Prevents scripts hanging."),
    q(A, "What does curl -s -o /dev/null -w \"%{http_code}\" URL print?", ["The body", "Only the HTTP status code", "Headers", "Nothing"], 1, "-w writes out chosen variables."),

    q(B, "Where does wget put a downloaded file by default?", ["Prints it to the terminal", "Saves it to a file in the current directory", "/tmp", "Your home directory"], 1, "curl prints by default; wget saves."),
    q(B, "What does wget -O app.jar URL do?", ["Opens it", "Saves the download as app.jar", "Outputs headers", "Overwrites the server"], 1, "Choose the output filename."),
    q(B, "What does wget -c do?", ["Compresses", "Continues (resumes) a partially downloaded file", "Counts bytes", "Checks the certificate"], 1, "Useful for large downloads."),
    q(B, "What does wget -r do?", ["Retries", "Downloads recursively, following links", "Removes files", "Resumes"], 1, "Mirrors a site or directory listing."),
    q(B, "By default, how do curl and wget differ in output?", ["Identical", "curl writes the body to stdout; wget saves it to a file", "wget prints; curl saves", "Neither outputs"], 1, "Pick the tool that fits the job."),
    q(B, "What does wget -q do?", ["Queues", "Quiet mode — no progress output", "Quick mode", "Quits"], 1, "Common in scripts."),

    q(C, "What does ss -tlnp show?", ["UDP traffic", "TCP sockets in LISTEN state, with numeric ports and owning processes", "Logged-in users", "Disk usage"], 1, "t = TCP, l = listening, n = numeric, p = process."),
    q(C, "In ss and netstat, what do -t and -u select?", ["Time and user", "TCP and UDP", "Top and under", "Threads and users"], 1, "Protocol filters."),
    q(C, "What does -l show?", ["Logs", "Only listening sockets", "Local users", "Links"], 1, "Servers waiting for connections."),
    q(C, "What does -n do?", ["Names hosts", "Shows numeric addresses and ports instead of resolving names", "Counts sockets", "Shows new connections"], 1, "Faster and unambiguous."),
    q(C, "What does -p add?", ["Ports only", "The process (name/PID) that owns each socket", "Permissions", "Packets"], 1, "Often needs sudo to see all processes."),
    q(C, "netstat -tulnp is the older equivalent of...", ["ps aux", "ss -tulnp", "lsof -p", "ifconfig"], 1, "ss replaces netstat on modern systems."),
    q(C, "What does lsof -i :8080 show?", ["Files in /8080", "Which process has port 8080 open", "Network speed", "Firewall rules"], 1, "Great for 'port already in use' errors."),
    q(C, "What does ss -tlnp | grep 8080 tell you?", ["The app's logs", "Whether something is listening on port 8080, and what", "The app version", "CPU usage"], 1, "Empty output means nothing is listening."),
    q(C, "What does a socket in LISTEN state mean?", ["It's broken", "A server is waiting for incoming connections on it", "It's closed", "It's sending data"], 1, "That's what a running server looks like."),
    q(C, "What does ESTABLISHED mean?", ["Waiting for connections", "An active connection between two endpoints", "Closed", "Blocked"], 1, "Data can flow both ways."),
    q(C, "An app listens on 0.0.0.0:8080. Who can connect?", ["Only localhost", "Clients on any network interface (subject to firewalls)", "Nobody", "Only IPv6"], 1, "0.0.0.0 means all interfaces."),
    q(C, "An app listens on 127.0.0.1:8080. Who can connect?", ["Anyone", "Only processes on the same machine", "Only the LAN", "Nobody"], 1, "Loopback isn't reachable from outside."),

    q(D, "What does ssh ana@10.0.0.5 do?", ["Pings the host", "Opens a secure shell on 10.0.0.5 as user ana", "Copies files", "Scans ports"], 1, "Remote login."),
    q(D, "What does ssh -i ~/.ssh/prod.pem ec2-user@host do?", ["Installs a key", "Logs in using that private key file", "Imports a cert", "Ignores keys"], 1, "-i picks the identity file."),
    q(D, "What does ssh -p 2222 ana@host do?", ["Uses protocol 2222", "Connects to SSH on port 2222 instead of 22", "Pings port 2222", "Opens 2222 sessions"], 1, "-p sets the port (scp uses -P)."),
    q(D, "What does scp app.jar ana@10.0.0.5:/opt/app/ do?", ["Downloads app.jar", "Copies the local app.jar to /opt/app/ on the remote host", "Moves it", "Deletes it"], 1, "host:path marks the remote side."),
    q(D, "What does scp ana@10.0.0.5:/var/log/app.log . do?", ["Uploads app.log", "Copies the remote log into the current local directory", "Deletes the log", "Tails the log"], 1, ". is the current directory."),
    q(D, "Which scp flag copies a directory?", ["-d", "-r", "-a", "-p"], 1, "Recursive copy."),
    q(D, "What does ping -c 4 db.internal do?", ["Pings forever", "Sends 4 echo requests, then stops and summarises", "Checks 4 ports", "Pings 4 hosts"], 1, "-c sets the count."),
    q(D, "Which commands check what IP address a hostname resolves to?", ["ping only", "nslookup or dig", "ls", "chmod"], 1, "DNS lookup tools."),
    q(D, "What does traceroute api.example.com show?", ["Open ports", "The network hops packets take to reach the host", "DNS records", "TLS certificates"], 1, "Helps locate where traffic stalls."),
    q(D, "What does ssh-keygen do?", ["Logs in", "Creates a new SSH key pair", "Copies keys", "Deletes keys"], 1, "Share the public key; keep the private key secret."),

    q(E, "curl prints a friendly message but the call actually failed with 500. Why might you not notice?", ["curl hides bodies", "Without -i/-v you don't see the status code, and curl exits 0 without -f", "500 isn't an error", "It's cached"], 1, "Check status codes explicitly."),
    q(E, "ping to a server fails. Does that prove its web service is down?", ["Yes", "No — many networks block ICMP while HTTP still works", "Only on Linux", "Only for HTTPS"], 1, "Test the actual service with curl."),
    q(E, "Your app works with curl on the server but not from your laptop. It listens on 127.0.0.1. Why?", ["DNS", "It only accepts local connections — bind to 0.0.0.0", "Wrong browser", "SSL"], 1, "Loopback isn't reachable externally."),
    q(E, "ssh refuses your private key because its permissions are too open. What should they be?", ["777", "600", "755", "644"], 1, "Owner-only access is required."),
    q(E, "'Connection refused' versus a connection timeout — what does each usually mean?", ["The same thing", "Refused: host reachable but nothing listening on the port. Timeout: blocked by a firewall or host unreachable", "Refused means DNS failed", "Timeout means wrong password"], 1, "It tells you where to look next."),
    q(E, "curl fails on an internal HTTPS endpoint with a self-signed certificate. What does -k do?", ["Fixes the certificate", "Skips certificate verification — insecure, only for testing", "Kills the connection", "Keeps the connection alive"], 1, "Trust the proper CA certificate in production."),
  ],
};
