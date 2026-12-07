import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What is a Promise?";
const B = ".then(), .catch(), .finally()";
const C = "Promise Chaining";
const D = "Promise Combinators";
const E = "async / await";
const F = "fetch Doesn't Reject on HTTP Errors";
const G = "Execution Order";

export const pool: TopicPool = {
  kind: "topic",
  subject: "javascript",
  topicSlug: "async-promises",
  idPrefix: "js.async",
  questions: [
    q(A, "What is a Promise?", ["A callback", "An object representing a value that will be available later (or an error)", "A thread", "A synchronous function"], 1, "It's a placeholder for a future result."),
    q(A, "What are the three states of a Promise?", ["start, run, stop", "pending, fulfilled, rejected", "open, closed, error", "waiting, done, failed"], 1, "Once settled, it never changes."),
    q(A, "Can a fulfilled promise later become rejected?", ["Yes", "No — a settled promise is final", "Only with catch", "Only after a timeout"], 1, "Settled is permanent."),
    q(A, "What does Promise.resolve(5) create?", ["The number 5", "A promise already fulfilled with 5", "A pending promise", "A rejected promise"], 1, "Handy for wrapping values."),
    q(A, "What happens if the executor function throws?", ["The page crashes", "The promise is rejected with that error", "It's ignored", "It retries"], 1, "Same as calling reject."),
    q(A, "What happens with resolve(1); resolve(2); inside one executor?", ["Resolves with 2", "Resolves with 1 — later calls are ignored", "Throws", "Resolves twice"], 1, "Only the first settle counts."),

    q(B, "What does .then(onFulfilled) receive?", ["The error", "The promise's fulfilled value", "The promise itself", "Nothing"], 1, "The second argument handles rejection."),
    q(B, "What does .catch(fn) handle?", ["Only syntax errors", "Rejections from the promise or earlier in the chain", "Fulfilled values", "Timeouts only"], 1, "Equivalent to .then(undefined, fn)."),
    q(B, "When does .finally(fn) run?", ["Only on success", "When the promise settles, either way", "Only on failure", "Never"], 1, "Good for hiding spinners."),
    q(B, "What does .finally's callback receive?", ["The value", "No arguments", "The error", "Both"], 1, "It doesn't know the outcome."),
    q(B, "What does .then return?", ["undefined", "A new promise", "The same promise", "The value"], 1, "That's what makes chaining possible."),
    q(B, "What does this log?", ["oops", "caught: oops", "Nothing", "undefined"], 1, "catch receives the rejection reason.", `Promise.reject("oops").catch(e => console.log("caught: " + e));`),
    q(B, "What happens to a rejected promise with no catch?", ["Nothing", "An unhandled rejection warning/error is reported", "It retries", "It resolves"], 1, "Always handle rejections."),

    q(C, "What does this log?", ["1", "4", "2", "undefined"], 1, "Each then receives the previous return value: (1 + 1) * 2.", `Promise.resolve(1)
  .then(x => x + 1)
  .then(x => x * 2)
  .then(console.log);`),
    q(C, "If a then callback returns a promise, what does the next then receive?", ["The promise", "That promise's resolved value", "undefined", "An error"], 1, "Promises are unwrapped automatically."),
    q(C, "What does the next then receive if a callback forgets to return?", ["The previous value", "undefined", "An error", "A promise"], 1, "A common bug in chains."),
    q(C, "What does this log?", ["A then B", "B", "A", "Nothing"], 1, "The throw skips the then and jumps to catch.", `Promise.resolve()
  .then(() => { throw new Error("x"); })
  .then(() => console.log("A"))
  .catch(() => console.log("B"));`),
    q(C, "What does a chain do after a catch that returns a value?", ["Stops", "Continues with a fulfilled promise of that value", "Rejects again", "Throws"], 1, "catch recovers the chain."),
    q(C, "Why prefer chaining over nesting thens?", ["Speed", "Flat, readable flow with one catch for all errors", "Required", "Uses less memory"], 1, "Avoid 'callback hell'."),
    q(C, "What does this log?", ["10", "5", "undefined", "Error"], 1, "The returned promise is unwrapped before the next then.", `Promise.resolve(5)
  .then(x => Promise.resolve(x * 2))
  .then(x => console.log(x));`),

    q(D, "What does Promise.all([p1, p2]) do if p2 rejects?", ["Waits for p1 and returns it", "Rejects immediately with p2's reason", "Ignores p2", "Returns undefined"], 1, "All-or-nothing."),
    q(D, "What does Promise.all resolve with?", ["The first value", "An array of values in input order", "An object", "The fastest value"], 1, "Order matches the input, not completion order."),
    q(D, "What does Promise.allSettled return?", ["Only successes", "An array of { status, value | reason } for every promise", "The first result", "A rejection"], 1, "Never rejects."),
    q(D, "What does Promise.race resolve or reject with?", ["All values", "The first promise to settle, either way", "The last", "Only fulfilled ones"], 1, "Common for timeouts."),
    q(D, "What does Promise.any resolve with?", ["The first to settle", "The first to fulfil — it rejects only if all reject", "All values", "The last value"], 1, "Rejects with an AggregateError."),
    q(D, "Which combinator suits loading a dashboard where each widget can fail independently?", ["Promise.all", "Promise.allSettled", "Promise.race", "Promise.resolve"], 1, "Show what loaded, report what failed."),
    q(D, "What does Promise.all([]) resolve with?", ["undefined", "[] immediately", "It never resolves", "It rejects"], 1, "An empty input resolves at once."),

    q(E, "What does an async function always return?", ["Its value directly", "A promise", "undefined", "A generator"], 1, "return x becomes a promise of x."),
    q(E, "What does await do?", ["Blocks the whole program", "Pauses the async function until the promise settles, then gives its value", "Creates a thread", "Cancels a promise"], 1, "Other code keeps running meanwhile."),
    q(E, "How do you handle errors from await?", ["You can't", "Wrap it in try/catch", "Use .finally only", "Errors are ignored"], 1, "A rejection becomes a thrown error."),
    q(E, "What does this log first?", ["inside", "outside", "Both at once", "Nothing"], 1, "The function pauses at await, and the caller continues.", `async function run() {
  await null;
  console.log("inside");
}
run();
console.log("outside");`),
    q(E, "How do you run two independent requests in parallel with await?", ["await a(); await b();", "const [x, y] = await Promise.all([a(), b()]);", "await (a() && b())", "You can't"], 1, "Sequential awaits wait for each in turn."),
    q(E, "What does const data = fetchData(); (no await) give you inside an async function?", ["The data", "A pending promise", "undefined", "An error"], 1, "A very common bug."),
    q(E, "Can await be used at the top level of an ES module?", ["No", "Yes — top-level await", "Only in Node 10", "Only in classes"], 1, "Not in regular scripts."),
    q(E, "What does await 5 evaluate to?", ["A promise", "5", "undefined", "It throws"], 1, "Non-promise values are wrapped and returned."),

    q(F, "Does fetch reject when the server responds with 404 or 500?", ["Yes", "No — it fulfils; check response.ok", "Only 500", "Only 404"], 1, "It rejects only on network failure."),
    q(F, "What does response.ok mean?", ["The request was sent", "The status is in the 200–299 range", "The JSON is valid", "No CORS error"], 1, "Check it before reading the body."),
    q(F, "When does fetch reject?", ["On any 4xx", "On network failures (no response at all) or abort", "On 3xx", "Never"], 1, "e.g. DNS failure, offline."),
    q(F, "What does response.json() return?", ["The object", "A promise of the parsed body", "A string", "The status"], 1, "Await it."),
    q(F, "Which correctly handles HTTP errors with fetch?", ["Just catch", "if (!res.ok) throw new Error(res.status) before using the body", "Check res.body", "Use finally"], 1, "Turn bad statuses into rejections yourself."),
    q(F, "What happens if you call response.json() on a 204 No Content response?", ["Returns {}", "It rejects — there's no JSON body to parse", "Returns null", "Returns []"], 1, "Check the status first."),
    q(F, "How can you cancel a fetch?", ["You can't", "Pass an AbortController's signal and call abort()", "Return false", "Throw in then"], 1, "The promise rejects with an AbortError."),

    q(G, "What does this log?", ["A B C", "A C B", "B A C", "C A B"], 1, "then callbacks are microtasks; they run after the current script.", `console.log("A");
Promise.resolve().then(() => console.log("B"));
console.log("C");`),
    q(G, "What does this log?", ["timeout, promise", "promise, timeout", "Random", "Only promise"], 1, "Microtasks run before the next macrotask.", `setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));`),
    q(G, "Is a then callback on an already-resolved promise run synchronously?", ["Yes", "No — always asynchronously, as a microtask", "Only for numbers", "Only in Node"], 1, "Consistency: then is never synchronous."),
    q(G, "Does the executor function passed to new Promise run synchronously?", ["No", "Yes — immediately when the promise is created", "Only with await", "After then"], 1, "Only the then callbacks are deferred."),
    q(G, "What does this log?", ["1 2 3", "1 3 2", "2 1 3", "3 2 1"], 1, "The executor is synchronous; then is a microtask.", `new Promise(res => { console.log(1); res(); })
  .then(() => console.log(2));
console.log(3);`),
    q(G, "Which queue do setTimeout callbacks go into?", ["Microtask queue", "Task (macrotask) queue", "Render queue", "Promise queue"], 1, "Microtasks drain first after each task."),
    q(G, "What runs the code after an await?", ["A new thread", "A microtask once the awaited promise settles", "A setTimeout", "The render loop"], 1, "await is built on promises."),
    q(G, "What does this log?", ["start end then", "start then end", "then start end", "end start then"], 0, "Synchronous code first, then the microtask.", `console.log("start");
Promise.resolve().then(() => console.log("then"));
console.log("end");`),
  ],
};
