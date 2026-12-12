import type { Lesson } from "../types";

// Java Engineer — Unix Text Processing, System Operations, Shell Scripting
export const javaUnixLessons: Lesson[] = [
  // ── Unix Text Processing ────────────────────────────────────────────────
  {
    slug: "text-manipulation-commands",
    title: "Text Manipulation Commands",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Servers don't have a GUI. When something breaks in production, you're on a terminal reading logs and config files, and sed, awk, cut and tr are how you pull out the lines and columns that matter. Use case 1: Extracting the response time column from a gigabyte access log to find slow requests. Use case 2: Replacing a hostname in every config file during a migration with one sed command. Use case 3: Turning a CSV export into a clean list of email addresses for a support ticket. The GQ gives you a command and some input and asks what it prints.",
      },
      {
        heading: "cut: Extract Columns",
        content:
          "cut pulls fields or characters out of each line. -d sets the delimiter (default is a tab) and -f picks field numbers (1-based, comma-separated or ranges). -c selects character positions instead.",
        code: `# users.csv:  id,name,email
#             1,Ana,ana@x.com
cut -d',' -f2 users.csv        # name column: name, Ana
cut -d',' -f1,3 users.csv      # id and email
cut -c1-3 file.txt             # first 3 characters of each line`,
      },
      {
        heading: "tr: Translate or Delete Characters",
        content:
          "tr reads standard input only (it doesn't take a filename) and replaces or deletes characters one-for-one. -d deletes the listed characters; -s squeezes repeated characters into one.",
        code: `echo "hello world" | tr 'a-z' 'A-Z'    # HELLO WORLD
echo "a,b,c" | tr ',' '\\n'              # one item per line
echo "2026-12-07" | tr -d '-'          # 20261207
echo "too    many   spaces" | tr -s ' ' # too many spaces`,
      },
      {
        heading: "sed: Stream Editor",
        content:
          "sed edits text line by line. The most common command is substitution: s/old/new/ replaces the first match on each line; add g to replace every match on the line. -i edits the file in place, with no undo (without it, sed prints the result and leaves the file unchanged; on macOS/BSD sed, write -i '' instead). sed can also delete lines (d) and print specific lines with -n and p.",
        code: `sed 's/http:/https:/' links.txt        # first match per line, prints result
sed 's/foo/bar/g' file.txt             # every match on each line
sed -i 's/localhost/db.prod/g' app.conf  # edit the file in place
sed '/^#/d' config.ini                 # delete comment lines
sed -n '5,10p' big.log                 # print only lines 5 to 10`,
      },
      {
        heading: "awk: Fields, Conditions and Totals",
        content:
          "awk splits each line into fields ($1, $2, ...; $0 is the whole line, NF is the number of fields, NR is the line number). By default it splits on whitespace; -F sets a different separator. A program is pattern { action }: the action runs on lines matching the pattern. BEGIN and END blocks run before and after all lines — perfect for totals.",
        code: `# access.log:  GET /home 200 120
#              POST /login 500 950
awk '{print $2}' access.log                  # /home, /login
awk '$3 == 500 {print $2}' access.log        # paths that returned 500
awk '{sum += $4} END {print sum}' access.log # total of column 4: 1070
awk -F',' 'NR > 1 {print $2}' users.csv      # skip header, print column 2
awk '{print NF}' file.txt                    # number of fields per line`,
      },
      {
        heading: "Common Traps",
        content:
          "Without g, sed only replaces the first match on each line. Without -i, sed never changes the file. cut can't treat a run of spaces as one delimiter: every extra space starts a new, empty field, so -f2 prints a blank line on space-aligned output — use awk, which treats any run of spaces as one separator. awk field numbers start at 1 — $0 is the whole line, not the first field. tr doesn't accept a filename argument; feed it with < file or a pipe.",
        code: `echo "a a a" | sed 's/a/b/'     # b a a   (first only)
echo "a a a" | sed 's/a/b/g'    # b b b
tr 'a-z' 'A-Z' < notes.txt      # tr reads from stdin`,
      },
    ],
  },
  {
    slug: "filtering-and-sorting",
    title: "Filtering and Sorting",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "grep, sort and uniq answer most \"what's happening on this server?\" questions in one line. Use case 1: Finding every ERROR in today's log and counting how many there are. Use case 2: Listing the top 10 IP addresses hitting an API to spot abuse. Use case 3: Finding which config files mention a deprecated setting across a whole directory tree. The GQ tests grep flags and the classic sort | uniq -c | sort -rn pipeline.",
      },
      {
        heading: "grep: Search for Patterns",
        content:
          "grep prints lines that match a pattern. Useful flags: -i (ignore case), -v (invert — lines that do NOT match), -c (count matching lines), -n (show line numbers), -r (search directories recursively), -l (list only filenames), -w (whole words), -E (extended regex, e.g. alternation with |) and -o (print only the matched part).",
        code: `grep "ERROR" app.log                # lines containing ERROR
grep -i "timeout" app.log           # Timeout, TIMEOUT, timeout...
grep -v "DEBUG" app.log             # everything except DEBUG lines
grep -c "ERROR" app.log             # how many lines contain ERROR
grep -rn "db.host" /etc/myapp/      # recursive, with line numbers
grep -E "ERROR|WARN" app.log        # either word
grep -o "[0-9]\\{3\\}ms" app.log      # only the matched text`,
      },
      {
        heading: "sort: Order Lines",
        content:
          "sort orders lines alphabetically by default. -n sorts numerically (so 10 comes after 9), -r reverses, -k picks the field to sort by, -t sets the field separator, -u removes duplicates and -h understands human sizes like 2K and 1G.",
        code: `sort names.txt                 # alphabetical
sort -n numbers.txt            # numeric: 2, 9, 10 (not 10, 2, 9)
sort -rn numbers.txt           # largest first
sort -t',' -k3 -n users.csv    # by the 3rd comma-separated field
sort -u emails.txt             # sorted, duplicates removed`,
      },
      {
        heading: "uniq: Remove or Count Duplicates",
        content:
          "uniq collapses ADJACENT duplicate lines only, so you almost always sort first. -c prefixes each line with how many times it appeared, -d shows only duplicated lines and -u shows only lines that appear once.",
        code: `sort visitors.txt | uniq            # unique lines
sort visitors.txt | uniq -c         # each line with its count
sort visitors.txt | uniq -d         # only lines that repeat

# Top 5 most frequent IPs (first column of an access log):
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5`,
      },
      {
        heading: "Common Traps",
        content:
          "uniq without sort misses duplicates that aren't next to each other. Plain sort on numbers gives 1, 10, 2 — use -n. grep -c counts matching lines, not total matches (a line with three matches counts once). Forgetting to quote a pattern with spaces or special characters lets the shell split or expand it: grep disk full app.log searches for just \"disk\" and treats full as a file name to open.",
        code: `printf "b\\na\\nb\\n" | uniq          # b a b  (the two b's aren't adjacent)
printf "b\\na\\nb\\n" | sort | uniq   # a b`,
      },
    ],
  },

  // ── Unix System Operations ──────────────────────────────────────────────
  {
    slug: "file-operations",
    title: "File Operations",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Deploying a Java app, rotating logs and cleaning up disk space all come down to copying, moving, finding and archiving files from the command line. Use case 1: Deploying a new JAR by copying it into place and keeping a backup of the old one. Use case 2: Finding and deleting log files older than 30 days before the disk fills up. Use case 3: Bundling a release's config and scripts into a single .tar.gz to ship to another server. The GQ tests cp/mv/rm flags, find expressions and tar options.",
      },
      {
        heading: "Navigating and Listing",
        content:
          "pwd prints the current directory, cd changes it (cd .. goes up, cd ~ goes home, cd - goes back to the previous directory). ls -l shows details (permissions, owner, size, date), -a includes hidden dot-files and -h shows human-readable sizes. Absolute paths start with /; relative paths start from the current directory.",
        code: `pwd                     # /home/ana/app
cd ../logs              # relative: up one, then into logs
ls -lah                 # long format, hidden files, human sizes
mkdir -p releases/v2/config   # -p creates parent directories as needed`,
      },
      {
        heading: "cp, mv and rm",
        content:
          "cp copies files; -r copies directories recursively and -p preserves timestamps and permissions. mv moves or renames (it's the same operation). rm deletes — there is no recycle bin. rm -r removes directories, -f skips confirmation and ignores missing files, and -i asks before each deletion. rmdir only removes empty directories.",
        code: `cp app.jar app.jar.bak          # back up
cp -r config/ /opt/app/config/  # copy a directory
mv app-2.0.jar app.jar          # rename
mv *.log archive/               # move all .log files
rm old.txt                      # delete a file
rm -r build/                    # delete a directory and its contents
rm -i *.tmp                     # ask before each`,
      },
      {
        heading: "find: Search by Name, Type, Size and Age",
        content:
          "find walks a directory tree and matches files by criteria: -name (pattern, quote it), -iname (case-insensitive), -type f or d (file or directory), -size +100M, -mtime +30 (modified more than 30 days ago) or -mtime -1 (within the last day). -exec runs a command on each result ({} is the file, end with \\;), and -delete removes matches.",
        code: `find . -name "*.java"                   # all Java files under here
find /var/log -type f -name "*.log" -mtime +30   # logs older than 30 days
find /var/log -name "*.log" -mtime +30 -delete    # ...and delete them
find . -type f -size +100M              # files bigger than 100 MB
find . -name "*.tmp" -exec rm {} \\;     # run rm on each match`,
      },
      {
        heading: "tar and gzip: Archiving",
        content:
          "tar bundles files into one archive. The key letters: c (create), x (extract), t (list contents), f (the archive filename — must come right before it), v (verbose), z (gzip compression). -C extracts into a different directory. gzip/gunzip compress or decompress a single file.",
        code: `tar -czvf release.tar.gz app.jar config/   # create a gzipped archive
tar -tzf release.tar.gz                     # list what's inside
tar -xzf release.tar.gz                     # extract here
tar -xzf release.tar.gz -C /opt/app         # extract into /opt/app
gzip server.log                             # → server.log.gz (original replaced)`,
      },
      {
        heading: "Common Traps",
        content:
          "rm -rf with a mistyped or empty variable can delete far more than intended: if DIR is empty, rm -rf $DIR/ becomes rm -rf / (everything). cp and mv silently overwrite an existing target, so the old file is lost — use -i (ask) or -n (never overwrite). Unquoted find patterns like find . -name *.log are expanded by the shell before find sees them: with one a.log in the current folder, find searches only for a.log; with several, it fails with \"paths must precede expression\". In tar, f takes the very next word as the archive name, so tar -cfz archive.tar.gz creates an archive called z and then fails looking for a file named archive.tar.gz.",
      },
    ],
  },
  {
    slug: "process-management",
    title: "Process Management",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "When a Java service hangs, eats all the CPU or won't release a port, you need to find its process and deal with it. Use case 1: Finding the PID of a stuck Spring Boot app with ps and stopping it gracefully with kill. Use case 2: Using top to see which process is pinning the CPU at 100% during an incident. Use case 3: Starting a long-running batch job in the background with nohup so it keeps going after you log out. The GQ tests ps, kill signals and job control.",
      },
      {
        heading: "Viewing Processes: ps, top and pgrep",
        content:
          "Every running program is a process with a process ID (PID). ps aux lists all processes with user, PID, CPU and memory usage. top (or htop) shows a live, sorted view. pgrep prints just the PIDs matching a name, ready to pass to kill, which makes it handy in scripts.",
        code: `ps aux                       # all processes, all users
ps aux | grep java           # find the Java process
pgrep -f "orders-service"    # PID(s) whose command line matches
top                          # live view; press P (CPU) or M (memory) to sort, q to quit`,
      },
      {
        heading: "Signals and kill",
        content:
          "kill sends a signal to a process — it doesn't always kill it. The default is SIGTERM (15), which asks the process to shut down cleanly (a Spring Boot app runs its shutdown hooks). SIGKILL (9) forcibly ends it immediately — the process can't catch it, so it gets no chance to close database connections or finish writing files. Use it only when SIGTERM fails. SIGINT (2) is what Ctrl+C sends. pkill and killall send signals by name.",
        code: `kill 4821          # SIGTERM — polite shutdown
kill -15 4821      # same thing, explicit
kill -9 4821       # SIGKILL — forced, no cleanup
pkill -f orders-service   # signal by matching name`,
      },
      {
        heading: "Foreground, Background and Job Control",
        content:
          "Adding & starts a command in the background so you get your prompt back. Ctrl+Z suspends the foreground job; bg resumes it in the background, fg brings it back to the foreground and jobs lists your jobs. Background jobs can still be killed when your session ends: a dropped connection or closed terminal sends them SIGHUP (the \"hangup\" signal), and some servers kill all of a user's processes at logout. nohup makes the command ignore SIGHUP (a systemd service or tmux also works); if you don't redirect its output yourself, it goes to nohup.out.",
        code: `java -jar app.jar &              # run in the background
jobs                             # [1]+ Running  java -jar app.jar &
fg %1                            # bring job 1 to the foreground
# Ctrl+Z                         # suspend it
bg %1                            # resume it in the background

nohup java -jar app.jar > app.log 2>&1 &   # survives logout`,
      },
      {
        heading: "Common Traps",
        content:
          "Reaching for kill -9 first skips the app's cleanup — open connections and half-written files can be left behind. ps aux | grep java also matches the grep command itself, so you see a line even when no Java app is running (use pgrep, or grep [j]ava). A process started with & in an SSH session is usually killed when the connection drops unless you use nohup, screen/tmux or a systemd service.",
      },
    ],
  },
  {
    slug: "file-permissions",
    title: "File Permissions",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Permissions decide who can read, change or run each file — they protect secrets and are behind the very common \"Permission denied\" error. Use case 1: Making a deploy script executable with chmod +x before it can run. Use case 2: Locking down a file holding database credentials so only the app's user can read it (chmod 600). Use case 3: Changing ownership of a directory to the service account that runs the Java app with chown. The GQ asks you to read an ls -l permission string and to convert between symbolic and numeric chmod.",
      },
      {
        heading: "Reading Permissions",
        content:
          "ls -l shows a 10-character string. The first character is the type (- file, d directory, l link). Then three groups of rwx for the owner (user), the group and others. r = read, w = write, x = execute (for a directory, x means you can enter it and r means you can list it).",
        code: `ls -l deploy.sh
-rwxr-x---  1 ana devs  512 Dec 7 10:00 deploy.sh
# -      regular file
# rwx    owner (ana): read, write, execute
# r-x    group (devs): read, execute
# ---    others: nothing`,
      },
      {
        heading: "chmod: Numeric (Octal) Mode",
        content:
          "Each permission has a value: r = 4, w = 2, x = 1. Add them per group to get a digit, and write three digits for owner, group and others. 755 = rwxr-xr-x (typical for scripts and directories), 644 = rw-r--r-- (typical for regular files), 600 = rw------- (private files like keys), 700 = rwx------ (private scripts or directories).",
        code: `chmod 755 deploy.sh     # rwxr-xr-x
chmod 644 config.yml    # rw-r--r--
chmod 600 secrets.env   # rw-------  only the owner can read/write
chmod -R 750 /opt/app   # recursively: rwxr-x---`,
      },
      {
        heading: "chmod: Symbolic Mode",
        content:
          "Symbolic mode changes specific bits without restating everything: who (u user/owner, g group, o others, a all) + an operator (+ add, - remove, = set exactly) + permissions.",
        code: `chmod +x run.sh          # add execute for everyone (bits your umask blocks are skipped)
chmod u+x,g-w file       # owner gains execute, group loses write
chmod o-rwx secrets.env  # others get nothing
chmod g=r report.txt     # group is set to read only`,
      },
      {
        heading: "chown, chgrp and umask",
        content:
          "chown changes the owner (and optionally the group with owner:group); -R applies it recursively. Changing ownership usually requires sudo, because only root may give a file to another user. umask sets which permissions are removed from newly created files (which start from 666, directories from 777): with the common umask 022, new files get 644 and new directories get 755. It removes bits rather than subtracting numbers — umask 033 still gives files 644, not 633.",
        code: `sudo chown appuser app.jar           # change owner
sudo chown -R appuser:appgroup /opt/app
chgrp devs shared/                   # change group only

umask            # 0022
touch new.txt    # created as -rw-r--r-- (666 with 022's bits removed)
mkdir newdir     # created as drwxr-xr-x (777 with 022's bits removed)`,
      },
      {
        heading: "Common Traps",
        content:
          "chmod 777 \"fixes\" permission errors by letting every user on the machine write the file — a security hole: any compromised account could add its own commands to a script your service then runs. Never do it in production. A script without the x bit gives \"Permission denied\" even if you own it (or run it as bash script.sh instead). Removing x from a directory stops people entering it even if they can read the files inside. umask takes permissions away (it removes bits rather than subtracting numbers); it doesn't set them directly.",
      },
    ],
  },
  {
    slug: "networking-commands",
    title: "Networking Commands",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Most production issues in a distributed system are really network issues: a service can't reach the database, a port is already taken, an API is slow. These commands let you test each hop yourself. Use case 1: Using curl to call a health endpoint and see the exact status code and headers a service returns. Use case 2: Using netstat or ss to see whether your app is actually listening on port 8080, or what's already using it. Use case 3: Using ssh and scp to log into a server and copy a log file back for analysis. The GQ tests what each command is for and its common flags.",
      },
      {
        heading: "curl: Talk to HTTP APIs",
        content:
          "curl sends HTTP requests from the terminal. -X sets the method, -H adds a header, -d sends a body (and switches to POST; it labels the body as form data, so add -H \"Content-Type: application/json\" for JSON), -i includes response headers, -I fetches headers only, -v shows the full exchange, -L follows redirects, -o saves to a file and -s silences progress output.",
        code: `curl https://api.example.com/health                  # GET
curl -i https://api.example.com/orders/42            # include status + headers
curl -X POST https://api.example.com/orders \\
     -H "Content-Type: application/json" \\
     -d '{"item":"book","qty":2}'                     # POST JSON
curl -s -o report.pdf https://example.com/report     # quietly save to a file
curl -v https://api.example.com                      # debug the full exchange`,
      },
      {
        heading: "wget: Download Files",
        content:
          "wget is built for downloading. It saves to a file by default (curl prints to the terminal), can resume an interrupted download with -c and can download recursively.",
        code: `wget https://repo.example.com/app-2.0.jar      # saves app-2.0.jar
wget -O app.jar https://repo.example.com/latest   # choose the filename
wget -c https://example.com/big.iso            # resume a partial download`,
      },
      {
        heading: "netstat and ss: Ports and Connections",
        content:
          "netstat (older) and ss (modern replacement) show listening ports and open connections. The common flags are -t (TCP), -u (UDP), -l (listening only), -n (numeric — don't resolve names) and -p (show the owning process — needs sudo to see processes owned by other users). lsof -i :8080 is another way to see what's using a port.",
        code: `ss -tlnp                  # TCP ports in LISTEN state, numeric, with process
netstat -tulnp            # same idea with netstat
ss -tlnp | grep 8080      # is anything listening on 8080?
lsof -i :8080             # which process holds port 8080`,
      },
      {
        heading: "ssh and scp: Remote Access",
        content:
          "ssh opens a secure shell on a remote machine; -i picks a private key file and -p a non-default port. scp copies files over SSH using the same syntax as cp, with host:path for the remote side. ping checks basic reachability and nslookup/dig check DNS resolution.",
        code: `ssh ana@10.0.0.5                       # log in
ssh -i ~/.ssh/prod.pem ec2-user@prod-host
scp app.jar ana@10.0.0.5:/opt/app/      # copy local → remote
scp ana@10.0.0.5:/var/log/app.log .     # copy remote → here
ping -c 4 db.internal                   # 4 packets then stop
nslookup api.example.com                # what IP does this name resolve to?`,
      },
      {
        heading: "Common Traps",
        content:
          "curl without -i or -v only shows the body, so a 500 error can look like success if the body is a friendly message. ping failing doesn't prove a service is down — many networks block ICMP (the protocol ping uses) while HTTP works fine. An app bound to 127.0.0.1 is only reachable from the same machine; bind to 0.0.0.0 to accept outside connections. SSH private keys need strict permissions (chmod 600) or ssh refuses to use them, because a key other users can read is no longer secret.",
      },
    ],
  },

  // ── Unix Shell Scripting ────────────────────────────────────────────────
  {
    slug: "shell-scripting-basics",
    title: "Shell Scripting Basics",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Anything you type in the terminal more than twice belongs in a script: deployments, health checks, backups and cleanup jobs. Use case 1: A deploy script that stops the app, swaps in the new JAR, starts it and checks the health endpoint. Use case 2: A nightly cron job that backs up the database and deletes backups older than a week. Use case 3: A script that loops over a list of servers and checks disk space on each. The GQ tests variables, quoting, conditionals, loops, command substitution and exit codes.",
      },
      {
        heading: "Script Basics and Variables",
        content:
          "A script starts with a shebang (#!/bin/bash) that says which shell runs it, and must be executable (chmod +x). Assign variables with no spaces around = (name=value). Read them with $name or ${name}. Script arguments are $1, $2...; $# is the argument count, $@ is all arguments and $0 is the script name.",
        code: `#!/bin/bash
APP_NAME="orders"
VERSION=$1                 # first argument
echo "Deploying \${APP_NAME} version \${VERSION}"
echo "Got $# arguments"

# ./deploy.sh 2.1  →  Deploying orders version 2.1`,
      },
      {
        heading: "Quoting and Command Substitution",
        content:
          "Double quotes expand variables but keep spaces together, single quotes keep everything literal. Always double-quote variables: unquoted, a value with spaces is split into separate words, so with FILE=\"my report.txt\", rm $FILE tries to delete two files, my and report.txt. $(command) runs a command and inserts its output, which you can store in a variable.",
        code: `NAME="Ana Lopez"
echo "Hi $NAME"       # Hi Ana Lopez
echo 'Hi $NAME'       # Hi $NAME   (literal)

TODAY=$(date +%F)
COUNT=$(grep -c ERROR app.log)
echo "$COUNT errors on $TODAY"`,
      },
      {
        heading: "Conditionals and Exit Codes",
        content:
          "Every command returns an exit code: 0 means success, anything else means failure. $? holds the last command's exit code. if runs a command and checks its exit code; [ ] tests conditions ([[ ]] is bash's safer version, which doesn't word-split variables). File tests: -f (a regular file exists), -d (a directory exists), -z (string is empty). Numbers compare with -eq, -ne, -lt, -gt; strings with = and !=. exit N ends the script with a code.",
        code: `if [ -f /opt/app/app.jar ]; then
    echo "JAR found"
else
    echo "Missing JAR" >&2
    exit 1                       # signal failure to the caller
fi

if [ "$#" -lt 1 ]; then
    echo "Usage: $0 <version>"; exit 1
fi

if curl -sf http://localhost:8080/health > /dev/null; then
    echo "healthy"               # curl -f returns non-zero on HTTP errors
fi`,
      },
      {
        heading: "Loops and Functions",
        content:
          "for loops iterate over a list of words, files or a range; while loops repeat while a condition is true. Functions group commands; inside a function, $1, $2 are the function's own arguments and local keeps variables private to it.",
        code: `for server in web1 web2 web3; do
    ssh "$server" "df -h /" | tail -1
done

for f in /var/log/app/*.log; do
    gzip "$f"
done

retries=0
while [ $retries -lt 3 ]; do
    retries=$((retries + 1))      # arithmetic with $(( ))
done

check_port() {
    local port=$1
    ss -tln | grep -q ":$port " && echo "$port open" || echo "$port closed"
}
check_port 8080`,
      },
      {
        heading: "Common Traps",
        content:
          "Spaces around = (NAME = x) make the shell treat NAME as a command, so you get \"NAME: command not found\" and the variable is never set. Unquoted variables break on file names with spaces. [ needs spaces inside the brackets: [$x -eq 1] fails. By default a script keeps going after a command fails — a failed cp of the new JAR still lets the next line restart the app on the old one. Add set -euo pipefail at the top to stop on errors, unset variables and failures inside pipelines.",
        code: `#!/bin/bash
set -euo pipefail       # stop on error, unset variable, or failed pipe stage

NAME="x"                # correct
# NAME = "x"            # error: NAME: command not found`,
      },
    ],
  },
  {
    slug: "pipes-and-redirects",
    title: "Pipes and Redirects",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Unix tools each do one small job; pipes and redirects connect them into powerful one-liners and control where output goes. Use case 1: Chaining grep, awk, sort and uniq to find the most common error in a log in one line. Use case 2: Sending a script's normal output to one file and its errors to another, so failures are easy to find. Use case 3: Silencing noisy output from a cron job with > /dev/null 2>&1. The GQ tests the redirect operators and especially the order of 2>&1.",
      },
      {
        heading: "The Three Standard Streams",
        content:
          "Every process has three streams: standard input (stdin, file descriptor 0), standard output (stdout, 1) and standard error (stderr, 2). By default stdin is the keyboard and both stdout and stderr go to the terminal — which is why errors still show up on screen when you redirect only stdout.",
      },
      {
        heading: "Redirecting Output and Input",
        content:
          "> sends stdout to a file, overwriting it. >> appends instead. 2> redirects stderr. < feeds a file into stdin. &> (bash) sends both stdout and stderr to the same file. /dev/null is a special file that discards everything written to it.",
        code: `ls -l > files.txt          # overwrite files.txt with the listing
echo "done" >> run.log     # append a line
java -jar app.jar 2> errors.log     # only errors to the file
sort < names.txt           # sort reads from the file
./backup.sh &> backup.log  # stdout and stderr together
./noisy.sh > /dev/null     # discard normal output`,
      },
      {
        heading: "2>&1 and Why Order Matters",
        content:
          "2>&1 means \"send stderr wherever stdout is pointing right now\". Redirections are processed left to right, so command > out.log 2>&1 first points stdout at the file and then stderr at the same place — both go to the file. command 2>&1 > out.log points stderr at the terminal (where stdout was at that moment) and only then moves stdout to the file, so errors still appear on screen.",
        code: `./job.sh > out.log 2>&1     # both stdout and stderr → out.log
./job.sh 2>&1 > out.log     # stdout → out.log, stderr → terminal
./job.sh > /dev/null 2>&1   # completely silent (common in cron)`,
      },
      {
        heading: "Pipes and tee",
        content:
          "| connects the stdout of one command to the stdin of the next. Only stdout goes through a pipe — stderr still goes to the terminal unless you add 2>&1 (or |&). tee writes its input to a file and passes it on, so you can save and keep viewing at the same time.",
        code: `grep ERROR app.log | awk '{print $5}' | sort | uniq -c | sort -rn | head -3
# top 3 most common error codes

./deploy.sh 2>&1 | tee deploy.log    # see output live AND save it
cat access.log | wc -l               # count lines (wc -l < access.log also works)`,
      },
      {
        heading: "Common Traps",
        content:
          "Using > when you meant >> wipes the existing file. sort file > file empties the file before sort reads it, because the shell truncates it first — write to a temporary file instead. In a pipeline, the exit code is the last command's by default, so a failing first stage goes unnoticed: grep ERROR missing.log | sort reports success because sort succeeded, and an if or && carries on. set -o pipefail fixes that.",
        code: `sort data.txt > data.txt          # data.txt ends up EMPTY
sort data.txt > sorted.txt && mv sorted.txt data.txt   # safe`,
      },
    ],
  },
];
