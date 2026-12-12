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
    q(A, "What does cd .. do?", ["Goes to your home directory", "Moves up one directory", "Lists files in the parent", "Goes to the root directory"], 1, ".. is the parent directory."),
    q(A, "What does cd ~ do?", ["Goes to the root directory", "Goes to your home directory", "Goes back to the last directory", "Nothing without an argument"], 1, "~ expands to $HOME."),
    q(A, "What does cd - do?", ["Goes up one directory level", "Returns to the previous directory", "Goes to your home directory", "Deletes the current directory"], 1, "It toggles between the last two locations."),
    q(A, "What does ls -l show?", ["Only the file names, one on each line", "A long listing: permissions, owner, size", "Only the hidden files in the directory", "Line counts for each of the files"], 1, "Long format."),
    q(A, "What does ls -a add?", ["The last access time for each file", "Hidden files whose names start with a dot", "Archive files inside the directory", "Absolute paths for each file"], 1, "e.g. .env and .gitignore."),
    q(A, "What does ls -lh change?", ["Hides files that are very large", "Shows sizes in units like K, M and G", "Sorts the listing by file name", "Shows the command history"], 1, "-h works with -l."),
    q(A, "What does mkdir -p releases/v2/config do?", ["Fails if releases doesn't exist yet", "Creates the whole path, including parents", "Creates a file named config", "Prints the path without creating it"], 1, "-p creates parents and doesn't complain if they exist."),
    q(A, "What does an absolute path start with?", ["./", "/", "~", "../"], 1, "Absolute paths start at the root."),
    q(A, "What does touch notes.txt do?", ["Deletes notes.txt if it already exists", "Creates an empty file or updates its time", "Opens notes.txt in the default editor", "Copies notes.txt to a backup file"], 1, "A quick way to create files."),

    q(B, "What does cp app.jar app.jar.bak do?", ["Moves app.jar to app.jar.bak", "Copies app.jar to app.jar.bak", "Renames app.jar in place", "Deletes app.jar after copying"], 1, "cp copies files."),
    q(B, "Which flag copies a directory and its contents?", ["-p", "-r", "-f", "-v"], 1, "-r copies recursively."),
    q(B, "What does cp -p preserve?", ["Nothing beyond the file contents", "Timestamps, permissions and ownership", "Only the file names", "Hidden files in the folder"], 1, "Useful for backups."),
    q(B, "What does mv do?", ["Only renames files, nothing else", "Moves or renames files and directories", "Copies files, keeping the originals", "Deletes files after copying them"], 1, "Moving and renaming are the same operation."),
    q(B, "What does mv *.log archive/ do?", ["Renames archive to the log files' names", "Moves every .log file here into archive/", "Copies the logs into archive/", "Deletes the logs in archive/"], 1, "The glob expands to all .log files."),
    q(B, "Where do files go after rm?", ["To the desktop's trash folder", "They're gone — there's no recycle bin", "To a hidden backup folder in home", "To /tmp, until the next reboot"], 1, "rm is permanent."),
    q(B, "Which command deletes a directory and everything inside it?", ["rm dir", "rm -r dir", "rmdir dir always", "del dir"], 1, "-r recurses into the directory."),
    q(B, "What does rm -f do?", ["Asks before deleting each file", "Deletes without prompting; ignores missing files", "Frees disk space by compressing files", "Finds files before deleting them"], 1, "Use it with care."),
    q(B, "What does rm -i do?", ["Ignores any errors during deletion", "Asks for confirmation before each one", "Deletes only the invisible files", "Indexes the files before deleting"], 1, "-i = interactive."),
    q(B, "Which directories can rmdir remove?", ["Any", "Only empty directories", "Only hidden ones", "Only /tmp"], 1, "Use rm -r for non-empty directories."),
    q(B, "cp copies onto a filename that already exists. What happens by default?", ["An error is shown and nothing happens", "The existing file is overwritten silently", "A copy named file (1) is made", "The copy is skipped silently"], 1, "cp and mv overwrite without asking."),
    q(B, "Which flags stop cp from silently overwriting?", ["-r (recursive) or -p (preserve)", "-i (ask) or -n (never overwrite)", "-v (verbose) or -u (update)", "-a (archive) or -l (link)"], 1, "Safer copying."),
    q(B, "What does ln -s /opt/app/current app create?", ["A full copy of the target directory", "A symlink named app to /opt/app/current", "A hard copy of the current folder", "A new, empty directory named app"], 1, "Symlinks are shortcuts."),
    q(B, "Why is mv within the same filesystem nearly instant, even for huge files?", ["It compresses the file during the move", "It only updates the directory entry", "It runs the copy in the background", "It isn't instant — it copies every byte"], 1, "Across filesystems, mv copies then deletes."),

    q(C, "What does find . -name \"*.java\" do?", ["Lists .java files in this directory only", "Finds every .java file under here, recursively", "Creates a new .java file", "Counts the lines in .java files"], 1, "find walks the tree."),
    q(C, "What does -type f restrict find to?", ["Folders", "Regular files", "Links", "Fonts"], 1, "-type d is for directories."),
    q(C, "What does -mtime +30 match?", ["Modified in the last 30 days", "Modified more than 30 days ago", "Exactly 30 minutes", "30 files"], 1, "+N means older than N days."),
    q(C, "What does -mtime -1 match?", ["Files older than one day", "Files modified within the last day", "Files that have been deleted", "Nothing — the syntax is invalid"], 1, "-N means newer than N days."),
    q(C, "What does find . -size +100M find?", ["Files under 100 MB", "Files larger than 100 MB", "Exactly 100 MB", "Folders"], 1, "+ means greater than."),
    q(C, "What does -delete do at the end of a find command?", ["Previews deletions", "Deletes every matching file", "Moves them to trash", "Errors"], 1, "Run without -delete first to check the matches."),
    q(C, "In find . -name \"*.tmp\" -exec rm {} \\;, what is {}?", ["A placeholder for each matched file", "An empty argument passed to rm", "A shell variable holding the list", "A syntax error in the command"], 0, "\\; ends the -exec command."),
    q(C, "What does -iname do differently from -name?", ["Inverts", "Matches case-insensitively", "Includes hidden files", "Matches inode numbers"], 1, "*.JPG and *.jpg both match."),
    q(C, "What does find /var/log -name \"*.log\" -mtime +30 -delete do?", ["Lists the newest log files", "Deletes .log files older than 30 days", "Deletes every log under /var/log", "Compresses logs older than 30 days"], 1, "A common cleanup job."),
    q(C, "What does ending -exec with + instead of \\; do?", ["Nothing — the two endings behave the same", "Batches many files into one command call", "Runs the commands in parallel processes", "It causes a syntax error in find"], 1, "e.g. -exec rm {} +"),
    q(C, "What does -maxdepth 1 do?", ["Limits the size of the matched files", "Stops find going below the start directory", "Finds only the first matching file", "Sorts the results by their depth"], 1, "Only the top level is searched."),
    q(C, "What does find . -empty match?", ["Very small files under 1 KB", "Empty files and empty directories", "Files that are missing on disk", "Nothing — it's not a valid test"], 1, "Useful for cleanup."),
    q(C, "What does find . -user ana match?", ["Files named ana anywhere", "Files owned by the user ana", "Files that ana can read", "Home folders for ana"], 1, "-user filters by owner."),
    q(C, "find . -name \"*.tmp\" | xargs rm does what?", ["Nothing — xargs ignores input", "Passes the found files to rm as arguments", "Counts the files that were found", "It always errors with pipes"], 1, "xargs builds command lines from input."),

    q(D, "What does tar -czvf release.tar.gz app.jar config/ do?", ["Extracts the archive into the folder", "Creates a gzip archive of app.jar and config/", "Lists the archive's contents", "Deletes the files after archiving"], 1, "c = create, z = gzip, v = verbose, f = file."),
    q(D, "Which command lists what's inside release.tar.gz without extracting?", ["tar -czf release.tar.gz", "tar -tzf release.tar.gz", "tar -xzf release.tar.gz", "gzip -l release.tar.gz only"], 1, "t = list."),
    q(D, "Which command extracts release.tar.gz into the current directory?", ["tar -czf release.tar.gz", "tar -xzf release.tar.gz", "tar -tzf release.tar.gz", "gunzip -r"], 1, "x = extract."),
    q(D, "What does -C /opt/app do in tar -xzf release.tar.gz -C /opt/app?", ["Compresses", "Extracts into /opt/app", "Checks the archive", "Creates /opt/app"], 1, "-C changes directory first."),
    q(D, "In tar options, what must come immediately after f?", ["The verbose flag", "The archive filename", "Nothing", "The directory"], 1, "f takes the archive name as its argument."),
    q(D, "What does gzip server.log produce?", ["server.log and a separate server.gz", "server.log.gz, replacing the original", "A tar archive containing server.log", "A compressed copy, keeping the original"], 1, "gzip compresses in place."),
    q(D, "How do you decompress server.log.gz?", ["tar -x server.log.gz", "gunzip server.log.gz (or gzip -d)", "unzip server.log.gz", "cat server.log.gz > server.log"], 1, "Both restore server.log."),
    q(D, "What does zcat server.log.gz do?", ["Deletes the compressed file", "Prints the decompressed contents", "Compresses the file again", "Lists the files inside the archive"], 1, "Great with grep: zcat file.gz | grep ERROR."),

    q(E, "DIR is empty and someone runs rm -rf $DIR/. What happens?", ["Nothing", "It becomes rm -rf / — catastrophic", "It errors safely", "It deletes the current directory only"], 1, "Always validate variables before deleting (and quote them)."),
    q(E, "Why quote the pattern in find . -name \"*.log\"?", ["It's only a style preference", "The shell may expand *.log before find runs", "find requires quotes around every pattern", "Quoting makes find run faster"], 1, "find should receive the pattern itself."),
    q(E, "Why does tar -cfz archive.tar.gz files fail or misbehave?", ["z isn't a valid option for the tar command", "f must precede the file name; it takes z", "c can't be the first option given", "It works fine exactly as written"], 1, "Use tar -czf archive.tar.gz files."),
    q(E, "Which command shows how much disk space a directory uses?", ["df -h", "du -sh dirname", "ls -l", "free -h"], 1, "du = disk usage; df shows free space per filesystem."),
  ],
};
