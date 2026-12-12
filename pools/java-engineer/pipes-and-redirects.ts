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
    q(A, "You run cmd > out.txt and still see error messages on screen. Why?", ["The redirect failed silently in the shell", "Only stdout was redirected; errors use stderr", "The terminal caches messages for a while", "out.txt is full, so the output overflows"], 1, "Redirect stderr separately."),
    q(A, "Why is having a separate stderr stream useful?", ["It makes the program run noticeably faster", "Errors stay apart, keeping pipelines clean", "Bash requires exactly two output streams", "It compresses the log files on the disk"], 1, "Pipes carry stdout, errors still reach you."),
    q(A, "What does echo \"failed\" >&2 do?", ["Writes to a file named 2", "Writes the message to stderr", "Writes to stdin", "Nothing"], 1, ">&2 redirects stdout to stderr for that command."),
    q(A, "What is /dev/null?", ["A real file stored on the boot disk", "A special file that discards all input", "A device that provides random input", "Another name for the root directory"], 1, "Used to silence output."),

    q(B, "What does ls -l > files.txt do?", ["Appends the listing to files.txt", "Writes the listing there, overwriting it", "Reads the file list from files.txt", "Prints the listing to the screen"], 1, "> truncates the target first."),
    q(B, "What does echo \"done\" >> run.log do?", ["Overwrites run.log with the line", "Appends the line to run.log", "Reads the last line of run.log", "Deletes run.log and recreates it"], 1, ">> appends."),
    q(B, "What does java -jar app.jar 2> errors.log do?", ["Sends everything to errors.log", "Sends only stderr to errors.log", "Sends stdout to errors.log", "Runs twice"], 1, "2> redirects descriptor 2."),
    q(B, "What does sort < names.txt do?", ["Writes the sorted output into names.txt", "Feeds names.txt into sort's standard input", "Deletes names.txt once it's sorted", "Sorts names.txt in place"], 1, "< redirects input."),
    q(B, "In bash, what does ./backup.sh &> backup.log do?", ["Sends only stdout to the log file", "Sends both stdout and stderr to backup.log", "Runs the script in the background", "Appends both streams to the log"], 1, "&> is bash shorthand for both."),
    q(B, "What does ./noisy.sh > /dev/null do?", ["Deletes the script after it runs", "Discards normal output; errors still show", "Discards every kind of output", "Logs everything to a file"], 1, "Only stdout is discarded."),
    q(B, "What does find / -name x 2> /dev/null do?", ["Hides the matching results from find", "Hides errors like 'Permission denied'", "Hides every kind of output from find", "Makes find run noticeably faster"], 1, "Results still print; errors vanish."),
    q(B, "What does cat > notes.txt do until you press Ctrl+D?", ["Prints the contents of notes.txt", "Writes whatever you type into notes.txt", "Deletes notes.txt when you're done", "Nothing until a file is named"], 1, "Ctrl+D ends the input."),
    q(B, "What is a here-document (cat << EOF ... EOF) used for?", ["Writing comments inside a shell script", "Feeding several lines to a command's stdin", "Defining functions inside a shell script", "Writing loops on a single line of bash"], 1, "Common for writing config files in scripts."),
    q(B, "What does grep ERROR <<< \"$LOG_LINE\" do?", ["Reads a file named LOG_LINE", "Feeds the variable to grep's stdin", "Writes grep's output into LOG_LINE", "Raises a syntax error in bash"], 1, "<<< passes a single string."),
    q(B, "What does cmd > out.txt 2> err.txt do?", ["Sends both streams to out.txt", "stdout to out.txt, stderr to err.txt", "Sends both streams to err.txt", "Nothing — the second redirect wins"], 1, "Separate files per stream."),
    q(B, "What does set -o noclobber change?", ["Nothing that affects redirection", "Stops > from overwriting existing files", "Disables pipes in the current shell", "Hides all output from commands"], 1, "Use >| to override deliberately."),
    q(B, "With noclobber on, how do you force an overwrite?", [">>", ">|", "2>", "&>"], 1, ">| bypasses noclobber."),
    q(B, "What does wc -l < access.log print, compared with wc -l access.log?", ["The same, plus the file's name", "Just the number, with no file name", "Nothing at all", "An error for the redirect"], 1, "Reading stdin means wc doesn't know the name."),

    q(C, "What does 2>&1 mean?", ["Send stdout to wherever stderr goes", "Send stderr wherever stdout currently points", "Run two commands one after another", "Append output to file number 1"], 1, "Duplicate descriptor 2 from descriptor 1."),
    q(C, "Where does output go with ./job.sh > out.log 2>&1?", ["stdout to the file, stderr to the screen", "Both stdout and stderr to out.log", "Both to the screen", "Nowhere"], 1, "stdout moves first, then stderr follows it."),
    q(C, "Where does output go with ./job.sh 2>&1 > out.log?", ["Both of the streams go into out.log", "stdout to out.log; stderr to the terminal", "Both of the streams go to the terminal", "Nowhere — both streams are discarded"], 1, "stderr copied stdout before stdout moved."),
    q(C, "What does ./job.sh > /dev/null 2>&1 do?", ["Logs everything to /dev/null for later", "Silences both normal output and errors", "Silences only the errors", "Runs the script in the background"], 1, "Common in cron jobs."),
    q(C, "In what order does the shell process redirections?", ["Right to left", "Left to right", "All at once", "Randomly"], 1, "That's why 2>&1's position matters."),
    q(C, "What does 1>&2 do?", ["Sends stderr to wherever stdout goes", "Sends stdout to wherever stderr points", "Closes stdout for the command", "Nothing — it's a no-op"], 1, "Used to print messages to stderr."),
    q(C, "Why do cron entries often end with >> /var/log/job.log 2>&1?", ["It's only a style convention for crontabs", "To keep output and errors, not lose them", "It makes cron run the jobs noticeably faster", "Cron's syntax requires it on every line"], 1, "You get a full history of runs."),
    q(C, "In bash, what does cmd |& grep warn do?", ["Pipes only stderr into grep", "Pipes both stdout and stderr into grep", "Runs grep in parallel with cmd", "It's a syntax error in bash"], 1, "|& is shorthand for 2>&1 |."),
    q(C, "What does ./deploy.sh 2>&1 | tee deploy.log do?", ["Saves only the errors to the log", "Shows all output live and saves it, errors included", "Hides the output and saves it to the log", "Appends the output to the script itself"], 1, "2>&1 merges the streams before the pipe."),
    q(C, "In bash, what does &>> combined.log do?", ["Overwrites the log with both streams", "Appends both stdout and stderr to it", "Appends only stderr to the log", "Appends only stdout to the log"], 1, "The appending form of &>."),

    q(D, "What does the | operator do?", ["Runs unrelated commands in parallel", "Pipes one command's stdout into the next", "Joins two files together into one", "Redirects output to a file"], 1, "The basis of every pipeline."),
    q(D, "Does stderr travel through a | pipe by default?", ["Yes", "No — only stdout does", "Only on errors", "Only with tee"], 1, "Use 2>&1 or |& to include it."),
    q(D, "What does tee do?", ["Splits its input into separate lines", "Writes input to a file and passes it on", "Counts the lines in its input", "Sorts its input before passing it on"], 1, "Named after a T-shaped pipe fitting."),
    q(D, "What does tee -a run.log do?", ["Overwrites run.log with the input", "Appends to run.log while passing input on", "Reads run.log into the pipeline", "Archives run.log before writing"], 1, "-a = append."),
    q(D, "What does grep ERROR app.log | wc -l output?", ["The lines that contain ERROR", "How many lines contain ERROR", "The word count of the file", "An error, since wc can't read pipes"], 1, "wc -l counts the piped lines."),
    q(D, "What does this pipeline produce?", ["Every error line in the log", "The top three values of field 5 among ERROR lines", "The first three lines of the log", "Nothing, since the pipeline is invalid"], 1, "Filter, extract, count, rank, take three.", `grep ERROR app.log | awk '{print $5}' | sort | uniq -c | sort -rn | head -3`),
    q(D, "What does xargs do in find . -name \"*.tmp\" | xargs rm?", ["Lists the matching files", "Turns the incoming lines into arguments for rm", "Sorts the files before removing them", "Counts the files that were found"], 1, "Commands like rm take arguments, not stdin."),
    q(D, "What does head -n 5 file.txt print?", ["The last 5 lines", "The first 5 lines", "5 random lines", "Line 5"], 1, "head shows the start."),
    q(D, "What does tail -f app.log do?", ["Prints the first lines of the log", "Keeps printing new lines as they're added", "Deletes the log once it's read", "Formats the log for easier reading"], 1, "Follow mode — Ctrl+C to stop."),
    q(D, "What does tail -n 20 app.log print?", ["The first 20 lines", "The last 20 lines", "Line 20", "20 random lines"], 1, "tail shows the end."),
    q(D, "By default, whose exit code does a pipeline return?", ["The first command's", "The last command's", "The highest", "Always 0"], 1, "set -o pipefail changes this."),
    q(D, "What does ps aux | grep -c java count?", ["Java source files in the directory", "Process-list lines that mention java", "Threads in each Java process", "Ports opened by Java processes"], 1, "Remember grep may match itself."),

    q(E, "You meant to add a line to config.txt but used > instead of >>. What happened?", ["Nothing — > appends by default", "It was overwritten with just that line", "It raised an error for the file", "It made a backup of the file first"], 1, "> truncates the file."),
    q(E, "What is data.txt after sort data.txt > data.txt?", ["Sorted correctly, as expected", "Empty — the shell truncates it first", "Unchanged by the sort command", "Duplicated, with two copies inside"], 1, "Write to a temp file, or use sort -o."),
    q(E, "Without set -o pipefail, what happens if the first command in a pipeline fails?", ["The script stops on the failure", "It can go unnoticed: the last command's status wins", "Bash retries the failed command", "An error is always printed and the script halts"], 1, "pipefail surfaces earlier failures."),
    q(E, "Someone writes cmd 2>&1 > file expecting both streams in the file. What actually happens?", ["Both of the streams go to the file", "Only stdout reaches the file; stderr doesn't", "Nothing is written anywhere at all", "Both of the streams go to the terminal"], 1, "Put 2>&1 after the file redirect."),
    q(E, "Is cat app.log | grep ERROR different from grep ERROR app.log?", ["Yes — very different results", "Same result — the cat is unnecessary", "Yes — grep can't read files directly", "Yes — cat filters the file first"], 1, "A 'useless use of cat'."),
    q(E, "Why does sudo echo \"x\" > /etc/myapp.conf still fail with 'Permission denied'?", ["sudo is broken on that server", "The shell does the redirect, not sudo", "echo can't write to files at all", "The config file is locked by the app"], 1, "sudo applies to the command, not the shell's redirection."),
  ],
};
