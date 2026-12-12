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
    q(A, "For -rwxr-x---, what can the owner do?", ["Read only, nothing else", "Read, write and execute", "Execute only, without reading", "Nothing at all"], 1, "The first rwx group is the owner (user)."),
    q(A, "For -rwxr-x---, what can the group do?", ["rwx", "Read and execute", "Nothing", "Write only"], 1, "The second group is r-x."),
    q(A, "For -rwxr-x---, what can others do?", ["Read", "Nothing", "Execute", "Everything"], 1, "--- means no access."),
    q(A, "What does r permission on a directory allow?", ["Entering the directory with cd", "Listing its contents", "Deleting the directory", "Running the directory"], 1, "r lets you see the names inside."),
    q(A, "What does x permission on a directory allow?", ["Running it as a program", "Entering (cd into) and traversing it", "Listing the files inside it", "Nothing useful for a directory"], 1, "Without x you can't access anything inside."),
    q(A, "What does w permission on a directory allow?", ["Editing every file inside of it", "Creating, deleting and renaming entries", "Reading every file stored inside it", "Nothing beyond listing its contents"], 1, "Deleting a file depends on the directory's w, not the file's."),
    q(A, "What does x permission on a regular file allow?", ["Reading the file's contents", "Running it as a program or script", "Deleting the file", "Copying the file"], 1, "Scripts need x to run directly."),
    q(A, "In what order are the three permission groups shown?", ["Others, group, user", "User (owner), group, others", "Group, user, others", "Random"], 1, "u, g, o."),
    q(A, "For -rw-r--r--, can other users write to the file?", ["Yes — everyone can write to it", "No — others only have read", "Only the root user can", "Only members of the group can"], 1, "Others have read only."),

    q(B, "What values do r, w and x have in numeric mode?", ["1, 2, 4", "4, 2, 1", "3, 2, 1", "7, 5, 1"], 1, "Add them per group: rwx = 7."),
    q(B, "What does chmod 755 file give?", ["rwxrwxrwx", "rwxr-xr-x", "rw-r--r--", "rwx------"], 1, "7 = rwx, 5 = r-x."),
    q(B, "What does chmod 644 file give?", ["rw-r--r--", "rwxr--r--", "rw-rw-rw-", "r--r--r--"], 0, "6 = rw-, 4 = r--."),
    q(B, "What does chmod 600 secrets.env give?", ["rw-rw----", "rw-------", "rwx------", "r--------"], 1, "Only the owner can read and write."),
    q(B, "What does chmod 700 script.sh give?", ["rwxr-xr-x", "rwx------", "rw-------", "r-x------"], 1, "Owner only, full access."),
    q(B, "What does chmod -R 750 /opt/app do?", ["Changes only /opt/app, not its contents", "Applies rwxr-x--- to everything under it", "Removes every permission from /opt/app", "Changes the owner of /opt/app to 750"], 1, "-R is recursive."),
    q(B, "What is rw-r----- in numeric form?", ["644", "640", "604", "660"], 1, "rw- = 6, r-- = 4, --- = 0."),
    q(B, "What is rwxrwxr-x in numeric form?", ["777", "775", "755", "757"], 1, "7, 7, 5."),
    q(B, "What does chmod 777 file mean?", ["Only the owner has full access", "Everyone can read, write and execute", "The file becomes read-only", "The file is locked for everyone"], 1, "Almost never appropriate."),
    q(B, "What does chmod 400 key.pem give?", ["rw-------", "r--------", "rwx------", "---------"], 1, "Read-only for the owner."),
    q(B, "Which mode is typical for scripts and directories?", ["600", "755", "777", "400"], 1, "Owner full; others read and execute."),
    q(B, "Which mode is typical for an SSH private key?", ["755", "600", "644", "777"], 1, "ssh refuses keys others can read."),

    q(C, "What does chmod +x run.sh do?", ["Removes execute permission from it", "Adds execute permission (minus umask)", "Makes the script read-only for all", "Changes the script's owner to you"], 1, "Symbolic mode adds a single permission."),
    q(C, "What does chmod u+x,g-w file do?", ["Adds execute for others, nothing else", "Adds owner execute and removes group write", "Removes every permission on the file", "Sets the mode to exactly 755"], 1, "Comma-separated changes."),
    q(C, "What does chmod o-rwx secrets.env do?", ["Gives others full access", "Removes all permissions from others", "Removes the owner's access", "Nothing, since o is invalid"], 1, "o = others."),
    q(C, "What does chmod g=r report.txt do?", ["Adds read for the group, keeping the rest", "Sets the group's permissions to read only", "Removes read permission from the group", "Sets the file's mode to 777"], 1, "= replaces the group's bits."),
    q(C, "What does chmod a+r file do?", ["Gives the admin user read access", "Gives everyone (user, group, others) read", "Removes read from all users", "Nothing, since a is invalid"], 1, "a = all."),
    q(C, "What numeric mode does chmod u=rwx,go= produce?", ["755", "700", "777", "600"], 1, "Owner rwx, group and others nothing."),
    q(C, "What does chmod -x tool.sh do?", ["Adds execute permission", "Removes execute permission", "Deletes the file", "An error for the flag"], 1, "- removes."),
    q(C, "What's the advantage of symbolic mode over numeric mode?", ["It's faster for the system to apply", "Change specific bits without restating all", "It's required when changing directories", "There isn't any real advantage"], 1, "e.g. just add x."),

    q(D, "What does sudo chown appuser app.jar do?", ["Changes the file's permissions", "Makes appuser the owner of app.jar", "Copies app.jar to appuser's home", "Locks app.jar for other users"], 1, "chown changes ownership."),
    q(D, "What does sudo chown -R appuser:appgroup /opt/app do?", ["Changes only the group, not the owner", "Recursively sets owner appuser and group appgroup", "Changes the permissions of everything inside", "Creates the appuser user and the appgroup group"], 1, "user:group sets both."),
    q(D, "What does chgrp devs shared/ do?", ["Changes the owner of shared/", "Changes the group of shared/ to devs", "Adds a user to the devs group", "Changes the permissions of shared/"], 1, "chgrp only changes the group."),
    q(D, "Who can normally change a file's owner?", ["Anyone", "root (via sudo)", "The group", "Nobody"], 1, "Regular users can't give files away."),
    q(D, "With umask 022, what permissions do new files and directories get?", ["777 and 777", "644 and 755", "600 and 700", "666 and 777"], 1, "Files start at 666, directories at 777, minus 022."),
    q(D, "What does umask do?", ["Sets permissions on existing files", "Says which permissions new files don't get", "Changes the owners of new files", "Encrypts files as they're created"], 1, "It's a mask, subtracted from defaults."),
    q(D, "With umask 077, what permissions do new files get?", ["644", "600", "755", "700"], 1, "666 minus 077 leaves rw-------."),
    q(D, "Which command shows which groups your user belongs to?", ["whoami", "groups (or id)", "ls -g", "chgrp"], 1, "id shows uid, gid and groups."),
    q(D, "What does sudo do?", ["Lists every user on the system", "Runs a command as another user (root)", "Changes a user's login password", "Switches you to a different shell"], 1, "Needed for privileged operations."),
    q(D, "What does the sticky bit on /tmp do?", ["Makes the files in /tmp permanent", "Users may only delete their own files", "Speeds up access to files in /tmp", "Hides other users' files in /tmp"], 1, "Shown as t in drwxrwxrwt."),

    q(E, "Why is chmod 777 a bad 'fix' for permission errors?", ["It doesn't actually fix the error", "Anyone can modify or replace the file", "It slows the disk down noticeably", "It deletes the file after a while"], 1, "Grant the minimum needed instead."),
    q(E, "./deploy.sh gives 'Permission denied' even though you own it. Why?", ["You're the wrong owner of the file", "It lacks the execute bit — chmod +x it", "The script file is empty", "You're using the wrong shell"], 1, "Ownership alone doesn't allow execution."),
    q(E, "You own a file with mode r--r--r--. Can you write to it without changing permissions?", ["Yes — owners can always write", "No — you'd need to add w first", "Only by using cat to write", "Only if it's inside /tmp"], 1, "Owners still follow the permission bits (but can chmod)."),
    q(E, "ssh refuses to use your private key and warns it's 'too open'. What fixes it?", ["chmod 777 key", "chmod 600 key", "chown root key", "Delete it"], 1, "Keys must be private to you."),
    q(E, "You remove x from a directory. What happens to users who could read its files?", ["Nothing — read permission is enough", "They can no longer access anything inside", "They can delete the directory", "The files become executable"], 1, "Traversal needs x."),
    q(E, "Writing to /etc/myapp.conf gives 'Permission denied'. What's the usual fix?", ["chmod 777 on /etc so anyone can edit", "Run the edit with sudo, as an authorised admin", "Rename the file so it isn't protected", "Reboot the server and try again"], 1, "System files are owned by root."),
    q(E, "chmod 640 logs/ changes which files?", ["Every file inside the logs folder", "Only the logs directory itself (no -R)", "Nothing — directories ignore chmod", "Only the hidden files inside logs"], 1, "Use -R to apply to contents."),
    q(E, "With the default umask 022, do newly created files get execute permission?", ["Yes — every new file gets execute", "No — files start from 666, so never get x", "Only files that are shell scripts", "Only files created inside /tmp"], 1, "Add x explicitly with chmod +x."),
  ],
};
