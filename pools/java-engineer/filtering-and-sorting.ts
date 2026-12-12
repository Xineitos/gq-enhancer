import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "grep: Search for Patterns";
const B = "sort: Order Lines";
const C = "uniq: Remove or Count Duplicates";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "filtering-and-sorting",
  idPrefix: "je.filter",
  questions: [
    q(A, "What does grep \"ERROR\" app.log print?", ["The count of ERROR", "Lines containing ERROR", "Lines without ERROR", "The first ERROR only"], 1, "grep prints matching lines."),
    q(A, "Which grep flag ignores case?", ["-c", "-i", "-v", "-n"], 1, "-i matches Timeout, TIMEOUT, timeout..."),
    q(A, "Which grep flag prints lines that do NOT match?", ["-i", "-v", "-x", "-o"], 1, "-v inverts the match."),
    q(A, "What does grep -c \"ERROR\" app.log output?", ["The matching lines themselves", "The number of matching lines", "The column numbers of matches", "The characters in each match"], 1, "-c counts lines."),
    q(A, "What does grep -n add to the output?", ["Nothing", "Line numbers", "File sizes", "Timestamps"], 1, "Each match is prefixed with its line number."),
    q(A, "Which flag makes grep search directories recursively?", ["-d", "-r", "-a", "-l"], 1, "e.g. grep -rn \"db.host\" /etc/myapp/."),
    q(A, "What does grep -l do?", ["Prints line numbers for each match", "Prints only the names of files with a match", "Limits the number of matches printed", "Prints only long matching lines"], 1, "Handy for finding which files mention something."),
    q(A, "What does grep -w \"cat\" match?", ["cat, category, concat", "Only the whole word cat", "Lines starting with cat", "Nothing"], 1, "-w requires word boundaries."),
    q(A, "How do you match ERROR or WARN in one grep?", ["grep ERROR WARN", "grep -E \"ERROR|WARN\"", "grep -v ERROR", "grep -c ERROR,WARN"], 1, "Extended regex supports alternation with |."),
    q(A, "What does grep -o print?", ["The whole matching line", "Only the matched part of each line", "A count of matching lines", "The names of matching files"], 1, "-o outputs each match on its own line."),
    q(A, "What does grep -A 2 \"ERROR\" app.log add?", ["2 lines before each match", "2 lines after each match", "2 matches only", "2 files"], 1, "-A = after context."),
    q(A, "What does grep -B 3 add?", ["3 lines after each match", "3 lines before each match", "3 columns of context", "3 files to search"], 1, "-B = before context."),
    q(A, "What does grep -C 1 add?", ["A count of 1 for each match", "1 line of context before and after", "1 column of context per match", "Nothing beyond the match"], 1, "-C = context on both sides."),
    q(A, "What does grep -x \"done\" match?", ["Lines containing done", "Lines that are exactly done", "Lines ending in done", "Nothing"], 1, "-x matches the whole line."),
    q(A, "What does grep \"^ERROR\" match?", ["Lines ending with ERROR", "Lines starting with ERROR", "Any ERROR", "Lines without ERROR"], 1, "^ anchors to the start of the line."),
    q(A, "What does grep \"done$\" match?", ["Lines starting with done", "Lines ending with done", "The word done anywhere", "Empty lines"], 1, "$ anchors to the end of the line."),
    q(A, "How do you give grep several separate patterns?", ["grep a b", "grep -e a -e b", "grep -p a,b", "grep +a +b"], 1, "Each -e adds a pattern."),
    q(A, "What does grep -F do?", ["A faster search mode with fewer checks", "A fixed-string pattern, not a regex", "Follows symbolic links when searching", "Formats the output in neat columns"], 1, "Useful for patterns with dots or brackets."),
    q(A, "What exit status does grep return when nothing matches?", ["0", "1", "2", "-1"], 1, "0 = match found, 1 = no match, 2 = error — useful in scripts."),
    q(A, "What does grep -q do?", ["A quicker search with fewer checks", "Prints nothing; only the exit status tells", "Wraps each match in quotes", "Queues the results for later"], 1, "Ideal for if conditions in scripts."),

    q(B, "How does sort order lines by default?", ["Numerically, smallest first", "Alphabetically (lexicographically)", "By line length, shortest first", "Randomly, in a shuffled order"], 1, "Use -n for numbers."),
    q(B, "Which flag makes sort compare numerically?", ["-r", "-n", "-u", "-k"], 1, "With -n, 9 comes before 10."),
    q(B, "What does sort -r do?", ["Removes duplicates", "Reverses the order", "Sorts randomly", "Recursive sort"], 1, "-r = descending."),
    q(B, "What does sort -rn numbers.txt output first?", ["The smallest number", "The largest number", "The first line", "An error"], 1, "Numeric, reversed."),
    q(B, "What does sort -k3 do?", ["Sorts 3 lines", "Sorts by the third field", "Keeps 3 columns", "Sorts by 3 characters"], 1, "-k chooses the sort key."),
    q(B, "What does -t',' do in sort -t',' -k3 -n users.csv?", ["Trims commas from each line", "Sets the comma as the field separator", "Outputs tab-separated fields", "Truncates each line at a comma"], 1, "-t defines how fields are split."),
    q(B, "What does sort -u do?", ["Uppercases every line", "Sorts and removes duplicate lines", "Unsorts the lines randomly", "Underlines the sorted output"], 1, "Equivalent to sort | uniq."),
    q(B, "What does sort -h understand?", ["Header lines in the input", "Sizes like 2K, 5M and 1G", "Hexadecimal numbers", "Hours and minutes"], 1, "Useful with du -h output."),
    q(B, "What order does plain sort produce for the lines 10, 9, 2?", ["2, 9, 10", "10, 2, 9", "9, 2, 10", "10, 9, 2"], 1, "Text comparison puts \"10\" before \"2\" — use -n."),
    q(B, "What does sort -k2,2n do?", ["Sorts by fields 2 onward as text", "Sorts numerically by field 2 only", "Sorts 2 lines", "Nothing"], 1, "Restricting the key to field 2 avoids comparing the rest of the line."),
    q(B, "What does sort -f do?", ["Forces the output to overwrite", "Folds case — sorts case-insensitively", "Follows symbolic links", "Filters out empty lines"], 1, "a and A sort together."),
    q(B, "How do you sort a file and safely write the result back to the same file?", ["sort data.txt > data.txt", "sort -o data.txt data.txt", "sort data.txt >> data.txt", "You can't"], 1, "-o writes the output after sorting; > truncates the file first."),
    q(B, "What does sort -c do?", ["Counts the lines in the input", "Checks if input is already sorted", "Compresses the sorted output", "Colours the output by its key"], 1, "Exits non-zero if it isn't sorted."),
    q(B, "What does sort -V do?", ["Verbose mode, showing each step", "Version sort — 1.2 comes before 1.10", "Vertical output, one per column", "Validates the input before sorting"], 1, "Natural ordering of version strings."),

    q(C, "Which duplicates does uniq remove?", ["All duplicates anywhere", "Only adjacent duplicate lines", "Duplicate words", "None"], 1, "That's why you sort first."),
    q(C, "Why is uniq usually preceded by sort?", ["uniq won't even run on unsorted input", "Sorting groups duplicates for uniq", "It makes uniq run much faster", "It isn't — uniq works on any input"], 1, "Non-adjacent duplicates are missed otherwise."),
    q(C, "What does uniq -c add?", ["Colour highlighting for repeated lines", "A count of each line's occurrences", "Column numbers for each output line", "Nothing beyond what normal uniq does"], 1, "e.g.    3 192.168.1.5"),
    q(C, "What does uniq -d print?", ["Lines that were deleted from the file", "Only lines that appear more than once", "Only the lines that are unique", "Every line in the input"], 1, "-d = duplicates."),
    q(C, "What does uniq -u print?", ["Lines written in upper case only", "Only lines appearing exactly once", "Only the duplicated lines", "Nothing at all"], 1, "-u = unique lines."),
    q(C, "What does this pipeline produce?", ["The 5 newest requests in the log", "The 5 IPs with the most requests", "5 random IP addresses from the log", "The first 5 lines of the log"], 1, "Extract IPs, count each, sort by count descending, take 5.", `awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5`),
    q(C, "Is sort -u the same as sort | uniq?", ["No — the output differs", "Yes, for the resulting lines", "Only for numeric data", "Only when used with -c"], 1, "Both give sorted, de-duplicated output (uniq -c adds counts)."),
    q(C, "What does uniq -i do?", ["Inverts the comparison result", "Ignores case when comparing", "Indents each output line", "Inserts a blank line between"], 1, "Apple and apple count as the same."),
    q(C, "What does this print?", ["a b", "b a b", "b", "a"], 1, "The two b lines aren't adjacent, so nothing collapses.", `printf "b\\na\\nb\\n" | uniq`),
    q(C, "What does sort | uniq -c | sort -rn give you?", ["Lines sorted into alphabetical order", "Lines ranked by how often they occur", "Line numbers for each of the lines", "Only the lines that are unique"], 1, "The classic frequency count."),

    q(D, "A line contains ERROR three times. How much does it add to grep -c ERROR?", ["3", "1", "0", "It depends"], 1, "-c counts matching lines, not matches."),
    q(D, "How do you count total matches, including several per line?", ["grep -c PATTERN file", "grep -o PATTERN file | wc -l", "grep -n PATTERN file", "grep -l PATTERN file"], 1, "-o puts each match on its own line."),
    q(D, "What can go wrong with grep connection refused app.log (no quotes)?", ["Nothing — grep reads the whole phrase", "It searches for 'connection' in two files", "It's faster than using quotes", "It makes the match ignore case"], 1, "Quote patterns that contain spaces."),
    q(D, "Why does grep \"1.2\" also match \"1x2\"?", ["It's a bug in how grep matches text", ". matches any character; use -F or 1\\.2", "grep ignores dots inside patterns", "It doesn't actually match \"1x2\""], 1, "Regex metacharacters need escaping."),
    q(D, "Which mistake produces 1, 10, 2 when sorting numbers?", ["Using -n", "Forgetting -n", "Using -r", "Using -u"], 1, "Text sort compares character by character."),
    q(D, "Which mistake leaves duplicates in the output of uniq?", ["Using -c", "Not sorting first", "Sorting first", "Using -d"], 1, "uniq only sees adjacent lines."),
  ],
};
