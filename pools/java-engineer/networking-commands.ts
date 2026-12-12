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
    q(A, "What does curl https://api.example.com/health do?", ["Downloads the response to a file", "Sends a GET and prints the response body", "Pings the host to check it's up", "Opens the URL in a browser"], 1, "GET is curl's default."),
    q(A, "What does curl -i add to the output?", ["Nothing beyond the body", "The response status line and headers", "Timing for each phase of the request", "The cookies the server set"], 1, "-i includes headers with the body."),
    q(A, "What does curl -I do?", ["Ignores errors from the server", "Fetches only the headers (a HEAD request)", "Inserts data into the request body", "Starts an interactive session"], 1, "Quick status and header check."),
    q(A, "Which flag sets the HTTP method, e.g. POST or DELETE?", ["-m", "-X", "-M", "-H"], 1, "-X DELETE, -X PUT ..."),
    q(A, "Which flag adds a request header?", ["-h", "-H", "-d", "-a"], 1, "e.g. -H \"Content-Type: application/json\"."),
    q(A, "What does -d '{\"qty\":2}' do?", ["Downloads that data into a local file", "Sends it as the request body (switching to POST)", "Deletes the matching resource on the server", "Turns on verbose debug output for the data"], 1, "-d implies POST unless -X says otherwise."),
    q(A, "What does curl -v show?", ["Only the version of curl", "The full exchange: headers and TLS", "Nothing beyond the response body", "Only the response body, formatted"], 1, "Great for debugging."),
    q(A, "What does curl -L do?", ["Lists files", "Follows redirects", "Limits speed", "Logs"], 1, "Without -L, curl stops at a 301/302."),
    q(A, "What does curl -o report.pdf URL do?", ["Opens report.pdf after downloading", "Saves the response to report.pdf", "Outputs the headers to report.pdf", "Overwrites the URL with report.pdf"], 1, "-o names the output file."),
    q(A, "What does curl -O URL do?", ["Same as -o with a name you choose", "Saves using the filename from the URL", "Opens it", "Outputs to stderr"], 1, "Capital O keeps the remote name."),
    q(A, "What does curl -s do?", ["Secure mode, forcing HTTPS on the request", "Silent: hides progress and error output", "Saves the response to a file on disk", "Sorts the response's lines before printing"], 1, "Common in scripts."),
    q(A, "What does curl -f change?", ["Follows redirects automatically", "Exits non-zero on HTTP errors like 500", "Forces HTTPS for the request", "Formats JSON responses nicely"], 1, "Otherwise curl 'succeeds' even on a 500."),
    q(A, "Why is curl -sf http://localhost:8080/health used in deploy scripts?", ["It runs faster than a plain curl", "Quiet output plus a failing exit code", "It restarts the app if it's down", "It logs every request to a file"], 1, "Perfect for health checks."),
    q(A, "What does curl -u ana:s3cret URL do?", ["Uploads a file as user ana", "Sends HTTP Basic authentication credentials", "Sets the request's user agent to ana", "Creates a user ana on the server"], 1, "Use HTTPS when sending credentials."),
    q(A, "What does curl --max-time 5 URL do?", ["Retries the request 5 times", "Gives up if it takes over 5 seconds", "Waits 5 seconds before sending", "Caches the response for 5 seconds"], 1, "Prevents scripts hanging."),
    q(A, "What does curl -s -o /dev/null -w \"%{http_code}\" URL print?", ["The response body, without headers", "Only the HTTP status code", "The response headers only", "Nothing at all"], 1, "-w writes out chosen variables."),

    q(B, "Where does wget put a downloaded file by default?", ["Prints it straight to the terminal", "Saves it in the current directory", "Saves it to the /tmp directory", "Saves it to your home directory"], 1, "curl prints by default; wget saves."),
    q(B, "What does wget -O app.jar URL do?", ["Opens it", "Saves the download as app.jar", "Outputs headers", "Overwrites the server"], 1, "Choose the output filename."),
    q(B, "What does wget -c do?", ["Compresses the downloaded file", "Continues (resumes) a partial download", "Counts the bytes downloaded", "Checks the server's certificate"], 1, "Useful for large downloads."),
    q(B, "What does wget -r do?", ["Retries any failed downloads automatically", "Downloads recursively, following links", "Removes the downloaded files afterwards", "Resumes a partially downloaded file"], 1, "Mirrors a site or directory listing."),
    q(B, "By default, how do curl and wget differ in output?", ["They're identical by default", "curl prints the body; wget saves it to a file", "wget prints the body; curl saves it to a file", "Neither produces any output by default"], 1, "Pick the tool that fits the job."),
    q(B, "What does wget -q do?", ["Queues the download for later", "Quiet mode, with no progress output", "Quick mode, with fewer checks", "Quits after the first error"], 1, "Common in scripts."),

    q(C, "What does ss -tlnp show?", ["UDP traffic on every interface", "Listening TCP sockets with ports and processes", "Users who are logged in to the server", "Disk usage for each mount"], 1, "t = TCP, l = listening, n = numeric, p = process."),
    q(C, "In ss and netstat, what do -t and -u select?", ["Time and user", "TCP and UDP", "Top and under", "Threads and users"], 1, "Protocol filters."),
    q(C, "What does -l show?", ["Socket logs for each connection", "Only listening sockets", "Local users with open sockets", "Symbolic links to sockets"], 1, "Servers waiting for connections."),
    q(C, "What does -n do?", ["Resolves host names for addresses", "Numeric addresses and ports, not names", "Counts the sockets per state", "Shows only new connections"], 1, "Faster and unambiguous."),
    q(C, "What does -p add?", ["Only the ports, with no addresses", "The process (name/PID) owning each socket", "The permissions on each socket", "The packets sent on each socket"], 1, "Often needs sudo to see all processes."),
    q(C, "netstat -tulnp is the older equivalent of...", ["ps aux", "ss -tulnp", "lsof -p", "ifconfig"], 1, "ss replaces netstat on modern systems."),
    q(C, "What does lsof -i :8080 show?", ["Files stored under a /8080 folder", "Which process has port 8080 open", "The network speed on port 8080", "Firewall rules for port 8080"], 1, "Great for 'port already in use' errors."),
    q(C, "What does ss -tlnp | grep 8080 tell you?", ["The app's most recent log output", "If something listens on 8080, and what", "The version of the app that's running", "The CPU usage of the running app"], 1, "Empty output means nothing is listening."),
    q(C, "What does a socket in LISTEN state mean?", ["The socket is broken and unusable", "A server is waiting for connections", "The socket has been closed already", "The socket is busy sending data"], 1, "That's what a running server looks like."),
    q(C, "What does ESTABLISHED mean?", ["Waiting for new incoming connections", "An active connection between two ends", "The connection has been closed down", "The connection is blocked by a firewall"], 1, "Data can flow both ways."),
    q(C, "An app listens on 0.0.0.0:8080. Who can connect?", ["Only clients running on the same machine", "Clients on any interface (firewalls permitting)", "Nobody, until a host name is configured", "Only clients that connect over IPv6"], 1, "0.0.0.0 means all interfaces."),
    q(C, "An app listens on 127.0.0.1:8080. Who can connect?", ["Anyone on the network", "Only processes on the same machine", "Only machines on the same LAN", "Nobody at all"], 1, "Loopback isn't reachable from outside."),

    q(D, "What does ssh ana@10.0.0.5 do?", ["Pings 10.0.0.5 as user ana", "Opens a secure shell on 10.0.0.5 as ana", "Copies ana's files to 10.0.0.5", "Scans the ports on 10.0.0.5"], 1, "Remote login."),
    q(D, "What does ssh -i ~/.ssh/prod.pem ec2-user@host do?", ["Installs the key on the server", "Logs in using that private key file", "Imports the certificate into ssh", "Ignores the key and uses a password"], 1, "-i picks the identity file."),
    q(D, "What does ssh -p 2222 ana@host do?", ["Uses SSH protocol version 2222 for the session", "Connects to SSH on port 2222 instead of 22", "Pings port 2222 on the host to check it's open", "Opens 2222 parallel sessions to the host"], 1, "-p sets the port (scp uses -P)."),
    q(D, "What does scp app.jar ana@10.0.0.5:/opt/app/ do?", ["Downloads app.jar from the server", "Copies local app.jar to /opt/app/ on the server", "Moves app.jar, deleting the local copy", "Deletes app.jar from the server"], 1, "host:path marks the remote side."),
    q(D, "What does scp ana@10.0.0.5:/var/log/app.log . do?", ["Uploads the local app.log to the server", "Copies the remote log into the local folder", "Deletes the log file on the remote server", "Tails the log live on the remote server"], 1, ". is the current directory."),
    q(D, "Which scp flag copies a directory?", ["-d", "-r", "-a", "-p"], 1, "Recursive copy."),
    q(D, "What does ping -c 4 db.internal do?", ["Pings the host forever until stopped", "Sends 4 echo requests, then summarises", "Checks 4 ports on the host", "Pings 4 different hosts in turn"], 1, "-c sets the count."),
    q(D, "Which commands check what IP address a hostname resolves to?", ["ping only", "nslookup or dig", "ls", "chmod"], 1, "DNS lookup tools."),
    q(D, "What does traceroute api.example.com show?", ["The ports that are open on the host", "The network hops packets take to it", "The DNS records published for the host", "The TLS certificate the host presents"], 1, "Helps locate where traffic stalls."),
    q(D, "What does ssh-keygen do?", ["Logs in to a server with a key", "Creates a new SSH key pair", "Copies a key to a server", "Deletes an old SSH key"], 1, "Share the public key; keep the private key secret."),

    q(E, "curl prints a friendly message but the call actually failed with 500. Why might you not notice?", ["curl hides the response bodies by default", "The status is hidden, and curl exits 0 without -f", "HTTP doesn't treat 500 as an error at all", "The response was cached from an earlier call"], 1, "Check status codes explicitly."),
    q(E, "ping to a server fails. Does that prove its web service is down?", ["Yes — no ping reply means the service is down", "No — networks often block ICMP but allow HTTP", "Only on Linux servers, not on Windows ones", "Only for HTTPS services, not plain HTTP"], 1, "Test the actual service with curl."),
    q(E, "Your app works with curl on the server but not from your laptop. It listens on 127.0.0.1. Why?", ["DNS can't resolve the server's host name", "It only accepts local connections; bind 0.0.0.0", "You're using the wrong browser to test it", "A problem with the server's SSL certificate"], 1, "Loopback isn't reachable externally."),
    q(E, "ssh refuses your private key because its permissions are too open. What should they be?", ["777", "600", "755", "644"], 1, "Owner-only access is required."),
    q(E, "'Connection refused' versus a connection timeout — what does each usually mean?", ["They mean exactly the same thing", "Refused: nothing listening. Timeout: blocked or unreachable", "Refused means DNS failed; timeout means the port's closed", "Timeout means a wrong password; refused means no route"], 1, "It tells you where to look next."),
    q(E, "curl fails on an internal HTTPS endpoint with a self-signed certificate. What does -k do?", ["Fixes the certificate so it's trusted", "Skips certificate checks — insecure, testing only", "Kills the connection when it's insecure", "Keeps the connection alive for reuse"], 1, "Trust the proper CA certificate in production."),
  ],
};
