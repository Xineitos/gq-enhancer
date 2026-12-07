import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Reading Permissions";
const B = "chmod: Numeric (Octal) Mode";
const C = "chmod: Symbolic Mode";
const D = "chown, chgrp and umask";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "file-permissions",
  idPrefix: "je.perm",
  questions: [
    q(A, "In ls -l output, what does a leading - mean?", ["A directory", "A regular file", "A link", "A device"], 1, "The first character is the type."),
    q(A, "In ls -l output, what does a leading d mean?", ["Deleted", "A directory", "A daemon", "A device"], 1, "d = directory."),
    q(A, "In ls -l output, what does a leading l mean?", ["Locked", "A symbolic link", "A log", "Large file"], 1, "l = link."),
    q(A, "For -rwxr-x---, what can the owner do?", ["Read only", "Read, write and execute", "Execute only", "Nothing"], 1, "The first rwx group is the owner (user)."),
    q(A, "For -rwxr-x---, what can the group do?", ["rwx", "Read and execute", "Nothing", "Write only"], 1, "The second group is r-x."),
    q(A, "For -rwxr-x---, what can others do?", ["Read", "Nothing", "Execute", "Everything"], 1, "--- means no access."),
    q(A, "What does r permission on a directory allow?", ["Entering it", "Listing its contents", "Deleting it", "Running it"], 1, "r lets you see the names inside."),
    q(A, "What does x permission on a directory allow?", ["Running it", "Entering (cd into) and traversing it", "Listing it", "Nothing"], 1, "Without x you can't access anything inside."),
    q(A, "What does w permission on a directory allow?", ["Editing every file", "Creating, deleting and renaming entries inside it", "Reading files", "Nothing"], 1, "Deleting a file depends on the directory's w, not the file's."),
    q(A, "What does x permission on a regular file allow?", ["Reading", "Running it as a program or script", "Deleting", "Copying"], 1, "Scripts need x to run directly."),
    q(A, "In what order are the three permission groups shown?", ["Others, group, user", "User (owner), group, others", "Group, user, others", "Random"], 1, "u, g, o."),
    q(A, "For -rw-r--r--, can other users write to the file?", ["Yes", "No — others only have r", "Only root", "Only the group"], 1, "Others have read only."),

    q(B, "What values do r, w and x have in numeric mode?", ["1, 2, 4", "4, 2, 1", "3, 2, 1", "7, 5, 1"], 1, "Add them per group: rwx = 7."),
    q(B, "What does chmod 755 file give?", ["rwxrwxrwx", "rwxr-xr-x", "rw-r--r--", "rwx------"], 1, "7 = rwx, 5 = r-x."),
    q(B, "What does chmod 644 file give?", ["rw-r--r--", "rwxr--r--", "rw-rw-rw-", "r--r--r--"], 0, "6 = rw-, 4 = r--."),
    q(B, "What does chmod 600 secrets.env give?", ["rw-rw----", "rw-------", "rwx------", "r--------"], 1, "Only the owner can read and write."),
    q(B, "What does chmod 700 script.sh give?", ["rwxr-xr-x", "rwx------", "rw-------", "r-x------"], 1, "Owner only, full access."),
    q(B, "What does chmod -R 750 /opt/app do?", ["Only /opt/app itself", "Applies rwxr-x--- to /opt/app and everything inside", "Removes permissions", "Changes the owner"], 1, "-R is recursive."),
    q(B, "What is rw-r----- in numeric form?", ["644", "640", "604", "660"], 1, "rw- = 6, r-- = 4, --- = 0."),
    q(B, "What is rwxrwxr-x in numeric form?", ["777", "775", "755", "757"], 1, "7, 7, 5."),
    q(B, "What does chmod 777 file mean?", ["Owner only", "Everyone can read, write and execute", "Read-only", "Locked"], 1, "Almost never appropriate."),
    q(B, "What does chmod 400 key.pem give?", ["rw-------", "r--------", "rwx------", "---------"], 1, "Read-only for the owner."),
    q(B, "Which mode is typical for scripts and directories?", ["600", "755", "777", "400"], 1, "Owner full; others read and execute."),
    q(B, "Which mode is typical for an SSH private key?", ["755", "600", "644", "777"], 1, "ssh refuses keys others can read."),

    q(C, "What does chmod +x run.sh do?", ["Removes execute", "Adds execute permission (for everyone, subject to umask)", "Makes it read-only", "Changes the owner"], 1, "Symbolic mode adds a single permission."),
    q(C, "What does chmod u+x,g-w file do?", ["Adds x for others", "Adds execute for the owner and removes write from the group", "Removes everything", "Sets 755"], 1, "Comma-separated changes."),
    q(C, "What does chmod o-rwx secrets.env do?", ["Gives others everything", "Removes all permissions from others", "Removes the owner's access", "Nothing"], 1, "o = others."),
    q(C, "What does chmod g=r report.txt do?", ["Adds read to the group", "Sets the group's permissions to exactly read", "Removes read", "Sets 777"], 1, "= replaces the group's bits."),
    q(C, "What does chmod a+r file do?", ["Gives the admin read", "Gives everyone (user, group, others) read", "Removes read", "Nothing"], 1, "a = all."),
    q(C, "What numeric mode does chmod u=rwx,go= produce?", ["755", "700", "777", "600"], 1, "Owner rwx, group and others nothing."),
    q(C, "What does chmod -x tool.sh do?", ["Adds execute", "Removes execute permission", "Deletes the file", "Errors"], 1, "- removes."),
    q(C, "What's the advantage of symbolic mode over numeric mode?", ["It's faster", "You can change specific bits without restating every permission", "It's required for directories", "There isn't one"], 1, "e.g. just add x."),

    q(D, "What does sudo chown appuser app.jar do?", ["Changes permissions", "Makes appuser the owner of app.jar", "Copies it", "Locks it"], 1, "chown changes ownership."),
    q(D, "What does sudo chown -R appuser:appgroup /opt/app do?", ["Only changes the group", "Recursively sets the owner to appuser and group to appgroup", "Changes permissions", "Creates the users"], 1, "user:group sets both."),
    q(D, "What does chgrp devs shared/ do?", ["Changes the owner", "Changes the group of shared/ to devs", "Adds a user", "Changes permissions"], 1, "chgrp only changes the group."),
    q(D, "Who can normally change a file's owner?", ["Anyone", "root (via sudo)", "The group", "Nobody"], 1, "Regular users can't give files away."),
    q(D, "With umask 022, what permissions do new files and directories get?", ["777 and 777", "644 and 755", "600 and 700", "666 and 777"], 1, "Files start at 666, directories at 777, minus 022."),
    q(D, "What does umask do?", ["Sets permissions on existing files", "Specifies which permissions are removed from newly created files", "Changes owners", "Encrypts files"], 1, "It's a mask, subtracted from defaults."),
    q(D, "With umask 077, what permissions do new files get?", ["644", "600", "755", "700"], 1, "666 minus 077 leaves rw-------."),
    q(D, "Which command shows which groups your user belongs to?", ["whoami", "groups (or id)", "ls -g", "chgrp"], 1, "id shows uid, gid and groups."),
    q(D, "What does sudo do?", ["Lists users", "Runs a command as another user, root by default", "Changes passwords", "Switches shells"], 1, "Needed for privileged operations."),
    q(D, "What does the sticky bit on /tmp do?", ["Makes files permanent", "Users can only delete or rename their own files there", "Speeds up access", "Hides files"], 1, "Shown as t in drwxrwxrwt."),

    q(E, "Why is chmod 777 a bad 'fix' for permission errors?", ["It doesn't work", "Anyone on the system can modify or replace the file", "It slows the disk", "It deletes the file"], 1, "Grant the minimum needed instead."),
    q(E, "./deploy.sh gives 'Permission denied' even though you own it. Why?", ["Wrong owner", "It lacks the execute bit — chmod +x it (or run bash deploy.sh)", "It's empty", "Wrong shell"], 1, "Ownership alone doesn't allow execution."),
    q(E, "You own a file with mode r--r--r--. Can you write to it without changing permissions?", ["Yes", "No — you'd need to add w first", "Only with cat", "Only in /tmp"], 1, "Owners still follow the permission bits (but can chmod)."),
    q(E, "ssh refuses to use your private key and warns it's 'too open'. What fixes it?", ["chmod 777 key", "chmod 600 key", "chown root key", "Delete it"], 1, "Keys must be private to you."),
    q(E, "You remove x from a directory. What happens to users who could read its files?", ["Nothing", "They can no longer access anything inside it", "They can delete it", "Files become executable"], 1, "Traversal needs x."),
    q(E, "Writing to /etc/myapp.conf gives 'Permission denied'. What's the usual fix?", ["chmod 777 /etc", "Run the edit with sudo (as an authorised admin)", "Rename the file", "Reboot"], 1, "System files are owned by root."),
    q(E, "chmod 640 logs/ changes which files?", ["Every file inside logs", "Only the logs directory itself (no -R)", "Nothing", "Only hidden files"], 1, "Use -R to apply to contents."),
    q(E, "With the default umask 022, do newly created files get execute permission?", ["Yes", "No — files start from 666, so they never get x by default", "Only scripts", "Only in /tmp"], 1, "Add x explicitly with chmod +x."),
  ],
};
