import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "cut: Extract Columns";
const B = "tr: Translate or Delete Characters";
const C = "sed: Stream Editor";
const D = "awk: Fields, Conditions and Totals";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "text-manipulation-commands",
  idPrefix: "je.text",
  questions: [
    q(A, "users.csv has lines like 1,Ana,ana@x.com. What does cut -d',' -f2 users.csv print for that line?", ["1", "Ana", "ana@x.com", "1,Ana"], 1, "-d sets the delimiter and -f2 picks the second field."),
    q(A, "What delimiter does cut use if you don't pass -d?", ["Space", "Comma", "Tab", "Colon"], 2, "cut defaults to tab-separated fields."),
    q(A, "What does cut -d',' -f1,3 print?", ["Fields 1 to 3", "Fields 1 and 3", "Field 13", "Field 1 three times"], 1, "A comma lists individual fields."),
    q(A, "What does cut -c1-3 do?", ["Prints fields 1 to 3 of each line", "Prints the first 3 characters of each line", "Prints the first 3 lines of the file", "Counts the characters in each line"], 1, "-c selects character positions."),
    q(A, "What does cut -d',' -f2- print?", ["Only field 2", "Field 2 through the last field", "Everything except field 2", "Fields 1 and 2"], 1, "An open range runs to the end."),
    q(A, "What does this print?", ["a", "b", "c", "a:b"], 1, "Field 2 split on colons.", `echo "a:b:c" | cut -d: -f2`),
    q(A, "Why is cut a poor choice for output aligned with several spaces between columns?", ["It's far too slow on large output files", "Each space splits a field, so blanks appear", "It can't read from standard input at all", "It only handles comma-separated files"], 1, "awk treats runs of whitespace as one separator."),
    q(A, "What does echo \"a,b\" | cut -d, -f3 print?", ["a,b", "An empty line", "b", "An error"], 1, "The line has the delimiter but no third field, so the field is empty."),
    q(A, "What does GNU cut --complement -d, -f1 print?", ["Only field 1 of each line", "Every field except field 1", "Nothing, since the flag is invalid", "Field 1 with its text reversed"], 1, "--complement inverts the selection."),
    q(A, "What does cut -s -d, -f1 do with lines that contain no comma?", ["Prints them whole", "Skips them", "Errors", "Prints an empty line"], 1, "-s suppresses lines without the delimiter."),
    q(A, "What does cut -c5 print?", ["The 5th field", "The 5th character of each line", "5 lines", "The first 5 characters"], 1, "A single position selects one character."),
    q(A, "What does this print?", ["2026", "12", "07", "2026-12"], 0, "The first hyphen-separated field.", `echo "2026-12-07" | cut -d- -f1`),

    q(B, "Where does tr read its input from?", ["A filename argument", "Standard input only", "The clipboard", "Environment variables"], 1, "Use a pipe or < file with tr."),
    q(B, "What does this print?", ["hello world", "HELLO WORLD", "Hello World", "hELLO wORLD"], 1, "tr maps each lower-case letter to upper case.", `echo "hello world" | tr 'a-z' 'A-Z'`),
    q(B, "What does echo \"a,b,c\" | tr ',' '\\n' produce?", ["a b c on one line, separated by spaces", "a, b and c on separate lines", "abc on one line, with no separators", "An error for the escaped newline"], 1, "Each comma becomes a newline."),
    q(B, "What does this print?", ["2026-12-07", "20261207", "2026 12 07", "-"], 1, "-d deletes the listed characters.", `echo "2026-12-07" | tr -d '-'`),
    q(B, "What does tr -s ' ' do?", ["Removes all spaces from the input", "Squeezes runs of spaces into one space", "Adds a space between each character", "Sorts the words on each line"], 1, "-s squeezes repeated characters."),
    q(B, "What does tr -d '[:digit:]' do?", ["Keeps only digits", "Deletes all digits", "Converts digits to words", "Counts digits"], 1, "[:digit:] is a character class."),
    q(B, "What happens with tr a b notes.txt?", ["Translates the contents of the file", "An error — tr doesn't take a filename", "Writes the translated text into notes.txt", "Prints notes.txt without any changes"], 1, "Use tr a b < notes.txt instead."),
    q(B, "What does this print?", ["hexxy", "helly", "hexlo", "hello"], 0, "l becomes x and o becomes y, character by character.", `echo hello | tr 'lo' 'xy'`),
    q(B, "What does tr -cd '[:alnum:]' do?", ["Deletes every letter and every digit", "Keeps only letters and digits", "Counts the letters and the digits", "Capitalises every letter it finds"], 1, "-c complements the set and -d deletes."),
    q(B, "What does tr translate?", ["Whole words in the input", "Single characters, one-for-one", "Whole lines of the input", "Regular expression matches"], 1, "Use sed for word or pattern replacement."),

    q(C, "What does sed 's/http:/https:/' links.txt do?", ["Replaces every http: in the whole file", "Replaces the first http: per line and prints it", "Edits links.txt in place on disk", "Deletes the lines that contain http:"], 1, "Without g, only the first match per line is replaced."),
    q(C, "What does the g at the end of s/foo/bar/g do?", ["Edits the whole file globally in place", "Replaces every match on each line", "Makes the match ignore case", "Runs a grep before replacing"], 1, "g = all occurrences on the line."),
    q(C, "What does sed -i do?", ["Ignores case", "Edits the file in place", "Interactive mode", "Inverts matches"], 1, "Without -i, sed only prints the result."),
    q(C, "You run sed 's/a/b/g' config.txt without -i. What happens to config.txt?", ["It's changed on disk straight away", "It's unchanged; the result goes to stdout", "It's deleted and recreated", "It's backed up to config.txt.bak"], 1, "Redirect the output or use -i to save."),
    q(C, "What does sed '/^#/d' config.ini do?", ["Deletes the # characters, keeping lines", "Prints the file without lines starting with #", "Adds a # to the start of every line", "Deletes the config.ini file itself"], 1, "d deletes lines matching the address."),
    q(C, "What does sed -n '5,10p' big.log print?", ["Lines 5 and 10", "Lines 5 to 10", "Everything except 5–10", "The first 5 lines"], 1, "-n suppresses default output and p prints the range."),
    q(C, "What does this print?", ["b a a", "b b b", "a a b", "a a a"], 0, "Only the first a is replaced.", `echo "a a a" | sed 's/a/b/'`),
    q(C, "What does this print?", ["b a a", "b b b", "a b a", "a a a"], 1, "g replaces every a on the line.", `echo "a a a" | sed 's/a/b/g'`),
    q(C, "What does sed 's/a/b/2' do?", ["Replaces the first 2 matches on each line", "Replaces only the 2nd match on each line", "Runs the substitution twice", "Replaces matches on line 2 only"], 1, "A number flag targets that occurrence."),
    q(C, "Is sed 's|/usr/local|/opt|' valid?", ["No — s needs slashes as delimiters", "Yes — any character can be the delimiter", "Only when sed runs with -E", "Only in GNU sed, not BSD sed"], 1, "A different delimiter avoids escaping slashes in paths."),
    q(C, "What does sed -i.bak 's/x/y/' file do?", ["Deletes file.bak and edits file", "Edits in place, keeping the original as file.bak", "Writes the edited output only to file.bak", "An error, since -i takes no suffix"], 1, "The suffix creates a backup."),
    q(C, "What does sed '1d' data.csv do?", ["Deletes line 1 from the output, e.g. a header", "Deletes the data.csv file from the disk", "Duplicates line 1 at the top of the output", "Prints only line 1 of the file, nothing more"], 0, "Address 1 is the first line."),
    q(C, "What does sed -n '/ERROR/p' app.log do?", ["Deletes the lines containing ERROR", "Prints only ERROR lines, like grep", "Counts the lines containing ERROR", "Replaces ERROR with an empty string"], 1, "A regex address with p prints matches."),
    q(C, "What does sed 's/^/> /' quote.txt do?", ["Removes > characters from each line", "Adds \"> \" to the start of every line", "Deletes the first character of each line", "Nothing, since ^ isn't replaceable"], 1, "^ matches the start of the line."),

    q(D, "What does awk '{print $2}' access.log print?", ["The second line of the log file", "Field 2 of each line", "The first two lines of the file", "The total number of lines"], 1, "$2 is the second field."),
    q(D, "How does awk split fields by default?", ["By commas, like a CSV parser", "By runs of whitespace", "By tab characters only", "By colons, like /etc/passwd"], 1, "Use -F to change the separator."),
    q(D, "In awk, what is $0?", ["The first field", "The whole current line", "The line number", "The file name"], 1, "Fields start at $1."),
    q(D, "What does NF hold in awk?", ["The current line (record) number", "The number of fields on this line", "The name of the file being read", "The value of the line's last field"], 1, "$NF is the last field itself."),
    q(D, "What does NR hold in awk?", ["The number of fields on the line", "The current record (line) number", "A random number for sampling", "The exit code of the last command"], 1, "NR counts lines read so far."),
    q(D, "What does awk -F',' do?", ["Formats the output with commas", "Uses a comma as the field separator", "Filters out lines containing commas", "Counts the commas on each line"], 1, "-F sets the input field separator."),
    q(D, "access.log lines look like GET /home 200 120. What does awk '$3 == 500 {print $2}' print?", ["Every path in the access log", "Paths of requests whose status is 500", "The number 500, once per line", "Nothing, since $3 is a string"], 1, "The pattern filters lines; the action prints field 2."),
    q(D, "What does awk '{sum += $4} END {print sum}' print?", ["Each line's value of column 4", "The total of column 4 across all lines", "The number of lines in the file", "The value of $4 on the last line"], 1, "END runs once after all input."),
    q(D, "When does an awk BEGIN block run?", ["After every line is processed", "Once, before any input is read", "Once, after all input is read", "Only when an error occurs"], 1, "Good for headers or initialising variables."),
    q(D, "What does awk -F',' 'NR > 1 {print $2}' users.csv do?", ["Prints only the first line", "Skips the header and prints column 2", "Prints the record number of each line", "Prints every column of every line"], 1, "NR > 1 skips the first record."),
    q(D, "What does awk '{print $NF}' print?", ["The number of fields", "The last field of each line", "The first field", "Nothing"], 1, "$NF uses NF as a field index."),
    q(D, "What does awk 'length($0) > 80' file print?", ["Lengths", "Lines longer than 80 characters", "The first 80 characters", "Line 80"], 1, "A pattern with no action prints matching lines."),
    q(D, "What does awk '{print $1, $3}' print?", ["$1 and $3 joined with no space", "Fields 1 and 3, separated by a space", "Fields 1 through 3 of each line", "An error for the comma"], 1, "A comma inserts the output field separator (a space)."),
    q(D, "What does awk -F: '{print $1}' /etc/passwd print?", ["Each user's encrypted password", "Usernames (the first field)", "Each user's home directory", "Each user's login shell"], 1, "/etc/passwd is colon-separated."),
  ],
};
