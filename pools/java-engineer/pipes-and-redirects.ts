import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Three Standard Streams";
const B = "Redirecting Output and Input";
const C = "2>&1 and Why Order Matters";
const D = "Pipes and tee";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "pipes-and-redirects",
  idPrefix: "je.pipes",
  questions: [
    q(A, "Which file descriptor number is standard input?", ["0", "1", "2", "3"], 0, "stdin = 0."),
    q(A, "Which file descriptor number is standard output?", ["0", "1", "2", "3"], 1, "stdout = 1."),
    q(A, "Which file descriptor number is standard error?", ["0", "1", "2", "3"], 2, "stderr = 2."),
    q(A, "Where do stdout and stderr go by default?", ["A log file", "The terminal", "/dev/null", "The system journal"], 1, "Both appear on screen unless redirected."),
    q(A, "You run cmd > out.txt and still see error messages on screen. Why?", ["The redirect failed", "Only stdout was redirected; errors go to stderr", "The terminal caches them", "out.txt is full"], 1, "Redirect stderr separately."),
    q(A, "Why is having a separate stderr stream useful?", ["It's faster", "Errors can be kept apart from normal output, so data pipelines stay clean", "It's required by bash", "It compresses logs"], 1, "Pipes carry stdout, errors still reach you."),
    q(A, "What does echo \"failed\" >&2 do?", ["Writes to a file named 2", "Writes the message to stderr", "Writes to stdin", "Nothing"], 1, ">&2 redirects stdout to stderr for that command."),
    q(A, "What is /dev/null?", ["A real disk file", "A special file that discards anything written to it", "A device for input", "The root directory"], 1, "Used to silence output."),

    q(B, "What does ls -l > files.txt do?", ["Appends to files.txt", "Writes the listing to files.txt, overwriting it", "Reads from files.txt", "Prints to screen"], 1, "> truncates the target first."),
    q(B, "What does echo \"done\" >> run.log do?", ["Overwrites run.log", "Appends the line to run.log", "Reads run.log", "Deletes run.log"], 1, ">> appends."),
    q(B, "What does java -jar app.jar 2> errors.log do?", ["Sends everything to errors.log", "Sends only stderr to errors.log", "Sends stdout to errors.log", "Runs twice"], 1, "2> redirects descriptor 2."),
    q(B, "What does sort < names.txt do?", ["Writes to names.txt", "Feeds names.txt into sort's stdin", "Deletes names.txt", "Sorts in place"], 1, "< redirects input."),
    q(B, "In bash, what does ./backup.sh &> backup.log do?", ["Only stdout to the log", "Sends both stdout and stderr to backup.log", "Runs in the background", "Appends"], 1, "&> is bash shorthand for both."),
    q(B, "What does ./noisy.sh > /dev/null do?", ["Deletes the script", "Discards normal output (errors still show)", "Discards everything", "Logs everything"], 1, "Only stdout is discarded."),
    q(B, "What does find / -name x 2> /dev/null do?", ["Hides results", "Hides error messages such as 'Permission denied'", "Hides everything", "Speeds up find"], 1, "Results still print; errors vanish."),
    q(B, "What does cat > notes.txt do until you press Ctrl+D?", ["Prints notes.txt", "Writes what you type into notes.txt", "Deletes notes.txt", "Nothing"], 1, "Ctrl+D ends the input."),
    q(B, "What is a here-document (cat << EOF ... EOF) used for?", ["Comments", "Feeding multiple lines of text as stdin to a command", "Defining functions", "Loops"], 1, "Common for writing config files in scripts."),
    q(B, "What does grep ERROR <<< \"$LOG_LINE\" do?", ["Reads a file named LOG_LINE", "Feeds the variable's value to grep as stdin (a here-string)", "Writes to LOG_LINE", "Errors"], 1, "<<< passes a single string."),
    q(B, "What does cmd > out.txt 2> err.txt do?", ["Both to out.txt", "stdout to out.txt and stderr to err.txt", "Both to err.txt", "Nothing"], 1, "Separate files per stream."),
    q(B, "What does set -o noclobber change?", ["Nothing", "Prevents > from overwriting existing files", "Disables pipes", "Hides output"], 1, "Use >| to override deliberately."),
    q(B, "With noclobber on, how do you force an overwrite?", [">>", ">|", "2>", "&>"], 1, ">| bypasses noclobber."),
    q(B, "What does wc -l < access.log print, compared with wc -l access.log?", ["The same plus the file name", "Just the number, without the file name", "Nothing", "An error"], 1, "Reading stdin means wc doesn't know the name."),

    q(C, "What does 2>&1 mean?", ["Send stdout to stderr", "Send stderr to wherever stdout currently points", "Run two commands", "Append"], 1, "Duplicate descriptor 2 from descriptor 1."),
    q(C, "Where does output go with ./job.sh > out.log 2>&1?", ["stdout to the file, stderr to the screen", "Both stdout and stderr to out.log", "Both to the screen", "Nowhere"], 1, "stdout moves first, then stderr follows it."),
    q(C, "Where does output go with ./job.sh 2>&1 > out.log?", ["Both to out.log", "stdout to out.log, stderr still to the terminal", "Both to the terminal", "Nowhere"], 1, "stderr copied stdout before stdout moved."),
    q(C, "What does ./job.sh > /dev/null 2>&1 do?", ["Logs everything", "Silences both normal output and errors", "Silences only errors", "Runs in the background"], 1, "Common in cron jobs."),
    q(C, "In what order does the shell process redirections?", ["Right to left", "Left to right", "All at once", "Randomly"], 1, "That's why 2>&1's position matters."),
    q(C, "What does 1>&2 do?", ["Sends stderr to stdout", "Sends stdout to wherever stderr points", "Closes stdout", "Nothing"], 1, "Used to print messages to stderr."),
    q(C, "Why do cron entries often end with >> /var/log/job.log 2>&1?", ["Style", "To append both output and errors to a log instead of losing them or emailing them", "To speed up cron", "Required syntax"], 1, "You get a full history of runs."),
    q(C, "In bash, what does cmd |& grep warn do?", ["Pipes only stderr", "Pipes both stdout and stderr into grep", "Runs in parallel", "Errors"], 1, "|& is shorthand for 2>&1 |."),
    q(C, "What does ./deploy.sh 2>&1 | tee deploy.log do?", ["Saves only errors", "Shows all output live AND saves it, errors included", "Hides output", "Appends to the script"], 1, "2>&1 merges the streams before the pipe."),
    q(C, "In bash, what does &>> combined.log do?", ["Overwrites", "Appends both stdout and stderr to the file", "Only stderr", "Only stdout"], 1, "The appending form of &>."),

    q(D, "What does the | operator do?", ["Runs commands in parallel unrelated", "Connects the first command's stdout to the next command's stdin", "Joins files", "Redirects to a file"], 1, "The basis of every pipeline."),
    q(D, "Does stderr travel through a | pipe by default?", ["Yes", "No — only stdout does", "Only on errors", "Only with tee"], 1, "Use 2>&1 or |& to include it."),
    q(D, "What does tee do?", ["Splits lines", "Writes its input to a file and also passes it on to stdout", "Counts lines", "Sorts input"], 1, "Named after a T-shaped pipe fitting."),
    q(D, "What does tee -a run.log do?", ["Overwrites run.log", "Appends to run.log while passing input through", "Reads run.log", "Archives it"], 1, "-a = append."),
    q(D, "What does grep ERROR app.log | wc -l output?", ["The ERROR lines", "The number of lines containing ERROR", "Word count", "An error"], 1, "wc -l counts the piped lines."),
    q(D, "What does this pipeline produce?", ["Every error", "The three most common values of field 5 among ERROR lines", "The first three lines", "Nothing"], 1, "Filter, extract, count, rank, take three.", `grep ERROR app.log | awk '{print $5}' | sort | uniq -c | sort -rn | head -3`),
    q(D, "What does xargs do in find . -name \"*.tmp\" | xargs rm?", ["Lists files", "Turns the incoming lines into arguments for rm", "Sorts", "Counts"], 1, "Commands like rm take arguments, not stdin."),
    q(D, "What does head -n 5 file.txt print?", ["The last 5 lines", "The first 5 lines", "5 random lines", "Line 5"], 1, "head shows the start."),
    q(D, "What does tail -f app.log do?", ["Prints the first lines", "Keeps printing new lines as they're added to the log", "Deletes the log", "Formats the log"], 1, "Follow mode — Ctrl+C to stop."),
    q(D, "What does tail -n 20 app.log print?", ["The first 20 lines", "The last 20 lines", "Line 20", "20 random lines"], 1, "tail shows the end."),
    q(D, "By default, whose exit code does a pipeline return?", ["The first command's", "The last command's", "The highest", "Always 0"], 1, "set -o pipefail changes this."),
    q(D, "What does ps aux | grep -c java count?", ["Java files", "Lines in the process list mentioning java", "Threads", "Ports"], 1, "Remember grep may match itself."),

    q(E, "You meant to add a line to config.txt but used > instead of >>. What happened?", ["Nothing", "config.txt was overwritten with just that line", "It errored", "It made a backup"], 1, "> truncates the file."),
    q(E, "What is data.txt after sort data.txt > data.txt?", ["Sorted", "Empty — the shell truncates it before sort reads it", "Unchanged", "Duplicated"], 1, "Write to a temp file, or use sort -o."),
    q(E, "Without set -o pipefail, what happens if the first command in a pipeline fails?", ["The script stops", "It can go unnoticed — the pipeline returns the last command's status", "Bash retries", "An error is printed always"], 1, "pipefail surfaces earlier failures."),
    q(E, "Someone writes cmd 2>&1 > file expecting both streams in the file. What actually happens?", ["Both go to the file", "Only stdout goes to the file; stderr goes to the terminal", "Nothing is written", "Both go to the terminal"], 1, "Put 2>&1 after the file redirect."),
    q(E, "Is cat app.log | grep ERROR different from grep ERROR app.log?", ["Yes, very", "Same result — the cat is unnecessary", "grep can't read files", "cat filters"], 1, "A 'useless use of cat'."),
    q(E, "Why does sudo echo \"x\" > /etc/myapp.conf still fail with 'Permission denied'?", ["sudo is broken", "The redirect is done by your unprivileged shell, not by sudo — use echo x | sudo tee /etc/myapp.conf", "echo can't write", "The file is locked"], 1, "sudo applies to the command, not the shell's redirection."),
  ],
};
