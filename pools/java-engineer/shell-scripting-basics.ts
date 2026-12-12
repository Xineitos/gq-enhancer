import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Script Basics and Variables";
const B = "Quoting and Command Substitution";
const C = "Conditionals and Exit Codes";
const D = "Loops and Functions";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "shell-scripting-basics",
  idPrefix: "je.shell",
  questions: [
    q(A, "What does #!/bin/bash on the first line do?", ["It's a comment, ignored by everything", "Tells the system which interpreter to use", "Makes the script file executable", "Imports bash's built-in functions"], 1, "It's called the shebang."),
    q(A, "What must you do before running ./deploy.sh directly?", ["Compile it with bash -c first", "Make it executable with chmod +x", "Rename it to end in .bash", "Nothing — scripts run as-is"], 1, "Otherwise you get 'Permission denied'."),
    q(A, "Why do you type ./deploy.sh rather than deploy.sh?", ["It's only a style convention", "The current folder usually isn't on PATH", "To run the script as the root user", "To run the script twice in a row"], 1, "./ means 'this directory'."),
    q(A, "Which line correctly assigns a variable?", ["NAME = orders", "NAME=orders", "$NAME=orders", "set NAME orders"], 1, "No spaces around =."),
    q(A, "How do you read a variable's value?", ["NAME on its own", "$NAME or ${NAME}", "%NAME% like Windows", "@NAME like PowerShell"], 1, "Braces help when text follows: ${NAME}_v2."),
    q(A, "In a script run as ./deploy.sh 2.1, what is $1?", ["deploy.sh", "2.1", "The number of arguments", "Empty"], 1, "$1 is the first argument."),
    q(A, "What does $# hold?", ["The script name", "The number of arguments", "The last exit code", "The PID"], 1, "Use it to check usage."),
    q(A, "What does \"$@\" expand to?", ["The name of the script that's running", "All arguments, each as its own word", "The number of arguments that were passed", "Only the last argument that was passed"], 1, "Quote it to preserve arguments with spaces."),
    q(A, "What does $0 hold?", ["The first argument", "The script's name/path", "Zero", "The exit code"], 1, "Handy in usage messages."),
    q(A, "What does ${ENV:-dev} give when ENV is unset or empty?", ["Empty", "dev", "An error", "ENV"], 1, "A default value."),
    q(A, "What does export DB_HOST=db.local do?", ["Prints the variable's value", "Passes it to programs started from the shell", "Saves the variable to a config file", "Deletes the variable after use"], 1, "Child processes inherit exported variables."),
    q(A, "What does read name do in a script?", ["Reads a file that's called name", "Waits for input and stores it in $name", "Prints the current value of name", "Deletes the variable called name"], 1, "Interactive input."),

    q(B, "NAME=\"Ana Lopez\". What does echo \"Hi $NAME\" print?", ["Hi $NAME", "Hi Ana Lopez", "Hi Ana", "Error"], 1, "Double quotes expand variables."),
    q(B, "NAME=\"Ana\". What does echo 'Hi $NAME' print?", ["Hi Ana", "Hi $NAME", "Hi", "Error"], 1, "Single quotes keep everything literal."),
    q(B, "What does $(command) do?", ["Runs command in the background", "Runs command and substitutes its output", "Defines a function", "Creates a variable named command"], 1, "Command substitution."),
    q(B, "What is `date` (backticks) in a script?", ["A literal string wrapped in backticks", "The older command-substitution syntax", "A comment that the shell ignores", "A syntax error in modern bash"], 1, "$(date) is preferred — it nests cleanly."),
    q(B, "What does TODAY=$(date +%F) store?", ["The current time of day", "Today's date, like 2026-12-07", "The literal text date +%F", "A timestamp in milliseconds"], 1, "%F is YYYY-MM-DD."),
    q(B, "What does echo $((2 + 3)) print?", ["2 + 3", "5", "23", "Error"], 1, "$(( )) does integer arithmetic."),
    q(B, "Why write for f in *.log; do gzip \"$f\"; done with quotes?", ["It's only a style convention", "So names with spaces aren't split apart", "It makes the loop run noticeably faster", "gzip requires quoted file names"], 1, "Always quote variables."),
    q(B, "NAME=orders. What does echo ${#NAME} print?", ["orders", "6", "1", "#NAME"], 1, "${#VAR} is the string length."),
    q(B, "What does COUNT=$(grep -c ERROR app.log) store?", ["The lines that contain ERROR", "The number of lines containing ERROR", "The name of the log file", "The exit code of grep"], 1, "grep -c's output is captured."),
    q(B, "What does echo \"Deploying ${APP}_v2\" need the braces for?", ["Nothing — they're optional in this case", "Without them bash reads a variable APP_v2", "To convert the value into upper case", "To quote the value so it's safe"], 1, "Braces mark where the name ends."),

    q(C, "What exit code means success?", ["1", "0", "-1", "255"], 1, "Non-zero means failure."),
    q(C, "What does $? hold?", ["The process id of the running script", "The exit code of the last command", "The number of arguments passed in", "The file name of the running script"], 1, "Check it right after the command."),
    q(C, "What does [ -f /opt/app/app.jar ] test?", ["That the file exists but is empty", "That it exists and is a regular file", "That the path points to a directory", "That the file has execute permission"], 1, "-f = regular file exists."),
    q(C, "What does [ -d logs ] test?", ["That logs is a regular file", "That logs exists and is a directory", "That logs is an empty folder", "That logs has been deleted"], 1, "-d = directory."),
    q(C, "What does [ -z \"$VERSION\" ] test?", ["VERSION is zero", "VERSION is an empty string", "VERSION is set", "VERSION is a number"], 1, "-z = zero length."),
    q(C, "What does [ -n \"$VERSION\" ] test?", ["VERSION is a number", "VERSION is non-empty", "VERSION is new", "VERSION is unset"], 1, "-n = non-zero length."),
    q(C, "Which operator compares numbers for 'less than' inside [ ]?", ["<", "-lt", "lt", "--less"], 1, "-eq, -ne, -lt, -le, -gt, -ge."),
    q(C, "Which operator tests string equality inside [ ]?", ["-eq", "=", "-is", "eq"], 1, "= (or == in [[ ]]) for strings; -eq for numbers."),
    q(C, "What does exit 1 at the end of a script signal to its caller?", ["Success", "Failure", "A warning", "Nothing"], 1, "CI pipelines and cron see the non-zero code."),
    q(C, "What does build && deploy do?", ["Runs both always", "Runs deploy only if build succeeds", "Runs deploy only if build fails", "Runs them in parallel"], 1, "&& chains on success."),
    q(C, "What does start_app || echo \"failed\" do?", ["Prints \"failed\" every time", "Prints \"failed\" only if start_app fails", "Runs both commands in parallel", "Nothing — || is a pipe"], 1, "|| runs on failure."),
    q(C, "What does if curl -sf http://localhost:8080/health > /dev/null; then echo up; fi check?", ["The text content of the health page", "curl's exit code — up only on success", "The response time of the health check", "Nothing — the output goes to /dev/null"], 1, "if tests a command's exit status."),
    q(C, "What does [[ ]] offer over [ ] in bash?", ["Nothing — they're identical", "Safer empty-variable handling and regex matching", "Faster startup for scripts that use them", "Better POSIX compatibility than [ ]"], 1, "e.g. [[ $file == *.log ]]."),
    q(C, "What is a case statement useful for?", ["Looping over a list of values one by one", "Branching on a value against patterns", "Doing arithmetic on numeric variables", "Defining functions that can be reused"], 1, "case \"$1\" in start) ... ;; stop) ... ;; esac"),

    q(D, "What does this loop do?", ["Runs df once on the local machine only", "Checks root disk use on web1, web2 and web3", "Creates three new servers named web1 to web3", "Nothing, since the ssh command isn't quoted"], 1, "for iterates over the listed words.", `for server in web1 web2 web3; do
    ssh "$server" "df -h /" | tail -1
done`),
    q(D, "What does for f in /var/log/app/*.log iterate over?", ["One string containing the pattern", "Each .log file in that directory", "Each line of the log files", "Each subdirectory of the folder"], 1, "The glob expands to file names."),
    q(D, "How many times does this loop body run?", ["2", "3", "4", "Forever"], 1, "retries goes 0, 1, 2, then 3 stops the loop.", `retries=0
while [ $retries -lt 3 ]; do
    retries=$((retries + 1))
done`),
    q(D, "Which is valid bash function syntax?", ["function check_port { ... }", "check_port() { ... }", "Both", "Neither"], 2, "Both forms work in bash."),
    q(D, "What does local do inside a function?", ["Exports the variable to child processes", "Keeps the variable private to the function", "Reads the variable's value from input", "Makes the variable read-only"], 1, "Without local, variables are global to the script."),
    q(D, "Inside a function, what does $1 refer to?", ["The script's first argument", "The function's own first argument", "Nothing", "The function name"], 1, "Functions get their own positional parameters."),
    q(D, "What does return 3 do in a bash function?", ["Returns the string 3 to a variable", "Sets the function's exit status to 3", "Exits the script", "Prints 3"], 1, "Use echo to 'return' data and capture it with $(...)."),
    q(D, "What does for i in {1..5}; do echo $i; done print?", ["The literal text {1..5}", "1 2 3 4 5, each on its own line", "15, the sum of the numbers", "A syntax error for the braces"], 1, "Brace expansion creates the sequence."),

    q(E, "What happens with NAME = \"x\" (spaces around =)?", ["It assigns x to NAME as usual", "An error — the shell runs NAME as a command", "It assigns an empty value to NAME", "It exports NAME to child processes"], 1, "No spaces around =."),
    q(E, "Why does if [$x -eq 1] fail?", ["-eq is wrong", "[ needs spaces: [ $x -eq 1 ]", "if needs braces", "x must be quoted only"], 1, "[ is a command and needs separate arguments."),
    q(E, "What does set -e do at the top of a script?", ["Echoes each command before running it", "Stops the script when a command fails", "Exports every variable automatically", "Ignores errors from every command"], 1, "Otherwise scripts keep going after failures."),
    q(E, "What does set -u do?", ["Uppercases the script's output", "Treats using an unset variable as an error", "Updates the shell to a newer version", "Unsets every variable on exit"], 1, "Catches typos like $VERSOIN."),
    q(E, "What does set -o pipefail change?", ["Nothing for normal pipelines", "A pipeline fails if any stage fails", "Pipeline stages run in parallel processes", "Disables pipes inside the script"], 1, "Often combined as set -euo pipefail."),
    q(E, "A script works in your terminal but fails when cron runs it. Common cause?", ["Cron itself is broken on that server", "Cron's environment is minimal (PATH)", "Cron ignores shell scripts entirely", "The script has the wrong file name"], 1, "Don't rely on your interactive shell's setup."),
  ],
};
