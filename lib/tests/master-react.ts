import type { MasterTestSet } from "./types";

export const reactMasterTest: MasterTestSet = {
  subject: "react",
  variants: [
    // ── Variant 1 ──────────────────────────────────────────────────────────
    [
      // component-identity (3)
      {
        question: "What happens to the counter state when `type` changes from 'A' to 'B'?",
        code: `function App() {
  const [type, setType] = useState('A');
  return type === 'A'
    ? <Counter label="A" />
    : <Counter label="B" />;
}`,
        options: [
          "State is preserved because it's the same component type",
          "State is reset because the JSX position changed",
          "State is reset because the label prop changed",
          "State is preserved because Counter is defined outside App",
        ],
        correct: 0,
        explanation: "Same component type at the same tree position → React preserves state. The label prop changing does not trigger a remount. Only changing the key or switching to a different component type causes a remount.",
        reviewSlug: "component-identity",
      },
      {
        question: "What is logged each time the button is clicked?",
        code: `function Wrapper({ flag }) {
  if (flag) return <div><Input /></div>;
  return <span><Input /></span>;
}`,
        options: [
          "Input mounts once, never unmounts",
          "Input remounts on every flag change",
          "Input remounts only on the first flag change",
          "Input never mounts",
        ],
        correct: 1,
        explanation: "The wrapping element changes between <div> and <span>, which changes the structure of the React tree. Because Input is in a different host element position each time, React unmounts and remounts it on every flag change.",
        reviewSlug: "component-identity",
      },
      {
        question: "Which technique guarantees a component remounts when its data source changes?",
        options: [
          "Passing a new object as a prop",
          "Changing the `key` prop",
          "Calling forceUpdate()",
          "Using useRef to track the previous value",
        ],
        correct: 1,
        explanation: "Changing the `key` prop tells React this is a completely different component instance, triggering a full unmount + remount and resetting all state. It's the idiomatic way to force a fresh mount.",
        reviewSlug: "component-identity",
      },

      // rendering-tracing (2)
      {
        question: "How many times does `Child` render after clicking the button once?",
        code: `const Child = React.memo(() => <div>child</div>);
function Parent() {
  const [n, setN] = useState(0);
  const data = { value: n };
  return <Child data={data} onClick={() => setN(n + 1)} />;
}`,
        options: ["0 — memo prevents all re-renders", "1 — only on mount", "Every click triggers a re-render", "Only when n is even"],
        correct: 2,
        explanation: "React.memo does a shallow comparison. `data` is a new object literal every render, and the arrow function is a new reference every render, so memo's comparison always fails and Child re-renders on every parent render.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What triggers a re-render in React?",
        options: [
          "Only when props change",
          "Only when state changes",
          "When state or context changes, or when the parent re-renders",
          "Only when both state and props change simultaneously",
        ],
        correct: 2,
        explanation: "A component re-renders when its own state changes, when a context it subscribes to changes, or when its parent re-renders (unless memoized). Props changing by itself doesn't directly cause a re-render — it's the parent re-rendering that passes new props.",
        reviewSlug: "rendering-tracing",
      },

      // custom-hooks (2)
      {
        question: "What is wrong with this custom hook?",
        code: `function useData(id) {
  if (id) {
    const [data, setData] = useState(null);
    useEffect(() => { fetch('/api/' + id).then(r => r.json()).then(setData); }, [id]);
    return data;
  }
  return null;
}`,
        options: [
          "useEffect is missing a cleanup function",
          "Hooks cannot be called inside conditionals",
          "useState must be initialized with undefined, not null",
          "fetch inside useEffect is not allowed",
        ],
        correct: 1,
        explanation: "Rules of Hooks: hooks must be called unconditionally at the top level of a function component or custom hook. Wrapping useState and useEffect inside an if-block violates this rule and will cause React to throw an error.",
        reviewSlug: "custom-hooks",
      },
      {
        question: "What does this custom hook return on the first render?",
        code: `function usePrevious(value) {
  const ref = useRef();
  useEffect(() => { ref.current = value; });
  return ref.current;
}`,
        options: ["The current value", "undefined", "null", "The value from two renders ago"],
        correct: 1,
        explanation: "On the first render, ref.current has never been assigned (useEffect runs after render), so it returns undefined. On subsequent renders, it returns the value from the previous render because the effect updates the ref after each render.",
        reviewSlug: "custom-hooks",
      },

      // event-handling (2)
      {
        question: "What is logged when the inner div is clicked?",
        code: `function App() {
  return (
    <div onClick={() => console.log('outer')}>
      <div onClick={e => { e.stopPropagation(); console.log('inner'); }}>
        click
      </div>
    </div>
  );
}`,
        options: ["outer", "inner → outer", "inner", "outer → inner"],
        correct: 2,
        explanation: "e.stopPropagation() prevents the click event from bubbling up to the outer div. Only 'inner' is logged.",
        reviewSlug: "event-handling",
      },
      {
        question: "Why does this input not update when typed into?",
        code: `function App() {
  const [val, setVal] = useState('hello');
  return <input value={val} />;
}`,
        options: [
          "useState doesn't work with string values",
          "It's a controlled input with no onChange — React blocks updates",
          "value prop is read-only in React",
          "The initial value locks the input permanently",
        ],
        correct: 1,
        explanation: "When you set `value` on an input without an `onChange` handler, React controls the input but never updates the state, so the input is locked. You either need an onChange to update state, or use defaultValue for uncontrolled behavior.",
        reviewSlug: "event-handling",
      },

      // use-callback (2)
      {
        question: "Does wrapping `handleClick` in useCallback prevent Child from re-rendering?",
        code: `const Child = React.memo(({ onClick }) => <button onClick={onClick}>click</button>);
function Parent() {
  const [n, setN] = useState(0);
  const handleClick = useCallback(() => setN(n => n + 1), []);
  return <><Child onClick={handleClick} /><span>{n}</span></>;
}`,
        options: [
          "No — React.memo never works with functions",
          "Yes — useCallback returns the same reference, so memo's comparison passes",
          "No — useCallback still creates a new function every render",
          "Yes — but only on the first render",
        ],
        correct: 1,
        explanation: "useCallback with an empty dependency array returns the same function reference across all renders. React.memo does a shallow comparison — same reference means memo's check passes and Child skips the re-render.",
        reviewSlug: "use-callback",
      },
      {
        question: "What is the problem with this useCallback?",
        code: `const [count, setCount] = useState(0);
const log = useCallback(() => {
  console.log(count);
}, []);`,
        options: [
          "useCallback cannot be used for logging",
          "The function will always log the initial value of count (stale closure)",
          "It needs to return a value",
          "useCallback only works with async functions",
        ],
        correct: 1,
        explanation: "The dependency array is empty, so the callback is only created once and closes over the initial value of count (0). It will always log 0 regardless of how many times count updates — this is a stale closure bug.",
        reviewSlug: "use-callback",
      },

      // error-boundaries (2)
      {
        question: "Which of these errors will an Error Boundary catch?",
        options: [
          "An error thrown inside a useEffect callback",
          "An error thrown during rendering in a child component",
          "An error thrown inside an async event handler",
          "A rejected Promise inside a component body",
        ],
        correct: 1,
        explanation: "Error Boundaries only catch errors during rendering, in lifecycle methods, and in constructors of child components. They do NOT catch errors in event handlers, async code (useEffect, setTimeout, fetch), or errors in the boundary itself.",
        reviewSlug: "error-boundaries",
      },
      {
        question: "What must an Error Boundary component implement to catch errors?",
        options: [
          "useErrorBoundary hook",
          "static getDerivedStateFromError or componentDidCatch",
          "try/catch in its render method",
          "An onError prop",
        ],
        correct: 1,
        explanation: "Error Boundaries are class components that implement either static getDerivedStateFromError (to render fallback UI) or componentDidCatch (to log errors), or both. There is no functional component equivalent built into React.",
        reviewSlug: "error-boundaries",
      },

      // suspense (3)
      {
        question: "When does a Suspense fallback appear?",
        options: [
          "When a child component throws any error",
          "When a child component throws a Promise (suspends)",
          "When a child component takes more than 100ms to render",
          "When useEffect is loading data",
        ],
        correct: 1,
        explanation: "Suspense shows its fallback when a child component throws a Promise (suspends). This is the React contract for data fetching libraries that use Suspense. Regular errors go to Error Boundaries, not Suspense.",
        reviewSlug: "suspense",
      },
      {
        question: "What renders while the lazy-loaded component loads?",
        code: `const Heavy = React.lazy(() => import('./Heavy'));
function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Heavy />
    </Suspense>
  );
}`,
        options: ["Nothing — the page is blank", "<p>Loading...</p>", "Heavy renders immediately", "An error is thrown"],
        correct: 1,
        explanation: "React.lazy + Suspense: while the import('./Heavy') Promise is pending, React shows the fallback (<p>Loading...</p>). Once the bundle loads, Heavy renders in place of the fallback.",
        reviewSlug: "suspense",
      },
      {
        question: "What happens if no Suspense boundary wraps a suspending component?",
        options: [
          "React renders null in place of the component",
          "The component waits silently until data loads",
          "React throws an error to the nearest Error Boundary",
          "The whole app unmounts",
        ],
        correct: 2,
        explanation: "If a component suspends and there's no Suspense boundary above it, the thrown Promise propagates up and is treated as an unhandled error, caught by the nearest Error Boundary (or crashes the app if none exists).",
        reviewSlug: "suspense",
      },

      // use-effect (3)
      {
        question: "What is logged on first render?",
        code: `function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    console.log('effect', n);
  }, [n]);
  console.log('render', n);
  return <button onClick={() => setN(1)}>go</button>;
}`,
        options: ["effect 0 → render 0", "render 0 → effect 0", "effect 0 only", "render 0 only"],
        correct: 1,
        explanation: "Render happens first (synchronously), then effects run after the browser has painted. So on first render: 'render 0' logs during render, then 'effect 0' logs after mount.",
        reviewSlug: "use-effect",
      },
      {
        question: "What does the cleanup function returned from useEffect do?",
        code: `useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(id);
}, []);`,
        options: [
          "It runs before every render",
          "It runs when the component unmounts or before the effect re-runs",
          "It runs immediately after the effect",
          "It only runs when the dependency array changes",
        ],
        correct: 1,
        explanation: "The cleanup function runs when the component unmounts, and also before the effect re-runs (if dependencies changed). With an empty array, it only runs on unmount. Here it clears the interval to prevent a memory leak.",
        reviewSlug: "use-effect",
      },
      {
        question: "What is the bug in this effect?",
        code: `useEffect(async () => {
  const data = await fetch('/api/data').then(r => r.json());
  setData(data);
}, []);`,
        options: [
          "async functions cannot be used in React",
          "useEffect's callback must not return a Promise — but async functions return Promises",
          "fetch is not available in effects",
          "setData cannot be called inside an effect",
        ],
        correct: 1,
        explanation: "useEffect expects the callback to return either nothing or a cleanup function. An async function always returns a Promise, which React will silently ignore but it means your cleanup won't work. The fix: define an async function inside the effect and call it.",
        reviewSlug: "use-effect",
      },

      // functional-state (2)
      {
        question: "What is the final value of count after clicking once?",
        code: `const [count, setCount] = useState(0);
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`,
        options: ["3", "1", "0", "undefined"],
        correct: 1,
        explanation: "All three setCount calls use the same stale value of count (0) from the current render closure. They all compute 0 + 1 = 1. React batches them into a single update. Final count: 1. To get 3, use the functional form: setCount(c => c + 1).",
        reviewSlug: "functional-state",
      },
      {
        question: "What does this correctly produce after one click?",
        code: `const [count, setCount] = useState(0);
function handleClick() {
  setCount(c => c + 1);
  setCount(c => c + 1);
  setCount(c => c + 1);
}`,
        options: ["1", "3", "0", "2"],
        correct: 1,
        explanation: "The functional updater form (c => c + 1) always receives the latest queued state value, not the stale closure value. React applies each updater in order: 0→1→2→3. Final count: 3.",
        reviewSlug: "functional-state",
      },

      // key-remounting (2)
      {
        question: "What happens to the form's input state when `userId` changes?",
        code: `function App({ userId }) {
  return <UserForm key={userId} />;
}`,
        options: [
          "The input state is preserved because UserForm is the same component",
          "The input state is reset because the key changed",
          "Only controlled inputs are reset",
          "The key prop has no effect on state",
        ],
        correct: 1,
        explanation: "When the key prop changes, React treats it as a completely different component instance — it unmounts the old one (destroying all state) and mounts a fresh one. This is a common pattern for resetting a form when switching between entities.",
        reviewSlug: "key-remounting",
      },
      {
        question: "What is wrong with using array index as the key in this list?",
        code: `items.map((item, i) => <Row key={i} data={item} />)`,
        options: [
          "Index keys are not valid in React",
          "When items are reordered or removed, React may match wrong DOM nodes to wrong state",
          "Index keys cause extra re-renders",
          "It only works for arrays of strings",
        ],
        correct: 1,
        explanation: "Using array index as key means that if items are reordered, added, or removed, React associates the wrong component instances with the wrong items. This can cause stale state, animation glitches, and input values appearing in the wrong rows.",
        reviewSlug: "key-remounting",
      },

      // render-effect-order (2)
      {
        question: "In what order do these lifecycle events occur on first mount?",
        options: [
          "useLayoutEffect → render → useEffect",
          "render → useEffect → useLayoutEffect",
          "render → useLayoutEffect → useEffect",
          "useEffect → render → useLayoutEffect",
        ],
        correct: 2,
        explanation: "Order: render (synchronous) → useLayoutEffect (synchronous, after DOM mutations, before paint) → browser paint → useEffect (asynchronous, after paint). useLayoutEffect fires before the browser has painted, useEffect fires after.",
        reviewSlug: "render-effect-order",
      },
      {
        question: "What is logged when this component mounts?",
        code: `function App() {
  useEffect(() => { console.log('A'); }, []);
  useLayoutEffect(() => { console.log('B'); }, []);
  console.log('C');
  return null;
}`,
        options: ["C → A → B", "C → B → A", "B → C → A", "A → B → C"],
        correct: 1,
        explanation: "Render logs 'C' synchronously. After commit, useLayoutEffect fires first ('B'), then after the browser paints, useEffect fires ('A'). Order: C → B → A.",
        reviewSlug: "render-effect-order",
      },

      // context-providers (3)
      {
        question: "What happens when a Context value changes?",
        options: [
          "Only the Provider component re-renders",
          "All components that consume the context re-render",
          "Only the nearest consumer re-renders",
          "Nothing — context values are immutable",
        ],
        correct: 1,
        explanation: "When the value prop on a Context Provider changes (by reference), all components that consume that context via useContext re-render, even if the specific slice of the value they use hasn't changed. This is why it's important to memoize context values.",
        reviewSlug: "context-providers",
      },
      {
        question: "What does useContext return when used outside a matching Provider?",
        code: `const ThemeContext = createContext('light');
function App() {
  return <Child />;  // No ThemeContext.Provider wrapping
}
function Child() {
  const theme = useContext(ThemeContext);
  return <div>{theme}</div>;
}`,
        options: ["null", "undefined", "The default value passed to createContext ('light')", "An error is thrown"],
        correct: 2,
        explanation: "When there's no Provider above a consumer in the tree, useContext returns the default value provided to createContext(). Here it returns 'light'.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the most common performance fix when a context causes too many re-renders?",
        options: [
          "Use Redux instead of context",
          "Split the context into smaller contexts and memoize the value",
          "Move the Provider to the bottom of the tree",
          "Use useRef instead of useState for the context value",
        ],
        correct: 1,
        explanation: "Splitting one large context into smaller ones means components only re-render when their specific slice changes. Memoizing the value object (useMemo) prevents new object references on every parent render from triggering consumers unnecessarily.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the final value of `count` after one click?",
        code: `const [count, setCount] = useState(0);
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
}`,
        options: ["2", "1", "0", "undefined"],
        correct: 1,
        explanation: "Both setCount calls read the same stale `count` (0). Both enqueue 0+1=1. React batches them into one render with state=1. Use the functional form `setCount(c => c + 1)` twice to get 2.",
        reviewSlug: "functional-state",
      },
      {
        question: "When is it correct to use index as a key in a list?",
        options: [
          "Always — it's the simplest approach",
          "Only when the list is static and items are never reordered, added, or removed",
          "When items don't have unique IDs",
          "When items are inside a form",
        ],
        correct: 1,
        explanation: "Index keys bind a component instance to a position. For static lists this is harmless. For dynamic lists, reordering mismatches component state to the wrong item — causing subtle bugs with inputs, animations, or focused elements.",
        reviewSlug: "key-remounting",
      },
    ],

    // ── Variant 2 ──────────────────────────────────────────────────────────
    [
      // component-identity (3)
      {
        question: "What happens to the input's typed text when `showName` toggles?",
        code: `function App() {
  const [showName, setShowName] = useState(true);
  return (
    <div>
      {showName && <input placeholder="name" />}
      {!showName && <input placeholder="email" />}
    </div>
  );
}`,
        options: [
          "Text is preserved because both are <input> elements",
          "Text is lost — toggling unmounts one input and mounts the other",
          "Text is preserved because they share the same DOM position",
          "An error is thrown because two inputs cannot share a slot",
        ],
        correct: 1,
        explanation: "The two inputs don't coexist — only one renders at a time. When showName flips, the first input unmounts (losing its uncontrolled state) and the second mounts fresh. If they were both rendered simultaneously at the same position, state could be preserved, but conditional rendering like this causes remounts.",
        reviewSlug: "component-identity",
      },
      {
        question: "React uses which strategy to decide whether to update or remount a component?",
        options: [
          "Deep equality comparison of props",
          "Component type and position in the tree (and key if present)",
          "The component's display name",
          "Whether the component has local state",
        ],
        correct: 1,
        explanation: "React reconciles by comparing component type at the same tree position. Same type → update (preserving state). Different type → unmount old, mount new. The `key` prop can override this — a changed key forces a remount even for the same type.",
        reviewSlug: "component-identity",
      },
      {
        question: "What is the effect of defining a component inside another component's render?",
        code: `function Parent() {
  function Child() { return <p>hello</p>; }
  return <Child />;
}`,
        options: [
          "Child re-renders only when Parent's props change",
          "Child is redefined every render, so React sees a new component type each time and remounts it",
          "This is equivalent to defining Child outside Parent",
          "Child is memoized automatically because it has no props",
        ],
        correct: 1,
        explanation: "Defining a component inside another component's render body creates a brand-new function reference on every render. React sees a different type each time and unmounts/remounts the child — destroying its state. Always define components at the module level.",
        reviewSlug: "component-identity",
      },

      // rendering-tracing (2)
      {
        question: "Will Child re-render when Parent re-renders?",
        code: `const Child = React.memo(({ count }) => {
  console.log('child render');
  return <div>{count}</div>;
});
function Parent() {
  const [flag, setFlag] = useState(false);
  return <Child count={5} />;
}`,
        options: [
          "Yes — React.memo only skips renders for class components",
          "No — count never changes so memo's shallow comparison always passes",
          "Yes — flag changing always re-renders all children",
          "Yes — the first render always bypasses memo",
        ],
        correct: 1,
        explanation: "React.memo does a shallow comparison of props. count is always 5 — same primitive value each render — so the comparison passes and Child skips every re-render after mount. 'child render' is logged only once.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What can cause a component to render too many times?",
        options: [
          "Using useState with a boolean",
          "Creating a new object or function reference in render and passing it as a prop to a memoized child",
          "Using more than 3 props",
          "Calling useEffect with no dependency array",
        ],
        correct: 1,
        explanation: "Every render creates a new object/function reference. If that value is passed as a prop to a React.memo child, the shallow comparison fails every time — defeating memoization. Fix: useMemo for objects, useCallback for functions.",
        reviewSlug: "rendering-tracing",
      },

      // custom-hooks (2)
      {
        question: "What rule determines whether a function is a 'custom hook'?",
        options: [
          "It must accept a dependency array as its last argument",
          "Its name must start with 'use' and it must call at least one React hook inside",
          "It must be exported from a separate file",
          "It must return an array like useState does",
        ],
        correct: 1,
        explanation: "By convention, any function whose name starts with 'use' and calls React hooks inside is a custom hook. The 'use' prefix signals to React's linter that the Rules of Hooks apply to it. There's no requirement on return shape or file location.",
        reviewSlug: "custom-hooks",
      },
      {
        question: "Two components both call `useWindowWidth()`. How many event listeners are attached?",
        code: `function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return width;
}`,
        options: ["1 — hooks share state across components", "2 — each component instance gets its own hook state and effect", "0 — effects are deduped", "It depends on render order"],
        correct: 1,
        explanation: "Custom hooks are not shared singletons. Each component that calls useWindowWidth() gets its own independent state and its own useEffect — meaning 2 separate event listeners are attached. Sharing state across components requires lifting it up or using context/external stores.",
        reviewSlug: "custom-hooks",
      },

      // event-handling (2)
      {
        question: "What happens when this form is submitted?",
        code: `function Form() {
  return (
    <form onSubmit={e => { e.preventDefault(); console.log('submitted'); }}>
      <button type="submit">Send</button>
    </form>
  );
}`,
        options: [
          "The page reloads and 'submitted' is never logged",
          "The page does not reload; 'submitted' is logged",
          "An error is thrown because onSubmit is not a valid prop",
          "Nothing happens — submit events are not supported in React",
        ],
        correct: 1,
        explanation: "e.preventDefault() cancels the browser's default form submission (page reload). The custom handler then logs 'submitted'. This is the standard React pattern for handling form submissions.",
        reviewSlug: "event-handling",
      },
      {
        question: "What is the difference between React's synthetic events and native DOM events?",
        options: [
          "Synthetic events have fewer properties",
          "Synthetic events are pooled and normalized across browsers; they wrap native events",
          "Synthetic events only work in class components",
          "There is no difference — React passes the native event directly",
        ],
        correct: 1,
        explanation: "React wraps native DOM events in SyntheticEvent objects, which normalize browser inconsistencies and provide a consistent API. In older React versions they were pooled (reused); in React 17+ the event pool was removed but they remain wrapper objects.",
        reviewSlug: "event-handling",
      },

      // use-callback (2)
      {
        question: "When should you use useCallback?",
        options: [
          "For every function defined inside a component",
          "When a function is passed as a prop to a memoized child or used as a useEffect dependency",
          "When a function performs an async operation",
          "Only in class components",
        ],
        correct: 1,
        explanation: "useCallback is worth using when a function's reference stability matters: passed to React.memo children (to avoid defeating memoization) or included in a useEffect/useMemo dependency array (to avoid infinite re-runs). Wrapping every function unconditionally adds overhead without benefit.",
        reviewSlug: "use-callback",
      },
      {
        question: "What does useCallback actually return?",
        options: [
          "The result of calling the function",
          "A memoized version of the function that only changes when dependencies change",
          "A Promise that resolves to the function result",
          "A ref containing the function",
        ],
        correct: 1,
        explanation: "useCallback(fn, deps) returns the same function reference as long as deps haven't changed. It does NOT call fn — it memoizes the function itself. It's essentially useMemo(() => fn, deps) but specialized for functions.",
        reviewSlug: "use-callback",
      },

      // error-boundaries (2)
      {
        question: "What renders when a child throws during render and there's an Error Boundary above it?",
        options: [
          "The child is silently skipped",
          "The fallback UI defined in the Error Boundary's render method",
          "React renders null for the entire app",
          "The error is logged but the original UI is preserved",
        ],
        correct: 1,
        explanation: "When a child throws during render and an Error Boundary catches it, the boundary replaces its entire subtree with the fallback UI defined via getDerivedStateFromError. The normal child tree is replaced, not patched.",
        reviewSlug: "error-boundaries",
      },
      {
        question: "Can an Error Boundary catch its own errors?",
        options: [
          "Yes — it catches all errors in its subtree including itself",
          "No — an Error Boundary cannot catch errors thrown by itself",
          "Yes — but only if componentDidCatch is defined",
          "Only in production mode",
        ],
        correct: 1,
        explanation: "An Error Boundary only catches errors in its children, not in itself. If the boundary itself throws, the error propagates to the nearest Error Boundary above it in the tree.",
        reviewSlug: "error-boundaries",
      },

      // suspense (2)
      {
        question: "What is React.lazy used for?",
        options: [
          "Deferring state updates until the next idle period",
          "Code-splitting: loading a component's bundle only when it's first rendered",
          "Lazily initializing useState with an expensive function",
          "Skipping re-renders when props haven't changed",
        ],
        correct: 1,
        explanation: "React.lazy(() => import('./Component')) enables code-splitting. The component's JavaScript bundle is loaded on-demand the first time it needs to render. It must be wrapped in Suspense to show a fallback while loading.",
        reviewSlug: "suspense",
      },
      {
        question: "Can you nest multiple Suspense boundaries?",
        options: [
          "No — only one Suspense boundary is allowed per tree",
          "Yes — each boundary catches suspense from its own subtree",
          "Yes — but only if they have different fallback values",
          "No — nested Suspense causes an infinite loop",
        ],
        correct: 1,
        explanation: "Suspense boundaries can be nested freely. When a component suspends, React walks up the tree to find the nearest Suspense ancestor and shows that boundary's fallback. Inner boundaries give more granular loading states.",
        reviewSlug: "suspense",
      },

      // use-effect (3)
      {
        question: "When does useEffect with no dependency array run?",
        options: [
          "Only on mount",
          "After every render",
          "Only when props change",
          "Only on unmount",
        ],
        correct: 1,
        explanation: "useEffect with no dependency array (not even []) runs after every render — both on mount and on every subsequent update. To run only on mount, pass an empty array [].",
        reviewSlug: "use-effect",
      },
      {
        question: "What is logged when count changes from 0 to 1?",
        code: `useEffect(() => {
  console.log('run', count);
  return () => console.log('cleanup', count);
}, [count]);`,
        options: [
          "run 1",
          "cleanup 0 → run 1",
          "run 0 → cleanup 0 → run 1",
          "cleanup 1 → run 1",
        ],
        correct: 1,
        explanation: "When count changes: React first runs the cleanup from the previous effect (which closed over count = 0, logging 'cleanup 0'), then runs the new effect (logging 'run 1'). On mount there's no prior cleanup.",
        reviewSlug: "use-effect",
      },
      {
        question: "What is the purpose of the dependency array in useEffect?",
        options: [
          "To list all state variables in the component",
          "To tell React which values the effect depends on, so it only re-runs when those change",
          "To prevent the effect from running in development",
          "To specify which props trigger a remount",
        ],
        correct: 1,
        explanation: "The dependency array tells React when to re-run the effect. If a dependency changes between renders, React runs cleanup for the previous effect and runs the effect again. An empty array means 'run once on mount'; omitting it means 'run after every render'.",
        reviewSlug: "use-effect",
      },

      // functional-state (2)
      {
        question: "What does React do when you call setState with the same value as current state?",
        code: `const [n, setN] = useState(5);
setN(5); // called with same value`,
        options: [
          "React always re-renders regardless",
          "React bails out and skips the re-render (uses Object.is comparison)",
          "React throws a warning but still re-renders",
          "React re-renders once then bails out on the second identical call",
        ],
        correct: 1,
        explanation: "React uses Object.is to compare the new state with the current state. If they're identical, React bails out without re-rendering — this is the state bailout optimization. For objects, this means same reference = bail out, new object = re-render.",
        reviewSlug: "functional-state",
      },
      {
        question: "How do you correctly update a state object without losing other properties?",
        code: `const [user, setUser] = useState({ name: 'Alice', age: 30 });
// Update only age`,
        options: [
          "setUser({ age: 31 })",
          "setUser(prev => ({ ...prev, age: 31 }))",
          "user.age = 31; setUser(user)",
          "setUser(Object.assign(user, { age: 31 }))",
        ],
        correct: 1,
        explanation: "State must be treated as immutable. setUser({ age: 31 }) drops the name property. Mutating user directly won't trigger a re-render. The correct approach is the functional spread: setUser(prev => ({ ...prev, age: 31 })), creating a new object with all prior properties plus the update.",
        reviewSlug: "functional-state",
      },

      // key-remounting (2)
      {
        question: "What is logged when items are reordered using index keys?",
        code: `// Before: ['A', 'B', 'C'] → After: ['C', 'A', 'B']
// Each item: <Input key={index} defaultValue={item} />`,
        options: [
          "React correctly moves the DOM nodes to match the new order",
          "React keeps the same DOM nodes but updates their defaultValue props — uncontrolled input state stays at original positions",
          "React unmounts all three and remounts them",
          "An error is thrown because the keys changed",
        ],
        correct: 1,
        explanation: "Index keys cause React to match by position, not by item identity. After reorder: key=0 stays at position 0, key=1 stays at position 1, etc. React updates the defaultValue prop but doesn't remount, so an uncontrolled input's typed text stays at its original position — the classic index-key bug.",
        reviewSlug: "key-remounting",
      },
      {
        question: "When is it safe to use array index as a key?",
        options: [
          "Always — index keys are always fine",
          "When the list is static and will never be reordered, filtered, or have items added/removed",
          "Only for lists with more than 10 items",
          "When items are objects with an id property",
        ],
        correct: 1,
        explanation: "Index keys are safe only when the list is completely static — it won't be reordered, filtered, or have items inserted or removed. If the list can change in any of these ways, use a stable unique identifier from the data instead.",
        reviewSlug: "key-remounting",
      },

      // render-effect-order (2)
      {
        question: "What is logged when this component first mounts?",
        code: `function App() {
  const [v, setV] = useState(0);
  useEffect(() => { console.log('effect'); });
  useLayoutEffect(() => { console.log('layout'); });
  return <div />;
}`,
        options: ["effect → layout", "layout → effect", "effect only", "layout only"],
        correct: 1,
        explanation: "useLayoutEffect fires synchronously after DOM mutations but before paint. useEffect fires asynchronously after paint. So the order is: render → useLayoutEffect ('layout') → browser paint → useEffect ('effect').",
        reviewSlug: "render-effect-order",
      },
      {
        question: "If a parent and child both have useEffect, in what order do they run on mount?",
        options: [
          "Parent effect → Child effect",
          "Child effect → Parent effect",
          "They run simultaneously",
          "Order is undefined",
        ],
        correct: 1,
        explanation: "Effects run bottom-up: children's effects run before parents' effects. This matches the commit phase order — React commits child DOM changes before parent changes, then fires effects in the same child-first order.",
        reviewSlug: "render-effect-order",
      },

      // context-providers (3)
      {
        question: "Why does this context cause all consumers to re-render on every Parent render?",
        code: `function Parent() {
  const [user, setUser] = useState({ name: 'Alice' });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      <App />
    </UserContext.Provider>
  );
}`,
        options: [
          "Context providers always re-render consumers",
          "A new object is created for value on every render, triggering all consumers",
          "useContext always causes re-renders",
          "setUser changes on every render",
        ],
        correct: 1,
        explanation: "The value prop is `{ user, setUser }` — a new object literal created on every Parent render. React compares context values by reference (Object.is), so a new object = changed value = all consumers re-render, even if user data didn't change. Fix: useMemo for the value object.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the correct way to consume a context value in a function component?",
        options: [
          "this.context",
          "useContext(MyContext)",
          "MyContext.consume()",
          "<MyContext.Consumer>{value => ...}</MyContext.Consumer> only",
        ],
        correct: 1,
        explanation: "useContext(MyContext) is the idiomatic way in function components. It returns the current context value and subscribes the component to context changes. The render prop pattern (<Consumer>) still works but is verbose and mostly replaced by the hook.",
        reviewSlug: "context-providers",
      },
      {
        question: "If a Provider's value changes, do components that don't use that context also re-render?",
        options: [
          "Yes — context changes re-render the entire tree",
          "No — only components that call useContext for that specific context re-render",
          "Yes — but only direct children of the Provider",
          "No — context changes never cause re-renders",
        ],
        correct: 1,
        explanation: "Context changes only trigger re-renders in components that subscribe to that context via useContext. Components that don't consume the context are unaffected (they may still re-render if their parent re-renders, but that's unrelated to the context change).",
        reviewSlug: "context-providers",
      },
      {
        question: "What is logged on mount?",
        code: `function App() {
  console.log('render');
  useLayoutEffect(() => console.log('layout'), []);
  useEffect(() => console.log('effect'), []);
  return <div />;
}`,
        options: [
          "effect → layout → render",
          "render → layout → effect",
          "layout → render → effect",
          "render → effect → layout",
        ],
        correct: 1,
        explanation: "console.log runs during the render phase. After the DOM commit, useLayoutEffect fires synchronously. After the browser paints, useEffect fires asynchronously. Order: render → layout → effect.",
        reviewSlug: "render-effect-order",
      },
      {
        question: "What happens when you call `setCount` with the same value as current state?",
        code: `const [count, setCount] = useState(5);
setCount(5);`,
        options: [
          "React always re-renders",
          "React bails out and skips re-rendering after at most one render",
          "React throws an error about idempotent updates",
          "React schedules a re-render for the next tick",
        ],
        correct: 1,
        explanation: "React uses Object.is to compare the new value to current state. If equal, React may render once to confirm but bails out before re-rendering children or firing effects.",
        reviewSlug: "functional-state",
      },
      {
        question: "How do you correctly cancel an in-flight fetch when the component unmounts?",
        code: `useEffect(() => {
  // fill in
}, [url]);`,
        options: [
          "Set a flag after fetch: if (mounted) setData(d)",
          "Create an AbortController, pass signal to fetch, return () => controller.abort()",
          "Wrap fetch in try/catch",
          "Call fetch inside setTimeout to defer it",
        ],
        correct: 1,
        explanation: "AbortController is the correct approach. Pass `signal` to the fetch options, then abort in the cleanup. This actually cancels the network request and prevents setState calls after unmount.",
        reviewSlug: "use-effect",
      },
    ],

    // ── Variant 3 ──────────────────────────────────────────────────────────
    [
      // component-identity (2)
      {
        question: "What is the output after clicking 'swap'?",
        code: `function A() { const [n] = useState(1); return <b>A:{n}</b>; }
function B() { const [n] = useState(2); return <b>B:{n}</b>; }
function App() {
  const [swap, setSwap] = useState(false);
  return swap ? <B /> : <A />;
}`,
        options: [
          "B:1 — state is preserved when swapping",
          "B:2 — state is reset because component type changed",
          "A:1 — the component doesn't change",
          "B:1 — React reuses the DOM node",
        ],
        correct: 1,
        explanation: "When the component type at a tree position changes (A → B), React unmounts A entirely and mounts B fresh. B initializes its own state with useState(2), so it shows B:2.",
        reviewSlug: "component-identity",
      },
      {
        question: "Two different component types render at the same position. What happens to state?",
        options: [
          "State is shared between the two types",
          "Each type gets its own independent state; switching types destroys and recreates state",
          "State persists as long as the DOM node stays the same",
          "State is preserved for the first 3 switches, then resets",
        ],
        correct: 1,
        explanation: "React ties state to component type + position. Switching to a different type at the same position unmounts the old component (destroying its state) and mounts the new one (creating fresh state). State is never shared between different component types.",
        reviewSlug: "component-identity",
      },

      // rendering-tracing (3)
      {
        question: "How many console.log calls happen after the button is clicked?",
        code: `function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  console.log('render');
  return <button onClick={() => { setA(1); setB(1); }}>go</button>;
}`,
        options: ["2 — one per setState call", "1 — React batches the two setState calls into one render", "0 — batched updates don't trigger render", "3 — mount + 2 updates"],
        correct: 1,
        explanation: "React 18 batches multiple setState calls in event handlers into a single re-render. Both setA(1) and setB(1) are batched together, causing exactly one re-render after the event handler completes. 'render' is logged once on mount and once after click = 2 total, but only 1 from the click.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What is the purpose of React DevTools Profiler?",
        options: [
          "To inspect the network requests made by React",
          "To record which components rendered, why, and how long each render took",
          "To run unit tests in the browser",
          "To check for memory leaks in event listeners",
        ],
        correct: 1,
        explanation: "The React DevTools Profiler records a render session and shows a flame graph of which components rendered, how long each took, and what triggered the render (state change, props change, context change, parent re-render). Essential for diagnosing unnecessary re-renders.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What does `React.memo` do?",
        options: [
          "It memoizes the return value of expensive calculations inside a component",
          "It prevents a component from re-rendering if its props haven't changed (shallow comparison)",
          "It caches the component's JSX output between route navigations",
          "It makes a component re-render only on mount",
        ],
        correct: 1,
        explanation: "React.memo wraps a component and performs a shallow comparison of previous and next props before each render. If props are shallowly equal, the re-render is skipped and the previous render output is reused.",
        reviewSlug: "rendering-tracing",
      },

      // custom-hooks (2)
      {
        question: "Can a custom hook call other custom hooks?",
        options: [
          "No — custom hooks can only call built-in React hooks",
          "Yes — custom hooks can call other custom hooks",
          "Yes — but only synchronously",
          "No — this would violate the Rules of Hooks",
        ],
        correct: 1,
        explanation: "Custom hooks can freely call other custom hooks. This composability is one of their main benefits — you can build higher-level hooks from lower-level ones, keeping each small and focused.",
        reviewSlug: "custom-hooks",
      },
      {
        question: "What is the return value of this custom hook on second render if `url` hasn't changed?",
        code: `function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(url).then(r => r.json()).then(setData);
  }, [url]);
  return data;
}`,
        options: [
          "undefined — data is reset on every render",
          "null — data is never updated",
          "The previously fetched data — state persists between renders",
          "A new fetch is triggered and data is null until it resolves",
        ],
        correct: 2,
        explanation: "useState persists between renders. If url hasn't changed, the useEffect doesn't re-run (dependency didn't change), so data retains whatever value was set by the previous fetch. The hook returns the cached data.",
        reviewSlug: "custom-hooks",
      },

      // event-handling (2)
      {
        question: "What is logged when the button is clicked?",
        code: `function App() {
  function handleClick() { console.log('clicked'); }
  return <button onClick={handleClick}>click</button>;
}`,
        options: [
          "Nothing — onClick needs an arrow function",
          "'clicked'",
          "An error — handleClick is not in scope",
          "'clicked' is logged twice due to StrictMode",
        ],
        correct: 1,
        explanation: "Passing a function reference directly (onClick={handleClick}) is perfectly valid — React calls it when the event fires. No arrow function wrapper is needed. StrictMode double-invokes lifecycle methods and effects in dev, but not event handlers.",
        reviewSlug: "event-handling",
      },
      {
        question: "What is the common mistake in this onClick handler?",
        code: `<button onClick={handleClick()}>click</button>`,
        options: [
          "handleClick is spelled wrong",
          "handleClick() is called immediately during render instead of being passed as a callback",
          "onClick does not accept function calls",
          "The return value of handleClick() needs to be wrapped in {}",
        ],
        correct: 1,
        explanation: "onClick={handleClick()} calls the function immediately when React renders the JSX and passes its return value as the handler (usually undefined). The correct form is onClick={handleClick} (without parentheses) to pass the function reference.",
        reviewSlug: "event-handling",
      },

      // use-callback (2)
      {
        question: "What is the difference between useMemo and useCallback?",
        options: [
          "useMemo is for async operations; useCallback is for sync",
          "useMemo memoizes a computed value; useCallback memoizes a function reference",
          "useCallback can replace all useMemo usage",
          "They are identical — same implementation, different names",
        ],
        correct: 1,
        explanation: "useMemo(() => computeValue(), deps) runs the function and caches the result. useCallback(fn, deps) caches the function itself without calling it. useCallback(fn, deps) is equivalent to useMemo(() => fn, deps).",
        reviewSlug: "use-callback",
      },
      {
        question: "What happens if you omit a dependency from useCallback's dependency array?",
        options: [
          "React throws an error",
          "The callback captures a stale value of that dependency",
          "The callback updates automatically whenever any state changes",
          "Nothing — useCallback ignores the dependency array",
        ],
        correct: 1,
        explanation: "Omitting a dependency means the callback was created when that value had a certain value and won't be recreated when it changes. The callback closes over the old value — a stale closure. The ESLint exhaustive-deps rule exists to catch this.",
        reviewSlug: "use-callback",
      },

      // error-boundaries (2)
      {
        question: "What is the purpose of componentDidCatch in an Error Boundary?",
        options: [
          "To render the fallback UI",
          "To log error details (e.g. to an error reporting service)",
          "To prevent the error from propagating",
          "To reset the error state automatically",
        ],
        correct: 1,
        explanation: "componentDidCatch(error, info) is called after an error has been caught. It's the right place to log errors to services like Sentry. The fallback UI is controlled by getDerivedStateFromError, not componentDidCatch.",
        reviewSlug: "error-boundaries",
      },
      {
        question: "What happens to sibling components when an Error Boundary catches an error?",
        options: [
          "All siblings unmount as well",
          "Siblings are unaffected — only the boundary's subtree is replaced by the fallback",
          "Siblings re-render to reflect the error state",
          "React suspends all siblings until the error is resolved",
        ],
        correct: 1,
        explanation: "An Error Boundary replaces only its own subtree with the fallback UI. Components outside the boundary — including siblings — continue to render normally. This is why placing boundaries strategically around risky subtrees is important.",
        reviewSlug: "error-boundaries",
      },

      // suspense (2)
      {
        question: "Will this Suspense boundary show its fallback when the useEffect fetch is pending?",
        code: `function Profile() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/api/user').then(r => r.json()).then(setData);
  }, []);
  return data ? <div>{data.name}</div> : <div>loading...</div>;
}
// Wrapped in <Suspense fallback={<Spinner />}>`,
        options: [
          "Yes — Suspense catches all async operations",
          "No — Suspense only activates when a component throws a Promise, not for useEffect fetches",
          "Yes — but only in React 18+",
          "No — useEffect runs before Suspense can catch it",
        ],
        correct: 1,
        explanation: "Suspense only activates when a component throws a Promise during rendering (the Suspense contract). A fetch inside useEffect happens after render and never triggers the Suspense fallback. The manual `data ? ... : 'loading...'` pattern is required here.",
        reviewSlug: "suspense",
      },
      {
        question: "What is the purpose of the `startTransition` API in relation to Suspense?",
        options: [
          "It prevents Suspense from showing the fallback for state updates marked as transitions",
          "It speeds up lazy-loaded components",
          "It defers useEffect until after Suspense resolves",
          "It replaces Suspense entirely in React 18",
        ],
        correct: 0,
        explanation: "startTransition marks a state update as non-urgent. Combined with Suspense, React can keep the current UI visible (instead of immediately showing the fallback) while the transition's new content loads. This avoids jarring loading flashes for navigations.",
        reviewSlug: "suspense",
      },

      // use-effect (3)
      {
        question: "Why might this code cause an infinite loop?",
        code: `const [data, setData] = useState([]);
useEffect(() => {
  setData([1, 2, 3]);
}, [data]);`,
        options: [
          "setData cannot be called inside useEffect",
          "Every time setData is called, data changes → effect re-runs → setData is called again",
          "Arrays cannot be used as state in React",
          "The effect runs before data is initialized",
        ],
        correct: 1,
        explanation: "data is in the dependency array. Every time the effect runs, it calls setData([1, 2, 3]) which creates a new array reference → data changes → effect re-runs → infinite loop. Remove data from the dependency array or add a condition to prevent the setState call when data is already populated.",
        reviewSlug: "use-effect",
      },
      {
        question: "What does React.StrictMode do to useEffect in development?",
        options: [
          "It prevents useEffect from running",
          "It runs the effect, then immediately unmounts and remounts the component to test cleanup",
          "It runs effects synchronously instead of asynchronously",
          "It logs a warning for every effect without a cleanup",
        ],
        correct: 1,
        explanation: "In development, React.StrictMode intentionally double-invokes effects: mount → run effect → unmount (run cleanup) → remount → run effect again. This helps surface bugs where cleanup is missing or effects don't handle re-mounting correctly.",
        reviewSlug: "use-effect",
      },
      {
        question: "What is the correct way to fetch data in an effect and handle component unmounting?",
        code: `useEffect(() => {
  let cancelled = false;
  fetch('/api/data')
    .then(r => r.json())
    .then(d => { if (!cancelled) setData(d); });
  return () => { cancelled = true; };
}, []);`,
        options: [
          "This is wrong — you cannot use a boolean flag for cancellation",
          "This is correct — the flag prevents setState from being called on an unmounted component",
          "This is wrong — you must use AbortController instead",
          "This is correct but only works in class components",
        ],
        correct: 1,
        explanation: "The cancelled flag is a valid pattern for preventing state updates after unmount. When the component unmounts, cleanup sets cancelled = true, so the .then() callback checks the flag before calling setData. AbortController is also valid (and actually cancels the fetch), but the flag approach is correct and common.",
        reviewSlug: "use-effect",
      },

      // functional-state (2)
      {
        question: "What is logged immediately after clicking the button?",
        code: `function App() {
  const [n, setN] = useState(0);
  function handleClick() {
    setN(n + 1);
    console.log(n);
  }
  return <button onClick={handleClick}>{n}</button>;
}`,
        options: ["1 — the updated value", "0 — state updates are async; n is still the old value in this closure", "undefined", "An error — cannot read state after setN"],
        correct: 1,
        explanation: "setState is asynchronous — it schedules a re-render but doesn't mutate n immediately. The closure captures n = 0 at the time handleClick was created, so console.log(n) logs 0. The updated value 1 will only be visible in the next render.",
        reviewSlug: "functional-state",
      },
      {
        question: "What is the lazy initializer form of useState used for?",
        code: `const [state, setState] = useState(() => computeExpensiveValue());`,
        options: [
          "To initialize state asynchronously",
          "To run the initializer only once on mount instead of on every render",
          "To share state between components",
          "To prevent the initial state from being garbage collected",
        ],
        correct: 1,
        explanation: "If you pass a function to useState, React calls it only on the initial render and uses its return value as the initial state. Without the function form (useState(computeExpensiveValue())), the expensive computation runs on every render even though its result is ignored after the first.",
        reviewSlug: "functional-state",
      },

      // key-remounting (2)
      {
        question: "What is logged when a component remounts due to a key change?",
        options: [
          "Only the render log",
          "Mount effects run; previous effects' cleanup runs first",
          "No effects run — key changes skip effects",
          "Only the cleanup from the previous key runs",
        ],
        correct: 1,
        explanation: "Changing the key unmounts the old component (running all cleanup functions) and mounts a new one (running all effects from scratch). It's a full lifecycle: old cleanup → new mount → new effects.",
        reviewSlug: "key-remounting",
      },
      {
        question: "What is a good use case for resetting state with a key?",
        options: [
          "Improving render performance for large lists",
          "Resetting a form or controlled input when switching between user profiles",
          "Sharing state between sibling components",
          "Preventing a component from mounting",
        ],
        correct: 1,
        explanation: "Passing the entity's id as the key (e.g. key={userId}) is an idiomatic way to reset all state when you switch between entities. The old form unmounts with its stale state and a fresh form mounts initialized to the new user's data.",
        reviewSlug: "key-remounting",
      },

      // render-effect-order (2)
      {
        question: "What is useLayoutEffect typically used for?",
        options: [
          "Performing data fetching before the component renders",
          "Reading DOM layout and synchronously re-rendering before the browser paints to avoid flicker",
          "Running expensive computations in a web worker",
          "Replacing useEffect for all use cases",
        ],
        correct: 1,
        explanation: "useLayoutEffect fires synchronously after DOM mutations and before the browser paints. It's used when you need to read DOM layout (e.g. element size/position) and immediately adjust state or styles — avoiding a visible flicker that would occur if you used useEffect (which fires after paint).",
        reviewSlug: "render-effect-order",
      },
      {
        question: "On unmount, in what order do cleanup functions run relative to children?",
        options: [
          "Parent cleanup → child cleanup",
          "Child cleanup → parent cleanup",
          "All cleanups run simultaneously",
          "Only the deepest child's cleanup runs",
        ],
        correct: 1,
        explanation: "Cleanup functions run bottom-up on unmount, mirroring the mount order. Children's effects (and their cleanups) run before parents'. This ensures children can safely reference parent state during their cleanup.",
        reviewSlug: "render-effect-order",
      },

      // context-providers (3)
      {
        question: "Can you have multiple Providers for the same Context?",
        options: [
          "No — only one Provider per Context is allowed",
          "Yes — each subtree gets the value from its nearest Provider ancestor",
          "Yes — but only the top-level Provider's value is used",
          "Yes — all values are merged together automatically",
        ],
        correct: 1,
        explanation: "You can nest Providers for the same Context. useContext reads from the nearest Provider ancestor in the tree. This allows different subtrees to have different context values — useful for theming sections or scoping config.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the problem with storing a large frequently-updated value in a single context?",
        options: [
          "Context cannot hold large objects",
          "Every consumer re-renders on every update, even if they only use a small slice of the value",
          "Large contexts cause memory leaks",
          "React limits context values to primitive types",
        ],
        correct: 1,
        explanation: "useContext re-renders a component whenever any part of the context value changes. If 10 components consume the same context but each only cares about one field, all 10 re-render when any field changes. Solution: split into multiple contexts, use a state manager, or implement selector-based subscription.",
        reviewSlug: "context-providers",
      },
      {
        question: "What does `createContext` return?",
        options: [
          "A Provider component only",
          "An object with Provider and Consumer components (and a default value)",
          "A hook that must be called with useContext",
          "A React node that can be rendered directly",
        ],
        correct: 1,
        explanation: "createContext(defaultValue) returns a Context object with a .Provider component (wraps the tree) and a .Consumer component (render-prop style consumption). useContext(ctx) is the hook-based way to consume it. The default value is used when there's no Provider above the consumer.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the execution order on initial mount?",
        options: [
          "useEffect → render → useLayoutEffect → commit",
          "render → commit DOM → useLayoutEffect → paint → useEffect",
          "render → useEffect → useLayoutEffect → commit",
          "useLayoutEffect → render → commit → useEffect",
        ],
        correct: 1,
        explanation: "React renders (calculates VDOM), commits to the real DOM, runs useLayoutEffect synchronously before paint, then the browser paints, then useEffect runs asynchronously.",
        reviewSlug: "render-effect-order",
      },
      {
        question: "What is the result of using an inline object as the context value?",
        code: `<UserCtx.Provider value={{ user, role }}>`,
        options: [
          "Only changed fields trigger consumer re-renders",
          "All consumers re-render on every Provider parent render because a new object is created each time",
          "React deep-compares objects so no extra renders occur",
          "Only the Provider re-renders",
        ],
        correct: 1,
        explanation: "Object literals create a new reference on every render. Context comparison is by reference (===), so all consumers see a 'new' value every time the Provider's parent re-renders — even if user and role haven't changed. Fix: `useMemo(() => ({ user, role }), [user, role])`.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the correct functional updater to remove an item from a state array?",
        code: `const [items, setItems] = useState(['a', 'b', 'c']);`,
        options: [
          "setItems(items.splice(index, 1))",
          "setItems(prev => prev.filter((_, i) => i !== index))",
          "delete items[index]; setItems(items)",
          "setItems(items.slice(0, index))",
        ],
        correct: 1,
        explanation: "filter returns a new array without mutating the original. splice and delete mutate the existing array — React won't detect the change because the reference is the same. slice only removes from the end.",
        reviewSlug: "functional-state",
      },
    ],

    // ── Variant 4 ──────────────────────────────────────────────────────────
    [
      // component-identity (2)
      {
        question: "Will moving a component from one side of an `&&` to `||` preserve its state?",
        code: `// Before: {flag && <Counter />}
// After:  {!flag || <Counter />}`,
        options: [
          "Yes — both render Counter at the same position",
          "No — the JSX expression structure differs, changing Counter's position in the tree",
          "Yes — React normalizes boolean operators",
          "It depends on the value of flag",
        ],
        correct: 1,
        explanation: "React determines identity by tree position, not by the logical expression that produces it. Changing from `flag && <Counter />` to `!flag || <Counter />` can produce a different tree structure and position, potentially causing a remount.",
        reviewSlug: "component-identity",
      },
      {
        question: "A Counter component is rendered at position 1 in a list. The first item is removed. What happens?",
        code: `// Keys: none provided
// Before: [<A/>, <Counter/>, <C/>]
// After:  [<Counter/>, <C/>]`,
        options: [
          "Counter's state is preserved because it's the same component",
          "Counter's state is lost — without keys, React matches by position and position 1 now contains a different conceptual item",
          "Counter is unmounted because it moved",
          "Counter's state is preserved because there's only one Counter",
        ],
        correct: 1,
        explanation: "Without keys, React reconciles by array index (position). After removal, what was position 1 (Counter) is now position 0 — but the component type at position 0 changed from A to Counter. React unmounts A and mounts Counter fresh at position 0, losing Counter's state.",
        reviewSlug: "component-identity",
      },

      // rendering-tracing (2)
      {
        question: "What is the purpose of `useMemo` in this code?",
        code: `const sorted = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
);`,
        options: [
          "To share the sorted array between components",
          "To avoid re-sorting on every render if items hasn't changed",
          "To sort items asynchronously",
          "To prevent items from being mutated",
        ],
        correct: 1,
        explanation: "useMemo caches the result of the sort. If items is the same reference between renders, the sort is skipped and the cached array is returned. This avoids an O(n log n) operation on every re-render triggered by unrelated state changes.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What can you infer from a component showing up many times in the React Profiler?",
        options: [
          "The component has a bug",
          "The component is re-rendering frequently — investigate whether the renders are necessary",
          "The component is performing data fetches",
          "The component has too many props",
        ],
        correct: 1,
        explanation: "Frequent appearance in the Profiler means frequent re-renders. This isn't always a bug — some components legitimately render often — but it's a signal to investigate whether renders are caused by unnecessary prop changes, unstable references, or broad context subscriptions.",
        reviewSlug: "rendering-tracing",
      },

      // custom-hooks (3)
      {
        question: "What is a key benefit of extracting logic into a custom hook?",
        options: [
          "It makes the logic run faster",
          "It makes stateful logic reusable across multiple components without sharing state instances",
          "It allows you to bypass the Rules of Hooks",
          "It makes the component a Server Component",
        ],
        correct: 1,
        explanation: "Custom hooks let you extract and reuse stateful logic. Each component that calls the hook gets its own isolated state — the logic is shared, but the state is not. This is the main advantage over utility functions (which can't use hooks) and HOCs (which change the component tree).",
        reviewSlug: "custom-hooks",
      },
      {
        question: "What happens if you call a hook inside a loop?",
        code: `for (let i = 0; i < 3; i++) {
  const [v, setV] = useState(i);
}`,
        options: [
          "Three independent state values are created",
          "React throws an error — hooks cannot be called in loops",
          "Only the last useState call takes effect",
          "The hook runs only on the first iteration",
        ],
        correct: 1,
        explanation: "React relies on the order hooks are called to match hook calls between renders. Calling a hook inside a loop (or conditional) can change the number or order of hook calls between renders, causing React to associate state with the wrong hook calls. This violates the Rules of Hooks.",
        reviewSlug: "custom-hooks",
      },
      {
        question: "What is the return type convention for custom hooks that expose state + updater?",
        options: [
          "Must return a tuple [value, setter]",
          "No strict convention — can return an array, object, or single value depending on what's most useful",
          "Must return an object { value, setValue }",
          "Must return a ref",
        ],
        correct: 1,
        explanation: "There's no enforced convention. useState-like hooks often return a tuple for destructuring convenience. Hooks with many values often return an object for named access. The choice is based on the hook's API ergonomics, not a React rule.",
        reviewSlug: "custom-hooks",
      },

      // event-handling (2)
      {
        question: "What happens when you call `setState` inside an event handler?",
        options: [
          "React re-renders immediately on each setState call",
          "React batches all setState calls in the handler and triggers a single re-render",
          "setState is ignored inside event handlers",
          "React queues the re-render for the next animation frame",
        ],
        correct: 1,
        explanation: "React batches setState calls inside event handlers (and in React 18, everywhere). All setState calls in a single handler are collected, then React performs one re-render at the end. This prevents cascading renders from multiple state updates.",
        reviewSlug: "event-handling",
      },
      {
        question: "What is the correct way to pass a parameter to an event handler?",
        code: `// Scenario: items.map(item => ...)`,
        options: [
          "onClick={handleClick(item)} — call with the item directly",
          "onClick={() => handleClick(item)} — wrap in arrow function",
          "onClick={handleClick.bind(item)} — use bind",
          "onClick={handleClick} and read from event.target",
        ],
        correct: 1,
        explanation: "onClick={handleClick(item)} calls the function immediately during render (bug). The correct approach is to wrap it: onClick={() => handleClick(item)}. The arrow function is created each render but is the idiomatic, readable pattern. bind works but is less common in React.",
        reviewSlug: "event-handling",
      },

      // use-callback (2)
      {
        question: "Is this useCallback necessary?",
        code: `function App() {
  const handleClick = useCallback(() => {
    console.log('clicked');
  }, []);
  return <button onClick={handleClick}>click</button>;
}`,
        options: [
          "Yes — event handlers always need useCallback",
          "No — the button is not memoized, so a stable reference provides no benefit here",
          "Yes — without it the button re-renders on every click",
          "No — useCallback only works with React.memo components",
        ],
        correct: 1,
        explanation: "useCallback only pays off when the function's reference stability matters — typically when passed to a React.memo child or used as a useEffect dependency. Here the button is a plain DOM element and doesn't do memoization, so wrapping in useCallback adds overhead with no benefit.",
        reviewSlug: "use-callback",
      },
      {
        question: "What does this code do wrong?",
        code: `const double = useCallback((x) => x * multiplier, []);`,
        options: [
          "useCallback cannot accept arguments",
          "multiplier is a stale dependency — it's missing from the dependency array",
          "The function should use useMemo instead",
          "Nothing is wrong",
        ],
        correct: 1,
        explanation: "multiplier is used inside the callback but not listed in dependencies. If multiplier changes, the callback still closes over the old value. The fix: add multiplier to the dependency array so the callback is recreated when multiplier changes.",
        reviewSlug: "use-callback",
      },

      // error-boundaries (2)
      {
        question: "How do you reset an Error Boundary after it has caught an error?",
        options: [
          "Call errorBoundary.reset()",
          "Change the Error Boundary's key prop or update state inside the boundary to clear the error",
          "Reload the page — Error Boundaries cannot be reset",
          "Call useErrorBoundary().reset()",
        ],
        correct: 1,
        explanation: "Error Boundaries are class components. To reset, you need to either: (1) change the boundary's key prop to force a remount, or (2) provide a 'retry' button that calls setState to clear the error state inside the boundary. Libraries like react-error-boundary expose a convenient resetErrorBoundary prop.",
        reviewSlug: "error-boundaries",
      },
      {
        question: "What is the difference between getDerivedStateFromError and componentDidCatch?",
        options: [
          "They are identical — either one can be used",
          "getDerivedStateFromError updates state to show fallback UI; componentDidCatch logs/side-effects",
          "getDerivedStateFromError is for async errors; componentDidCatch for sync",
          "componentDidCatch prevents errors from propagating; getDerivedStateFromError does not",
        ],
        correct: 1,
        explanation: "getDerivedStateFromError is a pure static method that returns new state to trigger fallback rendering — called during the render phase. componentDidCatch is called after commit and is for side effects like logging. Best practice: implement both — getDerivedStateFromError for UI, componentDidCatch for reporting.",
        reviewSlug: "error-boundaries",
      },

      // suspense (2)
      {
        question: "What is the difference between Suspense and Error Boundary in terms of what they catch?",
        options: [
          "Suspense catches all errors; Error Boundary catches Promises",
          "Suspense catches thrown Promises (pending async); Error Boundary catches thrown Errors (failures)",
          "They catch the same things but show different UIs",
          "Error Boundary wraps Suspense — you don't need both",
        ],
        correct: 1,
        explanation: "Suspense catches thrown Promises — it knows data is loading and shows a fallback until ready. Error Boundary catches thrown Errors — it knows something failed and shows an error UI. For robust async data loading, you typically need both: Suspense for the loading state, Error Boundary for the error state.",
        reviewSlug: "suspense",
      },
      {
        question: "What happens to Suspense fallback when ALL suspended children resolve?",
        options: [
          "React shows each child as it resolves",
          "React waits until all children in the Suspense boundary resolve, then renders them all at once",
          "Only the first resolved child renders; the rest stay in fallback",
          "The fallback disappears and nothing renders until manually triggered",
        ],
        correct: 1,
        explanation: "A Suspense boundary shows its fallback as long as any child is suspended. Once all suspended children in that boundary have resolved, React replaces the entire fallback with the complete content. For granular loading of individual items, nest individual Suspense boundaries.",
        reviewSlug: "suspense",
      },

      // use-effect (2)
      {
        question: "What is logged on first render, then after clicking the button once?",
        code: `function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    console.log('mount/update', n);
    return () => console.log('cleanup', n);
  });
  return <button onClick={() => setN(1)}>go</button>;
}`,
        options: [
          "mount/update 0 → mount/update 1",
          "mount/update 0 → cleanup 0 → mount/update 1",
          "mount/update 0 → cleanup 1 → mount/update 1",
          "cleanup 0 → mount/update 0 → cleanup 1 → mount/update 1",
        ],
        correct: 1,
        explanation: "No dependency array = runs after every render. Mount: logs 'mount/update 0'. After click: cleanup from previous effect runs first ('cleanup 0' — closes over n=0), then new effect runs ('mount/update 1').",
        reviewSlug: "use-effect",
      },
      {
        question: "What is a race condition in the context of useEffect data fetching?",
        options: [
          "When two components fetch the same URL simultaneously",
          "When a fast-typing user triggers multiple fetches and an older response arrives after a newer one, overwriting fresh data",
          "When useEffect runs before the component has mounted",
          "When setState is called too rapidly",
        ],
        correct: 1,
        explanation: "If a user triggers multiple fetches (e.g., typing in a search box), responses can arrive out of order. Without cancellation, an older slower response can overwrite a newer faster one. The fix: cancel previous requests using AbortController or an `isCancelled` flag in cleanup.",
        reviewSlug: "use-effect",
      },

      // functional-state (2)
      {
        question: "What is the correct way to toggle a boolean state?",
        options: [
          "setFlag(!flag)",
          "setFlag(prev => !prev)",
          "flag = !flag",
          "setFlag(flag === false)",
        ],
        correct: 1,
        explanation: "setFlag(prev => !prev) uses the functional updater which always receives the latest state. setFlag(!flag) captures the current render's flag value which may be stale if multiple state updates are batched. The functional form is safer and idiomatic.",
        reviewSlug: "functional-state",
      },
      {
        question: "When does React guarantee that the functional updater receives the most recent state?",
        options: [
          "Only in event handlers",
          "Always — the functional updater always receives the latest queued state",
          "Only when the component is not inside StrictMode",
          "Only when no other state updates are pending",
        ],
        correct: 1,
        explanation: "The functional updater form (setState(prev => next)) always receives the most recently queued state value, even when multiple updates are batched. This makes it safe for toggling, incrementing, and any update that depends on prior state.",
        reviewSlug: "functional-state",
      },

      // key-remounting (2)
      {
        question: "What is the difference between changing a prop and changing a key?",
        options: [
          "Changing a prop causes remount; changing a key causes re-render",
          "Changing a prop re-renders the component (preserving state); changing a key causes unmount + remount (resetting state)",
          "They have the same effect",
          "Keys can only be changed by the parent component",
        ],
        correct: 1,
        explanation: "Props are inputs to a component — changing them triggers a re-render while preserving state. The key prop is a React reconciler signal — changing it tells React the old instance should be destroyed and a new one created from scratch, resetting all state.",
        reviewSlug: "key-remounting",
      },
      {
        question: "What is the effect of using a random number as a key?",
        code: `items.map(item => <Row key={Math.random()} data={item} />)`,
        options: [
          "Items are randomly ordered on each render",
          "Every render remounts every Row — all state and DOM nodes are recreated",
          "Keys must be numbers, so this is the correct pattern",
          "Only the last item gets a valid key",
        ],
        correct: 1,
        explanation: "Math.random() generates a new unique key on every render. React sees all keys as changed and remounts every row on every parent render — catastrophically destroying state and performance. Keys must be stable across renders.",
        reviewSlug: "key-remounting",
      },

      // render-effect-order (2)
      {
        question: "When should you choose useLayoutEffect over useEffect?",
        options: [
          "When the effect performs a network request",
          "When the effect reads or writes DOM layout and must run before the browser paints",
          "For all effects to improve performance",
          "When the effect sets state",
        ],
        correct: 1,
        explanation: "useLayoutEffect is for effects that must happen synchronously before paint — reading element dimensions, synchronizing scroll position, or making DOM mutations that would cause visible flicker if done after paint. For everything else, useEffect is preferred because it doesn't block painting.",
        reviewSlug: "render-effect-order",
      },
      {
        question: "What is logged in this component on mount?",
        code: `function App() {
  useEffect(() => { console.log('1'); }, []);
  useEffect(() => { console.log('2'); }, []);
  useEffect(() => { console.log('3'); }, []);
  return null;
}`,
        options: ["3 → 2 → 1", "1 → 2 → 3", "All three simultaneously", "Only 1"],
        correct: 1,
        explanation: "Multiple useEffect calls in a single component run in the order they're declared, after the render is committed. So: 1, then 2, then 3.",
        reviewSlug: "render-effect-order",
      },

      // context-providers (3)
      {
        question: "How can you prevent a context Provider from re-rendering all consumers when its parent re-renders?",
        code: `function App() {
  const [n, setN] = useState(0);
  return (
    <ThemeContext.Provider value={{ theme: 'dark' }}>
      <Content />
    </ThemeContext.Provider>
  );
}`,
        options: [
          "Wrap ThemeContext.Provider in React.memo",
          "Memoize the value object: const val = useMemo(() => ({ theme: 'dark' }), [])",
          "Move the Provider to a separate file",
          "Use useCallback on the Provider's value",
        ],
        correct: 1,
        explanation: "Every App render creates a new `{ theme: 'dark' }` object. React compares context values by reference — new object = changed context = all consumers re-render. useMemo stabilizes the reference, so consumers only re-render when the memoized dependencies actually change.",
        reviewSlug: "context-providers",
      },
      {
        question: "What pattern avoids prop drilling for a deeply nested component?",
        options: [
          "Pass props through every intermediate component",
          "Use Context to make the value available to any component in the tree without explicit prop passing",
          "Use refs to pass data between components",
          "Use useEffect to sync data between components",
        ],
        correct: 1,
        explanation: "Context solves prop drilling by making a value available to any component in the Provider's subtree via useContext, without manually threading it through every level. It's the standard React solution for 'global' values like theme, auth, and locale.",
        reviewSlug: "context-providers",
      },
      {
        question: "Can you call useContext in a component that is not a child of the corresponding Provider?",
        options: [
          "No — it throws an error",
          "Yes — it returns the default value passed to createContext",
          "Yes — it returns undefined",
          "No — the hook is only registered after mounting",
        ],
        correct: 1,
        explanation: "useContext always works. Without a Provider ancestor, it returns the default value from createContext(defaultValue). With a Provider, it returns the Provider's current value. This design means components can have sensible fallbacks without requiring a Provider.",
        reviewSlug: "context-providers",
      },
      {
        question: "What does React.memo's second argument let you do?",
        options: [
          "Define a custom key for identity comparison",
          "Provide a custom comparison function instead of the default shallow equality check",
          "Skip memoization for specific props",
          "Set a maximum number of renders before memoization expires",
        ],
        correct: 1,
        explanation: "React.memo(Component, arePropsEqual) accepts an optional comparison function. If it returns true, the render is skipped. This lets you do deep equality or selective comparison — but be careful: getting it wrong causes stale renders.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What is the difference between `key` resetting state vs. a useEffect that calls a reset function?",
        options: [
          "They are equivalent — both reset state on prop change",
          "key causes a full unmount/remount; useEffect runs after render and can selectively reset specific state",
          "useEffect always causes a remount",
          "key only resets state for class components",
        ],
        correct: 1,
        explanation: "`key` change is a full identity reset — unmount, discard all state, mount fresh. A useEffect with a dep that calls reset functions runs after the render (component stays mounted). Use key for complete resets, useEffect for selective resets.",
        reviewSlug: "key-remounting",
      },
      {
        question: "What happens if the same event handler is attached to both a child and its parent?",
        code: `<div onClick={() => console.log('parent')}>
  <button onClick={() => console.log('child')}>Click</button>
</div>`,
        options: [
          "Only the child handler fires",
          "Both fire: child first, then parent (event bubbles up)",
          "Both fire: parent first, then child",
          "Only one fires — React deduplicates bubbling events",
        ],
        correct: 1,
        explanation: "DOM events bubble from the target element up through its ancestors. The child's onClick fires first, then the event bubbles to the parent's onClick. Call e.stopPropagation() in the child handler to prevent the parent from firing.",
        reviewSlug: "event-handling",
      },
      {
        question: "Why does defining a component inside another component's render cause performance issues?",
        code: `function Parent() {
  function Child() { return <p>Hi</p>; }
  return <Child />;
}`,
        options: [
          "React memoizes inner components automatically, adding overhead",
          "A new function reference is created each render, so React unmounts and remounts Child every time Parent re-renders",
          "Inner components can't use hooks",
          "The component tree becomes too deep for React to reconcile efficiently",
        ],
        correct: 1,
        explanation: "Every Parent render creates a new `Child` function. React sees a different type at the same position and treats it as a new component — full unmount + remount on every Parent re-render, destroying all Child state and running all effects repeatedly.",
        reviewSlug: "component-identity",
      },
    ],

    // ── Variant 5 ──────────────────────────────────────────────────────────
    [
      // component-identity (3)
      {
        question: "What is the first sign that you're defining a component incorrectly inside a render?",
        options: [
          "TypeScript errors",
          "The child component loses state on every parent re-render",
          "The child renders twice on mount",
          "Props are not passed correctly",
        ],
        correct: 1,
        explanation: "Defining a component inside another component's render body creates a new type reference on every render. React unmounts the old child and mounts a new one — resetting all state. The symptom is state mysteriously resetting whenever the parent re-renders.",
        reviewSlug: "component-identity",
      },
      {
        question: "What does React use to determine if a component should be preserved or destroyed between renders?",
        options: [
          "The component's display name",
          "The component's reference identity (same function/class) at the same tree position",
          "The component's prop signature",
          "Whether the component has local state",
        ],
        correct: 1,
        explanation: "React checks whether the component type at a given tree position is the same reference as in the previous render. Same reference → preserve (update props). Different reference → destroy old, mount new. This is why components defined inside render bodies always remount.",
        reviewSlug: "component-identity",
      },
      {
        question: "What is the effect of this key usage?",
        code: `function App({ page }) {
  return <DataTable key={page} pageId={page} />;
}`,
        options: [
          "The key is ignored because pageId already identifies the data",
          "DataTable fully remounts each time page changes, resetting all internal state",
          "DataTable re-renders but preserves its sort/filter state",
          "An error is thrown because key must be a number",
        ],
        correct: 1,
        explanation: "Using page as the key means every page change is treated as a completely new DataTable instance. This is intentional — it resets internal sort, filter, scroll state etc. for each page. Useful when you want a clean slate, problematic if you want to preserve UI state across pages.",
        reviewSlug: "component-identity",
      },

      // rendering-tracing (2)
      {
        question: "What is 'unnecessary rendering' and when is it a problem?",
        options: [
          "Any render that produces JSX",
          "A render that runs but produces the same output as before — it's a problem when it's frequent and expensive",
          "A render triggered by a setTimeout",
          "Any render of a component with more than 10 props",
        ],
        correct: 1,
        explanation: "Re-renders are React's mechanism for updating the UI — they're not inherently bad. They become a problem when they're frequent AND expensive (large component trees, complex calculations). React DevTools Profiler helps identify which renders are worth optimizing.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What does React do after calling a component's function during render?",
        options: [
          "Immediately updates the DOM with the returned JSX",
          "Diffs the returned JSX against the previous virtual DOM and applies minimal DOM changes",
          "Sends the JSX to the server for rendering",
          "Serializes the JSX to a string",
        ],
        correct: 1,
        explanation: "React reconciles — it diffs the new virtual DOM tree against the previous one (the reconciliation phase), then applies only the necessary real DOM mutations (the commit phase). This batching and diffing is what makes React efficient.",
        reviewSlug: "rendering-tracing",
      },

      // custom-hooks (2)
      {
        question: "What is the advantage of a custom hook over a utility function for stateful logic?",
        options: [
          "Custom hooks run faster than utility functions",
          "Custom hooks can call useState and useEffect; utility functions cannot",
          "Custom hooks are automatically memoized",
          "Custom hooks can accept JSX as arguments",
        ],
        correct: 1,
        explanation: "Utility functions cannot call React hooks — doing so would violate the Rules of Hooks. Custom hooks (functions starting with 'use') are allowed to call hooks, enabling you to encapsulate and share stateful and side-effectful logic.",
        reviewSlug: "custom-hooks",
      },
      {
        question: "What is logged on first render?",
        code: `function useCounter(initial) {
  const [n, setN] = useState(initial);
  return [n, () => setN(n => n + 1)];
}
function App() {
  const [count] = useCounter(10);
  console.log(count);
  return null;
}`,
        options: ["0", "10", "undefined", "An error"],
        correct: 1,
        explanation: "useCounter(10) initializes useState with 10. On first render, n is 10. The destructured count is 10, so console.log(count) logs 10.",
        reviewSlug: "custom-hooks",
      },

      // event-handling (2)
      {
        question: "What is event delegation in the context of React?",
        options: [
          "React attaches a separate event listener to each DOM element with an event handler",
          "React attaches a single event listener at the root and routes events to the correct handler",
          "React delegates event handling to the browser exclusively",
          "React uses Web Workers to handle events off the main thread",
        ],
        correct: 1,
        explanation: "React uses event delegation: instead of attaching individual listeners to each element, it attaches a single listener at the root (document or root container). When an event fires, React determines which synthetic event handler to call based on the event target. This is more memory-efficient.",
        reviewSlug: "event-handling",
      },
      {
        question: "How do you prevent a click on a child from reaching a parent's onClick?",
        options: [
          "e.preventDefault()",
          "e.stopPropagation()",
          "return false from the handler",
          "Set event.bubbles = false",
        ],
        correct: 1,
        explanation: "e.stopPropagation() stops the event from bubbling up the DOM tree, preventing parent handlers from firing. e.preventDefault() cancels the browser's default action (like form submission or link navigation) but doesn't stop bubbling.",
        reviewSlug: "event-handling",
      },

      // use-callback (2)
      {
        question: "If useCallback's dependency array changes on every render, what happens?",
        options: [
          "useCallback always returns the cached function",
          "useCallback recreates the function on every render — equivalent to not using useCallback",
          "React throws a warning",
          "The function is recreated but React skips re-renders",
        ],
        correct: 1,
        explanation: "useCallback only memoizes when dependencies are stable. If a dependency changes every render (e.g., an object or function created in render passed as a dep), useCallback recreates the callback every render — providing no benefit and adding overhead.",
        reviewSlug: "use-callback",
      },
      {
        question: "What does this code output the first time the button is clicked, then the second time?",
        code: `const [n, setN] = useState(0);
const getN = useCallback(() => n, []);
// Button: onClick={() => { setN(prev => prev + 1); console.log(getN()); }}`,
        options: ["1, 2", "0, 0 — stale closure captures n=0 forever", "0, 1", "1, 1"],
        correct: 1,
        explanation: "useCallback with [] creates the function once, closing over n=0. No matter how many times setN is called, getN always returns 0 — a stale closure. The displayed UI updates (n increments) but getN never reflects the new value.",
        reviewSlug: "use-callback",
      },

      // error-boundaries (2)
      {
        question: "What is a good granularity strategy for Error Boundaries?",
        options: [
          "One Error Boundary at the very root to catch everything",
          "Strategically placed boundaries around independent sections so one failure doesn't crash the whole app",
          "An Error Boundary around every single component",
          "No Error Boundaries — use try/catch everywhere instead",
        ],
        correct: 1,
        explanation: "Best practice is to place Error Boundaries around independent, isolatable sections of the UI — sidebars, widget panels, data-fetching components. Too coarse (one at root) means a small error crashes everything. Too fine (every component) is noisy overhead.",
        reviewSlug: "error-boundaries",
      },
      {
        question: "What information does componentDidCatch receive?",
        options: [
          "Only the error object",
          "The error object and an info object with componentStack",
          "The error object and the component's props",
          "Only a stack trace string",
        ],
        correct: 1,
        explanation: "componentDidCatch(error, info) receives the thrown error as the first argument and an info object as the second. info.componentStack is a string listing the component hierarchy at the point of the error — useful for debugging and error reporting.",
        reviewSlug: "error-boundaries",
      },

      // suspense (3)
      {
        question: "What is the role of a data-fetching library's integration with Suspense?",
        options: [
          "It wraps fetch calls in try/catch",
          "It throws a Promise during render when data isn't ready, fulfilling the Suspense contract",
          "It calls a Suspense callback when data resolves",
          "It renders the fallback UI directly",
        ],
        correct: 1,
        explanation: "Libraries like React Query, SWR, or Relay integrate with Suspense by throwing a Promise during the render phase when data isn't yet available. React catches the Promise, shows the nearest Suspense fallback, and re-renders the component when the Promise resolves.",
        reviewSlug: "suspense",
      },
      {
        question: "What is the purpose of React.lazy's argument?",
        options: [
          "A string URL to the component file",
          "A function that returns a Promise resolving to the module containing the component",
          "A component type to lazy-load",
          "A flag enabling or disabling code splitting",
        ],
        correct: 1,
        explanation: "React.lazy accepts a function that returns a dynamic import: `() => import('./Component')`. The function is called when the component first needs to render. The returned Promise resolves to a module object; React uses the default export as the component.",
        reviewSlug: "suspense",
      },
      {
        question: "What happens if the Promise thrown by a suspending component never resolves?",
        options: [
          "React retries automatically after 5 seconds",
          "The Suspense fallback shows indefinitely",
          "React unmounts the component",
          "An error is thrown after a timeout",
        ],
        correct: 1,
        explanation: "React has no built-in timeout for Suspense. If the Promise never resolves, the fallback shows forever. This is why production Suspense usage pairs with Error Boundaries — if the fetch rejects, the Error Boundary catches the error and shows an error state instead of an infinite spinner.",
        reviewSlug: "suspense",
      },

      // use-effect (2)
      {
        question: "What is the safest pattern for using async/await inside useEffect?",
        code: `useEffect(() => {
  // Pattern A: async function inside, then called
  async function load() {
    const data = await fetch('/api').then(r => r.json());
    setData(data);
  }
  load();
}, []);`,
        options: [
          "This is wrong — async/await is not allowed in effects",
          "This is correct — define async function inside the effect and call it",
          "Should use useEffect(async () => { ... }) instead",
          "Should move the async function outside the component",
        ],
        correct: 1,
        explanation: "useEffect's callback must not return a Promise (async functions return Promises). The correct pattern is to define an async function inside the effect and immediately call it. This keeps the effect callback synchronous while still using async/await inside the inner function.",
        reviewSlug: "use-effect",
      },
      {
        question: "What happens if you forget to include a function from props in a useEffect dependency array?",
        options: [
          "React throws a lint warning but still works correctly",
          "The effect may use a stale version of the function from a previous render",
          "The effect runs on every render",
          "The function is automatically included",
        ],
        correct: 1,
        explanation: "If a function from props is used inside useEffect but not listed as a dependency, the effect captures the function from the first render (or last time deps changed) — a stale closure. If the function's behavior depends on other state or props, the effect will use outdated behavior.",
        reviewSlug: "use-effect",
      },

      // functional-state (2)
      {
        question: "What happens when you mutate state directly?",
        code: `const [items, setItems] = useState([1, 2, 3]);
items.push(4); // direct mutation`,
        options: [
          "React detects the mutation and re-renders",
          "No re-render occurs — React doesn't know about the mutation",
          "An error is thrown",
          "React re-renders on the next tick",
        ],
        correct: 1,
        explanation: "React only re-renders when setState is called with a new value. Directly mutating state (pushing to an array, modifying an object property) changes the data but doesn't notify React. The UI stays stale. Always create a new array/object: setItems([...items, 4]).",
        reviewSlug: "functional-state",
      },
      {
        question: "What is the initial render output of this component?",
        code: `const [count, setCount] = useState(() => {
  console.log('init');
  return 42;
});`,
        options: [
          "'init' is logged on every render",
          "'init' is logged once; count starts at 42",
          "count starts at undefined until the function completes",
          "An error — lazy initializers must return primitives",
        ],
        correct: 1,
        explanation: "The lazy initializer function is called only once on mount. 'init' logs once, count is initialized to 42. On subsequent renders, the function is ignored — this is the entire point of the lazy form: avoid re-running expensive initialization.",
        reviewSlug: "functional-state",
      },

      // key-remounting (2)
      {
        question: "What happens to scroll position when you change a list item's key?",
        options: [
          "Scroll position is preserved automatically",
          "The item is unmounted and remounted, losing any scroll state within it",
          "React smoothly animates the scroll transition",
          "Only the DOM node changes; scroll position is preserved",
        ],
        correct: 1,
        explanation: "Changing a key causes a full unmount + remount. Any DOM state that React doesn't control — including scroll position within the item, focus state, and uncontrolled input values — is lost because the DOM node itself is destroyed and recreated.",
        reviewSlug: "key-remounting",
      },
      {
        question: "What is the best key to use for a list of database records?",
        options: [
          "The array index",
          "A random UUID generated on render",
          "The record's unique database ID",
          "The record's display name",
        ],
        correct: 2,
        explanation: "Database IDs are stable and globally unique — the perfect key. Array index breaks on reorder/filter. Random UUIDs cause remounts on every render. Display names may not be unique (two users named 'Alice'). The database ID gives React a stable, unique identity for each record.",
        reviewSlug: "key-remounting",
      },

      // render-effect-order (2)
      {
        question: "What is the commit phase in React's render cycle?",
        options: [
          "When React calls component functions to get JSX",
          "When React applies DOM changes and runs layout effects/effects",
          "When React serializes the virtual DOM to HTML",
          "When React validates props and state",
        ],
        correct: 1,
        explanation: "React's work splits into render phase (calling components, reconciling virtual DOM — can be interrupted) and commit phase (applying DOM mutations, then running useLayoutEffect, then useEffect — always synchronous and cannot be interrupted). Effects only run during the commit phase.",
        reviewSlug: "render-effect-order",
      },
      {
        question: "What is logged when this tree unmounts?",
        code: `function Parent() {
  useEffect(() => () => console.log('parent cleanup'), []);
  return <Child />;
}
function Child() {
  useEffect(() => () => console.log('child cleanup'), []);
  return null;
}`,
        options: [
          "parent cleanup → child cleanup",
          "child cleanup → parent cleanup",
          "Only child cleanup",
          "Only parent cleanup",
        ],
        correct: 0,
        explanation: "When a whole tree unmounts, React runs the cleanups top-down: Parent's cleanup ('parent cleanup') first, then Child's ('child cleanup'). Note it's the opposite of mount, where the child's effect runs before the parent's.",
        reviewSlug: "render-effect-order",
      },

      // context-providers (3)
      {
        question: "What is the difference between Context and prop drilling?",
        options: [
          "Context is slower than prop drilling",
          "Context makes values available to any descendant without passing through intermediate components; prop drilling threads props manually through each level",
          "Prop drilling is for primitive values; Context is for objects",
          "They are equivalent in React 18",
        ],
        correct: 1,
        explanation: "Prop drilling requires passing values as props through every intermediate component even if they don't need them. Context bypasses the middle layers — a Provider makes the value available, and any descendant can consume it directly with useContext, skipping the intermediates entirely.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is the stale context problem?",
        options: [
          "When a context value is too large to serialize",
          "When a component reads a context value but doesn't re-render when it changes because the context reference is stale",
          "When createContext is called more than once",
          "When a Provider unmounts before its consumers",
        ],
        correct: 1,
        explanation: "If context value comparison is somehow bypassed (e.g., the Provider doesn't re-render, or values are mutated instead of replaced), consumers may read stale data. The standard React context model avoids this by always comparing by reference — a new value object triggers consumer re-renders.",
        reviewSlug: "context-providers",
      },
      {
        question: "What is a common pattern to give context consumers access to both state and dispatch?",
        code: `const StateCtx = createContext(null);
const DispatchCtx = createContext(null);`,
        options: [
          "Put state and dispatch in a single context object",
          "Split into separate contexts — state consumers don't re-render when dispatch changes",
          "Use useRef for dispatch since it doesn't change",
          "Only use one context and pass a tuple [state, dispatch]",
        ],
        correct: 1,
        explanation: "Separating state and dispatch into two contexts is an optimization: dispatch (from useReducer or useCallback) is typically stable and rarely changes. Components that only need dispatch can consume DispatchCtx without re-rendering on every state change, reducing unnecessary renders.",
        reviewSlug: "context-providers",
      },
      {
        question: "What does useTransition return?",
        options: [
          "[isPending, startTransition]",
          "[transition, setTransition]",
          "[startTransition, isPending]",
          "A single startTransition function",
        ],
        correct: 0,
        explanation: "useTransition() returns [isPending, startTransition]. Wrap state updates inside startTransition to mark them as non-urgent. isPending is true while React is processing the transition, letting you show a loading indicator.",
        reviewSlug: "rendering-tracing",
      },
      {
        question: "What is logged when `id` changes from 1 to 2 on this component?",
        code: `function Item({ id }) {
  useEffect(() => {
    console.log('mount', id);
    return () => console.log('cleanup', id);
  }, []);
  return <div>{id}</div>;
}
// rendered as: <Item key={id} id={id} />`,
        options: [
          "mount 2",
          "cleanup 1 → mount 2",
          "mount 1 → mount 2",
          "cleanup 2 → mount 1",
        ],
        correct: 1,
        explanation: "Changing `key` unmounts the old instance (cleanup fires with captured id=1) and mounts a new one (effect fires with id=2). The sequence is always: old cleanup → new effect.",
        reviewSlug: "key-remounting",
      },
      {
        question: "What error does React throw if you call a hook inside a regular function (not a component or custom hook)?",
        code: `function helper() {
  const [x, setX] = useState(0); // called outside component
}`,
        options: [
          "TypeError: useState is not a function",
          "Invalid Hook Call — hooks can only be called inside function components or custom hooks",
          "ReferenceError: React is not defined",
          "No error — hooks work anywhere",
        ],
        correct: 1,
        explanation: "React enforces the Rules of Hooks at runtime. Calling useState (or any hook) outside a function component or custom hook throws 'Invalid Hook Call'. This is detected by React's internal hook dispatcher.",
        reviewSlug: "custom-hooks",
      },
    ],
  ],
};
