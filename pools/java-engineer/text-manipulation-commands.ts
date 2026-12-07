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
    q(A, "What does cut -c1-3 do?", ["Prints fields 1–3", "Prints the first 3 characters of each line", "Prints 3 lines", "Counts characters"], 1, "-c selects character positions."),
    q(A, "What does cut -d',' -f2- print?", ["Only field 2", "Field 2 through the last field", "Everything except field 2", "Fields 1 and 2"], 1, "An open range runs to the end."),
    q(A, "What does this print?", ["a", "b", "c", "a:b"], 1, "Field 2 split on colons.", `echo "a:b:c" | cut -d: -f2`),
    q(A, "Why is cut a poor choice for output aligned with several spaces between columns?", ["It's too slow", "It treats every single space as a separator, so empty fields appear", "It can't read stdin", "It only handles commas"], 1, "awk treats runs of whitespace as one separator."),
    q(A, "What does echo \"a,b\" | cut -d, -f3 print?", ["a,b", "An empty line", "b", "An error"], 1, "The line has the delimiter but no third field, so the field is empty."),
    q(A, "What does GNU cut --complement -d, -f1 print?", ["Only field 1", "Every field except field 1", "Nothing", "Field 1 reversed"], 1, "--complement inverts the selection."),
    q(A, "What does cut -s -d, -f1 do with lines that contain no comma?", ["Prints them whole", "Skips them", "Errors", "Prints an empty line"], 1, "-s suppresses lines without the delimiter."),
    q(A, "What does cut -c5 print?", ["The 5th field", "The 5th character of each line", "5 lines", "The first 5 characters"], 1, "A single position selects one character."),
    q(A, "What does this print?", ["2026", "12", "07", "2026-12"], 0, "The first hyphen-separated field.", `echo "2026-12-07" | cut -d- -f1`),

    q(B, "Where does tr read its input from?", ["A filename argument", "Standard input only", "The clipboard", "Environment variables"], 1, "Use a pipe or < file with tr."),
    q(B, "What does this print?", ["hello world", "HELLO WORLD", "Hello World", "hELLO wORLD"], 1, "tr maps each lower-case letter to upper case.", `echo "hello world" | tr 'a-z' 'A-Z'`),
    q(B, "What does echo \"a,b,c\" | tr ',' '\\n' produce?", ["a b c on one line", "a, b and c on separate lines", "abc", "An error"], 1, "Each comma becomes a newline."),
    q(B, "What does this print?", ["2026-12-07", "20261207", "2026 12 07", "-"], 1, "-d deletes the listed characters.", `echo "2026-12-07" | tr -d '-'`),
    q(B, "What does tr -s ' ' do?", ["Removes all spaces", "Squeezes runs of spaces into a single space", "Adds spaces", "Sorts words"], 1, "-s squeezes repeated characters."),
    q(B, "What does tr -d '[:digit:]' do?", ["Keeps only digits", "Deletes all digits", "Converts digits to words", "Counts digits"], 1, "[:digit:] is a character class."),
    q(B, "What happens with tr a b notes.txt?", ["Translates the file", "Error — tr doesn't accept a filename (extra operand)", "Writes to notes.txt", "Prints notes.txt"], 1, "Use tr a b < notes.txt instead."),
    q(B, "What does this print?", ["hexxy", "helly", "hexlo", "hello"], 0, "l becomes x and o becomes y, character by character.", `echo hello | tr 'lo' 'xy'`),
    q(B, "What does tr -cd '[:alnum:]' do?", ["Deletes letters and digits", "Deletes everything EXCEPT letters and digits", "Counts characters", "Capitalises"], 1, "-c complements the set and -d deletes."),
    q(B, "What does tr translate?", ["Whole words", "Individual characters, one-for-one", "Lines", "Regex matches"], 1, "Use sed for word or pattern replacement."),

    q(C, "What does sed 's/http:/https:/' links.txt do?", ["Replaces every http: in the file", "Replaces the first http: on each line and prints the result", "Edits the file in place", "Deletes lines with http:"], 1, "Without g, only the first match per line is replaced."),
    q(C, "What does the g at the end of s/foo/bar/g do?", ["Global file edit", "Replaces every match on each line", "Ignores case", "Greps first"], 1, "g = all occurrences on the line."),
    q(C, "What does sed -i do?", ["Ignores case", "Edits the file in place", "Interactive mode", "Inverts matches"], 1, "Without -i, sed only prints the result."),
    q(C, "You run sed 's/a/b/g' config.txt without -i. What happens to config.txt?", ["It's changed", "It's unchanged — the result is printed to stdout", "It's deleted", "It's backed up"], 1, "Redirect the output or use -i to save."),
    q(C, "What does sed '/^#/d' config.ini do?", ["Deletes the # characters", "Prints the file without lines that start with #", "Adds # to every line", "Deletes the file"], 1, "d deletes lines matching the address."),
    q(C, "What does sed -n '5,10p' big.log print?", ["Lines 5 and 10", "Lines 5 to 10", "Everything except 5–10", "The first 5 lines"], 1, "-n suppresses default output and p prints the range."),
    q(C, "What does this print?", ["b a a", "b b b", "a a b", "a a a"], 0, "Only the first a is replaced.", `echo "a a a" | sed 's/a/b/'`),
    q(C, "What does this print?", ["b a a", "b b b", "a b a", "a a a"], 1, "g replaces every a on the line.", `echo "a a a" | sed 's/a/b/g'`),
    q(C, "What does sed 's/a/b/2' do?", ["Replaces the first 2 matches", "Replaces only the 2nd match on each line", "Runs twice", "Replaces on line 2"], 1, "A number flag targets that occurrence."),
    q(C, "Is sed 's|/usr/local|/opt|' valid?", ["No — s needs slashes", "Yes — any character can be the delimiter", "Only with -E", "Only in GNU sed"], 1, "A different delimiter avoids escaping slashes in paths."),
    q(C, "What does sed -i.bak 's/x/y/' file do?", ["Deletes file.bak", "Edits the file in place and keeps the original as file.bak", "Writes only to file.bak", "Errors"], 1, "The suffix creates a backup."),
    q(C, "What does sed '1d' data.csv do?", ["Deletes line 1 from the output (e.g. a header)", "Deletes the file", "Duplicates line 1", "Prints only line 1"], 0, "Address 1 is the first line."),
    q(C, "What does sed -n '/ERROR/p' app.log do?", ["Deletes ERROR lines", "Prints only lines containing ERROR, like grep", "Counts ERROR lines", "Replaces ERROR"], 1, "A regex address with p prints matches."),
    q(C, "What does sed 's/^/> /' quote.txt do?", ["Removes > characters", "Adds \"> \" to the start of every line", "Deletes the first character", "Nothing"], 1, "^ matches the start of the line."),

    q(D, "What does awk '{print $2}' access.log print?", ["The second line", "The second whitespace-separated field of each line", "Two lines", "The line count"], 1, "$2 is the second field."),
    q(D, "How does awk split fields by default?", ["By commas", "By runs of whitespace", "By tabs only", "By colons"], 1, "Use -F to change the separator."),
    q(D, "In awk, what is $0?", ["The first field", "The whole current line", "The line number", "The file name"], 1, "Fields start at $1."),
    q(D, "What does NF hold in awk?", ["The line number", "The number of fields on the current line", "The file name", "The last field's value"], 1, "$NF is the last field itself."),
    q(D, "What does NR hold in awk?", ["Number of fields", "The current record (line) number", "A random number", "The return code"], 1, "NR counts lines read so far."),
    q(D, "What does awk -F',' do?", ["Formats output", "Uses a comma as the field separator", "Filters by commas", "Counts commas"], 1, "-F sets the input field separator."),
    q(D, "access.log lines look like GET /home 200 120. What does awk '$3 == 500 {print $2}' print?", ["Every path", "Paths of requests whose status is 500", "The number 500", "Nothing ever"], 1, "The pattern filters lines; the action prints field 2."),
    q(D, "What does awk '{sum += $4} END {print sum}' print?", ["Each $4", "The total of column 4 across all lines", "The number of lines", "The last $4"], 1, "END runs once after all input."),
    q(D, "When does an awk BEGIN block run?", ["After every line", "Once, before any input is read", "At the end", "Only on errors"], 1, "Good for headers or initialising variables."),
    q(D, "What does awk -F',' 'NR > 1 {print $2}' users.csv do?", ["Prints line 1", "Skips the header line and prints column 2", "Prints NR", "Prints everything"], 1, "NR > 1 skips the first record."),
    q(D, "What does awk '{print $NF}' print?", ["The number of fields", "The last field of each line", "The first field", "Nothing"], 1, "$NF uses NF as a field index."),
    q(D, "What does awk 'length($0) > 80' file print?", ["Lengths", "Lines longer than 80 characters", "The first 80 characters", "Line 80"], 1, "A pattern with no action prints matching lines."),
    q(D, "What does awk '{print $1, $3}' print?", ["$1$3 joined", "Fields 1 and 3 separated by a space", "Fields 1 to 3", "An error"], 1, "A comma inserts the output field separator (a space)."),
    q(D, "What does awk -F: '{print $1}' /etc/passwd print?", ["Passwords", "Usernames (the first colon-separated field)", "Home directories", "Shells"], 1, "/etc/passwd is colon-separated."),
  ],
};
