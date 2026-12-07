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
    q(A, "What is a PID?", ["A port number", "The unique id of a running process", "A file permission", "A user id"], 1, "Commands like kill target PIDs."),
    q(A, "What does ps aux list?", ["Only your processes", "All processes for all users, with CPU and memory usage", "Open ports", "Files"], 1, "a = all users, u = user format, x = without a terminal too."),
    q(A, "What does ps aux | grep java help you find?", ["Java files", "Running Java processes and their PIDs", "Java's version", "Open ports"], 1, "Filter the process list."),
    q(A, "What does pgrep -f \"orders-service\" return?", ["Process names", "PIDs of processes whose full command line matches", "Ports", "Log lines"], 1, "-f matches the whole command line."),
    q(A, "What does top show?", ["A static list", "A live, continuously updated view of processes and resource usage", "Disk usage", "Network traffic"], 1, "Interactive monitoring."),
    q(A, "In top, which keys sort by CPU and by memory?", ["C and R", "P and M", "S and T", "1 and 2"], 1, "P = CPU, M = memory, q = quit."),
    q(A, "What is htop?", ["A web server", "An interactive, friendlier alternative to top", "A process killer", "A log viewer"], 1, "It adds colours, scrolling and easier sorting."),
    q(A, "What does ps -ef show?", ["Environment variables", "A full-format listing of every process (another common style)", "Only errors", "Files"], 1, "-e = every process, -f = full format."),
    q(A, "What does ps -p 4821 show?", ["All processes", "Details for the process with PID 4821", "Port 4821", "User 4821"], 1, "-p selects specific PIDs."),
    q(A, "What is a PPID?", ["Previous PID", "The parent process's id", "Priority id", "Port id"], 1, "Every process has a parent."),
    q(A, "What do the load average numbers in top or uptime represent?", ["Memory in GB", "The average number of runnable processes over 1, 5 and 15 minutes", "Disk speed", "User count"], 1, "Compare them with the number of CPU cores."),
    q(A, "In ps or top output, what does the RSS column show?", ["Response time", "Resident memory — physical RAM the process is using", "Root status", "Retries"], 1, "Useful for spotting memory-hungry processes."),
    q(A, "Which command lists the processes using the most memory first?", ["ps aux --sort=-%mem | head", "ls -lS", "df -h", "free -m"], 0, "Sort by memory descending."),
    q(A, "Which tool can show a Java process's threads to debug 100% CPU?", ["top only", "jstack (thread dump) for the PID", "grep", "chmod"], 1, "Find the busy PID with top, then take a thread dump."),

    q(B, "Which signal does kill send by default?", ["SIGKILL (9)", "SIGTERM (15)", "SIGINT (2)", "SIGHUP (1)"], 1, "SIGTERM asks the process to exit."),
    q(B, "What does SIGTERM do to a well-behaved application?", ["Kills it instantly", "Lets it shut down cleanly, running its shutdown hooks", "Pauses it", "Nothing"], 1, "It's the polite way to stop a process."),
    q(B, "What does kill -9 4821 do?", ["Asks politely", "Sends SIGKILL — the process is ended immediately with no cleanup", "Pauses it", "Restarts it"], 1, "Use only when SIGTERM doesn't work."),
    q(B, "Can a process catch or ignore SIGKILL?", ["Yes", "No", "Only Java processes", "Only root processes"], 1, "That's why it always works — and why it skips cleanup."),
    q(B, "Which signal does Ctrl+C send?", ["SIGKILL", "SIGINT", "SIGSTOP", "SIGHUP"], 1, "Interrupt from the keyboard."),
    q(B, "What does pkill -f orders-service do?", ["Lists the process", "Signals processes whose command line matches", "Pauses it", "Prints its PID"], 1, "pkill sends SIGTERM by default."),
    q(B, "What does killall java do?", ["Lists Java processes", "Signals every process named java", "Installs Java", "Nothing"], 1, "Kills by process name."),
    q(B, "What does kill -l show?", ["Running processes", "The list of available signals", "Logs", "Locks"], 1, "Signal names and numbers."),
    q(B, "Many daemons treat SIGHUP as an instruction to...", ["Crash", "Reload their configuration", "Pause", "Delete logs"], 1, "Convention, not a rule."),
    q(B, "What does a Spring Boot app do when it receives SIGTERM?", ["Ignores it", "Runs its shutdown hooks (graceful shutdown if configured)", "Restarts", "Dumps memory"], 1, "Connections and resources close cleanly."),
    q(B, "What does kill -0 4821 do?", ["Kills it", "Sends no signal — just checks the process exists and can be signalled", "Pauses it", "Errors always"], 1, "Handy in scripts."),
    q(B, "What do SIGSTOP and SIGCONT do?", ["Kill and restart", "Pause a process and resume it", "Reload and log", "Nothing"], 1, "Ctrl+Z sends a similar stop signal (SIGTSTP)."),
    q(B, "What is a zombie process?", ["A frozen process", "A finished process whose parent hasn't collected its exit status yet", "A virus", "A daemon"], 1, "It holds only a process table entry."),
    q(B, "What happens with kill 99999 when no such process exists?", ["It kills PID 1", "An error: No such process", "It waits", "It creates one"], 1, "kill reports the missing PID."),

    q(C, "What does adding & to a command do?", ["Runs it twice", "Runs it in the background so you get the prompt back", "Runs it as root", "Logs it"], 1, "e.g. java -jar app.jar &"),
    q(C, "What does jobs list?", ["All system processes", "Background and suspended jobs started from this shell", "Cron jobs", "Logs"], 1, "Each has a job number like [1]."),
    q(C, "What does fg %1 do?", ["Kills job 1", "Brings job 1 to the foreground", "Lists job 1", "Suspends job 1"], 1, "%1 refers to job number 1."),
    q(C, "What does Ctrl+Z do to the foreground job?", ["Kills it", "Suspends (pauses) it", "Backgrounds it while running", "Restarts it"], 1, "Use bg or fg afterwards."),
    q(C, "After Ctrl+Z, what does bg %1 do?", ["Kills it", "Resumes job 1 running in the background", "Brings it to the foreground", "Lists it"], 1, "The job keeps running without the terminal."),
    q(C, "What is nohup for?", ["Faster startup", "Keeping a command running after you log out (it ignores the hangup signal)", "Running as root", "Logging only"], 1, "e.g. nohup java -jar app.jar &"),
    q(C, "Where does nohup send output if you don't redirect it?", ["/dev/null", "nohup.out", "The terminal", "syslog"], 1, "Redirect it yourself to control the log file."),
    q(C, "What does disown do to a background job?", ["Kills it", "Removes it from the shell's job table so it won't get the hangup signal when the shell exits", "Pauses it", "Changes its owner"], 1, "Another way to keep it alive after logout."),
    q(C, "What does nice -n 10 ./batch.sh do?", ["Runs it faster", "Runs it with lower CPU priority", "Runs it as root", "Delays it 10 seconds"], 1, "Higher nice values mean lower priority."),
    q(C, "What does renice change?", ["A file name", "The priority of a process that's already running", "A signal", "A port"], 1, "Adjust nice values on the fly."),
    q(C, "Why use screen or tmux on a server?", ["Better colours", "Sessions keep running after disconnect and can be re-attached", "Faster SSH", "Security"], 1, "Useful for long-running work."),
    q(C, "How do you manage an app installed as a systemd service?", ["kill only", "systemctl start/stop/status/restart app", "nohup", "cron"], 1, "systemd supervises and restarts services."),
    q(C, "How do you read a systemd service's logs?", ["cat /var/log/app", "journalctl -u app", "tail jobs", "ps aux"], 1, "journalctl reads the systemd journal."),
    q(C, "What does the shell built-in wait do?", ["Sleeps 1 second", "Waits for background jobs to finish", "Pauses all processes", "Waits for input"], 1, "Useful at the end of scripts that start parallel jobs."),

    q(D, "Why shouldn't kill -9 be your first choice?", ["It's slower", "It skips the app's cleanup — open files and connections can be left in a bad state", "It doesn't work", "It needs root"], 1, "Try SIGTERM first."),
    q(D, "Why does ps aux | grep java sometimes show an extra line?", ["A hidden Java process", "The grep command itself matches 'java'", "A bug", "A zombie"], 1, "Use pgrep, or grep [j]ava."),
    q(D, "You start java -jar app.jar & over SSH and then disconnect. What usually happens?", ["It keeps running", "It's killed by the hangup signal", "It pauses", "It restarts"], 1, "Use nohup, tmux/screen or a service."),
    q(D, "A background job writes to stdout. Where does that output go?", ["Nowhere", "Still to your terminal unless redirected", "A log file automatically", "/tmp"], 1, "Redirect output for background jobs."),
    q(D, "A job suspended with Ctrl+Z still holds port 8080. Why?", ["Ports never free", "Suspended isn't stopped — the process still exists and holds its resources", "Ctrl+Z kills it", "It doesn't"], 1, "Resume and stop it properly, or kill it."),
    q(D, "After a crash, port 8080 is still in use. What's the first step?", ["Reboot", "Find the process holding it (e.g. lsof -i :8080 or ss -tlnp) and stop it", "Change the app's code", "Delete logs"], 1, "Identify, then terminate."),
    q(D, "Closing the terminal that started several foreground/background jobs usually...", ["Does nothing", "Sends them the hangup signal, ending them", "Pauses them", "Logs them"], 1, "Child jobs die with the session unless protected."),
    q(D, "top shows a process at 100% CPU. What do you need before acting on it?", ["Nothing", "Its PID and what it is (command, owner)", "A reboot", "Its file size"], 1, "Investigate before killing — it could be an important service."),
  ],
};
