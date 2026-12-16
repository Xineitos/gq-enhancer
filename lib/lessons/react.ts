import type { Lesson } from "./types";

export const reactLessons: Lesson[] = [
  {
    slug: "component-identity",
    title: "Component Identity",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Understanding component identity is what lets you predict when React will reset state vs preserve it — which is crucial for building correct UIs. Use case 1: Building a user profile editor where switching to a different user should reset all form state — if you don't understand identity, you might find the previous user's edits lingering in the new form. Use case 2: Debugging why a component keeps stale data when you navigate between records — the same component type at the same position preserves state even when props change. Use case 3: Intentionally resetting a child component from a parent without threading reset logic through props — changing the key forces a full remount. This topic directly explains bugs that otherwise seem completely random.",
      },
      {
        heading: "What is Component Identity?",
        content: "React determines whether two components are the 'same' by comparing their type (the function or class reference) at the same position in the component tree. Same type at the same position → React updates the existing component. Different type → React unmounts the old one and mounts a fresh one.",
        code: `// Same type at same position → state is preserved
function App({ isAdmin }) {
  return <Counter />;  // always Counter — state kept
}

// Different type at same position → full remount
function App({ isLoggedIn }) {
  return isLoggedIn ? <Dashboard /> : <Login />;
  // Switching causes both components to fully remount
}`,
      },
      {
        heading: "Never Define Components Inside Components",
        content: "Defining a component inside another component creates a new function reference on every render. React sees a new type each render and unmounts/remounts the child every time — wiping its state (half-typed text, a counter, an open dropdown) on every parent render, re-running its effects, and rebuilding its DOM from scratch. There's no error or warning; it just silently resets. Always define components at the module level.",
        code: `// BAD — Inner is a new reference every render
function Parent() {
  function Inner() {        // recreated every render!
    return <div>hello</div>;
  }
  return <Inner />;         // remounts on every Parent render
}

// GOOD — stable reference
function Inner() {
  return <div>hello</div>;
}
function Parent() {
  return <Inner />;
}`,
      },
      {
        heading: "Same Position, Same Type = State Preserved",
        content: "React tracks position in the JSX tree. At the same position, if the type stays the same, state is preserved even when props change. This is why conditionally rendering the same component type at the same position does NOT reset its internal state — a common surprise (to force a reset, give each one a different key).",
        code: `function App({ isAdmin }) {
  return (
    <div>
      {/* Same type (Counter) at same position */}
      {isAdmin
        ? <Counter color="red" />
        : <Counter color="blue" />
      }
    </div>
  );
  // Toggling isAdmin updates props but Counter keeps its state
}`,
      },
      {
        heading: "What 'State Preserved' and 'Remounted' Actually Mean",
        content: "These terms appear a lot in React docs and GQ questions. Here's what they mean in plain English. 'State preserved': imagine a counter component sitting at 7. React updates the page, maybe changing a prop — but that counter still reads 7. React kept the existing component alive and just changed what needed to change. The component's internal memory (useState values) was never touched. 'Remounted': React destroyed the existing component completely and built a brand new one from scratch. It's like closing an app and reopening it. Every useState goes back to its initial value, every useEffect cleanup runs, and all effects start fresh. The component has no memory of what it was before. The word 'mount' means 'appear in the DOM for the first time'. 'Remount' means it goes through that full birth cycle again.",
        code: `// Imagine Counter has: const [count, setCount] = useState(0)
// and the user clicked it up to 7

// STATE PRESERVED — Counter stays alive, count stays at 7
function App({ color }) {
  return <Counter color={color} />;
}
// Changing 'color' just updates the prop, counter still shows 7

// REMOUNTED — Counter is destroyed and rebuilt, count resets to 0
function App({ showCounter }) {
  if (showCounter) return <Counter />;
  return <p>Hidden</p>;
}
// Toggling showCounter causes Counter to remount — it forgets everything`,
      },
    ],
  },
  {
    slug: "rendering-tracing",
    title: "Rendering & Tracing",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Being able to trace what your component actually renders — and why it re-renders — is a fundamental debugging skill. Use case 1: Debugging why a user sees stale data on screen after updating state — tracing the render cycle tells you if the component is actually re-rendering and with what values. Use case 2: Identifying unnecessary re-renders that slow down a large list or dashboard — only by understanding renders can you tell which components are firing and why. Use case 3: Predicting exactly what a component outputs given specific props and state — a GQ core skill and something you do every time you review code you didn't write. Understanding renders is the difference between guessing what your UI does and actually knowing.",
      },
      {
        heading: "What 'Re-render' Actually Means",
        content: "A re-render means React calls your component function again, from the top, with the current state and props. It is not a page reload, and it is not the browser redrawing the screen. It is React executing your function to get a fresh description of what the UI should look like. Every line of code in the function body runs: variables are recalculated, JSX expressions are re-evaluated, event handlers are recreated as new function objects. React then compares the new output to the previous output (this process is called reconciliation or diffing) and applies only the differences to the real DOM. The word 're-render' refers strictly to React running your function — not to anything visible necessarily changing on screen. A component can re-render dozens of times per second with zero visible change if the output is identical each time.",
      },
      {
        heading: "What Triggers a Re-render?",
        content: "A component re-renders when: its own state changes via a setter, its parent re-renders (children re-render by default), a context it consumes changes, or a hook it uses triggers a re-render. Props changing alone does not cause a re-render unless the parent re-renders.",
        code: `function Child({ value }) {
  console.log("Child rendered");
  return <div>{value}</div>;
}

function Parent() {
  const [count, setCount] = useState(0);
  // Every Parent re-render causes Child to re-render
  // even if 'value' prop is static
  return <Child value="static" />;
}`,
      },
      {
        heading: "Renders Are Snapshots",
        content: "Each render is a snapshot in time. State values captured in that render don't change during that render, even if setState is called. The next render gets the new values. Reading state inside event handlers always reads the value from the render when the handler was created — which is why calling setCount(count + 1) three times in one handler only adds 1.",
        code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    console.log(count); // reads THIS render's count
    setCount(count + 1);
    console.log(count); // still the same — no mutation
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
      },
      {
        heading: "Tracing Render Output",
        content: "To trace what a component renders: substitute the current state and props values, evaluate all expressions in the function body, and read the returned JSX. All code in the component body runs synchronously on every render.",
        code: `function Message({ name, count }) {
  const doubled = count * 2;        // evaluated every render
  const upper = name.toUpperCase(); // evaluated every render

  return (
    <p>{upper}: {doubled}</p>
  );
}

// If name="jason", count=3 → renders <p>JASON: 6</p>`,
      },
      {
        heading: "Re-renders Don't Necessarily Change the DOM",
        content: "A re-render means React calls your component function again to figure out what the UI should look like. That doesn't mean the browser DOM actually changes. React compares the new output to the previous output (this is called diffing or reconciliation). Only the parts that actually changed get updated in the real DOM. So while a re-render has a small CPU cost, it doesn't mean visible lag or a full page update. This is why React can re-render dozens of components per second without the user noticing anything.",
      },
      {
        heading: "React.memo: Preventing Unnecessary Child Re-renders",
        content: "By default, when a parent re-renders, all its children re-render too — even if their props didn't change. React.memo wraps a component and makes React skip the re-render if all props are shallowly equal to the previous render. If a prop is a new object or function reference (even with the same content), memo won't prevent the re-render — this is exactly why useCallback and useMemo exist. React.memo is only worth adding when: the component is expensive to render, it re-renders frequently, and its props genuinely stay the same most of the time.",
        code: `// Without memo — re-renders every time Parent re-renders
function PlainChild({ name }) {
  console.log("Child rendered");
  return <div>{name}</div>;
}

// With memo — skips re-render if props are shallowly equal
const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");
  return <div>{name}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>{count}</button>
      <Child name="Jason" />
      {/* Without memo: re-renders every button click */}
      {/* With memo: never re-renders — 'name' is always "Jason" */}
    </>
  );
}

// memo with an object prop — still re-renders!
// { id: 1 } === { id: 1 } is false — new reference every render
<Child user={{ id: 1 }} /> // breaks memo — use useMemo on the object`,
      },
    ],
  },
  {
    slug: "custom-hooks",
    title: "Custom Hooks",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Custom hooks are how you share logic across components without duplicating code or restructuring your component tree. Use case 1: Building a useAuth hook that every protected page uses to get the logged-in user and redirect if not authenticated — write it once, use it on every page. Use case 2: A useDebounce hook for a search input — delay the API call until the user stops typing, without that logic cluttering every search component. Use case 3: A useLocalStorage hook that syncs state with localStorage automatically — any component that needs persistent user preferences gets this behavior for free. Custom hooks are what keep React codebases DRY and testable.",
      },
      {
        heading: "What are Custom Hooks?",
        content: "Custom hooks are plain JavaScript functions whose names start with use and that call other hooks. They let you extract and share stateful logic across multiple components without changing component hierarchy.",
        code: `function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);
  return { count, increment, decrement, reset };
}

function Counter() {
  const { count, increment } = useCounter(10);
  return <button onClick={increment}>{count}</button>;
}`,
      },
      {
        heading: "Each Component Gets Its Own Independent State",
        content: "When two components both call the same custom hook, they do NOT share state. Each call creates a completely separate set of state variables, scoped to that specific component instance. Custom hooks share logic — the code — not state — the data. If you have two components both calling useCounter(), they each have their own independent count. Clicking a button in one component has zero effect on the other. This is fundamentally different from a module-level variable, which IS shared across the entire app. If you need multiple components to share state, that state must live outside the hook — in a parent component's useState passed down as props, or in a Context provider.",
        code: `// Both components use the same hook — but their state is INDEPENDENT
function App() {
  return (
    <>
      <CounterA />  {/* its own count */}
      <CounterB />  {/* completely separate count */}
    </>
  );
}

function CounterA() {
  const { count, increment } = useCounter(); // own state — isolated
  return <button onClick={increment}>{count}</button>;
}

function CounterB() {
  const { count, increment } = useCounter(); // own state — isolated
  return <button onClick={increment}>{count}</button>;
}
// Incrementing CounterA has NO effect on CounterB`,
      },
      {
        heading: "Why the use Prefix Is Required",
        content: "The use prefix is not just a naming convention — it is how React and the eslint-plugin-react-hooks linter identify hook calls to enforce the Rules of Hooks. Without it, the linter can't treat your function as a hook: at best it complains about the useState inside it (that it is \"called in function getAuthUser that is neither a React function component nor a custom React Hook\"), but it never warns when you call that function inside a condition, a loop, or outside a component — which is the mistake that actually breaks things. These violations compile and run at first, but as soon as the condition changes between renders React matches state to the wrong hook — one useState gets another's value — or throws 'Rendered more hooks than during the previous render'. React itself also uses the name in development tools and error messages. If you name a hook getAuthUser() instead of useAuthUser(), the linter misses every conditional or looped call to it.",
        code: `// BAD — no use prefix, so the linter can't treat it as a hook
function getAuthUser() {        // doesn't look like a hook
  const [user] = useState(null); // ESLint only says this function isn't a component or hook
  return user;
}

// This violates the Rules of Hooks — but nothing flags the conditional call
function App({ isAdmin }) {
  if (isAdmin) {
    const user = getAuthUser(); // hook inside a condition — silent bug
  }
}

// GOOD — use prefix enables linter enforcement
function useAuthUser() {
  const [user] = useState(null);
  return user;
}

function Admin({ isAdmin }) { // now the linter catches it immediately:
  if (isAdmin) {
    const user = useAuthUser(); // ESLint: Rules of Hooks violation ✗
  }
}`,
      },
      {
        heading: "Rules of Hooks",
        content: "Only call hooks at the top level — never inside conditions, loops, or nested functions. Only call hooks from React function components or custom hooks. React relies on the order of hook calls being identical on every render to track state correctly: it doesn't know your hooks' names, only their position (1st call, 2nd call…). Skip one and every later hook reads the wrong state, or React throws a 'Rendered fewer/more hooks' error.",
        code: `// BAD — conditional hook breaks the rules
function Component({ show }) {
  if (show) {
    const [val, setVal] = useState(0); // violates rules
  }
}

// GOOD — always call the hook, condition the output
function Component({ show }) {
  const [val, setVal] = useState(0); // always called
  if (!show) return null;
  return <div>{val}</div>;
}`,
      },
      {
        heading: "useWindowSize — a GQ Pattern",
        content: "The GQ tests custom hooks that subscribe to external data, like window dimensions. The hook initialises state from window, sets up an event listener in a useEffect, updates state on change, and cleans up the listener on unmount.",
        code: `function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []); // runs once — listener is stable

  return size;
}`,
      },
    ],
  },
  {
    slug: "event-handling",
    title: "Event Handling",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Event handling is how your UI responds to users — it's unavoidable in any interactive app. Use case 1: Capturing and validating form input before sending it to an API — onChange handlers collect values, onSubmit validates them and fires the request. Use case 2: Building keyboard shortcuts — attaching a keydown listener that triggers actions like Ctrl+S to save a document or Escape to close a modal. Use case 3: Handling file uploads — the onChange event on a file input gives you the selected files, which you then upload to a storage service. Without event handling, your UI is completely static and users can't do anything meaningful.",
      },
      {
        heading: "Synthetic Events",
        content: "React wraps native browser events in SyntheticEvent objects, smoothing out the small differences between browsers so the same handler code works the same in Chrome, Safari and Firefox. SyntheticEvents have the same interface as native events (.target, .preventDefault(), .stopPropagation(), etc.). The event is passed automatically to handler functions.",
        code: `function Form() {
  function handleSubmit(e) {
    e.preventDefault(); // prevent page reload
    console.log("submitted");
  }

  function handleChange(e) {
    console.log(e.target.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={handleChange} />
    </form>
  );
}`,
      },
      {
        heading: "What e.preventDefault() Actually Stops",
        content: "Browsers have built-in default behaviors for many events that existed before JavaScript frameworks. The most important for React: form submission — the browser sends all form fields to the server (in the URL query string for the default GET method, or in the request body for POST) and navigates to a new page, causing a full reload and wiping all state. e.preventDefault() stops this navigation so you can handle the data in JavaScript yourself. Other common defaults you may need to prevent: clicking a link navigates to its href (prevent when using a client-side router), pressing Enter in a text input inside a form triggers submission, and right-clicking opens a browser context menu. preventDefault stops the browser's built-in reaction — your own handler still runs normally.",
        code: `function LoginForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stops browser from serializing form + navigating

    // Without this line: browser reloads the page as ?email=...
    // With this line: you control what happens next
    loginUser(email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}

// Also common: preventing link navigation in a client-side app
function NavLink({ href, children }) {
  function handleClick(e) {
    e.preventDefault();     // stops browser navigation
    router.push(href);      // let the router handle it instead
  }
  return <a href={href} onClick={handleClick}>{children}</a>;
}`,
      },
      {
        heading: "Event Bubbling and stopPropagation",
        content: "When an event fires on an element, it bubbles upward through every ancestor in the DOM tree. A click on a button fires on the button first, then its parent div, then its grandparent, all the way up to the document root. This means parent elements can listen for events that originate in their children — a technique called event delegation. Call e.stopPropagation() inside a handler to stop the event from traveling further up the tree. The classic use case: a modal that closes when you click the dark overlay behind it. If you click inside the modal content, you don't want that click to reach the overlay and close the modal — so you call stopPropagation on the content.",
        code: `function Modal({ onClose }) {
  return (
    // Click anywhere on the overlay → fires onClose
    <div className="overlay" onClick={onClose}>
      {/* stopPropagation prevents the click from bubbling to the overlay */}
      <div className="content" onClick={e => e.stopPropagation()}>
        <p>Clicking here keeps the modal open</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// Without stopPropagation on content:
// clicking the content triggers BOTH the content handler
// AND onClose (the click bubbled up to the overlay)`,
      },
      {
        heading: "State Updates from Events",
        content: "Call the state setter from useState inside event handlers to trigger re-renders. Multiple state updates in the same event handler are batched — React performs a single re-render after the handler completes (React 18+), so the screen never shows a half-updated state and no renders are wasted.",
        code: `function Toggle() {
  const [on, setOn] = useState(false);
  return (
    <button onClick={() => setOn(prev => !prev)}>
      {on ? "ON" : "OFF"}
    </button>
  );
}

// Batching — only ONE re-render despite two state updates
function MultiUpdate() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  function handleClick() {
    setA(1); // batched
    setB(2); // batched — one re-render total
  }
}`,
      },
      {
        heading: "Passing Handlers as Props",
        content: "Pass event handlers as props to child components — the parent controls the logic. The convention is to name handler props starting with on. Pass the reference, not the invocation — onClick={handleClick()} runs the function during every render instead of on click, and hands onClick its return value (usually undefined), so clicking does nothing. If it sets state, it triggers another render, which calls it again: React stops with a 'Too many re-renders' error.",
        code: `function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>;
}

function App() {
  function handleClick() { console.log("clicked!"); }

  return (
    <>
      {/* Correct — passes reference */}
      <Button onClick={handleClick}>Click</Button>

      {/* Wrong — calls it immediately on render */}
      <Button onClick={handleClick()}>Don't do this</Button>
    </>
  );
}`,
      },
      {
        heading: "Controlled vs Uncontrolled Inputs",
        content: "In an uncontrolled input, the DOM manages the value — you read it when needed, typically via a ref. In a controlled input, React state owns the value: the input's value prop is driven by state, and every keystroke fires onChange to update it. React enforces this contract — setting value without an onChange handler makes the input read-only and logs a warning. Controlled inputs give you full control: you can validate on every keystroke, format the value, or conditionally block certain characters. Uncontrolled inputs are simpler for one-off reads (file inputs, or when you only need the value on submit).",
        code: `// UNCONTROLLED — DOM owns the value, React doesn't track it
function UncontrolledForm() {
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    console.log(inputRef.current.value); // read the DOM value on demand
  }

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="initial" />
    </form>
  );
}

// CONTROLLED — React state owns the value at all times
function ControlledForm() {
  const [name, setName] = useState("");

  return (
    <input
      value={name}                            // state drives the input
      onChange={e => setName(e.target.value)} // every keystroke updates state
    />
  );
  // Setting value without onChange → read-only + React warning
}`,
      },
    ],
  },
  {
    slug: "use-callback",
    title: "useCallback",
    sections: [
      {
        heading: "Why should you know this?",
        content: "useCallback is about controlling when function references change — which matters for both performance optimization and correct effect behavior. Use case 1: A parent component passes a handler down to a list of 500 child items. Without useCallback, every parent re-render creates a new function reference, causing all 500 children to re-render even when nothing actually changed. Use case 2: A useEffect depends on a function (like a fetchData callback). Without useCallback, the function is new on every render, so the effect runs on every render instead of only when needed. Use case 3: Memoizing click handlers in heavily-rendered components like table rows or virtual list items, keeping React.memo optimizations intact.",
      },
      {
        heading: "What is useCallback?",
        content: "useCallback returns a memoized version of a function that only changes if its dependencies change. Without it, a new function reference is created on every render. This matters when passing callbacks to React.memo-optimized children or using them as useEffect dependencies.",
        code: `function Parent() {
  const [count, setCount] = useState(0);

  // New reference on every render
  const handleClick = () => console.log(count);

  // Stable reference — only changes when count changes
  const stableClick = useCallback(() => {
    console.log(count);
  }, [count]);

  return <Child onClick={stableClick} />;
}`,
      },
      {
        heading: "Dependency Array",
        content: "The dependency array works identically to useEffect's — the callback is recreated when any dependency changes. Any value from the component scope used inside the callback must be in the deps array, or the callback will read a stale value — e.g. leave out query and Search keeps sending the first query even after the user types a new one.",
        code: `function SearchComponent({ query, onSearch }) {
  const handleSearch = useCallback(() => {
    onSearch(query); // uses both — both must be in deps
  }, [query, onSearch]);

  return <button onClick={handleSearch}>Search</button>;
}`,
      },
      {
        heading: "useCallback Changes With Its Dependency",
        content: "This is a GQ-tested concept directly. When a dependency in useCallback's array changes, a new function reference is returned. When a dependency stays the same, the same reference is returned. Effects that depend on the callback re-run only when the callback reference changes.",
        code: `function Component({ userId }) {
  const fetchUser = useCallback(async () => {
    const data = await getUser(userId);
    setUser(data);
  }, [userId]); // new function only when userId changes

  useEffect(() => {
    fetchUser();
  }, [fetchUser]); // re-runs only when fetchUser changes
  // = only when userId changes
}`,
      },
      {
        heading: "useCallback Without React.memo Does Nothing for Re-renders",
        content: "useCallback only prevents child re-renders when the child is wrapped in React.memo. Here's why: React.memo compares props before deciding whether to skip a render. If the child isn't memoized, React never compares props — it always re-renders when the parent does, regardless of whether the function reference is stable. The pairing is: React.memo on the child + useCallback on the function passed to it. Without both, the only remaining benefit of useCallback is stable references for useEffect dependency arrays.",
        code: `// useCallback alone — does NOT prevent a plain (non-memo) child from re-rendering
function ParentAlone() {
  const handleClick = useCallback(() => {}, []);
  return <PlainChild onClick={handleClick} />; // still re-renders every time
}

// useCallback + React.memo — Child is now skipped when ref is stable
const Child = React.memo(function Child({ onClick }) {
  console.log("Child rendered");
  return <button onClick={onClick}>Click</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => console.log("clicked"), []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>Parent: {count}</button>
      <Child onClick={handleClick} />
      {/* Child does NOT re-render when count changes — both are required */}
    </>
  );
}

function PlainChild({ onClick }) { return <button onClick={onClick}>Click</button>; } // no memo`,
      },
      {
        heading: "useMemo: Memoizing Computed Values",
        content: "useMemo caches the result of a computation and only recomputes when its dependencies change. Without it, expensive computations run on every render even when the input data is the same. The dependency array works identically to useEffect and useCallback. The relationship between the two: useCallback(fn, deps) is exactly useMemo(() => fn, deps) — useCallback memoizes a function reference, useMemo memoizes any computed value. Use useMemo for expensive filtering, sorting, or transformations, and to stabilize an object or array reference being passed as a prop to a React.memo child.",
        code: `function ProductList({ products, filterText }) {
  // Without useMemo — filters the entire list on every render
  // const filtered = products.filter(p => p.name.includes(filterText));

  // With useMemo — only re-filters when products or filterText changes
  const filtered = useMemo(
    () => products.filter(p => p.name.includes(filterText)),
    [products, filterText]
  );

  return <ul>{filtered.map(p => <li key={p.id}>{p.name}</li>)}</ul>;
}

// Stabilizing an object reference so React.memo works
function Parent({ userId }) {
  // Without useMemo: new object every render → breaks React.memo on Child
  const config = useMemo(() => ({ userId, theme: "dark" }), [userId]);

  return <MemoizedChild config={config} />;
  // Child now only re-renders when userId changes
}`,
      },
    ],
  },
  {
    slug: "error-boundaries",
    title: "Error Boundaries",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Error boundaries protect the rest of your app when a single component crashes — without them, one broken widget takes down the entire page. Use case 1: A data visualization widget throws if the data it receives has an unexpected shape — an error boundary isolates the crash to that widget, keeping the rest of the page functional. Use case 2: Logging frontend errors to a monitoring service like Sentry — componentDidCatch gives you the error and full component stack trace to send automatically. Use case 3: Showing a user-friendly 'Something went wrong, try refreshing' message when a third-party component breaks, rather than showing a blank screen in production. Error boundaries are your last line of defense for UI resilience.",
      },
      {
        heading: "What are Error Boundaries?",
        content: "Error boundaries are React class components that catch JavaScript errors thrown during rendering, in lifecycle methods, and in constructors of their child component tree. They render a fallback UI instead of crashing the whole application. They must be class components — there is no hook equivalent.",
        code: `class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }; // triggers fallback render
  }

  componentDidCatch(error, info) {
    logError(error, info.componentStack); // side effects here
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}`,
      },
      {
        heading: "getDerivedStateFromError vs componentDidCatch",
        content: "getDerivedStateFromError is a static method called during the render phase — return new state to trigger the fallback render. componentDidCatch is called during the commit phase, once the fallback is on screen, and is for side effects like logging. Both can be defined on the same boundary.",
        code: `static getDerivedStateFromError(error) {
  // Render phase — return state to show fallback
  return { hasError: true, message: error.message };
}

componentDidCatch(error, { componentStack }) {
  // Commit phase — good for logging
  console.error("Error:", error);
  console.error("Stack:", componentStack);
}`,
      },
      {
        heading: "What Error Boundaries Don't Catch",
        content: "Error boundaries only catch errors during rendering and in lifecycle methods of their children. They do NOT catch: errors in event handlers (use try/catch there), async errors (Promises, setTimeout), errors in the boundary component itself, or server-side rendering errors. Those errors skip the boundary entirely — no fallback appears, the error just lands in the console — so handle them yourself (try/catch, then store the error in state and show a message).",
        code: `// Event handler — NOT caught by boundary
function Button() {
  function handleClick() {
    throw new Error("Not caught by boundary!");
  }
  return <button onClick={handleClick}>Click</button>;
}

// Async error — NOT caught
function AsyncComponent() {
  useEffect(() => {
    setTimeout(() => {
      throw new Error("Not caught either!");
    }, 1000);
  }, []);
}`,
      },
    ],
  },
  {
    slug: "suspense",
    title: "Suspense",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Suspense lets you defer loading heavy code until it's actually needed, improving initial page load time for your users. Use case 1: An admin dashboard with complex charts and data tables — lazy-load it so regular users never download that code at all, keeping their initial bundle small. Use case 2: Route-based code splitting in a React app — each page loads its own bundle only when the user navigates there, so the first page loads faster regardless of how many pages exist. Use case 3: Showing a meaningful skeleton UI while a heavy third-party component (like a rich text editor or an interactive map) loads its JavaScript bundle. Lazy loading is a core performance technique, and Suspense is the React-native way to implement it.",
      },
      {
        heading: "React.lazy and Dynamic Import",
        content: "React.lazy() lets you dynamically import a component and load it only when it's first rendered. It takes a function that calls import() and returns a Promise. The imported module must have a default export that is a React component — with only a named export, React throws 'Element type is invalid'. For a named export, map it: lazy(() => import('./Chart').then(m => ({ default: m.Chart }))).",
        code: `import { Suspense, lazy } from 'react';

// HeavyChart is NOT loaded until it's rendered
const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<div>Loading chart...</div>}>
      <HeavyChart />
    </Suspense>
  );
}`,
      },
      {
        heading: "Suspense Shows the Fallback While Loading",
        content: "The Suspense fallback shows while the lazy component's Promise is pending. Once the Promise resolves, React swaps the fallback for the actual component. The fallback can be any React element. Suspense must be an ancestor of the lazy component — otherwise there is no fallback to show: in current React (createRoot) the whole app renders nothing until the code arrives, and older React (17's ReactDOM.render) threw an error.",
        code: `// Fallback shows until all lazy children are loaded
<Suspense fallback={<Spinner />}>
  <LazyHeader />
  <LazyContent />
</Suspense>

// WRONG — no Suspense boundary
function App() {
  return <LazyPage />; // no fallback: the page stays blank until LazyPage loads
}`,
      },
      {
        heading: "Nested Suspense Boundaries",
        content: "You can nest multiple Suspense boundaries to control loading granularity. Each lazy component walks up the tree to find its nearest Suspense ancestor. Inner boundaries catch their subtree; outer boundaries catch everything else.",
        code: `function App() {
  return (
    <Suspense fallback={<AppSkeleton />}>
      <Layout>
        <Suspense fallback={<ChartSkeleton />}>
          <LazyChart />  {/* uses ChartSkeleton */}
        </Suspense>
        <StaticSidebar />
      </Layout>
    </Suspense>
  );
}`,
      },
      {
        heading: "What Suspense Does NOT Handle",
        content: "Suspense only activates for async loading triggered during the render phase itself — such as a lazy component that hasn't loaded yet, or a data-fetching library that integrates with the Suspense API (like TanStack Query's useSuspenseQuery, or React 19's use() reading a Promise). It does NOT activate for fetch() calls inside useEffect, useState updates, or event handlers. Those are side effects, not render-phase async work. If you do your data fetching inside a useEffect and then set state, Suspense will never show the fallback for that — you need to manage your own loading state with useState for that pattern.",
      },
    ],
  },
  {
    slug: "use-effect",
    title: "useEffect",
    sections: [
      {
        heading: "Why should you know this?",
        content: "useEffect is how you synchronize a component with something outside React — a server, a timer, a browser API, or an external library. Use case 1: Fetching the user's profile data from an API when a profile page mounts — the effect fires once and loads the data, then the component re-renders with it. Use case 2: Setting up a real-time subscription (WebSocket or Supabase channel) when a chat component mounts, and tearing it down cleanly when the component unmounts via the cleanup function. Use case 3: Syncing a state value to localStorage whenever it changes — the effect runs on every update and writes the latest value so it persists across page refreshes. If you've built anything beyond a static UI, you've needed useEffect.",
      },
      {
        heading: "When Effects Run",
        content: "useEffect runs after every render by default (no dependency array). React first updates the DOM, then runs effects — usually after the browser has painted — children's effects before their parent's. Effects always see a fully committed DOM. Effects do not run during server-side rendering.",
        code: `function Component() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`; // runs after render
  }); // no array = runs after EVERY render

  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`,
      },
      {
        heading: "Dependency Array",
        content: "Empty array [] → effect runs once after first render (like componentDidMount). Array with values → effect runs after first render and whenever a listed value changes. No array → effect runs after every render.",
        code: `// Once after mount
useEffect(() => {
  fetchData();
}, []);

// When userId changes
useEffect(() => {
  fetchUser(userId);
}, [userId]);

// After every render
useEffect(() => {
  console.log("rendered");
});`,
      },
      {
        heading: "Cleanup Functions",
        content: "Return a function from the effect to clean up side effects. React calls the cleanup before running the effect again on the next render, and before unmounting. Use cleanup to cancel subscriptions, clear timers, or remove event listeners — otherwise they keep firing after the component is gone, and each re-run of the effect adds another copy, so handlers fire twice, three times… and memory leaks.",
        code: `useEffect(() => {
  const sub = dataSource.subscribe(handleData);
  return () => sub.unsubscribe(); // cleanup
}, [dataSource]);

useEffect(() => {
  const timer = setTimeout(() => setDone(true), 1000);
  return () => clearTimeout(timer);
}, []);`,
      },
      {
        heading: "Stable Prop Runs the Effect Once",
        content: "If a dependency never changes (a stable function reference or constant), the effect only runs once even though the dependency is listed. This is a GQ-tested pattern. Wrap callbacks in useCallback to make them stable and prevent unnecessary effect re-runs.",
        code: `function Component({ onLoad }) {
  // If onLoad is a stable reference, this runs once
  useEffect(() => {
    onLoad();
  }, [onLoad]);
}

// In the parent — make it stable
function Parent() {
  const handleLoad = useCallback(() => {
    console.log("loaded");
  }, []); // stable — never changes

  return <Component onLoad={handleLoad} />;
}`,
      },
      {
        heading: "The Missing Dependency Trap",
        content: "Omitting a value from the dependency array does not make the effect run less often — it makes the effect use a frozen, stale version of that value from the render when the effect was last set up. The effect still runs based on the deps you listed; it just never sees updated values for anything you left out. The ESLint exhaustive-deps rule exists specifically to catch this. The correct fix is always to add the missing dependency, then control how often the effect runs by stabilizing that dependency with useCallback, useMemo, or by moving the value outside the component — not by omitting it.",
        code: `function SearchResults({ query }) {
  const [results, setResults] = useState([]);

  // BUG — query is used but omitted from deps
  useEffect(() => {
    fetchResults(query).then(setResults);
    // query is frozen at whatever value it had on first mount
    // changing the query prop does nothing — effect never re-runs
  }, []); // ESLint warning: 'query' should be in deps

  // FIX — include query
  useEffect(() => {
    fetchResults(query).then(setResults); // always uses current query
  }, [query]); // re-runs whenever query changes ✓

  // SECOND TRAP — inline object is a new reference every render
  useEffect(() => {
    fetchResults(options);
  }, [options]); // if 'options' is { page: 1 } defined in render body
                 // it's a new object every render → effect runs every render
  // Fix: define options outside the component, or memoize it with useMemo
}`,
      },
      {
        heading: "useRef: DOM Access and Mutable Values",
        content: "useRef returns an object { current: initialValue } that persists for the entire lifetime of the component. It has two distinct uses. First: accessing a DOM element directly — assign the ref to an element's ref prop and ref.current points to the actual DOM node, letting you call browser APIs like focus(), getBoundingClientRect(), or scroll(). Second: storing a mutable value that persists between renders without triggering a re-render. This is the key difference from state — writing to ref.current never causes a re-render. Use refs for values the UI does not need to display: timer IDs, previous values, flags.",
        code: `// USE 1: Direct DOM access
function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); // direct DOM call after mount
  }, []);

  return <input ref={inputRef} />;
}

// USE 2: Mutable value that doesn't trigger re-renders
function StopWatch() {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null); // stores the timer ID

  function start() {
    if (intervalRef.current) return; // already running
    intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
  }

  function stop() {
    clearInterval(intervalRef.current); // read and clear
    intervalRef.current = null;
  }

  return (
    <>
      <p>{elapsed}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </>
  );
}

// USE 3: Tracking the previous value of a prop or state
function Component({ value }) {
  const prevRef = useRef(value);

  useEffect(() => {
    console.log("Before:", prevRef.current, "now:", value); // read the old value...
    prevRef.current = value; // ...then remember this one: no re-render triggered
  });
  return <p>Now: {value}</p>;
}`,
      },
      {
        heading: "Why Your Effect Runs Twice in Development",
        content: "If you're in development mode with React Strict Mode enabled (which Next.js uses by default), React intentionally runs every effect twice on mount. It mounts, runs the effect, runs the cleanup, then mounts again and runs the effect a second time. This is NOT a bug — React does this deliberately to help you catch effects that don't clean up properly: a missing cleanup shows up straight away as two connections or two listeners, instead of surfacing in production when a user leaves the page and comes back. In production, effects only run once. If your app works correctly with the double-invoke, it will work correctly in production too. The fix for unexpected behavior in this case is to write a proper cleanup function, not to remove Strict Mode.",
        code: `useEffect(() => {
  console.log("effect ran"); // prints TWICE in dev, ONCE in prod

  const connection = connect(url);

  // With a proper cleanup, double-invoke is harmless:
  return () => {
    connection.disconnect(); // runs between the two invocations
  };
}, [url]);`,
      },
    ],
  },
  {
    slug: "functional-state",
    title: "Functional State Updates",
    sections: [
      {
        heading: "Why should you know this?",
        content: "The functional updater pattern is what makes state updates reliable when multiple updates happen in rapid succession or inside async code. Use case 1: A like button that the user can click rapidly — using setLikes(prev => prev + 1) ensures every click counts, even when several updates are queued before React re-renders. Use case 2: Updating state inside a setTimeout or async function where the closure has captured a stale state value — the updater function always receives the actual current value at the time it runs. Use case 3: Building a shopping cart where multiple items can be added quickly — each addItem call needs to work from the actual current cart contents, not a snapshot from when the click handler was first created. This pattern is tested directly in the GQ because it's a real source of subtle bugs.",
      },
      {
        heading: "The Stale State Problem",
        content: "State values captured in event handlers reflect the render when the handler was created. If you call setState multiple times using the same state variable, each call reads the original render's value — not the already-updated value. So two +1 updates in one handler only add 1, and updates after an await can overwrite newer changes with old data.",
        code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    // Both read count=0 from this render
    setCount(count + 1); // → 1
    setCount(count + 1); // → 1 (not 2!)
    // Result: count becomes 1, not 2
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
      },
      {
        heading: "The Functional Updater Pattern",
        content: "Pass a function to the state setter instead of a value. The function receives the most recent state as its argument — not the stale closure value. This guarantees correctness when multiple updates happen in the same handler or in async code.",
        code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(prev => prev + 1); // prev = 0, result = 1
    setCount(prev => prev + 1); // prev = 1, result = 2
    // Result: count becomes 2
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
      },
      {
        heading: "When to Use Functional Updates",
        content: "Always use the updater function when updating state based on the previous value, when multiple updates happen in the same handler, or when the update happens inside an async function or effect where the closure may be stale. The GQ tests this directly.",
        code: `function AsyncCounter() {
  const [count, setCount] = useState(0);

  async function handleClick() {
    await someAsyncOperation();
    // 'count' may be stale by the time this runs
    setCount(prev => prev + 1); // ✓ safe — always correct
    // setCount(count + 1);     // ✗ potentially stale
  }
}`,
      },
      {
        heading: "Lazy Initial State",
        content: "useState(initialValue) evaluates the initialValue expression on every render — React discards it after the first mount, but the work of computing it still runs. If the initial value is expensive (reading from localStorage, parsing a large dataset, complex computation), you're wasting that work every render. The fix: pass a function. useState(() => computeInitial()) only calls the function once on mount and uses the return value as the initial state. The function form takes a reference — never call the function inline and pass the result.",
        code: `// WASTEFUL — reads localStorage on every render
// (React ignores it after mount, but it still runs every time)
const [token, setToken] = useState(
  localStorage.getItem("token") // called on every render
);

// EFFICIENT — lazy initializer runs only on the first render
// (in development, Strict Mode calls it twice to catch impure code)
const [token, setToken] = useState(
  () => localStorage.getItem("token") // called once
);

// Same pattern for any expensive initial computation
const [data, setData] = useState(() => processLargeDataset(rawInput));

// WRONG — passes the result, not the function
const [data, setData] = useState(processLargeDataset(rawInput));
// processLargeDataset runs on every render

// CORRECT — passes the function reference
const [data, setData] = useState(() => processLargeDataset(rawInput));
// processLargeDataset runs once`,
      },
    ],
  },
  {
    slug: "key-remounting",
    title: "Key-based Remounting",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Changing a component's key is the idiomatic React way to force a full state reset from outside the component — it's a tool you'll reach for regularly in real apps. Use case 1: A multi-user CRM where clicking a different customer should show a completely fresh form with no leftover state from the previous one — set the form's key to the selected customer's ID. Use case 2: A video player component where changing the video source should restart the player from the beginning — a key change forces it to remount with fresh internal state. Use case 3: A quiz app where navigating to the next question should reset the selected answer — key the question component on the question index. Without this pattern, you end up with complex 'reset all state' logic inside child components that's hard to maintain.",
      },
      {
        heading: "What the key Prop Does",
        content: "The key prop tells React how to identify a component across renders. When the key changes, React treats it as a completely different component — it unmounts the old one and mounts a fresh one, fully resetting all internal state.",
        code: `function App() {
  const [userId, setUserId] = useState(1);

  return (
    // When userId changes, Profile is REMOUNTED
    // All state inside Profile resets completely
    <Profile key={userId} userId={userId} />
  );
}`,
      },
      {
        heading: "Resetting State with key",
        content: "Using a changed key to remount is the idiomatic React way to reset a component's state from the outside. It's cleaner than adding reset logic inside the child. Common use case: resetting a form when the user switches to a different record.",
        code: `function App() {
  const [selectedId, setSelectedId] = useState(1);

  return (
    <>
      <button onClick={() => setSelectedId(2)}>User 2</button>

      {/* key change → Form remounts → state resets */}
      <Form key={selectedId} initialData={getUser(selectedId)} />
    </>
  );
}`,
      },
      {
        heading: "key in Lists",
        content: "Keys in lists help React identify which items changed, were added, or removed. Keys must be stable and unique among siblings. Never use the array index as a key when the list can reorder, or items can be inserted or deleted — after the change, each index points at a different item, so React keeps the old item's state (typed text, a ticked checkbox, focus) attached to the wrong row.",
        code: `// BAD — index as key causes bugs on reorder
items.map((item, i) => <Item key={i} {...item} />)

// GOOD — stable unique ID
items.map(item => <Item key={item.id} {...item} />)

// Key identity rules:
// same key → React UPDATES the component
// different key → React REMOUNTS the component`,
      },
    ],
  },
  {
    slug: "render-effect-order",
    title: "Render & Effect Order",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Understanding the exact sequence of renders and effects in nested component trees is what lets you reason about initialization, data flow, and cleanup without guessing. Use case 1: A parent needs to set up a data provider before its children read from it — knowing effect order tells you whether the parent's effect ran before the children attempted to access the data. Use case 2: Debugging why a child component's effect fires before a parent's effect and what that means for any shared state they both touch. Use case 3: Writing integration tests that assert side effects — you need to know when effects have finished running to check the correct output state. This topic is directly tested in the GQ because it requires precise reasoning about React's lifecycle rather than intuition.",
      },
      {
        heading: "The Render Phase",
        content: "During the render phase, React calls your component functions to compute what the UI should look like. This phase must be pure — no side effects, no DOM mutations. React may call component functions multiple times (Strict Mode does this deliberately to surface impure renders), so a side effect in the body — sending an analytics event, pushing to a shared array — would happen twice.",
        code: `function Component() {
  console.log("render phase"); // synchronous, pure

  const [count, setCount] = useState(0);

  // Return describes what the DOM should look like
  return <div>{count}</div>;
}`,
      },
      {
        heading: "Commit Phase and Effect Timing",
        content: "After rendering, React commits changes to the DOM (commit phase). After the DOM is updated, useEffect callbacks run — usually after the browser has painted (when a click or keypress caused the update, React may run them just before painting). The order: child effects run before parent effects on mount. Cleanups run before the next effect fires. When the whole tree unmounts, the order flips: the parent's cleanup runs first, then the child's.",
        code: `function Parent() {
  useEffect(() => {
    console.log("parent effect");
    return () => console.log("parent cleanup");
  }, []);
  return <Child />;
}

function Child() {
  useEffect(() => {
    console.log("child effect");
    return () => console.log("child cleanup");
  }, []);
}

// Mount:   child effect → parent effect
// Unmount: parent cleanup → child cleanup`,
      },
      {
        heading: "Render and Effect Order for GQ",
        content: "The GQ tests tracing the sequence of renders and effects. Know this sequence: (1) component renders, (2) React updates the DOM, (3) previous effect cleanup runs, (4) new effect runs. On the first mount there is no previous cleanup.",
        code: `function Counter() {
  const [n, setN] = useState(0);

  useEffect(() => {
    console.log("effect:", n);
    return () => console.log("cleanup:", n);
  }, [n]);

  return <button onClick={() => setN(n + 1)}>{n}</button>;
}

// Initial mount:  effect: 0
// First click:   cleanup: 0  →  effect: 1
// Second click:  cleanup: 1  →  effect: 2`,
      },
      {
        heading: "useLayoutEffect: Before the Browser Paints",
        content: "useLayoutEffect has the exact same API as useEffect but fires synchronously after React updates the DOM and before the browser has painted the screen. Use it when you need to read a DOM measurement and immediately adjust the UI based on it — with useEffect, the browser would paint the intermediate state first, causing a visible flicker. The rule of thumb: always start with useEffect. Switch to useLayoutEffect only if you observe a flicker because the browser painted before your adjustment ran. useLayoutEffect blocks the browser from painting until it finishes, so heavy work inside it can delay the visual update.",
        code: `// useEffect — may flicker on first paint
function Tooltip({ anchorRef }) {
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({ top: rect.bottom, left: rect.left });
    // browser may paint at top:0 first, then jump — user sees flicker
  }, []);
}

// useLayoutEffect — no flicker
function Tooltip({ anchorRef }) {
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useLayoutEffect(() => {
    const rect = anchorRef.current.getBoundingClientRect();
    setPos({ top: rect.bottom, left: rect.left });
    // DOM is measured and updated before the browser paints — no flicker
  }, []);
}

// Timing comparison:
// useEffect:       render → DOM update → browser paints → effect runs (usually)
// useLayoutEffect: render → DOM update → effect runs → browser paints`,
      },
    ],
  },
  {
    slug: "context-providers",
    title: "Context & Providers",
    sections: [
      {
        heading: "Why should you know this?",
        content: "Context is how you share state across a React app without threading props through every level of the component tree — it's used in almost every non-trivial React application. Use case 1: Sharing the logged-in user object across every page, navbar, sidebar, and button without having to pass a user prop to every single component in the tree. Use case 2: Implementing a dark/light theme toggle — the theme preference lives in a context and every styled component reads from it, so changing it once updates the entire app. Use case 3: Building a shopping cart where any component can read the cart (to show item count in the navbar) or write to it (to add an item from a product page), all sharing a single source of truth. Without context, every piece of shared state becomes a prop-drilling nightmare.",
      },
      {
        heading: "Why Context Exists: The Prop Drilling Problem",
        content: "Imagine you have an app where the user's theme preference is set at the top level, but needs to be used five levels deep in a Button component. Without context, you'd have to pass the theme prop through every component in between — even the ones that don't use it themselves. This is called prop drilling, and it makes code harder to maintain: every middle component must accept and pass on a prop it doesn't use, so adding or renaming a value means editing every layer. Context is like a TV broadcast: the Provider broadcasts a value, and any component in the entire subtree can tune in and receive it, no matter how deep it is. No intermediate components need to pass anything.",
      },
      {
        heading: "createContext and the Default Value",
        content: "createContext(defaultValue) creates a context. The defaultValue is used only when a component reads the context without a matching Provider anywhere above it in the tree. It is NOT the initial value of the Provider — it's purely a fallback for consumers outside any Provider.",
        code: `const ThemeContext = createContext("light"); // default = "light"

// No Provider — consumers get the default
function App() {
  return <Child />;
}

function Child() {
  const theme = useContext(ThemeContext);
  console.log(theme); // "light" — using the default
}`,
      },
      {
        heading: "Provider and useContext",
        content: "Wrap part of the tree in a Provider to supply a value to all consumers below it. Any component in the subtree can read the value with useContext — no prop drilling needed. When the Provider's value prop changes, all consumers re-render — even ones wrapped in React.memo. (In React 19 you can also write <ThemeContext value={theme}> without .Provider.)",
        code: `const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
      <Sidebar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div className={theme}>Toolbar</div>;
}`,
      },
      {
        heading: "Inline Object as Value Re-renders All Consumers",
        content: "When the Provider's value is an object or array literal written inline, a brand-new reference is created on every render. React compares context values by reference, so every consumer sees a 'changed' value and re-renders — even if the actual data inside the object is identical. This is one of the most common performance mistakes with Context. The fix: memoize the value with useMemo so the reference only changes when the actual data changes.",
        code: `// PROBLEM — new object reference on every App render
function App() {
  const [user, setUser] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {/* { user, setUser } is a new object every render */}
      {/* ALL consumers re-render even if user didn't change */}
      <Page />
    </UserContext.Provider>
  );
}

// FIX — memoize so the reference is stable unless user changes
function App() {
  const [user, setUser] = useState(null);

  const value = useMemo(() => ({ user, setUser }), [user]);
  // setUser is stable (useState guarantees this) — only user changes the ref

  return (
    <UserContext.Provider value={value}>
      <Page />
    </UserContext.Provider>
  );
  // Consumers only re-render when user actually changes
}`,
      },
      {
        heading: "Provider Overrides the Context Default",
        content: "The Provider's value completely replaces the default value for all consumers in its subtree. Nested Providers override outer ones — the nearest Provider wins. This is a key GQ point: the Provider's value takes full precedence over the createContext default.",
        code: `const LangContext = createContext("en"); // default: "en"

function App() {
  return (
    <LangContext.Provider value="fr">
      {/* All children here get "fr", not "en" */}
      <Page />
    </LangContext.Provider>
  );
}

// Nearest Provider wins
<LangContext.Provider value="en">
  <LangContext.Provider value="fr">
    <Component /> {/* Gets "fr" */}
  </LangContext.Provider>
</LangContext.Provider>`,
      },
    ],
  },
];
