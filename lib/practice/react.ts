import type { PracticeSet } from "./types";

export const reactPractice: PracticeSet[] = [
  {
    slug: "component-identity",
    questions: [
      {
        question: "How does React decide whether to update an existing component or unmount and remount?",
        options: ["Based on the component's props", "Based on the key prop only", "Based on the component type at the same position in the tree", "Based on the component's display name"],
        correct: 2,
        explanation: "React compares the component type at each tree position. Same type → updates the existing instance. Different type → unmounts the old one and mounts a fresh one.",
      },
      {
        question: "What happens to useState values when a component remounts?",
        options: ["They persist from before the remount", "They reset to their initial values", "They are set to undefined", "The last setState value is kept"],
        correct: 1,
        explanation: "When a component remounts, it's a completely fresh instance. All useState values go back to their initial values — it's like the component appeared for the first time.",
      },
      {
        question: "Why is defining a component function inside another component bad?",
        options: ["It wastes memory on every render", "It creates a new function reference every render, so React sees a new type and remounts the child — losing its state", "It breaks prop types checking", "It prevents the child from re-rendering"],
        correct: 1,
        explanation: "React identifies components by their function reference. A function defined inside another is recreated on every render, so React sees a 'new' type each time and remounts the child — resetting all its state.",
      },
      {
        question: "Same component type at the same tree position, but with changed props — what happens?",
        options: ["A full remount", "An error is thrown", "State is preserved and props are updated", "A re-render is skipped entirely"],
        correct: 2,
        explanation: "Same type at the same position means React reuses the existing component instance and just passes it the new props. Internal state is never touched — it stays exactly as it was.",
      },
    ],
  },
  {
    slug: "rendering-tracing",
    questions: [
      {
        question: "What causes a React component to re-render?",
        options: ["Only direct setState calls within the component", "Only when its props change", "Its own state changing, its parent re-rendering, or a context it consumes changing", "Only when its key prop changes"],
        correct: 2,
        explanation: "A component re-renders when: its own state changes, its parent re-renders (children re-render by default unless memoized), or a context it consumes changes.",
      },
      {
        question: "Does a React re-render always update the browser DOM?",
        options: ["Yes — every re-render touches the DOM", "No — React diffs the new output against the previous and only applies actual changes", "Only if state changed", "Only if the component is not memoized"],
        correct: 1,
        explanation: "React reconciles (diffs) the new render output against the previous. Only real differences are applied to the DOM. Many re-renders result in zero DOM changes.",
      },
      {
        question: "State read inside an event handler reflects the value from which render?",
        options: ["The latest possible value at time of execution", "The value from the next scheduled render", "The render snapshot when the handler was created", "The initial render's value always"],
        correct: 2,
        explanation: "Each render creates a snapshot of state values. Event handlers close over the state from their render. Even if setState was called multiple times since, the handler reads its own render's snapshot.",
      },
      {
        question: "When does the code in a component's function body run?",
        options: ["Only on the first mount", "Asynchronously after the DOM updates", "Synchronously on every render", "Only when props change"],
        correct: 2,
        explanation: "Every render calls the entire function body synchronously — all variable declarations, computed values, and the returned JSX are re-evaluated each time.",
      },
    ],
  },
  {
    slug: "custom-hooks",
    questions: [
      {
        question: "What naming convention must all custom hooks follow?",
        options: ["Start with Hook", "Start with use", "Start with custom", "Start with with"],
        correct: 1,
        explanation: "Custom hooks must start with use (e.g. useCounter, useWindowSize). This lets React and linters enforce the rules of hooks and distinguish hooks from regular functions.",
      },
      {
        question: "Can a hook be called inside an if statement?",
        options: ["Yes, as long as the condition doesn't change", "Only if the condition is a constant", "No — hooks must always be called at the top level, unconditionally", "Only inside custom hooks"],
        correct: 2,
        explanation: "React tracks hooks by their call order. Conditional hooks break this order between renders, corrupting React's internal hook state. This is one of the core Rules of Hooks.",
      },
      {
        question: "If two components both call the same custom hook, what do they share?",
        options: ["The same state — changes in one affect the other", "The stateful logic, but each component gets its own isolated state", "A reference to the same state object", "Nothing — the hook is duplicated"],
        correct: 1,
        explanation: "Custom hooks share logic, not state. Each component that calls useCounter() gets its own independent counter. The logic is reused, the state is completely separate.",
      },
      {
        question: "What can a custom hook return?",
        options: ["Only state values", "Only a [state, setter] tuple", "Anything — values, objects, functions, arrays, or nothing", "Only void or undefined"],
        correct: 2,
        explanation: "A custom hook is just a function. It can return whatever makes sense for its use case — a single value, a tuple, a named object, callbacks, or nothing at all.",
      },
    ],
  },
  {
    slug: "event-handling",
    questions: [
      {
        question: "What does e.preventDefault() prevent in a form submit handler?",
        options: ["The event from bubbling to parent elements", "The browser's default page reload / navigation on submit", "setState from being called", "The component from re-rendering"],
        correct: 1,
        explanation: "Without preventDefault(), form submission causes the browser to navigate to the form's action URL and reload the page. preventDefault() stops this so your JavaScript can handle the submission.",
      },
      {
        question: "What's wrong with writing onClick={handleClick()}?",
        options: ["Nothing — both forms are equivalent", "It won't pass the event object", "It calls handleClick immediately during render instead of waiting for a click", "It passes the wrong `this` context"],
        correct: 2,
        explanation: "onClick expects a function reference to call later. handleClick() invokes it immediately and passes the return value. The correct form is onClick={handleClick} — no parentheses.",
      },
      {
        question: "In React 18, multiple setState calls in one event handler are:",
        options: ["Processed individually, causing multiple re-renders", "Batched — React performs a single re-render after the handler completes", "Executed asynchronously in separate tasks", "Only the last one is applied"],
        correct: 1,
        explanation: "React 18 automatic batching groups all setState calls within an event handler into a single re-render. This prevents intermediate render states and is more efficient.",
      },
      {
        question: "What type of event object does React pass to handlers like onChange and onClick?",
        options: ["The raw native browser Event", "A SyntheticEvent wrapping the native event", "A plain JavaScript object with event data", "An EventEmitter instance"],
        correct: 1,
        explanation: "React wraps native events in SyntheticEvent to normalize behavior across browsers. The API matches the native event interface (target, preventDefault, stopPropagation, etc.).",
      },
    ],
  },
  {
    slug: "use-callback",
    questions: [
      {
        question: "What does useCallback return?",
        options: ["The result of calling the function", "A memoized version of the function reference", "A Promise that resolves when the function runs", "A new function every render"],
        correct: 1,
        explanation: "useCallback returns the same function reference between renders, as long as the dependencies haven't changed. It doesn't call the function — it memoizes the reference to it.",
      },
      {
        question: "When does useCallback return a new function reference?",
        options: ["Every render, regardless of dependencies", "Never — it's always the same reference", "When a listed dependency changes", "Only on the first render"],
        correct: 2,
        explanation: "useCallback recreates the function only when a value in its dependency array changes. If all dependencies are stable, the same function reference is returned on every render.",
      },
      {
        question: "Why does a stable useCallback reference matter when the function is in a useEffect dependency array?",
        options: ["Effects don't care about function references", "It makes the effect run synchronously", "A new function reference triggers the effect to re-run — a stable one prevents unnecessary re-runs", "It prevents the effect from running at all"],
        correct: 2,
        explanation: "If a function is listed in useEffect's dependencies, React re-runs the effect every time that function's reference changes. useCallback prevents the reference from changing unnecessarily.",
      },
      {
        question: "If useCallback has an empty dependency array [], when is the function recreated?",
        options: ["Every render", "Every time props change", "Once on mount — never again", "Never, it's cached globally"],
        correct: 2,
        explanation: "An empty dependency array means no dependencies can change. React creates the function once on mount and returns the same reference forever — the same logic as useEffect with [].",
      },
    ],
  },
  {
    slug: "error-boundaries",
    questions: [
      {
        question: "Error boundaries must be what type of React component?",
        options: ["Function components with try/catch", "Class components", "Server components", "Components wrapped in Suspense"],
        correct: 1,
        explanation: "There is no hook-based equivalent for error boundaries. They require class components with the getDerivedStateFromError lifecycle method. Function components cannot be error boundaries.",
      },
      {
        question: "Which lifecycle method is responsible for triggering the fallback render?",
        options: ["componentDidCatch", "getDerivedStateFromError", "componentWillCatch", "renderFallback"],
        correct: 1,
        explanation: "getDerivedStateFromError is a static method called during the render phase. Return new state from it to show the fallback UI. componentDidCatch is called after and is for side effects like logging.",
      },
      {
        question: "Do error boundaries catch errors thrown inside event handlers?",
        options: ["Yes — all component errors are caught", "No — event handler errors must be caught with try/catch inside the handler", "Only if the handler is async", "Only in class component methods"],
        correct: 1,
        explanation: "Error boundaries only catch errors during rendering and in lifecycle methods. Event handlers run outside the render phase, so their errors don't propagate to the boundary — use try/catch there.",
      },
      {
        question: "When an error boundary catches an error, what does it replace in the DOM?",
        options: ["Only the specific component that threw", "The entire page", "The error boundary itself and its entire subtree", "The nearest parent component"],
        correct: 2,
        explanation: "The fallback UI replaces the entire subtree rooted at the error boundary component. This is why placing boundaries strategically (not just at the app root) keeps other parts of the UI functional.",
      },
    ],
  },
  {
    slug: "suspense",
    questions: [
      {
        question: "What does Suspense show while a lazy component is loading?",
        options: ["null — nothing renders", "An empty div placeholder", "Whatever you pass to the fallback prop", "A built-in React loading spinner"],
        correct: 2,
        explanation: "Suspense shows whatever element you pass to its fallback prop while the lazy component's import() Promise is pending. Once resolved, it swaps the fallback for the actual component.",
      },
      {
        question: "Does fetch() called inside useEffect trigger the Suspense fallback?",
        options: ["Yes — all async operations trigger Suspense", "No — useEffect runs after render, so Suspense can't intercept it", "Only if the fetch uses a Suspense-compatible library", "Only if the component is wrapped in React.lazy"],
        correct: 1,
        explanation: "Suspense only activates for async work triggered during the render phase. useEffect runs after the DOM is committed, so it's invisible to Suspense. Manage your own loading state with useState for useEffect data fetching.",
      },
      {
        question: "Where must a Suspense boundary be placed relative to a lazy component?",
        options: ["At the application root only", "Anywhere in the tree as long as one exists", "As an ancestor of the lazy component in the tree", "As a sibling of the lazy component"],
        correct: 2,
        explanation: "A lazy component walks up the tree looking for the nearest Suspense ancestor. If none is found, React throws an error. The boundary must be somewhere above the lazy component.",
      },
      {
        question: "React.lazy() accepts what argument?",
        options: ["A component name string", "A function that returns a dynamic import() Promise", "A direct import() call", "A preloaded module object"],
        correct: 1,
        explanation: "React.lazy(() => import('./Component')) — the argument is a function (not a direct import) that returns a Promise. React calls this function when the component first renders.",
      },
    ],
  },
  {
    slug: "use-effect",
    questions: [
      {
        question: "What does an empty dependency array [] mean for useEffect?",
        options: ["Run after every render", "Run only when the component unmounts", "Run once after the first render, then never again", "Never run"],
        correct: 2,
        explanation: "An empty array means 'no dependencies that can change.' The effect runs once after the initial render. It's the equivalent of componentDidMount in class components.",
      },
      {
        question: "Why does React run effects twice on mount in development mode?",
        options: ["It's a known React bug that hasn't been fixed", "To test for race conditions automatically", "Strict Mode double-invokes effects to surface effects that don't clean up properly", "To improve hydration performance"],
        correct: 2,
        explanation: "React Strict Mode mounts → runs effect → runs cleanup → remounts → runs effect again. This surfaces effects that break when cleanup isn't handled. In production, effects run once.",
      },
      {
        question: "What does returning a function from a useEffect do?",
        options: ["Starts a new effect", "Cancels the current effect immediately", "Registers a cleanup that runs before the next effect and on unmount", "Returns a value to the calling component"],
        correct: 2,
        explanation: "The returned function is the cleanup. React calls it before running the effect again (when deps change) and when the component unmounts. Use it for cancelling subscriptions, clearing timers, removing listeners.",
      },
      {
        question: "Which values must be listed in the useEffect dependency array?",
        options: ["Only primitive values used in the effect", "Only state values", "Any value from component scope (props, state, variables) that is used inside the effect", "Static constants defined outside the component"],
        correct: 2,
        explanation: "Any value from the component scope used in the effect must be in the array — otherwise the effect reads stale values. Static values defined outside the component (module-level constants) don't need to be listed.",
      },
    ],
  },
  {
    slug: "functional-state",
    questions: [
      {
        question: "If count is 0 and you call setCount(count + 1) twice in the same handler, what is count after the re-render?",
        options: ["2", "1", "0", "It throws an error"],
        correct: 1,
        explanation: "Both calls read count=0 from the same render snapshot. Both compute 0+1=1. React batches them and sets count to 1, not 2. Use the updater function to avoid this.",
      },
      {
        question: "If count is 0 and you call setCount(prev => prev + 1) twice in the same handler, what is count after the re-render?",
        options: ["1", "0", "2", "3"],
        correct: 2,
        explanation: "The updater function receives the latest queued state. First call: prev=0, returns 1. Second call: prev=1, returns 2. React chains them correctly — count becomes 2.",
      },
      {
        question: "When should you use the functional updater form setCount(prev => ...)?",
        options: ["Never — it's just an alternative style", "Always, as a habit", "When the new state depends on the previous state value", "Only inside async functions"],
        correct: 2,
        explanation: "Use the updater form whenever the new state is based on the previous state (incrementing, toggling, appending to an array). It guarantees you get the latest value, not a stale snapshot.",
      },
      {
        question: "Why can state values in event handlers become stale?",
        options: ["React has a known delay in updating state", "Closures capture the state values from the render when the handler was created", "setState is always asynchronous", "The event queue delays state updates"],
        correct: 1,
        explanation: "Every render creates a new closure over that render's state values. If a handler is called after several re-renders, it still reads the state from when it was originally defined — which may no longer be current.",
      },
    ],
  },
  {
    slug: "key-remounting",
    questions: [
      {
        question: "What happens when a component's key prop changes?",
        options: ["Props are silently re-read", "The component updates with the new key value", "The component is fully unmounted and a fresh one is mounted in its place", "A re-render is skipped"],
        correct: 2,
        explanation: "Changing a key tells React this is a different component. It unmounts the old one (running cleanup) and mounts a brand new one, resetting all state to initial values.",
      },
      {
        question: "Why should you avoid using array index as a key for a list that can reorder?",
        options: ["Indexes are too slow to compare", "Indexes start at 0 which React reserves", "React matches components by key — reordering changes which item maps to which index, causing state to bleed between items", "String keys are required"],
        correct: 2,
        explanation: "When items reorder, the index-to-item mapping changes. React still thinks index 0 is the same 'component' as before — but it's now a different item. State from the old item at that index bleeds into the new one.",
      },
      {
        question: "What is the idiomatic React way to reset a child component's state from the parent?",
        options: ["Call a reset() method on the child via a ref", "Pass a reset prop and handle it in a useEffect inside the child", "Change the child's key prop", "Unmount and remount manually with a boolean flag"],
        correct: 2,
        explanation: "Giving the child a new key value causes React to unmount it and mount a fresh copy with reset state. This is the cleanest approach — no reset logic needed inside the child at all.",
      },
      {
        question: "Keys must be unique among what scope?",
        options: ["All components in the entire app", "All components of the same type", "Sibling elements within the same list", "All components in the same file"],
        correct: 2,
        explanation: "Keys only need to be unique among sibling elements in the same array/list. The same key value can appear in entirely separate lists without any conflict.",
      },
    ],
  },
  {
    slug: "render-effect-order",
    questions: [
      {
        question: "In a parent-child tree, whose useEffect fires first?",
        options: ["The parent's", "The child's", "They fire simultaneously", "Whichever is defined first in the file"],
        correct: 1,
        explanation: "React commits from the bottom of the tree upward. Child effects run before parent effects. Children are fully set up before the parent's effect fires.",
      },
      {
        question: "What runs before the new effect fires when a dependency changes?",
        options: ["Nothing — the new effect fires immediately", "The parent component's effect", "The cleanup function from the previous effect run", "A forced synchronous re-render"],
        correct: 2,
        explanation: "The sequence is: render → commit DOM → run previous cleanup → run new effect. React always cleans up the old effect before running the new one.",
      },
      {
        question: "What is the render phase in React's execution model?",
        options: ["When React writes updates to the real DOM", "When React calls your component functions to compute what the UI should look like — no DOM changes here", "When effects run after the DOM update", "When state is committed and made permanent"],
        correct: 1,
        explanation: "The render phase is React calling your component functions to compute the output. It's pure — no DOM mutations happen. The DOM is only updated in the commit phase that follows.",
      },
      {
        question: "React Strict Mode calls component functions twice in development. Why?",
        options: ["To profile performance automatically", "To simulate server-side rendering", "To surface render-phase side effects — pure renders should produce the same output both times", "To pre-warm the component cache"],
        correct: 2,
        explanation: "If a component has side effects in the render phase (which it shouldn't), calling it twice will expose inconsistencies. Pure render functions are unaffected — they produce the same output every time.",
      },
    ],
  },
  {
    slug: "context-providers",
    questions: [
      {
        question: "What problem does Context solve?",
        options: ["Slow re-renders in large component trees", "Prop drilling — passing data through many intermediate components that don't use it themselves", "Sharing state between unrelated apps", "Replacing useState for all state management"],
        correct: 1,
        explanation: "Prop drilling is passing props through many intermediate layers just to reach a deeply nested consumer. Context lets any component in the subtree read the value directly — no intermediaries needed.",
      },
      {
        question: "When is the default value passed to createContext(defaultValue) actually used?",
        options: ["As the Provider's starting value", "When the Provider's value prop is null", "Only when no Provider exists above the consumer in the tree", "When value prop is omitted on the Provider"],
        correct: 2,
        explanation: "The createContext default is a pure fallback for consumers outside any Provider. If a Provider exists anywhere above the consumer, the Provider's value is used — not the default.",
      },
      {
        question: "What triggers a re-render in components that consume a context?",
        options: ["Any state change anywhere in the app", "Only when the consuming component itself re-renders", "When the Provider's value prop changes", "When createContext is called again"],
        correct: 2,
        explanation: "All components consuming a context re-render when the Provider's value prop changes. This is why object literals as the value prop can cause unnecessary re-renders — a new object is a new reference every render.",
      },
      {
        question: "With nested Providers for the same context, which value does a consumer receive?",
        options: ["The outermost Provider's value", "The first Provider defined in the file", "The nearest ancestor Provider's value", "The highest value numerically"],
        correct: 2,
        explanation: "A consumer reads from its nearest Provider ancestor. Nested Providers override outer ones for all components in their subtree — the closest one always wins.",
      },
    ],
  },
];
