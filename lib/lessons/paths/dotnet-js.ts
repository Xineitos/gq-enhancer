import type { Lesson } from "../types";

// .NET Engineer — JavaScript topics not covered by an existing lesson
export const dotnetJsLessons: Lesson[] = [
  {
    slug: "syntax-and-parsing",
    title: "Syntax & Parsing",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A lot of front-end work in a .NET app is handling text: reading values from forms and query strings, formatting messages and parsing data that comes back from the server. Use case 1: Turning \"  ana@EXAMPLE.com \" from an input into a clean, lower-case email before sending it to your API. Use case 2: Reading ?page=2&sort=price from the URL into proper numbers and strings. Use case 3: Building a readable confirmation message with a template literal instead of messy concatenation. The GQ tests string methods, template literals and JavaScript syntax rules such as semicolons and declarations.",
      },
      {
        heading: "Strings Are Immutable",
        content:
          "Strings in JavaScript can't be changed in place. Every string method returns a new string and leaves the original alone, so you must use the return value. Strings can be written with single quotes, double quotes or backticks (template literals).",
        code: `let email = "  Ana@Example.com ";
email.trim();                 // returns a new string — email is unchanged
email = email.trim().toLowerCase();
console.log(email);           // ana@example.com

const s = "hello";
s[0] = "H";                   // ignored in sloppy mode; TypeError in strict mode (modules, classes)
console.log(s);               // hello`,
      },
      {
        heading: "Core String Methods",
        content:
          "Search: includes, startsWith, endsWith, indexOf (returns -1 if not found). Extract: slice(start, end) (supports negative indexes; end is excluded), substring and at(-1) for the last character. Transform: toUpperCase, toLowerCase, trim/trimStart/trimEnd, padStart/padEnd, repeat, replace/replaceAll. Split and join: split(separator) makes an array, array.join(separator) makes a string.",
        code: `const file = "invoice-2026-12.pdf";
file.endsWith(".pdf");            // true
file.indexOf("2026");             // 8
file.slice(0, 7);                 // "invoice"
file.slice(-4);                   // ".pdf"
file.at(-1);                      // "f"

"7".padStart(3, "0");             // "007"
"a-b-c".replaceAll("-", "/");     // "a/b/c"
"red,green,blue".split(",");      // ["red", "green", "blue"]
["2026", "12", "07"].join("-");   // "2026-12-07"`,
      },
      {
        heading: "Parsing Numbers, Dates and JSON",
        content:
          "Values from inputs, the URL and storage are always strings. Number() converts a whole string (and returns NaN if any part is invalid — but an empty string gives 0, not NaN); parseInt and parseFloat read from the start until they hit an invalid character — always pass a radix to parseInt (without one, \"0x10\" is read as hexadecimal and gives 16). JSON.parse turns a JSON string into objects (and throws a SyntaxError on invalid JSON, which stops the rest of your code unless you wrap it in try/catch); JSON.stringify does the reverse. URLSearchParams parses query strings safely.",
        code: `Number("42");             // 42
Number("42px");           // NaN
parseInt("42px", 10);     // 42
parseFloat("19.99 EUR");  // 19.99

const params = new URLSearchParams("?page=2&sort=price");
const page = Number(params.get("page") ?? 1);   // 2
const sort = params.get("sort");                // "price"

try {
  const order = JSON.parse('{"id": 7, "total": 25.5}');
  console.log(order.total);                     // 25.5
} catch {
  console.error("Invalid JSON");
}`,
      },
      {
        heading: "Template Literals",
        content:
          "Backtick strings embed any expression with ${...}, span multiple lines and avoid juggling quotes and + signs. They're ideal for messages, URLs and small HTML snippets — but always escape user input before inserting it into HTML — otherwise a name containing <script> or an onerror attribute runs as code in the page (XSS).",
        code: `const user = { name: "Ana", items: 2, total: 31.5 };

const msg = \`Thanks \${user.name}! \${user.items} items, total \${user.total.toFixed(2)}\`;
// "Thanks Ana! 2 items, total 31.50"

const url = \`/api/orders?customer=\${encodeURIComponent(user.name)}&page=\${1}\`;

const html = \`
  <li class="item">
    \${user.name}
  </li>\`;`,
      },
      {
        heading: "Syntax Rules: Declarations, Semicolons and Strict Mode",
        content:
          "Declare variables with const (default) or let (when the value changes); avoid var, which is function-scoped and hoisted: it leaks out of if and for blocks, and reading it before its line gives undefined instead of an error. JavaScript inserts semicolons automatically in many places (ASI), but not always where you'd expect: a return followed by a line break returns undefined, and a line starting with ( or [ can join the previous line. Modules and classes run in strict mode automatically, which turns silent mistakes (like assigning to an undeclared variable) into errors.",
        code: `function getConfig() {
  return            // ASI inserts a semicolon here
  { debug: true };
}
getConfig();        // undefined

const a = 1
const b = a
[1, 2].forEach(n => console.log(n))
// Parsed as: const b = a[1, 2].forEach(...)  → TypeError
// Fix: use semicolons, or start such lines with ;`,
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting that string methods return new strings (calling s.trim() without assigning it). Comparing strings from inputs with numbers (\"10\" > \"9\" is false — string comparison). Using parseInt without a radix or on values like \"1e3\" (parseInt gives 1, Number gives 1000). Calling JSON.parse on untrusted text without try/catch, so one malformed response throws and stops the script. replace with a plain string only replaces the first match — use replaceAll or a regex with the g flag.",
        code: `"10" > "9";            // false — compared character by character
Number("10") > 9;      // true

"a.b.c".replace(".", "/");      // "a/b.c"
"a.b.c".replaceAll(".", "/");   // "a/b/c"`,
      },
    ],
  },
  {
    slug: "this-keyword-and-context",
    title: "this Keyword & Context",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "In C#, this always means the current instance. In JavaScript, this is decided by how a function is called, which surprises developers coming from .NET. Use case 1: A class method passed as a click handler suddenly has this === undefined and crashes. Use case 2: A setTimeout callback inside an object method can't reach the object's properties. Use case 3: Reusing a method with call or bind to run it against a different object. The GQ asks what this refers to in a given call and how to fix lost context.",
      },
      {
        heading: "The Rules: How a Function Is Called",
        content:
          "For regular functions, this is determined at call time. Method call (obj.method()) → this is obj. Plain function call (fn()) → this is undefined in strict mode (modules and classes), or the global object in sloppy mode. Constructor call (new Fn()) → this is the newly created object. Explicit call (fn.call(obj), fn.apply(obj), fn.bind(obj)) → this is obj. If more than one applies, new beats bind, which beats call/apply, which beats method call.",
        code: `"use strict";
const cart = {
  items: 3,
  count() { return this.items; },
};

cart.count();             // 3 — called as a method, this = cart

const fn = cart.count;    // detached from the object
fn();                     // TypeError: cannot read 'items' of undefined (this = undefined)`,
      },
      {
        heading: "call, apply and bind",
        content:
          "call(thisArg, a, b) invokes a function immediately with this set and arguments listed one by one. apply(thisArg, [a, b]) does the same with arguments as an array. bind(thisArg) doesn't call the function — it returns a new function permanently bound to that this (it can't be rebound later, even with call).",
        code: `function greet(greeting, punctuation) {
  return \`\${greeting}, \${this.name}\${punctuation}\`;
}
const ana = { name: "Ana" };

greet.call(ana, "Hi", "!");        // "Hi, Ana!"
greet.apply(ana, ["Hello", "."]);  // "Hello, Ana."

const greetAna = greet.bind(ana);
greetAna("Hey", "?");              // "Hey, Ana?"
greetAna.call({ name: "Ben" }, "Yo", "!");   // "Yo, Ana!" — bind wins`,
      },
      {
        heading: "Arrow Functions Use Lexical this",
        content:
          "Arrow functions don't have their own this. They use the this of the scope where they're defined, and call, apply or bind can't change it. That makes them perfect for callbacks inside methods (setTimeout, array methods, promises) — and a poor choice for object methods that need this.",
        code: `const timer = {
  seconds: 0,
  startRegular() {
    setInterval(function () {
      this.seconds++;           // this is NOT timer here → bug
    }, 1000);
  },
  startArrow() {
    setInterval(() => {
      this.seconds++;           // arrow uses startArrow's this → timer ✓
    }, 1000);
  },
};

const counter = {
  total: 5,
  get: () => this.total,       // ✗ arrow as a method: this is the outer scope, not counter
};`,
      },
      {
        heading: "Classes and Event Handlers",
        content:
          "Class methods are regular functions, so passing one as a callback (onclick, addEventListener, setTimeout) loses this. Fix it by binding in the constructor, using an arrow function class field, or wrapping the call in an arrow. In a DOM event listener written as a regular function, this is the element the listener is attached to (event.currentTarget).",
        code: `class Checkout {
  total = 50;

  constructor() {
    this.payBound = this.pay.bind(this);        // option 1: bind
  }
  pay() { console.log(\`Paying \${this.total}\`); }

  payArrow = () => console.log(\`Paying \${this.total}\`);   // option 2: arrow class field
}

const c = new Checkout();
button.addEventListener("click", c.pay);         // ✗ this = button, not c
button.addEventListener("click", c.payBound);    // ✓
button.addEventListener("click", c.payArrow);    // ✓
button.addEventListener("click", () => c.pay()); // ✓ option 3: wrap the call

button.addEventListener("click", function () {
  console.log(this === button);                  // true — regular function in a listener
});`,
      },
      {
        heading: "Common Traps",
        content:
          "Destructuring or assigning a method to a variable detaches it from its object. Arrow functions as object methods or prototype methods don't get the object as this. Nested regular functions inside a method get their own this (undefined in strict mode). Calling bind inside render or a loop creates a new function every time, which can break equality checks — removeEventListener can't find the handler to remove, and React sees a changed prop and re-renders. At the top level of an ES module, this is undefined.",
        code: `const { count } = cart;   // detached
count();                  // this is undefined → error

const user = {
  name: "Ana",
  friends: ["Ben"],
  list() {
    return this.friends.map(function (f) {
      return \`\${this.name} knows \${f}\`;   // ✗ this is undefined here in strict mode (the global object otherwise) — not user
    });
  },
};`,
      },
    ],
  },
];
