import type { MasterPool } from "../types";

// Generated from existing master pools of the linked topics (plus new questions for sql-server-dba's own topics).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sql-server-dba",
  "domain": "java",
  "idPrefix": "dba.m.java",
  "questions": [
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
    }
  ]
};
