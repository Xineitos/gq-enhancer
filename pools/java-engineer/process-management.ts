import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Viewing Processes: ps, top and pgrep";
const B = "Signals and kill";
const C = "Foreground, Background and Job Control";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "process-management",
  idPrefix: "je.proc",
  questions: [
    q(A, "What is a PID?", ["A port number the process listens on", "The unique id of a running process", "A permission set on the process's files", "The id of the user who started it"], 1, "Commands like kill target PIDs."),
    q(A, "What does ps aux list?", ["Only your own processes in this shell", "All processes for all users, with CPU/memory", "Every open port on the machine", "Every file that's currently open"], 1, "a = all users, u = user format, x = without a terminal too."),
    q(A, "What does ps aux | grep java help you find?", ["Java source files on the disk", "Running Java processes and their PIDs", "The installed Java version", "Ports opened by Java apps"], 1, "Filter the process list."),
    q(A, "What does pgrep -f \"orders-service\" return?", ["The names of matching processes", "PIDs whose full command line matches", "Ports used by the matching processes", "Log lines that mention the service"], 1, "-f matches the whole command line."),
    q(A, "What does top show?", ["A static list printed once and exited", "A live, updating view of processes and resources", "Disk usage for each mounted filesystem", "Network traffic for each interface"], 1, "Interactive monitoring."),
    q(A, "In top, which keys sort by CPU and by memory?", ["C and R", "P and M", "S and T", "1 and 2"], 1, "P = CPU, M = memory, q = quit."),
    q(A, "What is htop?", ["A web server for status pages", "A friendlier, interactive version of top", "A tool that kills hung processes", "A log viewer for system logs"], 1, "It adds colours, scrolling and easier sorting."),
    q(A, "What does ps -ef show?", ["The environment variables of each process", "A full-format listing of every process", "Only processes that have errored", "The files each process has open"], 1, "-e = every process, -f = full format."),
    q(A, "What does ps -p 4821 show?", ["All processes on the machine", "Details for the process with PID 4821", "Whatever is listening on port 4821", "Processes owned by user 4821"], 1, "-p selects specific PIDs."),
    q(A, "What is a PPID?", ["The process's previous PID", "The parent process's id", "The process's priority id", "The id of the port it uses"], 1, "Every process has a parent."),
    q(A, "What do the load average numbers in top or uptime represent?", ["Memory in use, measured in gigabytes", "Runnable processes, averaged over 1/5/15 min", "Disk read and write speed per second", "The number of users currently logged in"], 1, "Compare them with the number of CPU cores."),
    q(A, "In ps or top output, what does the RSS column show?", ["The process's response time", "Resident memory (physical RAM in use)", "Whether it's running as root", "How many times it's been retried"], 1, "Useful for spotting memory-hungry processes."),
    q(A, "Which command lists the processes using the most memory first?", ["ps aux --sort=-%mem | head", "ls -lS /proc | head", "df -h --sort=used", "free -m --by-process"], 0, "Sort by memory descending."),
    q(A, "Which tool can show a Java process's threads to debug 100% CPU?", ["top alone, sorted by CPU", "jstack (a thread dump) for the PID", "grep over the application log", "chmod on the process's jar file"], 1, "Find the busy PID with top, then take a thread dump."),

    q(B, "Which signal does kill send by default?", ["SIGKILL (9)", "SIGTERM (15)", "SIGINT (2)", "SIGHUP (1)"], 1, "SIGTERM asks the process to exit."),
    q(B, "What does SIGTERM do to a well-behaved application?", ["Kills it instantly with no cleanup", "Lets it shut down cleanly via shutdown hooks", "Pauses it until a SIGCONT arrives", "Nothing — apps ignore SIGTERM"], 1, "It's the polite way to stop a process."),
    q(B, "What does kill -9 4821 do?", ["Asks the process politely to stop", "SIGKILL: it ends at once, with no cleanup", "Pauses the process until resumed", "Restarts the process from scratch"], 1, "Use only when SIGTERM doesn't work."),
    q(B, "Can a process catch or ignore SIGKILL?", ["Yes", "No", "Only Java processes", "Only root processes"], 1, "That's why it always works — and why it skips cleanup."),
    q(B, "Which signal does Ctrl+C send?", ["SIGKILL", "SIGINT", "SIGSTOP", "SIGHUP"], 1, "Interrupt from the keyboard."),
    q(B, "What does pkill -f orders-service do?", ["Lists the matching process details", "Signals processes whose command line matches", "Pauses the matching processes", "Prints the PID of the matching process"], 1, "pkill sends SIGTERM by default."),
    q(B, "What does killall java do?", ["Lists every Java process running", "Signals every process named java", "Installs Java from the package manager", "Nothing unless run as root"], 1, "Kills by process name."),
    q(B, "What does kill -l show?", ["The processes currently running", "The list of available signals", "The system's recent log messages", "The locks held by processes"], 1, "Signal names and numbers."),
    q(B, "Many daemons treat SIGHUP as an instruction to...", ["Crash immediately", "Reload their configuration", "Pause until resumed", "Delete their logs"], 1, "Convention, not a rule."),
    q(B, "What does a Spring Boot app do when it receives SIGTERM?", ["It ignores SIGTERM completely", "It runs its shutdown hooks (graceful if configured)", "It restarts itself with the same settings", "It dumps its memory to a file"], 1, "Connections and resources close cleanly."),
    q(B, "What does kill -0 4821 do?", ["Kills the process with no cleanup", "Nothing is sent; it checks the PID exists", "Pauses the process until resumed", "It always errors, since 0 isn't a signal"], 1, "Handy in scripts."),
    q(B, "What do SIGSTOP and SIGCONT do?", ["Kill a process and restart it", "Pause a process and resume it", "Reload its config and log it", "Nothing for running processes"], 1, "Ctrl+Z sends a similar stop signal (SIGTSTP)."),
    q(B, "What is a zombie process?", ["A process frozen waiting for input", "A finished process whose parent hasn't reaped it", "A virus disguised as a system process", "A daemon running with no terminal"], 1, "It holds only a process table entry."),
    q(B, "What happens with kill 99999 when no such process exists?", ["It kills PID 1 instead", "An error: No such process", "It waits until the PID appears", "It creates a process with that PID"], 1, "kill reports the missing PID."),

    q(C, "What does adding & to a command do?", ["Runs the command twice in parallel", "Runs it in the background, freeing the prompt", "Runs the command as the root user", "Logs the command's output to a file"], 1, "e.g. java -jar app.jar &"),
    q(C, "What does jobs list?", ["Every process running on the system", "Background and suspended jobs from this shell", "Cron jobs scheduled for the user", "The shell's recent log output"], 1, "Each has a job number like [1]."),
    q(C, "What does fg %1 do?", ["Kills job 1 in the background", "Brings job 1 to the foreground", "Lists the details of job 1", "Suspends job 1 until resumed"], 1, "%1 refers to job number 1."),
    q(C, "What does Ctrl+Z do to the foreground job?", ["Kills it", "Suspends (pauses) it", "Backgrounds it while running", "Restarts it"], 1, "Use bg or fg afterwards."),
    q(C, "After Ctrl+Z, what does bg %1 do?", ["Kills the suspended job", "Resumes job 1 running in the background", "Brings it back to the foreground", "Lists it with its status"], 1, "The job keeps running without the terminal."),
    q(C, "What is nohup for?", ["Faster startup for long commands", "Keeping a command running after you log out", "Running a command as the root user", "Logging only, with no other effect"], 1, "e.g. nohup java -jar app.jar &"),
    q(C, "Where does nohup send output if you don't redirect it?", ["/dev/null", "nohup.out", "The terminal", "syslog"], 1, "Redirect it yourself to control the log file."),
    q(C, "What does disown do to a background job?", ["Kills the job along with all its children", "Drops it from the job table, so exit won't kill it", "Pauses the job until it's resumed later", "Changes which user owns the running job"], 1, "Another way to keep it alive after logout."),
    q(C, "What does nice -n 10 ./batch.sh do?", ["Runs it faster by raising its priority", "Runs it with a lower CPU priority", "Runs it as the root user", "Delays its start by 10 seconds"], 1, "Higher nice values mean lower priority."),
    q(C, "What does renice change?", ["The name of a running process's file", "The priority of an already-running process", "The signal a process will receive", "The port a process listens on"], 1, "Adjust nice values on the fly."),
    q(C, "Why use screen or tmux on a server?", ["Better colours in the terminal", "Sessions survive disconnects and re-attach", "Faster SSH connections to the server", "Extra security for the session"], 1, "Useful for long-running work."),
    q(C, "How do you manage an app installed as a systemd service?", ["kill and ps, and nothing else", "systemctl start/stop/status app", "nohup java -jar app.jar & each time", "A cron job that restarts the app"], 1, "systemd supervises and restarts services."),
    q(C, "How do you read a systemd service's logs?", ["cat /var/log/app", "journalctl -u app", "tail jobs", "ps aux"], 1, "journalctl reads the systemd journal."),
    q(C, "What does the shell built-in wait do?", ["Sleeps for one second", "Waits for background jobs to finish", "Pauses every process on the system", "Waits for keyboard input"], 1, "Useful at the end of scripts that start parallel jobs."),

    q(D, "Why shouldn't kill -9 be your first choice?", ["It's slower than a normal kill", "It skips cleanup, leaving things half-done", "It doesn't work on Java processes", "It always requires root"], 1, "Try SIGTERM first."),
    q(D, "Why does ps aux | grep java sometimes show an extra line?", ["A hidden Java process that's running", "The grep itself matches 'java'", "A bug in ps when it's piped", "A zombie Java process left behind"], 1, "Use pgrep, or grep [j]ava."),
    q(D, "You start java -jar app.jar & over SSH and then disconnect. What usually happens?", ["It keeps running as normal", "It's killed by the hangup signal", "It pauses until you reconnect", "It restarts automatically"], 1, "Use nohup, tmux/screen or a service."),
    q(D, "A background job writes to stdout. Where does that output go?", ["Nowhere — the output is discarded", "Your terminal, unless redirected", "A log file, created automatically", "The /tmp directory, by default"], 1, "Redirect output for background jobs."),
    q(D, "A job suspended with Ctrl+Z still holds port 8080. Why?", ["Ports are never freed once they're used", "Suspended isn't stopped; it holds resources", "Ctrl+Z actually kills the whole process", "It doesn't hold the port, it's a coincidence"], 1, "Resume and stop it properly, or kill it."),
    q(D, "After a crash, port 8080 is still in use. What's the first step?", ["Reboot the whole server", "Find the process holding it (lsof/ss) and stop it", "Change the app's code to use another port", "Delete the logs and start again"], 1, "Identify, then terminate."),
    q(D, "Closing the terminal that started several foreground/background jobs usually...", ["Does nothing to the running jobs", "Sends them the hangup signal, ending them", "Pauses them until you log in again", "Logs their output to a file"], 1, "Child jobs die with the session unless protected."),
    q(D, "top shows a process at 100% CPU. What do you need before acting on it?", ["Nothing — kill it straight away", "Its PID and what it is (command, owner)", "A reboot of the server first", "Its file size on disk"], 1, "Investigate before killing — it could be an important service."),
  ],
};
