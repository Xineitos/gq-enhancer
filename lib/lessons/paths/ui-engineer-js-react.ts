import type { Lesson } from "../types";

// UI Engineer — React Hooks (useReducer), Advanced React Patterns (Refs & forwardRef) and
// JavaScript Functional Programming (Closures). Other UI JavaScript topics are linked to existing
// lessons in lib/paths/links.ts.
export const uiJsReactLessons: Lesson[] = [
  // ── React Hooks ─────────────────────────────────────────────────────────
  {
    slug: "usereducer",
    title: "useReducer",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "When a component's state has several related pieces that change together — a form with fields, errors and a submitting flag, or a shopping cart — scattered useState calls get hard to keep in sync. useReducer puts every state change in one function, so updates become predictable, testable and easy to follow. Use case 1: A multi-step checkout where each step changes several values at once. Use case 2: A data-fetching component that moves between loading, success and error states without impossible combinations (such as \"loading\" and \"error\" both true, which would show a spinner and an error message at once).",
      },
      {
        heading: "Reducers and Actions",
        content:
          "A reducer is a pure function (state, action) => newState. An action is a plain object describing what happened, usually with a type and an optional payload. useReducer(reducer, initialState) returns [state, dispatch]; calling dispatch(action) runs the reducer and re-renders with the state it returns. The reducer must not mutate state or cause side effects — it only calculates the next state. React spots a change by comparing the old and new state objects, and it may call a reducer more than once, so a mutation can go unnoticed and a side effect can run twice.",
        code: `function counterReducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "reset":     return { count: 0 };
    default: throw new Error("Unknown action: " + action.type);
  }
}

function Counter() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });
  return (
    <>
      <p>{state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </>
  );
}`,
      },
      {
        heading: "useReducer vs useState",
        content:
          "Both hold state and trigger re-renders. Prefer useState for simple, independent values (a toggle, an input). Prefer useReducer when the next state depends on the previous state in non-trivial ways, when several values change together, or when you want the update logic in one place you can unit test without rendering anything. useReducer's dispatch is stable across renders (the same function every time), so it's safe to pass down or put in dependency arrays — it never makes an effect re-run on its own.",
      },
      {
        heading: "Dispatching and Action Payloads",
        content:
          "Actions carry the data the reducer needs in a payload. Name actions after what happened (\"item_added\") rather than how state should change (\"set_items\") — the reducer then owns the rules for how state changes, and one event can update several fields at once. Because the reducer receives the latest state, dispatching several actions in one event handler always works from up-to-date values — no stale state.",
        code: `function cartReducer(state, action) {
  switch (action.type) {
    case "item_added":
      return { ...state, items: [...state.items, action.payload] };
    case "item_removed":
      return { ...state, items: state.items.filter(i => i.id !== action.payload.id) };
    case "cleared":
      return { ...state, items: [] };
    default:
      return state;
  }
}

dispatch({ type: "item_added", payload: { id: 7, name: "Book" } });`,
      },
      {
        heading: "Immutable Updates in Reducers",
        content:
          "Return a new object or array whenever something changes; return the same state object when nothing does (React then skips the re-render). Spread each level you change. Mutating state.items.push(x) and returning state leaves the reference unchanged, so React may not re-render — the data has changed, but the screen keeps showing the old list.",
        code: `// ❌ Mutates — React sees the same object
case "item_added":
  state.items.push(action.payload);
  return state;

// ✅ New objects for each changed level
case "item_added":
  return { ...state, items: [...state.items, action.payload] };`,
      },
      {
        heading: "Lazy Initialisation and useReducer with Context",
        content:
          "useReducer(reducer, arg, init) calls init(arg) once to build the initial state — useful when it's expensive to compute (e.g. reading localStorage). Writing useReducer(reducer, load()) instead would call load() on every render and throw the result away after the first. For app-wide state, put state and dispatch in context (often in two separate contexts) so deep components can read state or dispatch actions without prop drilling; components that only dispatch won't re-render when state changes.",
        code: `const StateContext = createContext(null);
const DispatchContext = createContext(null);

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  return (
    <DispatchContext.Provider value={dispatch}>
      <StateContext.Provider value={state}>{children}</StateContext.Provider>
    </DispatchContext.Provider>
  );
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Side effects (fetching, logging, randomness) inside a reducer break purity: the same action can give different results, and a request may be sent twice — in Strict Mode development React calls reducers twice to catch this. Forgetting a default case makes unknown actions return undefined and wipe out state. Reading state right after dispatch in the same handler gives the old value — the new state arrives on the next render, just like useState.",
        code: `function handleClick() {
  dispatch({ type: "increment" });
  console.log(state.count); // still the old value in this render
}`,
      },
    ],
  },

  // ── Advanced React Patterns ─────────────────────────────────────────────
  {
    slug: "refs-and-forwardref",
    title: "Refs & forwardRef",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Most of React is declarative, but sometimes you need to reach the real DOM — to focus an input, measure an element, scroll into view or integrate a non-React library. Refs are the escape hatch, and forwardRef lets your own components pass a ref through to the DOM element inside them, which reusable UI libraries rely on. Use case 1: A design-system TextInput that a form can focus on validation error. Use case 2: A modal that exposes open() and close() methods to its parent.",
      },
      {
        heading: "useRef Recap: DOM Nodes and Mutable Values",
        content:
          "useRef(initial) returns a { current } object that lives as long as the component. Attach it with ref={myRef} and React sets myRef.current to the DOM node after mounting (and back to null on unmount). It can also hold any mutable value — a timer id, the previous prop — without causing re-renders. Read and write refs in effects and event handlers, not during rendering — during the first render the DOM node doesn't exist yet (current is still null), and React may render a component more than once before showing it.",
        code: `function SearchBox() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}`,
      },
      {
        heading: "Ref Callbacks",
        content:
          "Instead of a ref object you can pass a function: ref={node => ...}. React calls it with the DOM node when it mounts and with null when it unmounts (React 19 also lets the callback return a cleanup function). Ref callbacks are handy for measuring an element as soon as it appears or for managing refs to a dynamic list of items.",
        code: `function MeasuredBox() {
  const [height, setHeight] = useState(0);
  const measure = useCallback(node => {
    if (node) setHeight(node.getBoundingClientRect().height);
  }, []);
  return <div ref={measure}>Height: {height}px</div>;
}`,
      },
      {
        heading: "forwardRef: Passing Refs to Child Components",
        content:
          "Before React 19, ref wasn't passed as a normal prop to function components — <TextInput ref={r} /> left r.current as null. Wrapping the component in forwardRef gives it a second argument, ref, which you attach to the inner DOM element. This keeps the component reusable while letting parents focus or measure it.",
        code: `const TextInput = forwardRef(function TextInput(props, ref) {
  return <input ref={ref} className="input" {...props} />;
});

function Form() {
  const emailRef = useRef(null);
  return (
    <>
      <TextInput ref={emailRef} placeholder="Email" />
      <button onClick={() => emailRef.current.focus()}>Fix email</button>
    </>
  );
}`,
      },
      {
        heading: "useImperativeHandle",
        content:
          "useImperativeHandle(ref, () => ({ ...methods }), deps) customises what the parent receives through the ref — a small API instead of the raw DOM node. Use it to expose actions like focus(), scrollToTop() or open(), keeping the component's internals private.",
        code: `const VideoPlayer = forwardRef(function VideoPlayer({ src }, ref) {
  const videoRef = useRef(null);
  useImperativeHandle(ref, () => ({
    play: () => videoRef.current.play(),
    pause: () => videoRef.current.pause(),
  }), []);
  return <video ref={videoRef} src={src} />;
});

// Parent: playerRef.current.play()`,
      },
      {
        heading: "React 19: ref as a Prop",
        content:
          "In React 19, function components receive ref as a regular prop, so new code can skip forwardRef: function TextInput({ ref, ...props }) { return <input ref={ref} {...props} /> }. forwardRef still works and appears throughout existing codebases and libraries, so you need to recognise both.",
      },
      {
        heading: "Common Traps",
        content:
          "Reading ref.current during render gives null on the first render and makes rendering impure: the output then depends on a value React doesn't track, so the screen can show an out-of-date value. Changing ref.current never re-renders — use state for anything shown on screen. Passing ref to a custom component without forwardRef (pre-19) leaves it null — only a console warning tells you, and the first .focus() call crashes with a TypeError. Overusing refs to manipulate the DOM directly fights React — the next re-render can overwrite your changes, because React only knows about state and props — so prefer state and props, and keep refs for focus, measurement and third-party integrations.",
      },
    ],
  },

  // ── JavaScript Functional Programming ───────────────────────────────────
  {
    slug: "closures",
    title: "Closures",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Closures are behind callbacks, event handlers, React hooks, debouncing, memoisation and module patterns — almost every non-trivial JavaScript program uses them. Understanding them explains why a timer logs an old value, how private state works without classes and how function factories are built. Use case 1: A debounce helper that remembers its pending timer between calls. Use case 2: A counter module that exposes increment() but hides the count itself.",
      },
      {
        heading: "Lexical Scope",
        content:
          "JavaScript decides which variables a function can see from where the function is written in the code (lexical scope), not from where it's called. Inner functions can read variables from every enclosing scope, all the way out to the global scope; outer code can't see inside inner functions.",
        code: `const greeting = "Hi";
function outer() {
  const name = "Ana";
  function inner() {
    console.log(greeting, name); // sees both outer scopes
  }
  inner();
}
outer(); // "Hi Ana"`,
      },
      {
        heading: "What a Closure Captures",
        content:
          "A closure is a function bundled with the variables of the scope it was created in. It keeps those variables alive even after the outer function has returned. It captures the variable itself, not a snapshot of its value — if the variable changes later, the closure sees the new value.",
        code: `function makeCounter() {
  let count = 0;            // kept alive by the closure
  return () => ++count;
}
const next = makeCounter();
next(); // 1
next(); // 2

let x = 1;
const show = () => console.log(x);
x = 2;
show(); // 2 — it reads the variable when it runs`,
      },
      {
        heading: "Data Privacy and Function Factories",
        content:
          "Because only the returned functions can reach the captured variables, closures create truly private state — the module pattern. A function factory returns new functions pre-configured with the arguments given to the factory; each call to the factory creates an independent closure with its own variables.",
        code: `function createAccount(initial) {
  let balance = initial;                 // private
  return {
    deposit: amount => (balance += amount),
    getBalance: () => balance,
  };
}
const acc = createAccount(100);
acc.deposit(50);
acc.getBalance(); // 150 — balance can't be changed directly

const makeMultiplier = factor => n => n * factor;
const double = makeMultiplier(2);
const triple = makeMultiplier(3);   // separate closure`,
      },
      {
        heading: "Partial Application, Currying and Memoisation",
        content:
          "Partial application fixes some arguments now and supplies the rest later; currying turns f(a, b, c) into f(a)(b)(c). Both rely on closures remembering earlier arguments. Memoisation keeps a cache in a closure so repeated calls with the same input return the stored result instead of redoing a slow calculation.",
        code: `const add = a => b => a + b;     // curried
const add5 = add(5);
add5(3); // 8

function memoize(fn) {
  const cache = new Map();             // private cache
  return n => {
    if (!cache.has(n)) cache.set(n, fn(n));
    return cache.get(n);
  };
}`,
      },
      {
        heading: "Closures in Loops and Async Code",
        content:
          "Callbacks scheduled with setTimeout, promises or event listeners run later and read the variables they closed over at that time. With var, every iteration shares one variable (var belongs to the whole function, not to each loop pass), and the callbacks only run after the loop has finished — so they all see its final value. let creates a fresh binding per iteration, giving each callback its own value.",
        code: `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j)); // 0 1 2

function debounce(fn, ms) {
  let timer;                           // remembered between calls
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}`,
      },
      {
        heading: "Stale Closures in React and Common Traps",
        content:
          "Each React render creates new functions that close over that render's props and state. A callback created once — inside useEffect(..., []) or a memoised handler — keeps seeing the values from the render that created it (a stale closure). Fix it with functional updates (setCount(c => c + 1)), correct dependency arrays or a ref holding the latest value. Closures also keep large objects alive as long as the function is reachable, so release long-lived listeners you no longer need — otherwise that memory is never freed and the app's memory use keeps growing (a memory leak).",
        code: `useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);      // ❌ always uses the first render's count (0), so it sticks at 1
    setCount(c => c + 1);     // ✅ uses the latest value
  }, 1000);
  return () => clearInterval(id);
}, []);`,
      },
    ],
  },
];
