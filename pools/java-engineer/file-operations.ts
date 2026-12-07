import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Navigating and Listing";
const B = "cp, mv and rm";
const C = "find: Search by Name, Type, Size and Age";
const D = "tar and gzip: Archiving";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "file-operations",
  idPrefix: "je.fileops",
  questions: [
    q(A, "What does pwd print?", ["The password", "The current working directory", "The previous directory", "The home directory always"], 1, "pwd = print working directory."),
    q(A, "What does cd .. do?", ["Goes to home", "Moves up one directory", "Lists files", "Goes to /"], 1, ".. is the parent directory."),
    q(A, "What does cd ~ do?", ["Goes to /", "Goes to your home directory", "Goes back", "Nothing"], 1, "~ expands to $HOME."),
    q(A, "What does cd - do?", ["Goes up", "Returns to the previous directory", "Goes home", "Deletes the directory"], 1, "It toggles between the last two locations."),
    q(A, "What does ls -l show?", ["Only names", "A long listing: permissions, owner, size, date, name", "Hidden files only", "Line counts"], 1, "Long format."),
    q(A, "What does ls -a add?", ["Access times", "Hidden files that start with a dot", "Archives", "Absolute paths"], 1, "e.g. .env and .gitignore."),
    q(A, "What does ls -lh change?", ["Hides files", "Shows sizes in human-readable units like K, M, G", "Sorts by name", "Shows the history"], 1, "-h works with -l."),
    q(A, "What does mkdir -p releases/v2/config do?", ["Fails if releases doesn't exist", "Creates the whole path, including missing parents", "Creates a file", "Prints the path"], 1, "-p creates parents and doesn't complain if they exist."),
    q(A, "What does an absolute path start with?", ["./", "/", "~", "../"], 1, "Absolute paths start at the root."),
    q(A, "What does touch notes.txt do?", ["Deletes it", "Creates an empty file, or updates its timestamp if it exists", "Opens it", "Copies it"], 1, "A quick way to create files."),

    q(B, "What does cp app.jar app.jar.bak do?", ["Moves app.jar", "Copies app.jar to app.jar.bak", "Renames it", "Deletes it"], 1, "cp copies files."),
    q(B, "Which flag copies a directory and its contents?", ["-p", "-r", "-f", "-v"], 1, "-r copies recursively."),
    q(B, "What does cp -p preserve?", ["Nothing", "Timestamps, permissions and ownership where possible", "Only names", "Hidden files"], 1, "Useful for backups."),
    q(B, "What does mv do?", ["Only renames", "Moves or renames files and directories", "Copies", "Deletes"], 1, "Moving and renaming are the same operation."),
    q(B, "What does mv *.log archive/ do?", ["Renames archive", "Moves every .log file in the current directory into archive/", "Copies logs", "Deletes logs"], 1, "The glob expands to all .log files."),
    q(B, "Where do files go after rm?", ["The trash", "They're deleted — there's no recycle bin", "A backup folder", "/tmp"], 1, "rm is permanent."),
    q(B, "Which command deletes a directory and everything inside it?", ["rm dir", "rm -r dir", "rmdir dir always", "del dir"], 1, "-r recurses into the directory."),
    q(B, "What does rm -f do?", ["Asks before each file", "Forces deletion without prompting and ignores missing files", "Frees space", "Finds files"], 1, "Use it with care."),
    q(B, "What does rm -i do?", ["Ignores errors", "Asks for confirmation before each deletion", "Deletes invisible files", "Indexes files"], 1, "-i = interactive."),
    q(B, "Which directories can rmdir remove?", ["Any", "Only empty directories", "Only hidden ones", "Only /tmp"], 1, "Use rm -r for non-empty directories."),
    q(B, "cp copies onto a filename that already exists. What happens by default?", ["Error", "The existing file is overwritten silently", "A copy (1) is made", "It's skipped"], 1, "cp and mv overwrite without asking."),
    q(B, "Which flags stop cp from silently overwriting?", ["-r or -p", "-i (ask) or -n (never overwrite)", "-v", "-a"], 1, "Safer copying."),
    q(B, "What does ln -s /opt/app/current app create?", ["A copy", "A symbolic link named app pointing to /opt/app/current", "A hard copy", "A directory"], 1, "Symlinks are shortcuts."),
    q(B, "Why is mv within the same filesystem nearly instant, even for huge files?", ["It compresses", "It only updates the directory entry — no data is copied", "It runs in the background", "It's not"], 1, "Across filesystems, mv copies then deletes."),

    q(C, "What does find . -name \"*.java\" do?", ["Lists the current directory only", "Finds every .java file under the current directory, recursively", "Creates files", "Counts lines"], 1, "find walks the tree."),
    q(C, "What does -type f restrict find to?", ["Folders", "Regular files", "Links", "Fonts"], 1, "-type d is for directories."),
    q(C, "What does -mtime +30 match?", ["Modified in the last 30 days", "Modified more than 30 days ago", "Exactly 30 minutes", "30 files"], 1, "+N means older than N days."),
    q(C, "What does -mtime -1 match?", ["Older than a day", "Modified within the last day", "Deleted files", "Never"], 1, "-N means newer than N days."),
    q(C, "What does find . -size +100M find?", ["Files under 100 MB", "Files larger than 100 MB", "Exactly 100 MB", "Folders"], 1, "+ means greater than."),
    q(C, "What does -delete do at the end of a find command?", ["Previews deletions", "Deletes every matching file", "Moves them to trash", "Errors"], 1, "Run without -delete first to check the matches."),
    q(C, "In find . -name \"*.tmp\" -exec rm {} \\;, what is {}?", ["A placeholder for each matched file", "An empty argument", "A variable", "Syntax error"], 0, "\\; ends the -exec command."),
    q(C, "What does -iname do differently from -name?", ["Inverts", "Matches case-insensitively", "Includes hidden files", "Matches inode numbers"], 1, "*.JPG and *.jpg both match."),
    q(C, "What does find /var/log -name \"*.log\" -mtime +30 -delete do?", ["Lists new logs", "Deletes .log files older than 30 days", "Deletes all logs", "Compresses logs"], 1, "A common cleanup job."),
    q(C, "What does ending -exec with + instead of \\; do?", ["Nothing", "Passes many files to one command invocation (faster)", "Runs in parallel", "Errors"], 1, "e.g. -exec rm {} +"),
    q(C, "What does -maxdepth 1 do?", ["Limits file size", "Stops find descending below the starting directory", "Finds one file", "Sorts results"], 1, "Only the top level is searched."),
    q(C, "What does find . -empty match?", ["Small files", "Empty files and empty directories", "Missing files", "Nothing"], 1, "Useful for cleanup."),
    q(C, "What does find . -user ana match?", ["Files named ana", "Files owned by the user ana", "Files ana can read", "Home folders"], 1, "-user filters by owner."),
    q(C, "find . -name \"*.tmp\" | xargs rm does what?", ["Nothing", "Passes the found files as arguments to rm", "Counts files", "Errors always"], 1, "xargs builds command lines from input."),

    q(D, "What does tar -czvf release.tar.gz app.jar config/ do?", ["Extracts the archive", "Creates a gzip-compressed archive of app.jar and config/", "Lists contents", "Deletes the files"], 1, "c = create, z = gzip, v = verbose, f = file."),
    q(D, "Which command lists what's inside release.tar.gz without extracting?", ["tar -czf", "tar -tzf release.tar.gz", "tar -xzf", "gzip -l only"], 1, "t = list."),
    q(D, "Which command extracts release.tar.gz into the current directory?", ["tar -czf release.tar.gz", "tar -xzf release.tar.gz", "tar -tzf release.tar.gz", "gunzip -r"], 1, "x = extract."),
    q(D, "What does -C /opt/app do in tar -xzf release.tar.gz -C /opt/app?", ["Compresses", "Extracts into /opt/app", "Checks the archive", "Creates /opt/app"], 1, "-C changes directory first."),
    q(D, "In tar options, what must come immediately after f?", ["The verbose flag", "The archive filename", "Nothing", "The directory"], 1, "f takes the archive name as its argument."),
    q(D, "What does gzip server.log produce?", ["server.log and server.gz", "server.log.gz, replacing the original", "A tar archive", "A copy"], 1, "gzip compresses in place."),
    q(D, "How do you decompress server.log.gz?", ["tar -x server.log.gz", "gunzip server.log.gz (or gzip -d)", "unzip server.log.gz", "cat server.log.gz"], 1, "Both restore server.log."),
    q(D, "What does zcat server.log.gz do?", ["Deletes it", "Prints the decompressed contents without extracting the file", "Zips it", "Lists files"], 1, "Great with grep: zcat file.gz | grep ERROR."),

    q(E, "DIR is empty and someone runs rm -rf $DIR/. What happens?", ["Nothing", "It becomes rm -rf / — catastrophic", "It errors safely", "It deletes the current directory only"], 1, "Always validate variables before deleting (and quote them)."),
    q(E, "Why quote the pattern in find . -name \"*.log\"?", ["Style only", "Unquoted, the shell may expand *.log to files in the current directory before find sees it", "Quotes are required by find", "For speed"], 1, "find should receive the pattern itself."),
    q(E, "Why does tar -cfz archive.tar.gz files fail or misbehave?", ["z isn't valid", "f must be followed directly by the filename — here it takes z as the name", "c can't be first", "It works fine"], 1, "Use tar -czf archive.tar.gz files."),
    q(E, "Which command shows how much disk space a directory uses?", ["df -h", "du -sh dirname", "ls -l", "free -h"], 1, "du = disk usage; df shows free space per filesystem."),
  ],
};
