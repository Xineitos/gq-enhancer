import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "java",
  "idPrefix": "dba.m.java",
  "questions": ([
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the value of x after int x = 7 / 2;?",
      "options": [
        "3.5",
        "3",
        "4",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Integer division truncates toward zero.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does 7 % 3 evaluate to?",
      "options": [
        "2",
        "1",
        "0",
        "2.33"
      ],
      "correct": 1,
      "explanation": "% gives the remainder.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is d after double d = 7 / 2;?",
      "options": [
        "3.5",
        "3.0",
        "4.0",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "7 / 2 is integer division (3) before widening to double.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does this print?",
      "options": [
        "a3",
        "a12",
        "3a",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Left to right: \"a\" + 1 is \"a1\", then + 2 gives \"a12\".",
      "code": "System.out.println(\"a\" + 1 + 2);",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does this print?",
      "options": [
        "12a",
        "3a",
        "a3",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "1 + 2 is evaluated first as int addition.",
      "code": "System.out.println(1 + 2 + \"a\");",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "After int i = 5; int j = i++;, what is j?",
      "options": [
        "6",
        "5",
        "4",
        "0"
      ],
      "correct": 1,
      "explanation": "Post-increment returns the old value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "After int i = 5; int j = ++i;, what is j?",
      "options": [
        "5",
        "6",
        "7",
        "0"
      ],
      "correct": 1,
      "explanation": "Pre-increment returns the new value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is needed to assign a long to an int?",
      "options": ["Nothing — it converts on its own", "An explicit cast, e.g. (int) value", "A wrapper class such as Integer", "It's impossible to assign at all"],
      "correct": 1,
      "explanation": "Narrowing conversions need a cast and can lose data.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What happens if you read a local variable before assigning it?",
      "options": [
        "It's 0",
        "Compile error",
        "It's null",
        "Runtime exception"
      ],
      "correct": 1,
      "explanation": "Locals have no default value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does == compare for two String objects?",
      "options": ["Their characters, compared one by one", "Whether they're the same object", "Their lengths, and nothing else", "Their hash codes, and nothing else"],
      "correct": 1,
      "explanation": "Use equals() to compare content.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which method compares String content ignoring case?",
      "options": [
        "compareTo",
        "equalsIgnoreCase",
        "==",
        "matches"
      ],
      "correct": 1,
      "explanation": "\"Java\".equalsIgnoreCase(\"JAVA\") is true.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What happens with final int x = 1; x = 2;?",
      "options": [
        "x becomes 2",
        "Compile error",
        "Runtime error",
        "x stays 1 silently"
      ],
      "correct": 1,
      "explanation": "A final variable can be assigned only once.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the range of a byte?",
      "options": [
        "0 to 255",
        "-128 to 127",
        "-32768 to 32767",
        "-255 to 255"
      ],
      "correct": 1,
      "explanation": "8-bit signed.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does Integer.parseInt(\"12a\") do?",
      "options": ["Returns 12, ignoring the a", "Throws NumberFormatException", "Returns 0 for bad input", "Returns null for bad input"],
      "correct": 1,
      "explanation": "The whole string must be a valid integer.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does this print?",
      "options": [
        "JAVA",
        "java",
        "Java",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Strings are immutable; toUpperCase returns a new String that was discarded.",
      "code": "String s = \"java\";\ns.toUpperCase();\nSystem.out.println(s);",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "With var count = 10;, what type is count?",
      "options": [
        "Object",
        "int",
        "Integer",
        "var"
      ],
      "correct": 1,
      "explanation": "var infers the type from the initializer at compile time.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does (int) 9.99 evaluate to?",
      "options": [
        "10",
        "9",
        "9.99",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Casting a double to int truncates.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the result of Integer.MAX_VALUE + 1?",
      "options": ["An ArithmeticException is thrown", "Integer.MIN_VALUE (overflow wraps around)", "A long value holding the result", "0, after the overflow"],
      "correct": 1,
      "explanation": "int arithmetic overflows silently.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does 10 / 4 evaluate to with ints?",
      "options": [
        "2.5",
        "2",
        "3",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Integer division.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does 10 % 4 evaluate to?",
      "options": [
        "2.5",
        "2",
        "0",
        "4"
      ],
      "correct": 1,
      "explanation": "Remainder.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does 10 / 4.0 evaluate to?",
      "options": [
        "2",
        "2.5",
        "3",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Double division.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which type stores a whole number up to about 9.2 × 10^18?",
      "options": [
        "int",
        "long",
        "short",
        "byte"
      ],
      "correct": 1,
      "explanation": "64-bit.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which literal is a long?",
      "options": [
        "100",
        "100L",
        "100.0",
        "100f"
      ],
      "correct": 1,
      "explanation": "L suffix.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the size of an int in Java?",
      "options": [
        "16 bits",
        "32 bits",
        "64 bits",
        "Platform-dependent"
      ],
      "correct": 1,
      "explanation": "Fixed size.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which compares String contents correctly?",
      "options": [
        "a == b",
        "a.equals(b)",
        "a = b",
        "a.compare(b)"
      ],
      "correct": 1,
      "explanation": "equals.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does \"SQL\".toLowerCase() return?",
      "options": [
        "\"SQL\"",
        "\"sql\"",
        "\"Sql\"",
        "Error"
      ],
      "correct": 1,
      "explanation": "Lower case.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does \"server\".substring(0, 3) return?",
      "options": [
        "\"serv\"",
        "\"ser\"",
        "\"erv\"",
        "\"s\""
      ],
      "correct": 1,
      "explanation": "End exclusive.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does \"a,b,c\".split(\",\").length return?",
      "options": [
        "1",
        "3",
        "2",
        "5"
      ],
      "correct": 1,
      "explanation": "Three parts.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Why use StringBuilder in a loop building a long string?",
      "options": ["The compiler requires it", "It avoids many temporary Strings", "It's thread-safe, unlike String", "It has shorter syntax than +"],
      "correct": 1,
      "explanation": "Mutable buffer.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does Integer.parseInt(\"42\") return?",
      "options": [
        "\"42\"",
        "42",
        "42.0",
        "Error"
      ],
      "correct": 1,
      "explanation": "int value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Integer.parseInt(\"4x\") throws?",
      "options": [
        "NullPointerException",
        "NumberFormatException",
        "IOException",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Invalid number.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What is the result of (int) 3.99?",
      "options": [
        "4",
        "3",
        "3.99",
        "Compile error"
      ],
      "correct": 1,
      "explanation": "Truncation.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Assigning a long to an int without a cast?",
      "options": ["It works silently", "A compile error: lossy conversion", "It rounds to the nearest int", "It throws at runtime"],
      "correct": 1,
      "explanation": "Narrowing needs a cast.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does x++ return if x is 5?",
      "options": [
        "6",
        "5",
        "4",
        "Error"
      ],
      "correct": 1,
      "explanation": "Post-increment returns old value.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does ++x return if x is 5?",
      "options": [
        "5",
        "6",
        "4",
        "Error"
      ],
      "correct": 1,
      "explanation": "Pre-increment.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which operator short-circuits?",
      "options": [
        "&",
        "&&",
        "|",
        "^"
      ],
      "correct": 1,
      "explanation": "Logical AND.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does var do in Java 10+?",
      "options": ["Dynamic typing", "Local type inference", "A global variable", "A constant"],
      "correct": 1,
      "explanation": "Still static typing.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which keyword makes a variable a constant?",
      "options": [
        "const",
        "final",
        "static",
        "fixed"
      ],
      "correct": 1,
      "explanation": "final.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "String.format(\"%d rows\", 5) returns?",
      "options": [
        "\"%d rows\"",
        "\"5 rows\"",
        "\"5\"",
        "Error"
      ],
      "correct": 1,
      "explanation": "Formatting.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "What does \"  db  \".strip() return?",
      "options": [
        "\"  db\"",
        "\"db\"",
        "\"db  \"",
        "\"\""
      ],
      "correct": 1,
      "explanation": "Removes leading/trailing whitespace.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Default value of a char instance field?",
      "options": [
        "' '",
        "'\\u0000'",
        "null",
        "'0'"
      ],
      "correct": 1,
      "explanation": "Null character.",
      "subject": "java-engineer"
    },
    {
      "topic": "syntax-and-basic-operations",
      "section": "Syntax and Basic Operations",
      "question": "Which is the entry point signature of a Java program?",
      "options": ["void main() on its own", "public static void main(String[] args)", "public static int main(String[] args)", "public void main(String args)"],
      "correct": 1,
      "explanation": "main method.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Which list gives the fastest access by index?",
      "options": [
        "LinkedList",
        "ArrayList",
        "Both equal",
        "Neither"
      ],
      "correct": 1,
      "explanation": "ArrayList is backed by an array.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What happens when you add a duplicate to a HashSet?",
      "options": ["It's stored a second time", "add returns false; the set is unchanged", "An exception is thrown", "It replaces the original element"],
      "correct": 1,
      "explanation": "Sets hold unique elements.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "How does a TreeMap order its keys?",
      "options": [
        "Insertion order",
        "Sorted order",
        "Random",
        "By hash code"
      ],
      "correct": 1,
      "explanation": "Natural order or a Comparator.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Which Map keeps insertion order?",
      "options": [
        "HashMap",
        "LinkedHashMap",
        "TreeMap",
        "Hashtable"
      ],
      "correct": 1,
      "explanation": "It keeps a linked list of entries.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does map.getOrDefault(\"x\", 0) return when \"x\" is missing?",
      "options": [
        "null",
        "0",
        "An exception",
        "\"x\""
      ],
      "correct": 1,
      "explanation": "Avoids null checks.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does this print?",
      "options": [
        "4",
        "2",
        "1",
        "3"
      ],
      "correct": 1,
      "explanation": "2 and 4 are even.",
      "code": "long n = List.of(1, 2, 3, 4).stream()\n        .filter(x -> x % 2 == 0)\n        .count();\nSystem.out.println(n);",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What is the difference between map and flatMap?",
      "options": ["There's no difference at all", "flatMap flattens each element's stream into one", "map is a terminal operation; flatMap isn't", "flatMap sorts the elements as it maps them"],
      "correct": 1,
      "explanation": "Useful for lists of lists.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What runs if a stream has only intermediate operations and no terminal one?",
      "options": [
        "Everything",
        "Nothing — streams are lazy",
        "Only filter",
        "Only the first element"
      ],
      "correct": 1,
      "explanation": "A terminal op like collect triggers processing.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does Collectors.groupingBy(Order::getStatus) produce?",
      "options": ["A List of the orders", "A Map from status to lists of orders", "A Set of the statuses", "A count of orders per status"],
      "correct": 1,
      "explanation": "Group elements by a key.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does List.of(1, 2).add(3) do?",
      "options": ["Adds 3 to the end of the list", "Throws UnsupportedOperationException", "Returns false and keeps the list", "Creates a new list containing 3"],
      "correct": 1,
      "explanation": "List.of returns an immutable list.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What happens if you call a terminal operation twice on the same stream?",
      "options": [
        "It works",
        "IllegalStateException",
        "It returns empty",
        "It restarts"
      ],
      "correct": 1,
      "explanation": "A stream can be consumed only once.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Removing items from an ArrayList inside a for-each loop typically throws...",
      "options": [
        "NullPointerException",
        "ConcurrentModificationException",
        "IndexOutOfBoundsException",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Use removeIf or an Iterator.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does Stream.of(1, 2, 3).reduce(0, Integer::sum) return?",
      "options": [
        "0",
        "6",
        "3",
        "123"
      ],
      "correct": 1,
      "explanation": "Starts from 0 and adds each element.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does List.of(3, 1, 2).stream().sorted(Comparator.reverseOrder()).toList() return?",
      "options": [
        "[1, 2, 3]",
        "[3, 2, 1]",
        "[3, 1, 2]",
        "[2, 1, 3]"
      ],
      "correct": 1,
      "explanation": "Descending order.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Which collection is best for a first-in, first-out queue?",
      "options": [
        "TreeSet",
        "ArrayDeque",
        "HashMap",
        "Stack"
      ],
      "correct": 1,
      "explanation": "offer to add, poll to remove.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does \"Java\".substring(1, 3) return?",
      "options": [
        "\"Ja\"",
        "\"av\"",
        "\"ava\"",
        "\"va\""
      ],
      "correct": 1,
      "explanation": "End index is exclusive.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Why use StringBuilder when building a string in a loop?",
      "options": ["It's thread-safe, unlike String", "It avoids a new String per concatenation", "The compiler requires it in loops", "It keeps the pieces sorted"],
      "correct": 1,
      "explanation": "Strings are immutable.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does \"  hi  \".trim() return?",
      "options": [
        "\"  hi  \"",
        "\"hi\"",
        "\"hi  \"",
        "\"  hi\""
      ],
      "correct": 1,
      "explanation": "Removes leading and trailing whitespace (strip() is Unicode-aware).",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does String.join(\"-\", List.of(\"a\", \"b\")) return?",
      "options": [
        "\"ab\"",
        "\"a-b\"",
        "\"[a, b]\"",
        "\"-a-b\""
      ],
      "correct": 1,
      "explanation": "Joins with a delimiter.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does \"hello\".charAt(1) return?",
      "options": [
        "'h'",
        "'e'",
        "\"e\"",
        "1"
      ],
      "correct": 1,
      "explanation": "A char at index 1.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does \"abc\".contains(\"bc\") return?",
      "options": [
        "false",
        "true",
        "1",
        "\"bc\""
      ],
      "correct": 1,
      "explanation": "Substring check.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does map.put(\"a\", 1); map.put(\"a\", 2); leave in a HashMap?",
      "options": [
        "Both values",
        "a → 2",
        "a → 1",
        "An exception"
      ],
      "correct": 1,
      "explanation": "put replaces the value for an existing key.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "What does map.merge(\"apple\", 1, Integer::sum) do?",
      "options": ["Removes apple from the map", "Adds 1 to apple, or sets it to 1", "Always sets apple to 1", "Throws if apple is missing"],
      "correct": 1,
      "explanation": "Handy for counting.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Strings & Collections",
      "question": "Which Set keeps its elements sorted?",
      "options": [
        "HashSet",
        "TreeSet",
        "LinkedHashSet",
        "EnumSet only"
      ],
      "correct": 1,
      "explanation": "Natural order or a Comparator.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Which collection keeps insertion order and allows duplicates?",
      "options": [
        "HashSet",
        "ArrayList",
        "TreeSet",
        "HashMap"
      ],
      "correct": 1,
      "explanation": "List semantics.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Which Map keeps keys sorted?",
      "options": [
        "HashMap",
        "TreeMap",
        "LinkedHashMap",
        "Hashtable"
      ],
      "correct": 1,
      "explanation": "Sorted keys.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Which Map preserves insertion order?",
      "options": [
        "HashMap",
        "LinkedHashMap",
        "TreeMap",
        "EnumMap"
      ],
      "correct": 1,
      "explanation": "Linked entries.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Map.getOrDefault(\"k\", 0) returns what if k is missing?",
      "options": [
        "null",
        "0",
        "Exception",
        "\"k\""
      ],
      "correct": 1,
      "explanation": "Default value.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Grouping 1M result rows by region efficiently uses?",
      "options": ["Nested loops over each row", "Collectors.groupingBy(Row::region)", "Arrays.sort on the region field", "String.join on the region names"],
      "correct": 1,
      "explanation": "One pass.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Which interface does a JDBC-style row list typically implement for ordered access?",
      "options": [
        "Set",
        "List",
        "Map",
        "Queue only"
      ],
      "correct": 1,
      "explanation": "Ordered, indexed.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "List.of(1, 2).add(3) throws?",
      "options": ["Nothing — it returns true", "UnsupportedOperationException", "NullPointerException", "IndexOutOfBoundsException"],
      "correct": 1,
      "explanation": "Immutable.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Summing a column of BigDecimal amounts with streams?",
      "options": ["mapToDouble(BigDecimal::doubleValue).sum()", "reduce(BigDecimal.ZERO, BigDecimal::add)", "collect(Collectors.counting()) on the amounts", "mapToInt(BigDecimal::intValue).sum()"],
      "correct": 1,
      "explanation": "Reduce with identity.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Which Set implementation keeps elements sorted?",
      "options": [
        "HashSet",
        "TreeSet",
        "LinkedHashSet",
        "EnumSet only"
      ],
      "correct": 1,
      "explanation": "Sorted set.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Deque used as a stack calls?",
      "options": [
        "add/get",
        "push/pop",
        "offer/peekLast only",
        "put/take"
      ],
      "correct": 1,
      "explanation": "Stack operations.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Removing items while iterating a list safely uses?",
      "options": [
        "for-each with list.remove",
        "Iterator.remove() or removeIf",
        "Recursion",
        "Arrays.copyOf"
      ],
      "correct": 1,
      "explanation": "Avoid ConcurrentModificationException.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "What does map.computeIfAbsent(k, x -> new ArrayList<>()).add(v) do?",
      "options": ["It throws if k is missing", "Creates the list if absent, adds v", "Replaces the map with a new list", "Nothing if k is missing"],
      "correct": 1,
      "explanation": "Multimap idiom.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Sort a list of rows by amount descending?",
      "options": ["rows.sort(null) for natural order", "rows.sort(Comparator.comparing(Row::amount).reversed())", "rows.sort(Comparator.comparing(Row::amount))", "Collections.reverse(rows) on the list"],
      "correct": 1,
      "explanation": "Comparator.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Stream that keeps rows with amount > 100 then counts them?",
      "options": ["map(r -> r.amount() > 100).count()", "filter(r -> r.amount() > 100).count()", "sorted().limit(100).count()", "filter(r -> r.amount() < 100).count()"],
      "correct": 1,
      "explanation": "Filter then count.",
      "subject": "java-engineer"
    },
    {
      "topic": "collections-and-streams",
      "section": "Collections and Streams",
      "question": "Processing huge result sets without loading all rows at once suggests?",
      "options": [
        "Collecting into one list",
        "Streaming/iterating row by row",
        "Arrays",
        "Recursion"
      ],
      "correct": 1,
      "explanation": "Memory-friendly.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What is encapsulation?",
      "options": ["Using many small classes in a package", "Keeping fields private, exposing behaviour via methods", "Inheriting fields and methods from a parent class", "Writing interfaces for every class"],
      "correct": 1,
      "explanation": "It protects an object's internal state.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What is method overloading?",
      "options": ["The same signature redefined in a subclass", "The same name with different parameter lists", "Calling the parent's version with super", "Making a method final so it can't change"],
      "correct": 1,
      "explanation": "Resolved at compile time.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "When is the overriding method chosen?",
      "options": ["At compile time, from the variable type", "At runtime, from the object's actual type", "When the class is first loaded", "Never — the parent's always runs"],
      "correct": 1,
      "explanation": "Dynamic dispatch.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Where must a call to super(...) appear in a constructor?",
      "options": [
        "Anywhere",
        "As the first statement",
        "As the last statement",
        "Only in abstract classes"
      ],
      "correct": 1,
      "explanation": "The parent must be constructed first.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Can you create an instance of an abstract class with new?",
      "options": [
        "Yes",
        "No",
        "Only if it has no abstract methods",
        "Only inside the same package"
      ],
      "correct": 1,
      "explanation": "Instantiate a concrete subclass instead.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "With Animal a = new Dog(); a.speak();, whose speak() runs if Dog overrides it?",
      "options": [
        "Animal's",
        "Dog's",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "The runtime type decides.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "How many classes can a Java class directly extend?",
      "options": [
        "Unlimited",
        "One",
        "Two",
        "None"
      ],
      "correct": 1,
      "explanation": "Single inheritance of classes.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Who can access a protected member?",
      "options": [
        "Only the class",
        "Classes in the same package and subclasses",
        "Everyone",
        "Only subclasses in other packages"
      ],
      "correct": 1,
      "explanation": "protected = package + subclasses.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "You add a constructor Order(String id). Does the class still get a default no-arg constructor?",
      "options": [
        "Yes",
        "No",
        "Only if it's public",
        "Only for records"
      ],
      "correct": 1,
      "explanation": "The default is generated only when no constructor is written.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What breaks if you override equals() but not hashCode()?",
      "options": ["Nothing — equals is enough", "Hash collections like HashSet and HashMap misbehave", "toString starts returning wrong values", "Only serialization of the objects breaks"],
      "correct": 1,
      "explanation": "Equal objects must have equal hash codes.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does marking a class final do?",
      "options": [
        "Makes fields constant",
        "Prevents the class from being extended",
        "Makes it immutable automatically",
        "Prevents instances"
      ],
      "correct": 1,
      "explanation": "e.g. String is final.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does marking a method final do?",
      "options": ["Makes the method static", "Stops subclasses overriding it", "Makes the method run faster", "Stops anyone calling it"],
      "correct": 1,
      "explanation": "Overloading is still allowed.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Which relationship does composition model?",
      "options": [
        "is-a",
        "has-a",
        "extends",
        "implements"
      ],
      "correct": 1,
      "explanation": "A Car has an Engine.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Which class is the root of every Java class hierarchy?",
      "options": [
        "Class",
        "Object",
        "Base",
        "Main"
      ],
      "correct": 1,
      "explanation": "Every class extends Object directly or indirectly.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does if (a instanceof Dog d) give you?",
      "options": ["A compile error for the extra name", "A d variable already cast to Dog in the if", "A new Dog object created from a", "A boolean variable named d"],
      "correct": 1,
      "explanation": "Pattern matching for instanceof.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does Object's default toString() output look like?",
      "options": [
        "The field values",
        "ClassName@hexHashCode",
        "An empty string",
        "null"
      ],
      "correct": 1,
      "explanation": "Override toString for readable output.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Can a static method use this?",
      "options": [
        "Yes",
        "No — there's no instance",
        "Only in constructors",
        "Only in final classes"
      ],
      "correct": 1,
      "explanation": "static belongs to the class, not an object.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "A subclass overriding a public method declares it protected. What happens?",
      "options": ["It works — narrowing is always allowed", "Compile error: can't reduce visibility", "It quietly becomes a private method", "An error is raised at runtime only"],
      "correct": 1,
      "explanation": "Overrides can widen but not narrow access.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Without modifiers, what are an interface's abstract methods?",
      "options": [
        "package-private",
        "public abstract",
        "protected",
        "private"
      ],
      "correct": 1,
      "explanation": "Interface methods are public by default.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Why were default methods added to interfaces?",
      "options": ["To replace abstract classes entirely", "To add methods without breaking implementers", "To make interface method calls faster", "To allow instance fields in interfaces"],
      "correct": 1,
      "explanation": "e.g. Collection.stream() was added this way.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "A class implements A and B, which both define default void hello(). What must it do?",
      "options": ["Nothing — Java picks A's version", "Override hello() to resolve the conflict", "Extend one of the interfaces instead", "Mark hello() static in the class"],
      "correct": 1,
      "explanation": "Otherwise it's a compile error.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Inside that override, how do you call A's version?",
      "options": [
        "super.hello()",
        "A.super.hello()",
        "A.hello()",
        "this.A.hello()"
      ],
      "correct": 1,
      "explanation": "Interface.super.method() picks a specific default.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "How do you call a static method declared on an interface Validator?",
      "options": [
        "new Validator().check()",
        "Validator.check()",
        "Through any implementing object",
        "super.check()"
      ],
      "correct": 1,
      "explanation": "Interface static methods aren't inherited.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What are fields declared in an interface?",
      "options": ["Instance fields for each object", "public static final constants", "private variables for each object", "They aren't allowed in interfaces"],
      "correct": 1,
      "explanation": "They must be initialised.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "How many interfaces can a class implement?",
      "options": [
        "One",
        "Any number",
        "Two",
        "None if it extends a class"
      ],
      "correct": 1,
      "explanation": "Separate them with commas.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What makes an interface a functional interface?",
      "options": ["It has at least one default method", "It has exactly one abstract method", "It has no methods at all", "It's annotated with @Override"],
      "correct": 1,
      "explanation": "Lambdas can implement it.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What does @FunctionalInterface do?",
      "options": ["Makes the interface faster to call", "Compiler checks for one abstract method", "Generates a lambda implementation", "Nothing at all at compile time"],
      "correct": 1,
      "explanation": "It's optional but documents intent.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "What are private interface methods (Java 9+) for?",
      "options": ["Hiding the interface's constants", "Sharing helper code between defaults", "Overriding methods from Object", "Making the interface itself private"],
      "correct": 1,
      "explanation": "Implementers can't see them.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "Which can hold per-instance state in fields?",
      "options": [
        "An interface",
        "An abstract class",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Interfaces can't have instance fields.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "OOP & Inheritance",
      "question": "A class inherits hello() from its superclass and a default hello() from an interface. Which wins?",
      "options": ["The interface's default method", "The superclass method — classes win", "A compile error for the clash", "Neither of them runs"],
      "correct": 1,
      "explanation": "Class methods take priority over defaults.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "Which pillar hides internal state behind methods?",
      "options": [
        "Inheritance",
        "Encapsulation",
        "Polymorphism",
        "Abstraction"
      ],
      "correct": 1,
      "explanation": "Private fields + accessors.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "A DAO interface with SqlServerOrderDao and MockOrderDao implementations shows?",
      "options": [
        "Encapsulation",
        "Polymorphism",
        "Recursion",
        "Overloading"
      ],
      "correct": 1,
      "explanation": "Swap implementations.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "try-with-resources requires the resource to implement?",
      "options": [
        "Serializable",
        "AutoCloseable",
        "Runnable",
        "Comparable"
      ],
      "correct": 1,
      "explanation": "Auto close.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "Why use try-with-resources for JDBC connections?",
      "options": ["It makes each query run noticeably faster", "They close even if an exception is thrown", "JDBC drivers require that exact syntax", "Failed queries are retried automatically"],
      "correct": 1,
      "explanation": "No leaks.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "A checked exception like SQLException must be?",
      "options": ["Ignored by the compiler", "Caught or declared with throws", "Converted to an error code", "Logged and nothing else"],
      "correct": 1,
      "explanation": "Compiler-enforced.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "Connection pooling helps by?",
      "options": ["Opening a new connection each query", "Reusing open connections to cut overhead", "Encrypting data sent over the wire", "Caching query results in memory"],
      "correct": 1,
      "explanation": "e.g. HikariCP.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "Overriding requires?",
      "options": [
        "Different name",
        "Same signature in a subclass",
        "Static methods",
        "Different return type always"
      ],
      "correct": 1,
      "explanation": "Runtime dispatch.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "An abstract class differs from an interface in that it can?",
      "options": ["Have no methods at all", "Hold state and constructors", "Be instantiated directly", "Have no subclasses"],
      "correct": 1,
      "explanation": "State.",
      "subject": "java-engineer"
    },
    {
      "topic": "object-oriented-programming",
      "section": "Object-Oriented Programming",
      "question": "Which keyword prevents a class from being extended?",
      "options": [
        "static",
        "final",
        "private",
        "sealed only"
      ],
      "correct": 1,
      "explanation": "final class.",
      "subject": "java-engineer"
    },

    // 2026-12-12: replacement set.
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["3 2 3.0 3.4 -2","3 2 3.4 3.4 -2","3 2 3.0 3.4 3","4 2 3.0 3.4 -2"],"correct":0,"explanation":"17 / 5 is integer division (3) even when stored in a double, so perPage is 3.0. The cast makes the second division floating point, and % takes the sign of the left operand.","code":"int totalItems = 17;\nint pageSize = 5;\nint fullPages = totalItems / pageSize;\nint leftover = totalItems % pageSize;\ndouble perPage = totalItems / pageSize;\ndouble exact = totalItems / (double) pageSize;\nint balance = -17;\nSystem.out.println(fullPages + \" \" + leftover + \" \" + perPage + \" \" + exact + \" \" + balance % pageSize);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["130 10000 -2147483648 2147483648","-126 10000 2147483648 2147483648","-126 10000 -2147483648 2147483648","Compile error: level += 10 needs a cast"],"correct":2,"explanation":"+= hides a cast back to byte, so 130 wraps to -126. The int overflows silently to MIN_VALUE, while the long has room for the extra 1.","code":"byte level = 120;\nlevel += 10;\nshort s = 10;\ns *= 1000;\nint big = Integer.MAX_VALUE;\nbig += 1;\nlong safe = Integer.MAX_VALUE;\nsafe += 1;\nSystem.out.println(level + \" \" + s + \" \" + big + \" \" + safe);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["true true true ORDER order","true false true ORDER order","true false true ORDER order-1","true false false ORDER order"],"correct":1,"explanation":"a and b are the same pooled literal; d points at the new String object, so == is false but equals is true. concat returns a new String that is thrown away, so a is unchanged.","code":"String a = \"order\";\nString b = \"order\";\nString c = new String(\"order\");\nString d = c;\nc = c.toUpperCase();\na.concat(\"-1\");\nd.toLowerCase();\nSystem.out.println((a == b) + \" \" + (a == d) + \" \" + a.equals(d) + \" \" + c + \" \" + a);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["3x3 x3 A1 66 C!","12x12 x3 A1 66 C!","3x12 x3 66 66 C!","3x12 x3 A1 66 C!"],"correct":3,"explanation":"+ runs left to right: numbers add until a String appears, then everything after is concatenated. Once \"\" comes first, the char is concatenated; assigned to an int, the char is promoted to 66.","code":"int a = 1;\nint b = 2;\nchar c = 'A';\nString s1 = a + b + \"x\" + a + b;\nString s2 = \"x\" + (a + b);\nString s3 = \"\" + c + 1;\nint s4 = c + 1;\nString s5 = (char) (c + 2) + \"!\";\nSystem.out.println(s1 + \" \" + s2 + \" \" + s3 + \" \" + s4 + \" \" + s5);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["true true true true true","true false true false false","true false true true false","false false true false false"],"correct":2,"explanation":"Integer and Long objects are cached only from -128 to 127, so == happens to work for 100 and 127 but not for 1000 or 128. equals compares the values.","code":"Integer small1 = 100;\nInteger small2 = 100;\nInteger big1 = 1000;\nInteger big2 = 1000;\nLong id1 = 127L;\nLong id2 = 127L;\nLong id3 = 128L;\nLong id4 = 128L;\nSystem.out.println((small1 == small2) + \" \" + (big1 == big2) + \" \" + big1.equals(big2) + \" \" + (id1 == id2) + \" \" + (id3 == id4));"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["false Infinity 2 3","true Infinity 2 3","false Infinity 3 3","false NaN 2 3"],"correct":0,"explanation":"0.1 + 0.2 isn't exactly 0.3 in binary floating point. A double divided by zero gives Infinity, a cast to int truncates, and Math.round rounds.","code":"double a = 0.1;\ndouble b = 0.2;\ndouble sum = a + b;\nboolean same = sum == 0.3;\ndouble ratio = 5.0 / 0;\nint truncated = (int) 2.99;\nlong rounded = Math.round(2.7);\nSystem.out.println(same + \" \" + ratio + \" \" + truncated + \" \" + rounded);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this runs?","options":["It throws ArithmeticException before printing anything","It prints 3.0 Infinity 6.0 and then 0","It prints 3.0 NaN 6.0 and then Infinity","It throws ArithmeticException after printing 3.0 Infinity 6.0"],"correct":3,"explanation":"In the loop one side is a double, so 12 / 0.0 is Infinity. The later int division by zero throws ArithmeticException.","code":"int[] counts = {4, 0, 2};\nint total = 12;\nString out = \"\";\nfor (int c : counts) {\n    double share = total / (double) c;\n    out += share + \" \";\n}\nSystem.out.println(out);\nint per = total / counts[1];\nSystem.out.println(per);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["[new] 1","[new, hot, sale] 2","[new, sale] 2","Compile error: tags is final"],"correct":1,"explanation":"final locks the reference, not the list, so adding is allowed. copy refers to the same list object, so all three adds land in it.","code":"final List<String> tags = new ArrayList<>();\ntags.add(\"new\");\nfinal int limit = 2;\nvar copy = tags;\ncopy.add(\"hot\");\ntags.add(\"sale\");\nint shown = Math.min(tags.size(), limit);\nSystem.out.println(tags + \" \" + shown);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this code is compiled and run?","options":["Compile error: stock + incoming is an int","It prints items: 51","It prints items: 61","Compile error: stock += incoming needs a cast"],"correct":0,"explanation":"byte + byte is promoted to int, so assigning it to a byte needs a cast. The compound += and ++ compile because they include a hidden cast.","code":"byte stock = 10;\nbyte incoming = 20;\nstock += incoming;\nstock++;\nvar label = \"items\";\nbyte total = stock + incoming;\nString report = label + \": \" + total;\nSystem.out.println(report);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["C C C 25","67 C B 25","67 C C 25","67 67 C 25"],"correct":2,"explanation":"char arithmetic is promoted to int ('A' is 65). Casting back gives a char, and += / ++ keep shifted a char.","code":"char start = 'A';\nint code = start + 2;\nchar next = (char) code;\nchar shifted = start;\nshifted += 1;\nshifted++;\nint diff = 'Z' - start;\nSystem.out.println(code + \" \" + next + \" \" + shifted + \" \" + diff);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["4 5 9 5 3 6","3 5 8 5 3 6","3 5 8 4 3 6","3 5 8 5 4 8"],"correct":1,"explanation":"Postfix uses the old value and then changes the variable; prefix changes it first. retries goes 3 → 4 → 5 → 4 → 3, then doubles to 6.","code":"int retries = 3;\nint first = retries++;\nint second = ++retries;\nint sum = first + second;\nint last = retries--;\nint after = --retries;\nretries *= 2;\nSystem.out.println(first + \" \" + second + \" \" + sum + \" \" + last + \" \" + after + \" \" + retries);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this runs?","options":["It prints 4 null 4","It prints 4 0 4","It throws NullPointerException before printing anything","It throws NullPointerException after printing 4 null"],"correct":3,"explanation":"A missing key gives null, which prints fine. Unboxing that null into an int for the += throws NullPointerException.","code":"Map<String, Integer> stock = new HashMap<>();\nstock.put(\"pen\", 4);\nInteger pens = stock.get(\"pen\");\nInteger cups = stock.get(\"cup\");\nSystem.out.print(pens + \" \" + cups + \" \");\nint total = pens;\ntotal += cups;\nSystem.out.println(total);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A discount is computed as double discount = price * (discountPct / 100); with int discountPct = 15. Why is the discount always 0?","options":["price is a double, so the multiplication truncates","The parentheses make Java round 0.15 down to 0","discountPct / 100 is integer division, which gives 0","A double can't hold the result of an int expression"],"correct":2,"explanation":"Both operands of / are ints, so 15 / 100 truncates to 0 before the multiplication. Write discountPct / 100.0 instead."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A batch job counts processed rows in an int, and after about 2.1 billion rows the count turns negative. What's the right fix?","options":["Declare the counter as a long instead of an int","Catch the ArithmeticException thrown on overflow","Cast the counter to int again after each increment","Switch to a short, which wraps around more slowly"],"correct":0,"explanation":"int overflow never throws; it wraps silently past 2,147,483,647. A long has room for far larger counts."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Which statement about Java variables is false?","options":["A float literal needs an f suffix, such as 0.5f","Adding two byte values gives a result of type int","Casting 9.99 to int gives 9, not 10","A local int variable starts at 0 if you don't assign it"],"correct":3,"explanation":"Only fields get default values. Reading an unassigned local variable is a compile error."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Code compares a request's status with status == \"ACTIVE\". It passes unit tests that use literals but fails in production. Why?","options":["== ignores case, so \"active\" and \"ACTIVE\" clash in production","== compares references; the request's String is a different object","Strings read from requests are mutable, so their content changes","== only works for Strings shorter than a fixed pooled length"],"correct":1,"explanation":"Identical literals are pooled, so == happens to be true in tests. A String built at runtime is a separate object; use equals()."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Two Integer order ids compare equal with == for id 42 but not for id 500, though both values match. Why?","options":["Only Integers from -128 to 127 are cached and shared","Integers above 255 are stored as long behind the scenes","== on Integer compares hash codes, which differ above 127","Autoboxing rounds values above 127 to the nearest 10"],"correct":0,"explanation":"Small Integer values reuse cached objects, so == sees the same object. Larger ones are separate objects; compare them with equals()."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Which statement about var count = 10; is true?","options":["count can later hold a String, because var is dynamic","count is an Integer object, because var boxes the value","count's type is fixed as int at compile time","var also works for fields, as long as they're initialized"],"correct":2,"explanation":"var lets the compiler infer the type of a local variable from its initializer. The type is still fixed; Java doesn't become dynamically typed."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this code is compiled and run?","options":["Compile error: Math.round returns a long","It prints 3.5 4 4 4","It prints 3.0 4 4 4","Compile error: 7 / 2 can't be stored in a double"],"correct":0,"explanation":"Math.round with a double argument returns a long, so assigning it to an int needs a cast. The other lines compile: an int result widens to double automatically.","code":"double avg = 7 / 2;\ndouble exact = 7 / 2.0;\nlong r1 = Math.round(exact);\nint pages = 7 / 2;\nint extra = 7 % 2;\npages += extra;\nint r2 = Math.round(exact);\nSystem.out.println(avg + \" \" + r1 + \" \" + pages + \" \" + r2);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["-7 -1 -3 -1.75 -1.0","-7 -2 1 -1.75 -2.0","-7 -1 3 -1.75 -1.0","-7 -1 -3 -1.75 -1.75"],"correct":0,"explanation":"Integer division truncates toward zero, so -7 / 4 is -1, and % takes the sign of the left operand (-3). Casting after the division is too late: the decimals are already gone.","code":"int[] temps = {-6, -3, 2, 0};\nint sum = 0;\nfor (int t : temps) {\n    sum += t;\n}\nint avg = sum / temps.length;\nint rem = sum % temps.length;\ndouble avgD = (double) sum / temps.length;\ndouble early = (double) (sum / temps.length);\nSystem.out.println(sum + \" \" + avg + \" \" + rem + \" \" + avgD + \" \" + early);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this runs?","options":["It prints NaN Infinity 0","It throws ArithmeticException after printing NaN Infinity","It throws ArithmeticException after printing 0.0 Infinity","It throws ArithmeticException before printing anything"],"correct":1,"explanation":"Once one operand is a double, dividing by zero gives NaN (0.0 / 0) or Infinity instead of failing. The last division is all int, so it throws ArithmeticException.","code":"int hits = 0;\nint misses = 0;\nint total = hits + misses;\ndouble rate = (double) hits / total;\ndouble ratio = 3.0 / misses;\nSystem.out.print(rate + \" \" + ratio + \" \");\nint pct = hits * 100 / total;\nSystem.out.println(pct);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this code is compiled and run?","options":["It prints 3 2.5","It prints 3 1","Compile error: total can't change inside a loop","Compile error: avg was inferred as an int"],"correct":3,"explanation":"var fixes the type at compile time from the initializer: total / max is an int, so avg is an int and can't be assigned 2.5.","code":"var total = 0;\nfinal int max = 3;\nfor (int i = 0; i < max; i++) {\n    total += i;\n}\nvar avg = total / max;\navg = 2.5;\nSystem.out.println(total + \" \" + avg);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this code is compiled and run?","options":["It prints 6, then 4, then 3","It prints 6, then 0, then 0","It prints 6 and then throws an exception","Compile error: doubled and i are out of scope"],"correct":3,"explanation":"A variable exists only inside the block where it is declared. doubled and i belong to the loop, so using them after it doesn't compile.","code":"int count = 0;\nfor (int i = 0; i < 3; i++) {\n    int doubled = i * 2;\n    count += doubled;\n}\nSystem.out.println(count);\nSystem.out.println(doubled);\nSystem.out.println(i);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["AB-12x AB-12 AB-12! 5","ab-12x AB-12 AB-12! 5","ab-12 AB-12 AB-12! 5","ab-12x ab-12 AB-12! 5"],"correct":1,"explanation":"Strings are immutable: toUpperCase, concat and toLowerCase return new Strings, and calls whose result is ignored change nothing. Only the reassignment code = code + \"x\" changes code.","code":"String code = \"ab-12\";\ncode.toUpperCase();\nString upper = code.toUpperCase();\nString tagged = upper.concat(\"!\");\nupper.toLowerCase();\ncode = code + \"x\";\nString last = tagged;\nSystem.out.println(code + \" \" + upper + \" \" + last + \" \" + upper.length());"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["false true false admin","true true false admin","false true true ADMIN","false true false ADMIN"],"correct":0,"explanation":"The String built at runtime is a different object from the pooled literal, so == is false while equals compares the characters. equals is case-sensitive, and the ignored toUpperCase leaves fromRequest unchanged.","code":"String role = \"admin\";\nString fromRequest = \"ad\";\nfromRequest += \"min\";\nboolean byRef = role == fromRequest;\nboolean byValue = role.equals(fromRequest);\nString upper = fromRequest.toUpperCase();\nboolean upperSame = upper.equals(role);\nfromRequest.toUpperCase();\nSystem.out.println(byRef + \" \" + byValue + \" \" + upperSame + \" \" + fromRequest);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["AB|22 AB4 67 x4","131|22 AB4 67 x4","131|4 AB4 67 x4","131|22 AB22 67 x22"],"correct":1,"explanation":"Two chars are added as ints (65 + 66) before the String appears; after it, everything is concatenated. With \"\" first the chars are joined, and * binds tighter than +.","code":"char a = 'A';\nchar b = 'B';\nint n = 2;\nString s1 = a + b + \"|\" + n + n;\nString s2 = \"\" + a + b + (n + n);\nint s3 = n + a;\nString s4 = \"x\" + n * n;\nSystem.out.println(s1 + \" \" + s2 + \" \" + s3 + \" \" + s4);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["true false true 128","false false true 128","true true true 128","true false false 128"],"correct":0,"explanation":"Each ++ unboxes, adds 1 and boxes a new Integer. At 127 the cached object is shared, so == is true; at 128 they are different objects, though equals still matches.","code":"Integer a = 126;\nInteger b = 126;\na++;\nb++;\nboolean small = a == b;\na++;\nb++;\nboolean large = a == b;\nSystem.out.println(small + \" \" + large + \" \" + a.equals(b) + \" \" + a);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this runs?","options":["Compile error: the fields are never initialized","It prints 0 null false 0","It throws NullPointerException before printing anything","It throws NullPointerException after printing 0 null false"],"correct":3,"explanation":"Fields get default values (0, null for a wrapper, false), so the first line prints. Adding the null Integer unboxes it, which throws NullPointerException.","code":"class Stats {\n    int hits;\n    Integer misses;\n    boolean ready;\n}\nStats s = new Stats();\nSystem.out.print(s.hits + \" \" + s.misses + \" \" + s.ready + \" \");\nint total = s.hits + s.misses;\nSystem.out.println(total);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["86400 false true true 2592000000","86400 true false true 2592000000","86400 true false false 2592000000","86400 false false true 2592000000"],"correct":1,"explanation":"perDay * days is computed as int and overflows before it is widened to long. Casting either operand to long first makes the whole multiplication long.","code":"int perDay = 86_400_000;\nint days = 30;\nint seconds = perDay / 1000;\nlong wrong = perDay * days;\nlong right = (long) perDay * days;\nlong alsoRight = perDay * (long) days;\nboolean same = wrong == right;\nSystem.out.println(seconds + \" \" + (wrong < 0) + \" \" + same + \" \" + (right == alsoRight) + \" \" + right);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["-7 -8 300.0 44 C","-8 -8 300.0 44 C","-7 -8 300.0 300 C","-7 -8 300 44 D"],"correct":0,"explanation":"A cast to int truncates toward zero (-7), while Math.round rounds (-8). Casting 300 to a byte keeps only the low 8 bits (300 - 256 = 44), and 67.7 cast to char is 67, 'C'.","code":"double reading = -7.9;\nint truncated = (int) reading;\nlong rounded = Math.round(reading);\nint code = 300;\ndouble widened = code;\nbyte low = (byte) code;\nchar letter = (char) ('A' + 2.7);\nSystem.out.println(truncated + \" \" + rounded + \" \" + widened + \" \" + low + \" \" + letter);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["5 12 2 11 7","5 12 2 10 6","7 11 2 10 6","5 12 0 10 7"],"correct":1,"explanation":"x++ yields 5 and ++x then yields 7, so y is 12; x-- yields 7 and --x yields 5. In w = w++ the old value 10 is assigned back, and v += v++ adds the old 3 to the old 3.","code":"int x = 5;\nint y = x++ + ++x;\nint z = x-- - --x;\nint w = 10;\nw = w++;\nint v = 3;\nv += v++;\nSystem.out.println(x + \" \" + y + \" \" + z + \" \" + w + \" \" + v);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["0 37 0.0 37.5 38","37 37 37.5 37.5 38","0 37 0.0 37.5 37","0 38 0.0 37.5 38"],"correct":0,"explanation":"Operators run left to right, so done / total is integer division (0) whenever it comes first. Starting with 100.0 makes every step floating point; Math.round then rounds 37.5 up.","code":"int done = 3;\nint total = 8;\nint pct1 = done / total * 100;\nint pct2 = done * 100 / total;\ndouble pct3 = done / total * 100.0;\ndouble pct4 = 100.0 * done / total;\nlong pct5 = Math.round(pct4);\nSystem.out.println(pct1 + \" \" + pct2 + \" \" + pct3 + \" \" + pct4 + \" \" + pct5);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What does this print?","options":["[1, 2, 3] [] 3","[1, 3] [] 2","[1, 3] [1, 2] 2","Compile error: ids is final"],"correct":1,"explanation":"final only stops ids being reassigned; its list can still change. addAll copies the elements present at that moment, and more is not final, so it can be pointed at a new list.","code":"final List<Integer> ids = new ArrayList<>();\nvar more = new ArrayList<Integer>();\nmore.add(1);\nids.addAll(more);\nmore.add(2);\nids.add(3);\nmore = new ArrayList<>();\nSystem.out.println(ids + \" \" + more + \" \" + ids.size());"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"What happens when this code is compiled and run?","options":["It prints false 3 1.0","Compile error: retries is not a boolean","It prints true 3 1.0","Compile error: limit needs an L suffix"],"correct":1,"explanation":"Java never treats a number as a boolean, so if (retries) doesn't compile. An int literal widens to long without an L, and float * int is a float that widens to double.","code":"int retries = 1;\nboolean active = true;\nlong limit = 3;\nfloat ratio = 0.5f;\ndouble scaled = ratio * 2;\nif (retries) {\n    active = false;\n}\nSystem.out.println(active + \" \" + limit + \" \" + scaled);"},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"An invoice adds line amounts stored as double and the test expects 0.1 + 0.2 to equal 0.3, but it fails. What's the right fix?","options":["Store the amounts as BigDecimal values","Compare the total with == after casting it to int","Store the amounts as float instead of double","Add the amounts in reverse order before comparing"],"correct":0,"explanation":"double and float are binary approximations, so 0.1 + 0.2 isn't exactly 0.3. BigDecimal is the type to use for money."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Which of these lines compiles?","options":["float ratio = 1.5;","long big = 8_000_000_000;","char grade = \"A\";","double rate = 10;"],"correct":3,"explanation":"int to double is a widening conversion, which happens automatically. 1.5 is a double (needs f), 8_000_000_000 is too big for an int literal (needs L) and \"A\" is a String."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Which statement about compound assignment is false?","options":["byte b = 10; b += 5; compiles, because += includes a cast","With int x = 5, x *= 2.5 compiles and sets x to 12","b = b + 5 fails for a byte b, because b + 5 is an int","With int x = 5, x += 1.5 is a compile error"],"correct":3,"explanation":"Compound operators hide a cast back to the variable's type, so x += 1.5 compiles (x becomes 6). Only the long form needs an explicit cast."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A report crashes with NullPointerException on int qty = order.getQuantity(); where getQuantity() returns Integer. What is the cause?","options":["Integer values above 127 can't be assigned to an int","The method returned null, and unboxing null throws","int locals must be declared final when set from a method","An Integer always needs an explicit cast to int"],"correct":1,"explanation":"Assigning an Integer to an int unboxes it. If the Integer is null there is no value to unbox, so Java throws NullPointerException."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Why does long ids = 3_000_000_000; fail to compile?","options":["Underscores aren't allowed inside a long literal","A long can't hold numbers above 2.1 billion","Literals are always double unless they're cast","The literal is an int and too big; it needs an L"],"correct":3,"explanation":"Whole-number literals are int by default. 3 billion doesn't fit in an int, so it must be written 3_000_000_000L."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"Which expression evaluates to 3.5?","options":["7 / 2","(double) (7 / 2)","7 / 2 * 1.0","7 / (double) 2"],"correct":3,"explanation":"The division must happen in floating point. In the other options 7 / 2 runs first as integer division, giving 3 (or 3.0)."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A developer writes int stars = Math.round(rating); where rating is a double. What happens?","options":["It doesn't compile: Math.round returns a long here","It compiles and truncates rating like an (int) cast","It compiles and rounds rating to the nearest int","It compiles but throws if rating is above 127"],"correct":0,"explanation":"Math.round on a double returns a long, and long to int is a narrowing conversion that needs an explicit cast."},
    {"topic":"syntax-and-basic-operations","subject":"java-engineer","section":"Syntax and Basic Operations","question":"A pager computes pages = items / pageSize + 1. With 20 items and a page size of 10 it reports 3 pages. Why?","options":["20 / 10 is rounded up to 3 by integer division","+ runs before /, so it computes 20 / 11 first","The int result overflows by one when stored","20 / 10 is exactly 2, so + 1 adds an empty page"],"correct":3,"explanation":"Integer division drops any remainder, and adding 1 is only right when there is one. When items divides evenly, the extra page is empty."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["[apple, fig, pear] [pear, apple, fig] 8","[apple, fig, pear] [apple, fig, pear] 8","[apple, fig, pear] [pear, apple, fig] 4","[pear, apple, fig] [apple, fig, pear] 8"],"correct":0,"explanation":"TreeSet sorts and LinkedHashSet keeps first-insertion order; both drop the duplicate. getOrDefault lets the second \"pear\" add to the stored 4.","code":"List<String> raw = List.of(\"pear\", \"apple\", \"pear\", \"fig\");\nSet<String> sorted = new TreeSet<>(raw);\nSet<String> ordered = new LinkedHashSet<>(raw);\nMap<String, Integer> lengths = new HashMap<>();\nfor (String s : raw) {\n    lengths.put(s, lengths.getOrDefault(s, 0) + s.length());\n}\nSystem.out.println(sorted + \" \" + ordered + \" \" + lengths.get(\"pear\"));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["14 [f4, f7, f10, f13, m7, m10, m13]","14 [f4, f7, f10, f13, m7]","14 [f4, f7, m7]","20 [f4, f7, m7]"],"correct":2,"explanation":"Streams are lazy and findFirst short-circuits: elements are pulled through one at a time, and processing stops once 7 has passed the filter and been mapped.","code":"List<String> log = new ArrayList<>();\nOptional<Integer> first = Stream.of(4, 7, 10, 13)\n    .filter(n -> {\n        log.add(\"f\" + n);\n        return n > 5;\n    })\n    .map(n -> {\n        log.add(\"m\" + n);\n        return n * 2;\n    })\n    .findFirst();\nSystem.out.println(first.orElse(0) + \" \" + log);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["125 4 2 2","125 3 2 2","100 3 2 2","125 3 1 3"],"correct":1,"explanation":"groupingBy makes one entry per region (3) and sums EU to 125. partitioningBy splits into true/false groups; 100 and 50 are >= 50.","code":"record Order(String region, int amount) {\n}\nList<Order> orders = List.of(\n    new Order(\"EU\", 100),\n    new Order(\"US\", 50),\n    new Order(\"EU\", 25),\n    new Order(\"APAC\", 40));\nMap<String, Integer> totals = orders.stream()\n    .collect(Collectors.groupingBy(Order::region, Collectors.summingInt(Order::amount)));\nMap<Boolean, Long> big = orders.stream()\n    .collect(Collectors.partitioningBy(o -> o.amount() >= 50, Collectors.counting()));\nSystem.out.println(totals.get(\"EU\") + \" \" + totals.size() + \" \" + big.get(true) + \" \" + big.get(false));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints {hi=2, ok=1, yo=1} {hi=2, ok=2, yo=2}","It prints {hi=2, yo=1, ok=1} {hi=2, yo=2, ok=2}","It throws IllegalStateException before printing anything","It throws IllegalStateException after printing {hi=2, ok=1, yo=1}"],"correct":3,"explanation":"merge counts the words, and the TreeMap sorts the keys. toMap with no merge function throws IllegalStateException on the duplicate key \"hi\".","code":"List<String> words = List.of(\"hi\", \"yo\", \"hi\", \"ok\");\nMap<String, Integer> counts = new TreeMap<>();\nfor (String w : words) {\n    counts.merge(w, 1, Integer::sum);\n}\nSystem.out.print(counts + \" \");\nMap<String, Integer> lengths = words.stream()\n    .collect(Collectors.toMap(w -> w, String::length));\nSystem.out.println(lengths);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints [3, 5] [1, 3, 4], as remove(n) removes the 2","It prints [3, 5] [1, 2, 4], as remove(n) uses an index","It throws ConcurrentModificationException after printing [3, 5]","It throws ConcurrentModificationException before printing"],"correct":2,"explanation":"removeIf is the safe way to remove while filtering. Removing from the list inside a for-each loop over it throws ConcurrentModificationException.","code":"List<Integer> ids = new ArrayList<>(List.of(3, 8, 5, 10));\nids.removeIf(n -> n % 2 == 0);\nSystem.out.print(ids + \" \");\nList<Integer> more = new ArrayList<>(List.of(1, 2, 3, 4));\nfor (Integer n : more) {\n    if (n == 2) {\n        more.remove(n);\n    }\n}\nSystem.out.println(more);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It throws UnsupportedOperationException at frozen.set","It prints [z, b, c] [z, b, c, d] [w, y]","It throws UnsupportedOperationException at fixed.set","It throws UnsupportedOperationException at copy.add"],"correct":0,"explanation":"Arrays.asList is fixed-size but allows set(), and the ArrayList copy can grow. List.of is unmodifiable, so changing it throws.","code":"List<String> fixed = Arrays.asList(\"a\", \"b\", \"c\");\nfixed.set(0, \"z\");\nList<String> copy = new ArrayList<>(fixed);\ncopy.add(\"d\");\nList<String> frozen = List.of(\"x\", \"y\");\nfrozen.set(0, \"w\");\nString out = fixed + \" \" + copy + \" \" + frozen;\nSystem.out.println(out);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["al,ana,bo,kim none","kim,ana,bo none","ana,bo,kim none","al,ana,bo none"],"correct":3,"explanation":"After lower-casing, distinct leaves kim, ana, bo, al; sorted orders them and limit keeps three. No name is longer than 3, so the Optional is empty.","code":"List<String> names = List.of(\"kim\", \"Ana\", \"bo\", \"ana\", \"Kim\", \"al\");\nString result = names.stream()\n    .map(String::toLowerCase)\n    .distinct()\n    .sorted()\n    .limit(3)\n    .collect(Collectors.joining(\",\"));\nOptional<String> longest = names.stream()\n    .filter(n -> n.length() > 3)\n    .findFirst();\nSystem.out.println(result + \" \" + longest.orElse(\"none\"));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints 24 19 2 2, as count() can run again","It throws IllegalStateException after printing 24 19 2","It prints 24 9 2 2, as reduce skips the identity","It throws IllegalStateException before printing"],"correct":1,"explanation":"reduce starts from its identity value, so the sum includes the 10. A stream can be consumed only once; the second count() throws.","code":"List<Integer> nums = List.of(2, 3, 4);\nint product = nums.stream().reduce(1, (a, b) -> a * b);\nint sum = nums.stream().reduce(10, Integer::sum);\nStream<Integer> evens = nums.stream().filter(n -> n % 2 == 0);\nlong count = evens.count();\nSystem.out.print(product + \" \" + sum + \" \" + count + \" \");\nlong again = evens.count();\nSystem.out.println(again);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["{dev=[Ben], ops=[Ana, Cy]} 5 0","{ops=[Ana, Cy], dev=[Ben]} 5 0","{dev=[Ben], ops=[Cy]} 5 0","{dev=[Ben], ops=[Ana, Cy]} 8 0"],"correct":0,"explanation":"computeIfAbsent creates each team's list once and reuses it; the TreeMap sorts the keys. Putting the same key again overwrites the value.","code":"Map<String, List<String>> teams = new TreeMap<>();\nString[][] people = {{\"ops\", \"Ana\"}, {\"dev\", \"Ben\"}, {\"ops\", \"Cy\"}};\nfor (String[] p : people) {\n    teams.computeIfAbsent(p[0], k -> new ArrayList<>()).add(p[1]);\n}\nMap<String, Integer> stock = new HashMap<>();\nstock.put(\"pen\", 3);\nstock.put(\"pen\", 5);\nSystem.out.println(teams + \" \" + stock.get(\"pen\") + \" \" + stock.getOrDefault(\"cup\", 0));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["true false 2 [a, b]","true true 2 []","true false 2 []","true false 3 []"],"correct":2,"explanation":"The first pipeline has no terminal operation, so its map lambda never runs. distinct leaves 5, 1, 3, and two of those are greater than 1.","code":"List<String> seen = new ArrayList<>();\nStream.of(\"a\", \"b\").map(s -> {\n    seen.add(s);\n    return s;\n});\nboolean anyEmpty = Stream.of(\"x\", \"\", \"y\").anyMatch(String::isEmpty);\nboolean noneLong = Stream.of(\"ab\", \"abc\").noneMatch(s -> s.length() > 2);\nlong kept = Stream.of(5, 1, 5, 3).distinct().filter(n -> n > 1).count();\nSystem.out.println(anyEmpty + \" \" + noneLong + \" \" + kept + \" \" + seen);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"An import file has duplicate email addresses. You must drop the duplicates but keep the file's original order. Which collection fits?","options":["HashSet","LinkedHashSet","TreeSet","ArrayList"],"correct":1,"explanation":"LinkedHashSet rejects duplicates and keeps insertion order. HashSet has no guaranteed order, TreeSet sorts, and a List keeps duplicates."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"A leaderboard maps player name to score and must always print with names in alphabetical order. Which map fits?","options":["HashMap","LinkedHashMap","Map.of","TreeMap"],"correct":3,"explanation":"TreeMap keeps its keys sorted. LinkedHashMap keeps insertion order, HashMap has no order, and Map.of is unmodifiable."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Which statement about collections is false?","options":["add() on a List.of list throws UnsupportedOperationException","Arrays.asList allows set() but not add() or remove()","List.of allows null elements as long as there are no duplicates","A HashMap allows one null key"],"correct":2,"explanation":"List.of, Set.of and Map.of don't allow null elements at all."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Collectors.toMap(Order::customerId, o -> o) works in tests but throws IllegalStateException in production. What's the likely cause and fix?","options":["A customer has several orders; pass a merge function","The stream was reused; create a new stream for each collect","toMap needs a TreeMap; pass TreeMap::new as the supplier","An order is null; filter out nulls before calling collect"],"correct":0,"explanation":"toMap throws IllegalStateException on duplicate keys unless it's given a merge function to combine them."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Why is findFirst().orElse(\"none\") safer than findFirst().get()?","options":["get() always copies the value, while orElse returns it directly","orElse runs in parallel, while get() blocks the current thread","get() is lazy and can return a value that hasn't been computed yet","The stream may be empty, and get() then throws NoSuchElementException"],"correct":3,"explanation":"findFirst returns an Optional because the stream might be empty. orElse supplies a fallback instead of throwing."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints 2 2 {null=3, b=1}","It prints 1 3 {b=1}","It throws NullPointerException before printing anything","It throws NullPointerException after printing 2 2"],"correct":3,"explanation":"HashMap allows one null key, and putting it again overwrites the value. TreeMap doesn't allow a null key, so the second put fails.","code":"Map<String, Integer> hash = new HashMap<>();\nhash.put(null, 1);\nhash.put(null, 2);\nhash.put(\"a\", 3);\nSystem.out.print(hash.get(null) + \" \" + hash.size() + \" \");\nMap<String, Integer> tree = new TreeMap<>();\ntree.put(\"b\", 1);\ntree.put(null, 3);\nSystem.out.println(tree);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["3 1 null [avocado, blueberry, apricot]","3 1 0 [avocado, blueberry, apricot]","3 1 null [banana, cherry, apricot]","2 1 null [avocado, blueberry, apricot]"],"correct":0,"explanation":"groupingBy only creates keys that occur, so 'z' has no entry and get returns null. partitioningBy keeps the original order inside each group.","code":"List<String> words = List.of(\n    \"apple\", \"avocado\", \"banana\",\n    \"blueberry\", \"cherry\", \"apricot\");\nMap<Character, Long> byLetter = words.stream()\n    .collect(Collectors.groupingBy(w -> w.charAt(0), Collectors.counting()));\nMap<Boolean, List<String>> longOnes = words.stream()\n    .collect(Collectors.partitioningBy(w -> w.length() > 6));\nSystem.out.println(byLetter.get('a') + \" \" + byLetter.get('c') + \" \" + byLetter.get('z') + \" \" + longOnes.get(true));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["35 1000 20 7","35 0 20 7","35 1000 20 0","35 0 20 0"],"correct":1,"explanation":"reduce starts from its identity value. Starting a product at 0 makes it 0, and an empty stream simply returns the identity, 7.","code":"List<Integer> prices = List.of(5, 10, 20);\nint total = prices.stream()\n    .reduce(0, Integer::sum);\nint product = prices.stream()\n    .reduce(0, (a, b) -> a * b);\nint max = prices.stream()\n    .reduce(Integer.MIN_VALUE, Integer::max);\nint fallback = Stream.<Integer>empty().reduce(7, Integer::sum);\nSystem.out.println(total + \" \" + product + \" \" + max + \" \" + fallback);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["[3, 7, 9] [1, 3, 5] [9, 3, 7, 3, 1, 9, 5]","[3, 7, 9] [1, 3, 5] [1, 3, 3, 5, 7, 9, 9]","[1, 3, 5] [1, 3, 5] [1, 3, 3, 5, 7, 9, 9]","[9, 3, 7] [1, 3, 5] [9, 3, 7, 3, 1, 9, 5]"],"correct":0,"explanation":"Order of operations matters: a keeps the first three distinct values (9, 3, 7) and then sorts them. Streams never modify the source list.","code":"List<Integer> nums = List.of(9, 3, 7, 3, 1, 9, 5);\nList<Integer> a = nums.stream()\n    .distinct()\n    .limit(3)\n    .sorted()\n    .toList();\nList<Integer> b = nums.stream()\n    .sorted()\n    .distinct()\n    .limit(3)\n    .toList();\nSystem.out.println(a + \" \" + b + \" \" + nums);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["6 6 [2, 4]","0 6 [2, 4]","0 4 [2, 4, 6]","0 4 [2, 4]"],"correct":3,"explanation":"Intermediate operations are lazy, so nothing runs before toList(). limit short-circuits: once 4 is the second match, 5 and 6 are never tested.","code":"int[] calls = {0};\nList<Integer> nums = List.of(1, 2, 3, 4, 5, 6);\nStream<Integer> pipeline = nums.stream()\n    .filter(n -> {\n        calls[0]++;\n        return n % 2 == 0;\n    })\n    .limit(2);\nSystem.out.print(calls[0] + \" \");\nList<Integer> out = pipeline.toList();\nSystem.out.println(calls[0] + \" \" + out);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints [x, Y, z] [Y, z] [Y, z]","It throws UnsupportedOperationException after printing [x, Y, z] [Y, z]","It throws UnsupportedOperationException after printing [x, Y, z]","It throws UnsupportedOperationException before printing anything"],"correct":1,"explanation":"Arrays.asList is fixed-size: set() works but remove() throws. The ArrayList copy is a normal list that can shrink.","code":"List<String> codes = Arrays.asList(\"x\", \"y\", \"z\");\ncodes.set(1, \"Y\");\nSystem.out.print(codes + \" \");\nList<String> grown = new ArrayList<>(codes);\ngrown.remove(\"x\");\nSystem.out.print(grown + \" \");\ncodes.remove(\"x\");\nSystem.out.println(codes);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["{EU=17, US=6} {EU=7, US=1}","{EU=17, US=6} {EU=17, US=6}","{EU=17, US=6} {EU=10, US=5}","{EU=7, US=1} {EU=7, US=1}"],"correct":0,"explanation":"merge adds each amount to the existing value (or starts with it). put on an existing key overwrites, so only the last amount per region is kept.","code":"record Sale(String region, int amount) {\n}\nList<Sale> sales = List.of(new Sale(\"EU\", 10), new Sale(\"US\", 5), new Sale(\"EU\", 7), new Sale(\"US\", 1));\nMap<String, Integer> totals = new TreeMap<>();\nfor (Sale s : sales) {\n    totals.merge(s.region(), s.amount(), Integer::sum);\n}\nMap<String, Integer> last = new TreeMap<>();\nfor (Sale s : sales) {\n    last.put(s.region(), s.amount());\n}\nSystem.out.println(totals + \" \" + last);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["al+ana ben+bob 6 3","ana+al ben+bob 6 3","ana ben 3 3","ana+al ben+bob 6 5"],"correct":1,"explanation":"With a merge function, toMap combines duplicate keys instead of throwing. Values are merged in stream order, and three initials give three keys.","code":"List<String> names = List.of(\n    \"ana\", \"ben\", \"al\",\n    \"bob\", \"cy\");\nMap<Character, String> byInitial = names.stream()\n    .collect(Collectors.toMap(n -> n.charAt(0), n -> n, (a, b) -> a + \"+\" + b));\nMap<Character, Integer> lengths = names.stream()\n    .collect(Collectors.toMap(n -> n.charAt(0), String::length, Integer::sum));\nSystem.out.println(byInitial.get('a') + \" \" + byInitial.get('b') + \" \" + lengths.get('b') + \" \" + byInitial.size());"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints true -1 3 true false null","It prints true -1 3 true true -1","It throws NoSuchElementException after printing true -1 3 true false","It throws NoSuchElementException after printing true -1 -1 true false"],"correct":2,"explanation":"big is an empty Optional: orElse(-1) is safe, but get() throws NoSuchElementException. 3 is greater than 2, so noneMatch is false.","code":"List<Integer> stock = List.of(0, 0, 3, 0);\nOptional<Integer> firstEmpty = stock.stream().filter(n -> n == 0).findFirst();\nOptional<Integer> big = stock.stream().filter(n -> n > 5).findFirst();\nint max = stock.stream().max(Integer::compare).orElse(-1);\nboolean all = stock.stream().allMatch(n -> n >= 0);\nboolean none = stock.stream().noneMatch(n -> n > 2);\nSystem.out.print(firstEmpty.isPresent() + \" \" + big.orElse(-1) + \" \" + max + \" \" + all + \" \" + none + \" \");\nSystem.out.println(big.get());"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["[5] [5]","[4, 5] [5]","[4, 6] [5]","[5, 6] [5]"],"correct":1,"explanation":"Removing by index shifts the next element into the current slot, and i++ then skips it, so 4 survives. removeIf checks every element safely.","code":"List<Integer> a = new ArrayList<>(List.of(2, 4, 5, 6));\nfor (int i = 0; i < a.size(); i++) {\n    if (a.get(i) % 2 == 0) {\n        a.remove(i);\n    }\n}\nList<Integer> b = new ArrayList<>(List.of(2, 4, 5, 6));\nb.removeIf(n -> n % 2 == 0);\nSystem.out.println(a + \" \" + b);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["6 [10, 20, 30] [10, 20, 30, 10] 5","6 [10, 20, 30] [30, 10, 20] 3","10 [10, 20, 30] [30, 10, 20, 10] 5","6 [10, 20, 30] [30, 10, 20, 10] 5"],"correct":3,"explanation":"The sets drop duplicates (3 each); TreeSet sorts and LinkedHashSet keeps first-insertion order. linked is a List copy, so it accepts another 10.","code":"List<Integer> ids = List.of(30, 10, 20, 10, 30);\nSet<Integer> hash = new HashSet<>(ids);\nSet<Integer> tree = new TreeSet<>(ids);\nList<Integer> linked = new ArrayList<>(new LinkedHashSet<>(ids));\ntree.add(20);\nlinked.add(10);\nint sizes = hash.size() + tree.size();\nSystem.out.println(sizes + \" \" + tree + \" \" + linked + \" \" + ids.size());"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What happens when this runs?","options":["It prints 6 10 3 3","It prints 6 3 3 3","It throws UnsupportedOperationException after printing 6 3 3","It throws UnsupportedOperationException after printing 6 10 3"],"correct":2,"explanation":"The HashMap copy can change; computeIfAbsent leaves the existing \"us\" value alone. Map.of is unmodifiable, so put on it throws.","code":"Map<String, Integer> limits = Map.of(\"eu\", 5, \"us\", 3);\nMap<String, Integer> copy = new HashMap<>(limits);\ncopy.put(\"apac\", 4);\ncopy.merge(\"eu\", 1, Integer::sum);\ncopy.computeIfAbsent(\"us\", k -> 10);\nSystem.out.print(copy.get(\"eu\") + \" \" + copy.get(\"us\") + \" \" + copy.size() + \" \");\nlimits.put(\"apac\", 4);\nSystem.out.println(limits.size());"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["[ana, ben, cy] [ANA, BEN] 2 ana|ben|cy","[ANA, BEN, CY] [ANA, BEN] 2 ANA|BEN|CY","[ana, ben, cy] [ANA, BEN, CY] 2 ana|ben|cy","[ana, ben, cy] [ANA, BEN] 3 ana|ben|cy"],"correct":0,"explanation":"Streams don't modify their source, and upper was collected before \"cy\" was added. The second map has no terminal operation and changes nothing.","code":"List<String> names = new ArrayList<>(List.of(\"ana\", \"ben\"));\nList<String> upper = names.stream()\n    .map(String::toUpperCase)\n    .toList();\nnames.add(\"cy\");\nnames.stream().map(String::toUpperCase);\nlong count = names.stream().filter(n -> n.length() == 3).count();\nString joined = names.stream().collect(Collectors.joining(\"|\"));\nSystem.out.println(names + \" \" + upper + \" \" + count + \" \" + joined);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["[61, 70, 95] [40, 55] 1 1 null","[70, 95, 61] [40, 55] 1 1 0","[70, 95, 61] [40, 55] 2 1 null","[70, 95, 61] [40, 55] 1 1 null"],"correct":3,"explanation":"partitioningBy keeps stream order within each group. Integer division puts 61 in band 60, and no score falls in band 80, so that key is missing.","code":"List<Integer> scores = List.of(\n    40, 55, 70,\n    95, 61);\nMap<Boolean, List<Integer>> passed = scores.stream()\n    .collect(Collectors.partitioningBy(s -> s >= 60));\nMap<Integer, Long> bands = scores.stream()\n    .collect(Collectors.groupingBy(s -> s / 10 * 10, Collectors.counting()));\nSystem.out.println(passed.get(true) + \" \" + passed.get(false) + \" \" + bands.get(60) + \" \" + bands.get(90) + \" \" + bands.get(80));"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["true false [ok, fail, ok, fail, a, bb, c]","true false [ok, fail, a, bb]","true false [ok, fail, a, bb, c]","true true [ok, fail, a, bb]"],"correct":1,"explanation":"anyMatch stops at the first \"fail\" and allMatch stops at the first element that fails the test (\"bb\"), so later elements are never processed.","code":"List<String> checked = new ArrayList<>();\nboolean found = Stream.of(\"ok\", \"fail\", \"ok\", \"fail\")\n    .peek(checked::add)\n    .anyMatch(s -> s.equals(\"fail\"));\nboolean all = Stream.of(\"a\", \"bb\", \"c\")\n    .allMatch(s -> {\n        checked.add(s);\n        return s.length() == 1;\n    });\nSystem.out.println(found + \" \" + all + \" \" + checked);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"What does this print?","options":["22,40 22-40","22,14,40 22-14-40","22,14,40 22-40","8,22,14,40,6 22-40"],"correct":2,"explanation":"In a, values are doubled before the filter, so 7 becomes 14 and passes. In b the filter runs on the original values, so only 11 and 20 get through.","code":"List<Integer> ids = List.of(4, 11, 7, 20, 3);\nString a = ids.stream()\n    .map(n -> n * 2)\n    .filter(n -> n > 10)\n    .map(String::valueOf)\n    .collect(Collectors.joining(\",\"));\nString b = ids.stream()\n    .filter(n -> n > 10)\n    .map(n -> n * 2)\n    .map(String::valueOf)\n    .collect(Collectors.joining(\"-\"));\nSystem.out.println(a + \" \" + b);"},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"A service looks up users by id thousands of times per second by scanning an ArrayList. Which change fits best?","options":["Keep the users in a HashMap keyed by id","Sort the ArrayList and keep scanning it","Copy the users into a TreeSet before each lookup","Use a LinkedList for faster lookups by id"],"correct":0,"explanation":"A HashMap gives near-instant lookups by key instead of scanning every element of a list."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Which statement about streams is false?","options":["Nothing runs until a terminal operation is called","A stream can be consumed only once","filter() removes the rejected elements from the source list","findFirst returns an Optional because the stream may be empty"],"correct":2,"explanation":"Streams never modify their source collection; filter only decides which elements flow on through the pipeline."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Code groups orders with if (!map.containsKey(k)) map.put(k, new ArrayList<>()); then map.get(k).add(o);. Which single call does the same?","options":["map.putIfAbsent(k, new ArrayList<>(List.of(o)));","map.put(k, new ArrayList<>()).add(o);","map.computeIfAbsent(k, x -> new ArrayList<>()).add(o);","map.getOrDefault(k, new ArrayList<>()).add(o);"],"correct":2,"explanation":"computeIfAbsent creates the list only when the key is missing and returns the stored list either way. getOrDefault never stores the new list, so the order would be lost."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"A loop over orders calls orders.remove(o) for cancelled orders and throws ConcurrentModificationException. What's the best fix?","options":["Wrap the loop body in a try/catch for the exception","Loop over orders.stream() and remove inside forEach","Make the orders list final before looping over it","Call orders.removeIf(o -> o.isCancelled()) instead"],"correct":3,"explanation":"Changing a collection while a for-each loop iterates over it throws ConcurrentModificationException. removeIf (or an Iterator) removes safely."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"An audit step .map(o -> { audit.add(o); return o; }) was added to a stream, but the audit list stays empty. Why?","options":["map can't call methods with side effects","The pipeline has no terminal operation, so it never ran","map runs only after the stream has been sorted","The audit list is copied before the stream starts"],"correct":1,"explanation":"Intermediate operations like map are lazy. Without a terminal operation such as toList() or forEach, no element is processed."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"You need the total order amount per region from a List<Order>. Which collector fits?","options":["Collectors.toMap(Order::region, Order::amount, (a, b) -> a)","Collectors.partitioningBy(o -> o.amount() > 0, counting())","Collectors.groupingBy(Order::amount, Collectors.counting())","Collectors.groupingBy(Order::region, summingInt(Order::amount))"],"correct":3,"explanation":"groupingBy makes one group per region, and the summingInt downstream collector adds the amounts. A toMap merge of (a, b) -> a keeps only the first amount."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"Which statement about Map is true?","options":["Map extends Collection, like List and Set","TreeMap keeps its keys in insertion order","Map is part of the framework but doesn't extend Collection","Putting an existing key again keeps the first value"],"correct":2,"explanation":"Map belongs to the collections framework but stores key-value pairs and doesn't extend Collection. TreeMap sorts keys, and put overwrites."},
    {"topic":"collections-and-streams","subject":"java-engineer","section":"Strings & Collections","question":"A feed keeps the latest events and constantly adds and removes items at both ends of the list. Which List implementation fits?","options":["ArrayList","LinkedList","List.of","Arrays.asList"],"correct":1,"explanation":"LinkedList is the choice for frequent inserts at the ends; ArrayList is better for fast index access, and the other two can't grow."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["sales-null-0 sales-EU-2024","report sales-EU-2024","sales-EU-2024 sales-EU-2024","sales-null-0 sales-null-0"],"correct":0,"explanation":"Report() calls the overridden title() before SalesReport's fields are initialized, so it sees null and 0. By the second call the fields are set.","code":"class Report {\n    Report() {\n        System.out.print(title() + \" \");\n    }\n    String title() {\n        return \"report\";\n    }\n}\nclass SalesReport extends Report {\n    private String region = \"EU\";\n    private int year = 2024;\n    @Override\n    String title() {\n        return \"sales-\" + region + \"-\" + year;\n    }\n}\nSalesReport r = new SalesReport();\nSystem.out.println(r.title());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["Integer Integer Object Object","long Integer Object long","long Integer Object Object","long long Object Object"],"correct":2,"explanation":"Overloads are picked at compile time, and widening int to long beats boxing to Integer. A double can't be narrowed to long without a cast, so 5.0 is boxed and goes to Object.","code":"class Printer {\n    String print(long x) {\n        return \"long\";\n    }\n    String print(Integer x) {\n        return \"Integer\";\n    }\n    String print(Object x) {\n        return \"Object\";\n    }\n}\nPrinter p = new Printer();\nint n = 5;\nInteger boxed = 5;\nSystem.out.println(p.print(n) + \" \" + p.print(boxed) + \" \" + p.print(\"5\") + \" \" + p.print(5.0));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["truck truck T:truck T","vehicle truck V:vehicle T","vehicle truck T:truck T","vehicle truck V:truck T"],"correct":1,"explanation":"Fields and static methods aren't overridden. v.type uses the declared type, and inside Vehicle's describe() both category() and type refer to Vehicle's members.","code":"class Vehicle {\n    String type = \"vehicle\";\n    static String category() {\n        return \"V\";\n    }\n    String describe() {\n        return category() + \":\" + type;\n    }\n}\nclass Truck extends Vehicle {\n    String type = \"truck\";\n    static String category() {\n        return \"T\";\n    }\n}\nVehicle v = new Truck();\nTruck t = new Truck();\nSystem.out.println(v.type + \" \" + t.type + \" \" + t.describe() + \" \" + Truck.category());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["gSA50","AgS50","S50gA","gAS50"],"correct":3,"explanation":"Savings(0.5) calls this(), which implicitly calls super(), which calls this(\"guest\"). The bodies then finish innermost first: g, A, S, then 50.","code":"class Account {\n    String log = \"\";\n    Account() {\n        this(\"guest\");\n        log += \"A\";\n    }\n    Account(String owner) {\n        log += owner.charAt(0);\n    }\n}\nclass Savings extends Account {\n    Savings() {\n        log += \"S\";\n    }\n    Savings(double rate) {\n        this();\n        log += (int) (rate * 100);\n    }\n}\nSystem.out.println(new Savings(0.5).log);"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this runs?","options":["It prints 50.0 75.5 65.5 95.5","It prints 50.0 75.5 75.5 105.5","It throws IllegalArgumentException after printing 50.0 75.5","It throws IllegalArgumentException before printing anything"],"correct":2,"explanation":"The class enforces its own rule: the -10 deposit throws before balance changes, and the exception ends the loop.","code":"class Account {\n    private double balance;\n    void deposit(double amount) {\n        if (amount <= 0) {\n            throw new IllegalArgumentException(\"bad\");\n        }\n        balance += amount;\n    }\n    double getBalance() {\n        return balance;\n    }\n}\nAccount a = new Account();\ndouble[] amounts = {50, 25.5, -10, 30};\nfor (double amt : amounts) {\n    a.deposit(amt);\n    System.out.print(a.getBalance() + \" \");\n}"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["true 2 false","true 1 true","false 2 false","true 1 false"],"correct":0,"explanation":"equals is overridden but hashCode isn't, so equal objects get different hash codes. The HashSet stores both copies and can't find a third equal one.","code":"class Sku {\n    final String code;\n    Sku(String code) {\n        this.code = code;\n    }\n    @Override\n    public boolean equals(Object o) {\n        return o instanceof Sku && ((Sku) o).code.equals(code);\n    }\n}\nSet<Sku> set = new HashSet<>();\nset.add(new Sku(\"A1\"));\nset.add(new Sku(\"A1\"));\nboolean same = new Sku(\"A1\").equals(new Sku(\"A1\"));\nSystem.out.println(same + \" \" + set.size() + \" \" + set.contains(new Sku(\"A1\")));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["PDF[base] [base]","[pdf+base] [base]","PDF[pdf+base] [pdf+base]","PDF[pdf+base] [base]"],"correct":3,"explanation":"super.header() runs Report's version, but its call to body() still dispatches on the real object, a PdfReport. A plain Report uses its own methods.","code":"class Report {\n    String header() {\n        return \"[\" + body() + \"]\";\n    }\n    String body() {\n        return \"base\";\n    }\n}\nclass PdfReport extends Report {\n    @Override\n    String body() {\n        return \"pdf+\" + super.body();\n    }\n    @Override\n    String header() {\n        return \"PDF\" + super.header();\n    }\n}\nReport r = new PdfReport();\nSystem.out.println(r.header() + \" \" + new Report().header());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["15.0 15.0","15.0 14.0","10.5 9.5","15 14"],"correct":1,"explanation":"charge() calls the fee() implemented in Card for both objects. Wallet's override runs for the second element and subtracts 1 from the parent's result.","code":"abstract class Payment {\n    abstract double fee(double amount);\n    double charge(double amount) {\n        return amount + fee(amount);\n    }\n}\nclass Card extends Payment {\n    @Override\n    double fee(double amount) {\n        return amount * 0.5;\n    }\n}\nclass Wallet extends Card {\n    @Override\n    double charge(double amount) {\n        return super.charge(amount) - 1;\n    }\n}\nPayment[] all = {new Card(), new Wallet()};\nSystem.out.println(all[0].charge(10) + \" \" + all[1].charge(10));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this code is compiled and run?","options":["Compile error: Dog() has no super() it can call","It prints Rex, as Dog() sets the inherited field","It prints null, as the parent constructor is skipped","It throws an exception when Dog() starts to run"],"correct":0,"explanation":"With no explicit super(...), Dog() implicitly calls super(), but Animal has no no-arg constructor. Dog must call super(name) itself.","code":"class Animal {\n    protected String name;\n    Animal(String name) {\n        this.name = name;\n    }\n}\nclass Dog extends Animal {\n    Dog() {\n        name = \"Rex\";\n    }\n}\nSystem.out.println(new Dog().name);"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this code is compiled and run?","options":["It prints square, via dynamic dispatch","It prints shape, as the override isn't public","Compile error: the override has weaker access","It throws an exception when name() is called"],"correct":2,"explanation":"An override can't reduce visibility. The parent's method is public, so Square's version must be public too.","code":"class Shape {\n    public String name() {\n        return \"shape\";\n    }\n}\nclass Square extends Shape {\n    @Override\n    String name() {\n        return \"square\";\n    }\n}\nShape s = new Square();\nSystem.out.println(s.name());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["circle circle circle","shape circle shape","circle circle shape","shape circle circle"],"correct":1,"explanation":"Overloading is resolved at compile time from the declared type of the argument, not the object. s and (Shape) c are both declared as Shape.","code":"class Shape {\n}\nclass Circle extends Shape {\n}\nclass Renderer {\n    String draw(Shape s) {\n        return \"shape\";\n    }\n    String draw(Circle c) {\n        return \"circle\";\n    }\n}\nRenderer r = new Renderer();\nShape s = new Circle();\nCircle c = new Circle();\nSystem.out.println(r.draw(s) + \" \" + r.draw(c) + \" \" + r.draw((Shape) c));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["1 2 3 BEN","1 2 2 null","0 1 2 null","1 2 3 null"],"correct":3,"explanation":"next is static, so both tickets share it and it ends at 3. Without this., owner = ... assigns the parameter, so the field stays null.","code":"class Ticket {\n    static int next = 1;\n    final int id;\n    String owner;\n    Ticket(String owner) {\n        this.id = next++;\n        owner = owner.toUpperCase();\n    }\n}\nTicket a = new Ticket(\"ana\");\nTicket b = new Ticket(\"ben\");\nSystem.out.println(a.id + \" \" + b.id + \" \" + Ticket.next + \" \" + b.owner);"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Checkout code has a growing if/else on payment.getType() to decide how to pay. Which change lets you add a wallet type without touching checkout?","options":["Move the if/else into a static helper that checkout calls instead","Make every field public so checkout can read what it needs directly","Give each payment class its own pay() override and call payment.pay()","Add a new overload of checkout() for each payment class"],"correct":2,"explanation":"With overriding, the right pay() is picked at runtime from the actual object, so a new payment type only adds a class."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Which statement about overriding and overloading is false?","options":["The overload that runs is picked at runtime from the actual object","An override has the same signature as the parent method","@Override makes the compiler check that a method really overrides","Which override runs depends on the object, not the variable type"],"correct":0,"explanation":"Overloads are chosen at compile time from the declared argument types. Only overriding uses the runtime type."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"PdfReport and CsvReport share a title field, a constructor that sets it and formatting code. Only render() differs. What's the best design?","options":["An interface Report with a default render() method","Two unrelated classes, each with its own copy of the shared code","A final class Report that both of them extend","An abstract class Report holding the shared code and an abstract render()"],"correct":3,"explanation":"Shared state and constructor logic belong in an abstract class. Interfaces can't hold instance fields or constructors, and a final class can't be extended."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Account had no constructors. Someone adds Account(String owner), and now new Account() elsewhere fails to compile. Why?","options":["The new constructor must call this() as its first line","Writing any constructor removes the default no-arg constructor","A class with a String constructor must also be abstract","new Account() now needs an explicit cast to Account"],"correct":1,"explanation":"Java only supplies the default no-arg constructor when a class declares none. Add Account() back if callers still need it."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Which statement about final is true?","options":["A final class can't be extended, as with String","A final method can't be overloaded in the same class","A final field must also be declared static","A final class can't be instantiated with new"],"correct":0,"explanation":"final on a class blocks subclassing and on a method blocks overriding. Overloading and creating objects are unaffected."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"A field must be usable by subclasses, even in another package, but not by unrelated classes in other packages. Which modifier fits?","options":["private","public","protected","no modifier (package-private)"],"correct":2,"explanation":"protected means same package plus subclasses. Package-private excludes subclasses in other packages, and private excludes all of them."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["[M][Mx][B]","[B][M][Mx]","[B][Mx][M]","[Mx][B][M]"],"correct":2,"explanation":"Mid() first runs this(\"x\"), which implicitly calls super() before its own body. So Base prints first, then the Mid(String) body, then the rest of Mid().","code":"class Base {\n    Base() {\n        System.out.print(\"[B]\");\n    }\n}\nclass Mid extends Base {\n    Mid() {\n        this(\"x\");\n        System.out.print(\"[M]\");\n    }\n    Mid(String s) {\n        System.out.print(\"[M\" + s + \"]\");\n    }\n}\nnew Mid();"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["25 12.5","25 12","25 25","25 13"],"correct":1,"explanation":"apply() is inherited, but its call to rate() dispatches on the real object, so Premium's 5 is used. 1250 / 100 is integer division, which truncates to 12.","code":"class Fee {\n    int rate() {\n        return 10;\n    }\n    int apply(int amount) {\n        return amount * rate() / 100;\n    }\n}\nclass Premium extends Fee {\n    @Override\n    int rate() {\n        return 5;\n    }\n}\nSystem.out.println(new Fee().apply(250) + \" \" + new Premium().apply(250));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["child child child","parent child child","parent parent child","parent child parent"],"correct":1,"explanation":"Fields aren't polymorphic: p.name uses the declared type, Parent. getName() is overridden, so Child's version runs and returns Child's field. The cast changes the declared type to Child.","code":"class Parent {\n    String name = \"parent\";\n    String getName() {\n        return name;\n    }\n}\nclass Child extends Parent {\n    String name = \"child\";\n    @Override\n    String getName() {\n        return name;\n    }\n}\nParent p = new Child();\nSystem.out.println(p.name + \" \" + p.getName() + \" \" + ((Child) p).name);"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["1 2 3 3","1 2 11 2","10 2 11 11","1 2 11 11"],"correct":3,"explanation":"open is static, so there is a single copy shared by every Session. Setting it through a changes it for all, and each id keeps the value it copied when its object was built.","code":"class Session {\n    static int open = 0;\n    int id;\n    Session() {\n        open++;\n        id = open;\n    }\n}\nSession a = new Session();\nSession b = new Session();\na.open = 10;\nSession c = new Session();\nSystem.out.println(a.id + \" \" + b.id + \" \" + c.id + \" \" + b.open);"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this code is compiled and run?","options":["It prints 95","It prints 100, as balance is hidden","Compile error: balance is private to Wallet","Compile error: limit is protected in Wallet"],"correct":2,"explanation":"private members are visible only inside their own class, so the subclass can't use balance. protected limit is fine, since subclasses can see it.","code":"class Wallet {\n    private int balance = 5;\n    protected int limit = 100;\n}\nclass KidWallet extends Wallet {\n    int available() {\n        return limit - balance;\n    }\n}\nSystem.out.println(new KidWallet().available());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this code is compiled and run?","options":["Compile error: Square doesn't implement area()","It prints Area: 4.0","It prints Area: 0.0","It throws an exception when area() is called"],"correct":0,"explanation":"area(int) has a different parameter list, so it is an overload, not an override. Square still has an unimplemented abstract area(), so it must be abstract or it won't compile.","code":"abstract class Shape {\n    abstract double area();\n    String describe() {\n        return \"Area: \" + area();\n    }\n}\nclass Square extends Shape {\n    double side = 2;\n    double area(int scale) {\n        return side * side * scale;\n    }\n}\nSystem.out.println(new Square().describe());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["book book item","item book item","item book book","book book book"],"correct":1,"explanation":"label(String) overloads rather than overrides label(Object). Through an Item variable only label(Object) is visible, and Book never overrode it; 42 can only match label(Object).","code":"class Item {\n    String label(Object o) {\n        return \"item\";\n    }\n}\nclass Book extends Item {\n    String label(String s) {\n        return \"book\";\n    }\n}\nItem i = new Book();\nBook b = new Book();\nSystem.out.println(i.label(\"x\") + \" \" + b.label(\"x\") + \" \" + b.label(42));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["CA BA","C BA","CBA B","CBA BA"],"correct":3,"explanation":"C's version runs because the object is a C. super.who() calls the direct parent's version, which itself calls its parent's, giving CBA.","code":"class A {\n    String who() {\n        return \"A\";\n    }\n}\nclass B extends A {\n    @Override\n    String who() {\n        return \"B\" + super.who();\n    }\n}\nclass C extends B {\n    @Override\n    String who() {\n        return \"C\" + super.who();\n    }\n}\nA x = new C();\nSystem.out.println(x.who() + \" \" + new B().who());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["Compile error: no add(char, char) exists","int long long","int int double","int long double"],"correct":3,"explanation":"Overloads are chosen at compile time. Chars widen to int; with a long argument the int version doesn't fit, so long is chosen; a float widens to double.","code":"class Calc {\n    String add(int a, int b) {\n        return \"int\";\n    }\n    String add(long a, long b) {\n        return \"long\";\n    }\n    String add(double a, double b) {\n        return \"double\";\n    }\n}\nCalc c = new Calc();\nSystem.out.println(c.add('a', 'b') + \" \" + c.add(1, 2L) + \" \" + c.add(1, 2.0f));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["D-A D-A D-D","D-D D-A D-D","A-A D-A D-D","D-D D-D D-D"],"correct":0,"explanation":"The overload is picked at compile time from declared types: x is an Animal, so only meet(Animal) is visible, and y.meet(x) passes an Animal. Dog's override then runs at runtime.","code":"class Animal {\n    String meet(Animal a) {\n        return \"A-A\";\n    }\n}\nclass Dog extends Animal {\n    @Override\n    String meet(Animal a) {\n        return \"D-A\";\n    }\n    String meet(Dog d) {\n        return \"D-D\";\n    }\n}\nAnimal x = new Dog();\nDog y = new Dog();\nSystem.out.println(x.meet(y) + \" \" + y.meet(x) + \" \" + y.meet(y));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["bill 40 true","bill 40.0 false","bill 40.0 true","Compile error: Bill must implement amountDue()"],"correct":2,"explanation":"An abstract class may leave an interface method to its subclasses, so Utility supplies amountDue(). The int 40 is returned as a double, 40.0, and the object is a Bill.","code":"interface Payable {\n    double amountDue();\n}\nabstract class Bill implements Payable {\n    String name() {\n        return \"bill\";\n    }\n}\nclass Utility extends Bill {\n    public double amountDue() {\n        return 40;\n    }\n}\nPayable p = new Utility();\nSystem.out.println(((Bill) p).name() + \" \" + p.amountDue() + \" \" + (p instanceof Bill));"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["[ana]","[ana, ana]","[ana, ana, ana]","Compile error: members is final"],"correct":1,"explanation":"add() enforces the no-duplicates rule, but the getter hands out the real list, so outside code bypasses it. final only fixes the reference, not the list.","code":"class Team {\n    private final List<String> members = new ArrayList<>();\n    void add(String m) {\n        if (!members.contains(m)) {\n            members.add(m);\n        }\n    }\n    List<String> getMembers() {\n        return members;\n    }\n}\nTeam t = new Team();\nt.add(\"ana\");\nt.add(\"ana\");\nt.getMembers().add(\"ana\");\nSystem.out.println(t.getMembers());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What happens when this code is compiled and run?","options":["It prints sub, via dynamic dispatch","It prints base, as the method is final","Compile error: id() is final and can't be overridden","It throws an exception when id() is called"],"correct":2,"explanation":"A final method can't be overridden, so declaring id() again in Sub with the same signature doesn't compile.","code":"class Base {\n    final String id() {\n        return \"base\";\n    }\n}\nclass Sub extends Base {\n    String id() {\n        return \"sub\";\n    }\n}\nBase b = new Sub();\nSystem.out.println(b.id());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"What does this print?","options":["10.5 7.05 0.99","10.50 7.05 0.99","10.50 7.5 0.99","10.50 7.5 .99"],"correct":2,"explanation":"cents / 100 is integer division and % gives the remainder, then + concatenates them. 705 % 100 is 5, so the zero is lost and 7.05 prints as 7.5.","code":"class Money {\n    private final int cents;\n    Money(int cents) {\n        this.cents = cents;\n    }\n    String format() {\n        return cents / 100 + \".\" + cents % 100;\n    }\n}\nMoney a = new Money(1050);\nMoney b = new Money(705);\nMoney c = new Money(99);\nSystem.out.println(a.format() + \" \" + b.format() + \" \" + c.format());"},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"A User class keeps its password hash in a private field and only offers a verify(password) method. Which principle is this?","options":["Encapsulation","Inheritance","Polymorphism","Abstraction through an interface"],"correct":0,"explanation":"Encapsulation keeps the data private and exposes safe behaviour through methods, so no other class can corrupt it."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Which statement about abstract classes and interfaces is false?","options":["An abstract class can mix abstract methods with normal methods and state","A class can implement many interfaces but extend only one class","An abstract class can't be instantiated with new","A class can extend two abstract classes if their methods don't clash"],"correct":3,"explanation":"Java has single inheritance for classes, abstract or not. Multiple types are only possible through interfaces."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Parent and Child both declare static String kind(). Parent p = new Child(); p.kind() returns \"Parent\", but the team expected \"Child\". What's the fix?","options":["Add @Override above Child's static kind()","Call kind() through super inside Child instead","Make kind() an instance method in both classes","Declare Parent's kind() as final static"],"correct":2,"explanation":"Static methods are hidden, not overridden, so the declared type decides. As instance methods, Child's version would win through dynamic dispatch."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Why should a constructor avoid calling methods that subclasses can override?","options":["The call is resolved statically, so the override is ignored","The override runs before the subclass's fields are initialized","It makes the parent class impossible to subclass","Overridable methods can't be called before super() returns"],"correct":1,"explanation":"The parent constructor runs first, but dispatch still picks the child's override, which then sees default values like null and 0."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Customer overrides equals() to compare emails, but a HashSet<Customer> still keeps two customers with the same email. What's the fix?","options":["Override toString() so the set can compare the text","Make the email field final so the hash can't change","Use == instead of equals() inside the set","Override hashCode() so equal customers hash the same"],"correct":3,"explanation":"Overriding equals without hashCode breaks HashMap and HashSet: equal objects land in different buckets, so duplicates get in."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"Which statement about this and super is true?","options":["super.method() calls the child's override of the method","this(...) can be called from any method of the class","this(...) calls another constructor in the same class","super(...) can be the last statement of a constructor"],"correct":2,"explanation":"this(...) chains to another constructor of the same class. super.method() calls the parent's version, and super(...) must come first."},
    {"topic":"object-oriented-programming","subject":"java-engineer","section":"OOP & Inheritance","question":"A method takes a Shape s and calls s.area(). Circle and Square both override area(). Which statement is true?","options":["The area() that runs depends on the object passed in","Shape's own area() always runs, because s is a Shape","The compiler picks the version from the argument types","The method must cast s to Circle or Square to call it"],"correct":0,"explanation":"Overriding uses dynamic dispatch: the actual object's class decides at runtime which area() runs, not the declared type of s."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
