import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Call Stack";
const B = "The Event Loop";
const C = "Microtasks vs Macrotasks";
const D = "Tracing Execution Order";

export const pool: TopicPool = {
  kind: "topic",
  subject: "javascript",
  topicSlug: "execution-flow",
  idPrefix: "js.flow",
  questions: [
    q(A, "What is the call stack?", ["A queue of events", "The structure tracking which function is currently running and who called it", "The heap", "A list of promises"], 1, "Last in, first out."),
    q(A, "Is JavaScript single-threaded on the main thread?", ["No", "Yes — one call stack runs one thing at a time", "Only in Node", "Only in browsers"], 1, "Async work is coordinated by the event loop."),
    q(A, "What happens when a function is called?", ["It goes to the task queue", "A frame is pushed onto the call stack", "It runs in parallel", "Nothing"], 1, "Popped when it returns."),
    q(A, "What causes 'Maximum call stack size exceeded'?", ["Too many variables", "Unbounded recursion pushing frames until the stack overflows", "Too many promises", "Big arrays"], 1, "Add a base case."),
    q(A, "What order are these functions removed from the stack: a calls b, b calls c?", ["a, b, c", "c, b, a", "b, a, c", "Random"], 1, "LIFO."),
    q(A, "While a long synchronous loop runs, can the page respond to clicks?", ["Yes", "No — the stack is busy, so the UI freezes", "Only buttons", "Only in Chrome"], 1, "Don't block the main thread."),
    q(A, "What does a stack trace show?", ["Memory", "The chain of function calls that led to an error", "Network calls", "CSS"], 1, "Read from the top."),
    q(A, "Where are objects stored, as opposed to call frames?", ["The stack", "The heap", "The queue", "The DOM"], 1, "Frames hold references."),
    q(A, "What does this log?", ["2 1 3", "1 2 3", "3 2 1", "1 3 2"], 1, "Synchronous calls run to completion in order.", `function a() { console.log(1); b(); console.log(3); }
function b() { console.log(2); }
a();`),
    q(A, "How can heavy computation avoid blocking the UI?", ["More loops", "Move it to a Web Worker or split it into chunks", "Use var", "Use alert"], 1, "Workers run on another thread."),
    q(A, "Does setTimeout(fn, 0) run fn immediately?", ["Yes", "No — fn runs after the current stack empties (and pending microtasks)", "Only in Node", "Only once"], 1, "Queued as a task."),
    q(A, "What does 'run to completion' mean?", ["Code runs forever", "Once a function starts, it finishes before any other JavaScript runs", "Promises resolve instantly", "Nothing"], 1, "No preemption."),
    q(A, "What does the browser need the call stack to be before running a queued callback?", ["Full", "Empty", "Paused", "Half full"], 1, "The event loop waits."),

    q(B, "What is the event loop's job?", ["Run loops faster", "Move queued callbacks onto the call stack when it's empty", "Render CSS", "Collect garbage"], 1, "Coordinates async work."),
    q(B, "Where do setTimeout callbacks wait?", ["The call stack", "The task (macrotask) queue", "The microtask queue", "The heap"], 1, "After the timer expires."),
    q(B, "Who handles the timer for setTimeout while JavaScript keeps running?", ["The call stack", "The browser/Node runtime (Web APIs)", "The heap", "Promises"], 1, "Then queues the callback."),
    q(B, "Does setTimeout(fn, 1000) guarantee fn runs at exactly 1000 ms?", ["Yes", "No — it's a minimum delay; fn waits for the stack and earlier tasks", "Only in Chrome", "Only for 0"], 1, "Can be later."),
    q(B, "What are Web APIs in this model?", ["JavaScript functions", "Browser-provided features like timers, fetch and DOM events that run outside the JS thread", "npm packages", "CSS"], 1, "They queue callbacks."),
    q(B, "When does the browser typically render (paint) updates?", ["In the middle of a function", "Between tasks, when the stack is empty and microtasks are drained", "Never", "Before scripts"], 1, "Long tasks delay painting."),
    q(B, "What happens to a click event while a long script runs?", ["It's lost", "Its handler is queued and runs after the script finishes", "It interrupts", "It runs in parallel"], 1, "Queued task."),
    q(B, "Which describes Node.js's event loop?", ["No event loop", "Phases (timers, I/O callbacks, check...) plus microtask queues between them", "Same as Java threads", "Single queue only"], 1, "Similar idea, more phases."),
    q(B, "Does requestAnimationFrame run before or after a frame is painted?", ["After", "Before the next repaint", "Randomly", "Never"], 1, "For smooth animations."),
    q(B, "Why can a fetch callback never interrupt a running loop?", ["fetch is slow", "Callbacks only run when the call stack is empty", "Bug", "It can"], 1, "Run to completion."),
    q(B, "What does 'non-blocking I/O' mean in JavaScript?", ["I/O is faster", "I/O happens in the background and its callback is queued, so the thread stays free", "I/O is synchronous", "No I/O"], 1, "Async model."),
    q(B, "Two setTimeout(fn, 0) calls are made in order. Which runs first?", ["Random", "The first one scheduled", "The second", "Both at once"], 1, "FIFO queue."),

    q(C, "Which callbacks are microtasks?", ["setTimeout", "Promise then/catch/finally, await continuations and queueMicrotask", "Click handlers", "setInterval"], 1, "Higher priority."),
    q(C, "Which callbacks are macrotasks?", ["Promise.then", "setTimeout, setInterval, I/O and UI events", "queueMicrotask", "await"], 1, "Task queue."),
    q(C, "When is the microtask queue processed?", ["Once per minute", "After the current task finishes, fully drained before the next task", "Before every function call", "Never"], 1, "All microtasks run."),
    q(C, "What does this log?", ["timeout, micro", "micro, timeout", "Only micro", "Only timeout"], 1, "Microtasks drain before the next task.", `setTimeout(() => console.log("timeout"), 0);
queueMicrotask(() => console.log("micro"));`),
    q(C, "Can microtasks starve the event loop?", ["No", "Yes — microtasks queuing more microtasks forever block tasks and rendering", "Only in Node", "Only timers"], 1, "Avoid infinite promise chains."),
    q(C, "A microtask schedules another microtask. When does it run?", ["Next task", "In the same drain, before any macrotask", "Never", "After render"], 1, "The queue keeps draining."),
    q(C, "Where does code after await go?", ["Task queue", "Microtask queue, once the awaited promise settles", "Call stack immediately", "Heap"], 1, "await uses promises."),
    q(C, "Which runs first: a resolved promise's then or setTimeout(..., 0) scheduled earlier?", ["setTimeout", "The promise's then", "Random", "Same time"], 1, "Microtasks win."),
    q(C, "Is the Promise executor function a microtask?", ["Yes", "No — it runs synchronously when the promise is created", "Only async", "Only in Node"], 1, "then callbacks are microtasks."),
    q(C, "What does process.nextTick do in Node?", ["Same as setTimeout", "Queues a callback that runs before promise microtasks", "Runs after I/O", "Blocks"], 1, "Node-specific."),
    q(C, "Does MutationObserver use microtasks?", ["No", "Yes", "Only in Firefox", "Only for attributes"], 1, "DOM observation callbacks."),
    q(C, "Which statement is true?", ["Macrotasks always run before microtasks", "After each macrotask, all queued microtasks run before the next macrotask", "They alternate one by one", "Order is random"], 1, "The core rule."),

    q(D, "What does this log?", ["A B C D", "A D C B", "A C D B", "A D B C"], 1, "Sync (A, D), microtask (C), then task (B).", `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");`),
    q(D, "What does this log?", ["1 2 3 4", "1 4 3 2", "1 3 4 2", "4 3 2 1"], 1, "The executor is sync; then is a microtask; timeout last.", `console.log(1);
setTimeout(() => console.log(2));
new Promise(r => { r(); }).then(() => console.log(3));
console.log(4);`),
    q(D, "What does this log?", ["x y z", "x z y", "y x z", "z x y"], 1, "Code after await waits for a microtask.", `async function run() {
  console.log("x");
  await null;
  console.log("y");
}
run();
console.log("z");`),
    q(D, "What does this log?", ["p1 p2 t", "t p1 p2", "p1 t p2", "p2 p1 t"], 0, "Both microtasks drain before the timer.", `setTimeout(() => console.log("t"));
Promise.resolve().then(() => console.log("p1")).then(() => console.log("p2"));`),
    q(D, "What does this log?", ["a b c", "a c b", "c a b", "b a c"], 1, "The executor runs immediately; then later.", `new Promise(res => { console.log("a"); res(); }).then(() => console.log("b"));
console.log("c");`),
    q(D, "What does this log?", ["start, timeout, end", "start, end, timeout", "timeout, start, end", "end, start, timeout"], 1, "The timer callback waits for the stack.", `console.log("start");
setTimeout(() => console.log("timeout"), 0);
console.log("end");`),
    q(D, "What does this log?", ["1 2 3", "3 1 2", "1 3 2", "2 3 1"], 0, "The synchronous log runs first, then the 0 ms timer, then the 10 ms timer.", `setTimeout(() => console.log(2), 0);
setTimeout(() => console.log(3), 10);
console.log(1);`),
    q(D, "What does this log?", ["A B C", "A C B", "B A C", "C B A"], 1, "await pauses run; the caller logs C first.", `async function f() { console.log("A"); await Promise.resolve(); console.log("B"); }
f(); console.log("C");`),
    q(D, "What does this log?", ["sync, micro, macro", "macro, micro, sync", "micro, sync, macro", "sync, macro, micro"], 0, "The universal order.", `setTimeout(() => console.log("macro"));
queueMicrotask(() => console.log("micro"));
console.log("sync");`),
    q(D, "What's the step-by-step method for tracing order?", ["Guess", "Run all sync code, then drain microtasks, then take the next macrotask and repeat", "Read bottom-up", "Run timers first"], 1, "Apply the loop rules."),
    q(D, "What does this log?", ["1 2", "2 1", "1", "2"], 1, "The then callback runs after the synchronous log.", `Promise.resolve().then(() => console.log(1));
console.log(2);`),
    q(D, "What does this log?", ["done, 1", "1, done", "done only", "1 only"], 1, "The inner async function logs 1 synchronously; done logs after the await resumes.", `async function g() {
  await (async () => console.log(1))();
  console.log("done");
}
g();`),
    q(D, "A click handler schedules a promise and a timeout. Which runs first after the handler?", ["Timeout", "Promise callback", "Random", "Neither"], 1, "Microtasks drain right after the task."),
  ],
};
