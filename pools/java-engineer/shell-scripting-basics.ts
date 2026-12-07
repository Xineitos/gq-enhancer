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
    q(A, "What does #!/bin/bash on the first line do?", ["It's a comment only", "Tells the system which interpreter runs the script", "Makes it executable", "Imports bash functions"], 1, "It's called the shebang."),
    q(A, "What must you do before running ./deploy.sh directly?", ["Compile it", "Make it executable with chmod +x", "Rename it", "Nothing"], 1, "Otherwise you get 'Permission denied'."),
    q(A, "Why do you type ./deploy.sh rather than deploy.sh?", ["Style", "The current directory usually isn't on PATH, so you give its path", "To run it as root", "To run it twice"], 1, "./ means 'this directory'."),
    q(A, "Which line correctly assigns a variable?", ["NAME = orders", "NAME=orders", "$NAME=orders", "set NAME orders"], 1, "No spaces around =."),
    q(A, "How do you read a variable's value?", ["NAME", "$NAME or ${NAME}", "%NAME%", "@NAME"], 1, "Braces help when text follows: ${NAME}_v2."),
    q(A, "In a script run as ./deploy.sh 2.1, what is $1?", ["deploy.sh", "2.1", "The number of arguments", "Empty"], 1, "$1 is the first argument."),
    q(A, "What does $# hold?", ["The script name", "The number of arguments", "The last exit code", "The PID"], 1, "Use it to check usage."),
    q(A, "What does \"$@\" expand to?", ["The script name", "All arguments, each kept as a separate word", "The argument count", "The last argument"], 1, "Quote it to preserve arguments with spaces."),
    q(A, "What does $0 hold?", ["The first argument", "The script's name/path", "Zero", "The exit code"], 1, "Handy in usage messages."),
    q(A, "What does ${ENV:-dev} give when ENV is unset or empty?", ["Empty", "dev", "An error", "ENV"], 1, "A default value."),
    q(A, "What does export DB_HOST=db.local do?", ["Prints it", "Makes the variable available to programs started from the shell", "Saves it to a file", "Deletes it"], 1, "Child processes inherit exported variables."),
    q(A, "What does read name do in a script?", ["Reads a file called name", "Waits for a line of input and stores it in $name", "Prints name", "Deletes name"], 1, "Interactive input."),

    q(B, "NAME=\"Ana Lopez\". What does echo \"Hi $NAME\" print?", ["Hi $NAME", "Hi Ana Lopez", "Hi Ana", "Error"], 1, "Double quotes expand variables."),
    q(B, "NAME=\"Ana\". What does echo 'Hi $NAME' print?", ["Hi Ana", "Hi $NAME", "Hi", "Error"], 1, "Single quotes keep everything literal."),
    q(B, "What does $(command) do?", ["Runs command in the background", "Runs command and substitutes its output", "Defines a function", "Creates a variable named command"], 1, "Command substitution."),
    q(B, "What is `date` (backticks) in a script?", ["A string", "The older syntax for command substitution", "A comment", "An error"], 1, "$(date) is preferred — it nests cleanly."),
    q(B, "What does TODAY=$(date +%F) store?", ["The time", "Today's date like 2026-12-07", "The text date +%F", "A timestamp in ms"], 1, "%F is YYYY-MM-DD."),
    q(B, "What does echo $((2 + 3)) print?", ["2 + 3", "5", "23", "Error"], 1, "$(( )) does integer arithmetic."),
    q(B, "Why write for f in *.log; do gzip \"$f\"; done with quotes?", ["Style only", "So file names containing spaces aren't split into several words", "To make it faster", "Quotes are required by gzip"], 1, "Always quote variables."),
    q(B, "NAME=orders. What does echo ${#NAME} print?", ["orders", "6", "1", "#NAME"], 1, "${#VAR} is the string length."),
    q(B, "What does COUNT=$(grep -c ERROR app.log) store?", ["The ERROR lines", "The number of lines containing ERROR", "The file name", "An exit code"], 1, "grep -c's output is captured."),
    q(B, "What does echo \"Deploying ${APP}_v2\" need the braces for?", ["Nothing", "Without them the shell looks for a variable named APP_v2", "To make it uppercase", "To quote it"], 1, "Braces mark where the name ends."),

    q(C, "What exit code means success?", ["1", "0", "-1", "255"], 1, "Non-zero means failure."),
    q(C, "What does $? hold?", ["The PID", "The exit code of the last command", "The argument count", "The script name"], 1, "Check it right after the command."),
    q(C, "What does [ -f /opt/app/app.jar ] test?", ["The file is empty", "The path exists and is a regular file", "It's a directory", "It's executable"], 1, "-f = regular file exists."),
    q(C, "What does [ -d logs ] test?", ["logs is a file", "logs exists and is a directory", "logs is empty", "logs is deleted"], 1, "-d = directory."),
    q(C, "What does [ -z \"$VERSION\" ] test?", ["VERSION is zero", "VERSION is an empty string", "VERSION is set", "VERSION is a number"], 1, "-z = zero length."),
    q(C, "What does [ -n \"$VERSION\" ] test?", ["VERSION is a number", "VERSION is non-empty", "VERSION is new", "VERSION is unset"], 1, "-n = non-zero length."),
    q(C, "Which operator compares numbers for 'less than' inside [ ]?", ["<", "-lt", "lt", "--less"], 1, "-eq, -ne, -lt, -le, -gt, -ge."),
    q(C, "Which operator tests string equality inside [ ]?", ["-eq", "=", "-is", "eq"], 1, "= (or == in [[ ]]) for strings; -eq for numbers."),
    q(C, "What does exit 1 at the end of a script signal to its caller?", ["Success", "Failure", "A warning", "Nothing"], 1, "CI pipelines and cron see the non-zero code."),
    q(C, "What does build && deploy do?", ["Runs both always", "Runs deploy only if build succeeds", "Runs deploy only if build fails", "Runs them in parallel"], 1, "&& chains on success."),
    q(C, "What does start_app || echo \"failed\" do?", ["Prints failed always", "Prints failed only if start_app fails", "Runs both in parallel", "Nothing"], 1, "|| runs on failure."),
    q(C, "What does if curl -sf http://localhost:8080/health > /dev/null; then echo up; fi check?", ["The page content", "curl's exit code — up only if the health check succeeds", "The response time", "Nothing"], 1, "if tests a command's exit status."),
    q(C, "What does [[ ]] offer over [ ] in bash?", ["Nothing", "Safer handling of empty variables plus pattern and regex matching", "Faster startup", "POSIX compatibility"], 1, "e.g. [[ $file == *.log ]]."),
    q(C, "What is a case statement useful for?", ["Loops", "Branching on a value matching several patterns", "Arithmetic", "Functions"], 1, "case \"$1\" in start) ... ;; stop) ... ;; esac"),

    q(D, "What does this loop do?", ["Runs df once", "Checks root disk usage on web1, web2 and web3", "Creates servers", "Nothing"], 1, "for iterates over the listed words.", `for server in web1 web2 web3; do
    ssh "$server" "df -h /" | tail -1
done`),
    q(D, "What does for f in /var/log/app/*.log iterate over?", ["One string", "Each .log file in that directory", "Log lines", "Directories"], 1, "The glob expands to file names."),
    q(D, "How many times does this loop body run?", ["2", "3", "4", "Forever"], 1, "retries goes 0, 1, 2, then 3 stops the loop.", `retries=0
while [ $retries -lt 3 ]; do
    retries=$((retries + 1))
done`),
    q(D, "Which is valid bash function syntax?", ["function check_port { ... }", "check_port() { ... }", "Both", "Neither"], 2, "Both forms work in bash."),
    q(D, "What does local do inside a function?", ["Exports a variable", "Keeps the variable private to the function", "Reads input", "Makes it read-only"], 1, "Without local, variables are global to the script."),
    q(D, "Inside a function, what does $1 refer to?", ["The script's first argument", "The function's own first argument", "Nothing", "The function name"], 1, "Functions get their own positional parameters."),
    q(D, "What does return 3 do in a bash function?", ["Returns the string 3 to a variable", "Sets the function's exit status to 3", "Exits the script", "Prints 3"], 1, "Use echo to 'return' data and capture it with $(...)."),
    q(D, "What does for i in {1..5}; do echo $i; done print?", ["{1..5}", "1 2 3 4 5 (each on its own line)", "15", "Error"], 1, "Brace expansion creates the sequence."),

    q(E, "What happens with NAME = \"x\" (spaces around =)?", ["Assigns x", "Error: NAME: command not found — the shell runs NAME as a command", "Assigns an empty value", "Exports NAME"], 1, "No spaces around =."),
    q(E, "Why does if [$x -eq 1] fail?", ["-eq is wrong", "[ needs spaces: [ $x -eq 1 ]", "if needs braces", "x must be quoted only"], 1, "[ is a command and needs separate arguments."),
    q(E, "What does set -e do at the top of a script?", ["Echoes commands", "Stops the script as soon as a command fails", "Exports all variables", "Ignores errors"], 1, "Otherwise scripts keep going after failures."),
    q(E, "What does set -u do?", ["Uppercases output", "Treats using an unset variable as an error", "Updates the shell", "Unsets variables"], 1, "Catches typos like $VERSOIN."),
    q(E, "What does set -o pipefail change?", ["Nothing", "A pipeline fails if any stage fails, not just the last", "Pipes run in parallel", "Disables pipes"], 1, "Often combined as set -euo pipefail."),
    q(E, "A script works in your terminal but fails when cron runs it. Common cause?", ["Cron is broken", "Cron's environment is minimal (different PATH), so use absolute paths and set variables", "Cron ignores scripts", "Wrong file name"], 1, "Don't rely on your interactive shell's setup."),
  ],
};
