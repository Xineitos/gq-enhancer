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
    q(A, "What does grep -c \"ERROR\" app.log output?", ["Matching lines", "The number of matching lines", "Column numbers", "Characters"], 1, "-c counts lines."),
    q(A, "What does grep -n add to the output?", ["Nothing", "Line numbers", "File sizes", "Timestamps"], 1, "Each match is prefixed with its line number."),
    q(A, "Which flag makes grep search directories recursively?", ["-d", "-r", "-a", "-l"], 1, "e.g. grep -rn \"db.host\" /etc/myapp/."),
    q(A, "What does grep -l do?", ["Prints line numbers", "Prints only the names of files that contain a match", "Limits matches", "Prints long lines"], 1, "Handy for finding which files mention something."),
    q(A, "What does grep -w \"cat\" match?", ["cat, category, concat", "Only the whole word cat", "Lines starting with cat", "Nothing"], 1, "-w requires word boundaries."),
    q(A, "How do you match ERROR or WARN in one grep?", ["grep ERROR WARN", "grep -E \"ERROR|WARN\"", "grep -v ERROR", "grep -c ERROR,WARN"], 1, "Extended regex supports alternation with |."),
    q(A, "What does grep -o print?", ["Whole lines", "Only the matched part of each line", "Line counts", "File names"], 1, "-o outputs each match on its own line."),
    q(A, "What does grep -A 2 \"ERROR\" app.log add?", ["2 lines before each match", "2 lines after each match", "2 matches only", "2 files"], 1, "-A = after context."),
    q(A, "What does grep -B 3 add?", ["3 lines after", "3 lines before each match", "3 columns", "3 files"], 1, "-B = before context."),
    q(A, "What does grep -C 1 add?", ["1 count", "1 line of context before and after each match", "1 column", "Nothing"], 1, "-C = context on both sides."),
    q(A, "What does grep -x \"done\" match?", ["Lines containing done", "Lines that are exactly done", "Lines ending in done", "Nothing"], 1, "-x matches the whole line."),
    q(A, "What does grep \"^ERROR\" match?", ["Lines ending with ERROR", "Lines starting with ERROR", "Any ERROR", "Lines without ERROR"], 1, "^ anchors to the start of the line."),
    q(A, "What does grep \"done$\" match?", ["Lines starting with done", "Lines ending with done", "The word done anywhere", "Empty lines"], 1, "$ anchors to the end of the line."),
    q(A, "How do you give grep several separate patterns?", ["grep a b", "grep -e a -e b", "grep -p a,b", "grep +a +b"], 1, "Each -e adds a pattern."),
    q(A, "What does grep -F do?", ["Fast mode", "Treats the pattern as a fixed string, not a regex", "Follows links", "Formats output"], 1, "Useful for patterns with dots or brackets."),
    q(A, "What exit status does grep return when nothing matches?", ["0", "1", "2", "-1"], 1, "0 = match found, 1 = no match, 2 = error — useful in scripts."),
    q(A, "What does grep -q do?", ["Quick search", "Prints nothing; only the exit status says whether it matched", "Quotes output", "Queues results"], 1, "Ideal for if conditions in scripts."),

    q(B, "How does sort order lines by default?", ["Numerically", "Alphabetically (lexicographically)", "By length", "Randomly"], 1, "Use -n for numbers."),
    q(B, "Which flag makes sort compare numerically?", ["-r", "-n", "-u", "-k"], 1, "With -n, 9 comes before 10."),
    q(B, "What does sort -r do?", ["Removes duplicates", "Reverses the order", "Sorts randomly", "Recursive sort"], 1, "-r = descending."),
    q(B, "What does sort -rn numbers.txt output first?", ["The smallest number", "The largest number", "The first line", "An error"], 1, "Numeric, reversed."),
    q(B, "What does sort -k3 do?", ["Sorts 3 lines", "Sorts by the third field", "Keeps 3 columns", "Sorts by 3 characters"], 1, "-k chooses the sort key."),
    q(B, "What does -t',' do in sort -t',' -k3 -n users.csv?", ["Trims commas", "Sets comma as the field separator", "Tabs output", "Truncates"], 1, "-t defines how fields are split."),
    q(B, "What does sort -u do?", ["Uppercases", "Sorts and removes duplicate lines", "Unsorts", "Underlines"], 1, "Equivalent to sort | uniq."),
    q(B, "What does sort -h understand?", ["Headers", "Human-readable sizes like 2K, 5M, 1G", "Hex numbers", "Hours"], 1, "Useful with du -h output."),
    q(B, "What order does plain sort produce for the lines 10, 9, 2?", ["2, 9, 10", "10, 2, 9", "9, 2, 10", "10, 9, 2"], 1, "Text comparison puts \"10\" before \"2\" — use -n."),
    q(B, "What does sort -k2,2n do?", ["Sorts by fields 2 onward as text", "Sorts numerically by field 2 only", "Sorts 2 lines", "Nothing"], 1, "Restricting the key to field 2 avoids comparing the rest of the line."),
    q(B, "What does sort -f do?", ["Forces overwrite", "Folds case — sorts case-insensitively", "Follows links", "Filters"], 1, "a and A sort together."),
    q(B, "How do you sort a file and safely write the result back to the same file?", ["sort data.txt > data.txt", "sort -o data.txt data.txt", "sort data.txt >> data.txt", "You can't"], 1, "-o writes the output after sorting; > truncates the file first."),
    q(B, "What does sort -c do?", ["Counts lines", "Checks whether the input is already sorted", "Compresses", "Colours output"], 1, "Exits non-zero if it isn't sorted."),
    q(B, "What does sort -V do?", ["Verbose mode", "Version sort — 1.2 comes before 1.10", "Vertical output", "Validates"], 1, "Natural ordering of version strings."),

    q(C, "Which duplicates does uniq remove?", ["All duplicates anywhere", "Only adjacent duplicate lines", "Duplicate words", "None"], 1, "That's why you sort first."),
    q(C, "Why is uniq usually preceded by sort?", ["uniq needs sorted input to run", "Sorting groups identical lines together so uniq can collapse them", "For speed", "It isn't"], 1, "Non-adjacent duplicates are missed otherwise."),
    q(C, "What does uniq -c add?", ["Colour", "A count of how many times each line occurred", "Column numbers", "Nothing"], 1, "e.g.    3 192.168.1.5"),
    q(C, "What does uniq -d print?", ["Deleted lines", "Only lines that appear more than once", "Unique lines only", "Everything"], 1, "-d = duplicates."),
    q(C, "What does uniq -u print?", ["Upper-case lines", "Only lines that appear exactly once", "Duplicates", "Nothing"], 1, "-u = unique lines."),
    q(C, "What does this pipeline produce?", ["The 5 newest requests", "The 5 IP addresses with the most requests", "5 random IPs", "The first 5 lines"], 1, "Extract IPs, count each, sort by count descending, take 5.", `awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5`),
    q(C, "Is sort -u the same as sort | uniq?", ["No", "Yes, for the resulting lines", "Only for numbers", "Only with -c"], 1, "Both give sorted, de-duplicated output (uniq -c adds counts)."),
    q(C, "What does uniq -i do?", ["Inverts", "Ignores case when comparing lines", "Indents", "Inserts lines"], 1, "Apple and apple count as the same."),
    q(C, "What does this print?", ["a b", "b a b", "b", "a"], 1, "The two b lines aren't adjacent, so nothing collapses.", `printf "b\\na\\nb\\n" | uniq`),
    q(C, "What does sort | uniq -c | sort -rn give you?", ["Alphabetical lines", "Lines ranked by how often they occur", "Line numbers", "Unique lines only"], 1, "The classic frequency count."),

    q(D, "A line contains ERROR three times. How much does it add to grep -c ERROR?", ["3", "1", "0", "It depends"], 1, "-c counts matching lines, not matches."),
    q(D, "How do you count total matches, including several per line?", ["grep -c", "grep -o PATTERN file | wc -l", "grep -n", "grep -l"], 1, "-o puts each match on its own line."),
    q(D, "What can go wrong with grep connection refused app.log (no quotes)?", ["Nothing", "grep searches for 'connection' in files named refused and app.log", "It's faster", "It ignores case"], 1, "Quote patterns that contain spaces."),
    q(D, "Why does grep \"1.2\" also match \"1x2\"?", ["A bug", "In regex, . matches any character — use -F or escape it as 1\\.2", "grep ignores dots", "It doesn't"], 1, "Regex metacharacters need escaping."),
    q(D, "Which mistake produces 1, 10, 2 when sorting numbers?", ["Using -n", "Forgetting -n", "Using -r", "Using -u"], 1, "Text sort compares character by character."),
    q(D, "Which mistake leaves duplicates in the output of uniq?", ["Using -c", "Not sorting first", "Sorting first", "Using -d"], 1, "uniq only sees adjacent lines."),
  ],
};
