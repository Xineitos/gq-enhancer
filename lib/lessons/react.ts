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
        content: "Defining a component inside another component creates a new function reference on every render. React sees a new type each render and unmounts/remounts the child every time — losing its state and hurting performance. Always define components at the module level.",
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
        content: "React tracks position in the JSX tree. At the same position, if the type stays the same, state is preserved even when props change. This is why conditionally rendering the same component type at the same position does NOT reset its internal state.",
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
        content: "Each render is a snapshot in time. State values captured in that render don't change during that render, even if setState is called. The next render gets the new values. Reading state inside event handlers always reads the value from the render when the handler was created.",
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
        heading: "Rules of Hooks",
        content: "Only call hooks at the top level — never inside conditions, loops, or nested functions. Only call hooks from React function components or custom hooks. React relies on the order of hook calls being identical on every render to track state correctly.",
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
        content: "React wraps native browser events in SyntheticEvent objects, normalizing behavior across browsers. SyntheticEvents have the same interface as native events (.target, .preventDefault(), .stopPropagation(), etc.). The event is passed automatically to handler functions.",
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
        content: "Call the state setter from useState inside event handlers to trigger re-renders. Multiple state updates in the same event handler are batched — React performs a single re-render after the handler completes (React 18+).",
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
        content: "Pass event handlers as props to child components — the parent controls the logic. The convention is to name handler props starting with on. Pass the reference, not the invocation — accidentally invoking the function during render is a common mistake.",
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
        content: "The dependency array works identically to useEffect's — the callback is recreated when any dependency changes. Any value from the component scope used inside the callback must be in the deps array, or the callback will read a stale value.",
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
        content: "getDerivedStateFromError is a static method called during the render phase — return new state to trigger the fallback render. componentDidCatch is called after the commit phase and is for side effects like logging. Both can be defined on the same boundary.",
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
        content: "Error boundaries only catch errors during rendering and in lifecycle methods of their children. They do NOT catch: errors in event handlers (use try/catch there), async errors (Promises, setTimeout), errors in the boundary component itself, or server-side rendering errors.",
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
        content: "React.lazy() lets you dynamically import a component and load it only when it's first rendered. It takes a function that calls import() and returns a Promise. The imported module must have a default export that is a React component.",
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
        content: "The Suspense fallback shows while the lazy component's Promise is pending. Once the Promise resolves, React swaps the fallback for the actual component. The fallback can be any React element. Suspense must be an ancestor of the lazy component.",
        code: `// Fallback shows until all lazy children are loaded
<Suspense fallback={<Spinner />}>
  <LazyHeader />
  <LazyContent />
</Suspense>

// WRONG — no Suspense boundary
function App() {
  return <LazyPage />; // Error: missing Suspense boundary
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
        content: "Suspense only activates for async loading triggered during the render phase itself — such as a lazy component that hasn't loaded yet, or a data-fetching library that integrates with the Suspense API (like React Query with its suspense option). It does NOT activate for fetch() calls inside useEffect, useState updates, or event handlers. Those are side effects, not render-phase async work. If you do your data fetching inside a useEffect and then set state, Suspense will never show the fallback for that — you need to manage your own loading state with useState for that pattern.",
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
        content: "useEffect runs after every render by default (no dependency array). React first updates the DOM, then runs effects synchronously in tree order. Effects always see a fully committed DOM. Effects do not run during server-side rendering.",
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
        content: "Return a function from the effect to clean up side effects. React calls the cleanup before running the effect again on the next render, and before unmounting. Use cleanup to cancel subscriptions, clear timers, or remove event listeners.",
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
        heading: "Why Your Effect Runs Twice in Development",
        content: "If you're in development mode with React Strict Mode enabled (which Next.js uses by default), React intentionally runs every effect twice on mount. It mounts, runs the effect, runs the cleanup, then mounts again and runs the effect a second time. This is NOT a bug — React does this deliberately to help you catch effects that don't clean up properly. In production, effects only run once. If your app works correctly with the double-invoke, it will work correctly in production too. The fix for unexpected behavior in this case is to write a proper cleanup function, not to remove Strict Mode.",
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
        content: "The functional updater pattern is what makes state updates reliable when multiple updates happen in rapid succession or inside async code. Use case 1: A like button that the user can click rapidly — using setLikes(prev => prev + 1) ensures every click counts, even if React batches multiple clicks together. Use case 2: Updating state inside a setTimeout or async function where the closure has captured a stale state value — the updater function always receives the actual current value at the time it runs. Use case 3: Building a shopping cart where multiple items can be added quickly — each addItem call needs to work from the actual current cart contents, not a snapshot from when the click handler was first created. This pattern is tested directly in the GQ because it's a real source of subtle bugs.",
      },
      {
        heading: "The Stale State Problem",
        content: "State values captured in event handlers reflect the render when the handler was created. If you call setState multiple times using the same state variable, each call reads the original render's value — not the already-updated value. This leads to incorrect results.",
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
        content: "Keys in lists help React identify which items changed, were added, or removed. Keys must be stable and unique among siblings. Never use the array index as a key when the list can reorder — React can't distinguish items correctly, causing state bugs.",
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
        content: "During the render phase, React calls your component functions to compute what the UI should look like. This phase is pure — no side effects, no DOM mutations. React may call component functions multiple times (Strict Mode does this deliberately to surface impure renders).",
        code: `function Component() {
  console.log("render phase"); // synchronous, pure

  const [count, setCount] = useState(0);

  // Return describes what the DOM should look like
  return <div>{count}</div>;
}`,
      },
      {
        heading: "Commit Phase and Effect Timing",
        content: "After rendering, React commits changes to the DOM (commit phase). After the DOM is updated, useEffect callbacks run. Effects always run after the DOM is painted. The order: child effects run before parent effects on mount. Cleanups run before the next effect fires.",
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
// Unmount: child cleanup → parent cleanup`,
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
        content: "Imagine you have an app where the user's theme preference is set at the top level, but needs to be used five levels deep in a Button component. Without context, you'd have to pass the theme prop through every component in between — even the ones that don't use it themselves. This is called prop drilling, and it makes code harder to maintain. Context is like a TV broadcast: the Provider broadcasts a value, and any component in the entire subtree can tune in and receive it, no matter how deep it is. No intermediate components need to pass anything.",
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
        content: "Wrap part of the tree in a Provider to supply a value to all consumers below it. Any component in the subtree can read the value with useContext — no prop drilling needed. When the Provider's value prop changes, all consumers re-render.",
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
