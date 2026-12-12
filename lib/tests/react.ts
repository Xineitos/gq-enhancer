import type { TopicTestSet } from "./types";

export const reactTests: TopicTestSet[] = [
  {
    slug: "component-identity",
    variants: [
      [
        {
          question: "What happens when isAdmin changes from true to false?",
          code: `function App({ isAdmin }) {
  return isAdmin ? <AdminPanel /> : <UserPanel />;
}`,
          options: ["AdminPanel updates with new props", "AdminPanel is unmounted, UserPanel is mounted fresh", "Both components are updated", "Nothing — React skips the re-render"],
          correct: 1,
          explanation: "React sees a different type at the same position (AdminPanel vs UserPanel). Different type = unmount old, mount new. AdminPanel's state is lost.",
          reviewSlug: "component-identity",
        },
        {
          question: "What happens to Counter's internal state when isAdmin toggles?",
          code: `function App({ isAdmin }) {
  return (
    <div>
      {isAdmin ? <Counter color="red" /> : <Counter color="blue" />}
    </div>
  );
}`,
          options: ["Counter remounts and resets state each toggle", "Counter state is preserved — same type, same position, only props change", "Counter throws — it can't have conditional props", "Both versions of Counter exist simultaneously"],
          correct: 1,
          explanation: "Both branches render a Counter — the same type at the same position. React reuses the existing Counter instance and just updates the color prop. State is never touched.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the bug here?",
          code: `function Parent() {
  const data = useFetch('/api');

  function Child() {   // defined inside Parent
    return <div>{data}</div>;
  }

  return <Child />;
}`,
          options: ["Child can't access data from the parent", "Child is a new function reference every render — React remounts it every time", "The function name 'Child' conflicts with HTML", "data may be undefined"],
          correct: 1,
          explanation: "Defining Child inside Parent creates a new function reference on every render. React sees a new type each render and remounts Child every time — losing its state and hurting performance.",
          reviewSlug: "component-identity",
        },
        {
          question: "When does React unmount and remount a component?",
          options: ["Every time props change", "Only when you call ReactDOM.unmountComponentAtNode", "When a different component type is rendered at the same tree position", "When the component throws an error"],
          correct: 2,
          explanation: "React unmounts when the type at a position changes. The key prop changing also causes a remount. Prop changes alone only update — they never cause a remount.",
          reviewSlug: "component-identity",
        },
        {
          question: "What does 'remounted' mean for useState values?",
          options: ["They persist and are available in the new instance", "They reset to their initial values — the new instance starts fresh", "They transfer to the nearest parent", "They are stored in a cache"],
          correct: 1,
          explanation: "Remounting destroys the existing component instance. All useState values, refs, and effects are cleaned up. The new instance starts with its initial useState values.",
          reviewSlug: "component-identity",
        },
        {
          question: "What happens to Counter's state when an extra wrapper div is added?",
          code: `// Before:
<Counter />

// After refactor — wrapped in a div:
<div>
  <Counter />
</div>`,
          options: ["State is lost — Counter is at a different position", "State persists — the same Counter is reused", "State resets only if div has a key", "State is moved into the div"],
          correct: 1,
          explanation: "Adding a wrapper div changes Counter's position in the tree, but React still identifies it as the same component type at a consistent location during a re-render of the same parent. State is preserved. A remount only occurs when the type at a position changes.",
          reviewSlug: "component-identity",
        },
        {
          question: "What happens when isLoaded changes from false to true?",
          code: `function App({ isLoaded }) {
  return isLoaded ? <Dashboard /> : null;
}`,
          options: ["Dashboard updates its props", "Dashboard mounts fresh — null was at that position before, not a component", "Nothing — React skips the render", "Dashboard is recycled from cache"],
          correct: 1,
          explanation: "null at a position means nothing was mounted there. When isLoaded becomes true, React mounts Dashboard for the first time at that position — it's not an update of an existing instance.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the key rule about component identity and sibling order?",
          code: `// Render A:
<>
  <Counter />
  <input />
</>

// Render B (Counter removed):
<>
  <input />
</>`,
          options: ["The input keeps its value — same type", "The input loses its value — it was at index 1, now at index 0 (different position)", "React moves the input to preserve state", "Only keyed components preserve state across position changes"],
          correct: 1,
          explanation: "React matches components by position. The input was at position 1; after Counter is removed it's at position 0. That's a different position — React mounts a new input, losing any typed value.",
          reviewSlug: "component-identity",
        },
        {
          question: "Does the key prop on a non-list component serve any purpose?",
          code: `function App({ tab }) {
  return <ProfileForm key={tab} />;
}`,
          options: ["No — key is only for list items", "Yes — it forces ProfileForm to remount when tab changes, resetting state", "Yes — it passes tab to ProfileForm as a prop", "No — key is ignored outside of map()"],
          correct: 1,
          explanation: "key works anywhere, not just in lists. Using key={tab} means changing tab produces a new key — React treats it as a different component and remounts ProfileForm with fresh state. This is an intentional reset technique.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is wrong with using the component's output as its identity?",
          code: `// Two different functions that return the same JSX
const A = () => <div>hello</div>;
const B = () => <div>hello</div>;

// Switching between them
isA ? <A /> : <B />`,
          options: ["Nothing — React identifies by output, so it reuses the DOM", "React identifies by the function reference (type), not the output — switching causes a remount even though JSX looks the same", "React throws when two functions return identical JSX", "Only class components are identified by reference"],
          correct: 1,
          explanation: "React cares about the type (the function reference), not the rendered output. A and B are different functions — switching between them causes a remount even if they produce identical DOM.",
          reviewSlug: "component-identity",
        },
      ],
      [
        {
          question: "What happens on every render here?",
          code: `function List({ items }) {
  const Row = ({ item }) => <li>{item}</li>; // inside List

  return <ul>{items.map(i => <Row key={i} item={i} />)}</ul>;
}`,
          options: ["Row is memoized automatically", "Row is a new component type every render — every list item remounts", "This is fine — React handles inline components", "TypeError — components can't be defined in JSX"],
          correct: 1,
          explanation: "Row is recreated on every List render. React sees a new type each time and remounts every Row — losing state and causing unnecessary DOM updates. Define Row outside List.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the output behavior?",
          code: `function App({ step }) {
  if (step === 1) return <Form key="step1" />;
  if (step === 2) return <Form key="step2" />;
  return null;
}`,
          options: ["Form state persists between steps because it's the same component type", "Form remounts on every step change because the key changes", "key is ignored for the same component type", "Form is memoized via the key prop"],
          correct: 1,
          explanation: "Even with the same type (Form), changing the key causes React to treat it as a different component. It unmounts and remounts with fresh state on every step change.",
          reviewSlug: "component-identity",
        },
        {
          question: "Which rule of component identity is violated here?",
          code: `const getComponent = (type) => {
  if (type === 'a') return () => <div>A</div>;
  return () => <div>B</div>;
};

function Parent({ type }) {
  const Comp = getComponent(type);
  return <Comp />;
}`,
          options: ["Conditional rendering isn't allowed", "Comp is a new function reference on every render — React remounts on every render", "getComponent returns the wrong type", "Components must be named"],
          correct: 1,
          explanation: "getComponent creates a new function each call. Comp is a new type every render. React remounts the component every single time Parent renders.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is 'component identity' in React?",
          options: ["The component's display name", "How React determines if the same component is being rendered or a different one — based on type and position", "The component's prop types", "The component's internal state"],
          correct: 1,
          explanation: "Component identity is React's algorithm for determining whether to update an existing instance or mount a new one. It compares the component type at each position in the tree.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the fix for the inner-component bug?",
          code: `// BAD
function Parent({ data }) {
  function Child() { return <div>{data}</div>; }
  return <Child />;
}`,
          options: ["Wrap Child in React.memo", "Move Child outside of Parent and pass data as a prop", "Use useCallback to stabilize Child", "Replace Child with a plain div"],
          correct: 1,
          explanation: "Move Child outside Parent so it has a stable function reference. Pass data as a prop. React will now correctly identify Child as the same type across renders.",
          reviewSlug: "component-identity",
        },
        {
          question: "Does wrapping a component in React.memo affect whether it remounts on key change?",
          code: `const MemoChild = React.memo(function Child() {
  return <div>child</div>;
});

// Parent changes key from 1 to 2:
<MemoChild key={version} />`,
          options: ["React.memo prevents the remount — it skips re-renders when props haven't changed", "Key change always remounts regardless of React.memo", "React.memo makes the key irrelevant", "It depends on the memo comparison function"],
          correct: 1,
          explanation: "React.memo only prevents re-renders when props are unchanged. A key change is a remount instruction — React destroys the old instance and mounts a new one. React.memo has no influence on this.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the position of each component in this tree?",
          code: `function App({ showA }) {
  return (
    <div>
      {showA && <A />}
      <B />
    </div>
  );
}`,
          options: ["A is always at position 0; B is always at position 1", "B is at position 0 when showA is false, position 1 when showA is true", "A and B share position 0", "Positions are determined by render order, not JSX order"],
          correct: 1,
          explanation: "When showA is false, A renders nothing (false is not mounted), so B occupies position 0 in the div's children. When showA is true, A is at position 0 and B at position 1. This positional shift causes B to remount.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the correct fix to prevent B from remounting in the previous question?",
          code: `function App({ showA }) {
  return (
    <div>
      {showA && <A />}
      <B />
    </div>
  );
}`,
          options: ["Use key={showA} on B", "Replace {showA && <A />} with {showA ? <A /> : null}", "Wrap A in React.memo", "Move B before A in the JSX"],
          correct: 1,
          explanation: "Using an explicit null placeholder ({showA ? <A /> : null}) keeps a consistent slot at position 0, so B remains at position 1 regardless of showA. B's position and type don't change — no remount.",
          reviewSlug: "component-identity",
        },
        {
          question: "Can you read the key prop inside a component?",
          code: `function Item({ id, key }) {
  return <li>id: {id}, key: {key}</li>;
}

<Item key="k1" id="1" />`,
          options: ["Yes — key is passed like any other prop", "No — key is reserved by React; it won't appear in props. key will be undefined inside Item", "Yes, but only as this.props.key in class components", "Yes — key is available as props.children.key"],
          correct: 1,
          explanation: "key is a special reserved prop consumed by React for reconciliation. It is never passed through to the component as a prop. If you need the value inside, pass it as a separate prop (e.g. id).",
          reviewSlug: "component-identity",
        },
        {
          question: "What happens when you switch between components of the same display name but different references?",
          code: `// moduleA.tsx
export const Widget = () => <div>A</div>;

// moduleB.tsx
export const Widget = () => <div>B</div>;

// App — dynamically switches which Widget is used
const W = useModuleA ? WidgetA : WidgetB;
return <W />;`,
          options: ["React sees the same display name and preserves state", "React sees different function references — W remounts when useModuleA toggles", "Only one Widget is kept in memory at a time", "React throws a duplicate component name error"],
          correct: 1,
          explanation: "React identifies types by reference, not by name. WidgetA and WidgetB are different function objects regardless of their display name. Toggling between them causes a remount.",
          reviewSlug: "component-identity",
        },
      ],
      [
        {
          question: "What happens to Form's input state when user changes?",
          code: `function App({ userId }) {
  return <Form userId={userId} />;
}`,
          options: ["Form resets because userId changed", "Form state persists — same type, same position, only prop changed", "Form unmounts and remounts", "TypeError — Form can't receive userId"],
          correct: 1,
          explanation: "Same component type at the same position: React updates props but preserves state. The form input values, focus state, etc. all persist even though userId changed.",
          reviewSlug: "component-identity",
        },
        {
          question: "How do you force Form to reset its state when userId changes?",
          code: `function App({ userId }) {
  return <Form userId={userId} />;
  // Form has internal state you want reset
}`,
          options: ["Pass reset={true} to Form", "Call Form.reset() from a ref", "Add key={userId} to Form", "Wrap Form in a React.memo"],
          correct: 2,
          explanation: "Adding key={userId} means when userId changes, the key changes. React sees a 'new' component and remounts it — resetting all state. This is the idiomatic approach.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the same position rule?",
          options: ["Components at the same DOM depth behave identically", "React uses the position in the JSX tree (combined with type) to determine component identity — same position + same type = update, not remount", "Components must be in the same file", "Sibling components share state"],
          correct: 1,
          explanation: "React tracks components by their type at their position in the JSX tree. Same type + same position = reuse existing instance (update). Different type or different position = new instance (remount).",
          reviewSlug: "component-identity",
        },
        {
          question: "What is logged on the second render (after count changes)?",
          code: `function Counter() {
  const [count, setCount] = useState(0);
  console.log('rendered, count:', count);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}`,
          options: ["Nothing — React skips logging on updates", "'rendered, count: 0' — the render snapshot is from initial", "'rendered, count: 1' — count reflects the new value", "TypeError"],
          correct: 2,
          explanation: "On the second render, useState returns the updated value (1). The function body runs with the new state, so console.log captures the current count: 1.",
          reviewSlug: "component-identity",
        },
        {
          question: "Does the type check use the function name or the function reference?",
          code: `// Two separate functions with the same name
const A = () => <div>A</div>;
const B = () => <div>B</div>;
// Both happen to log as 'anonymous'`,
          options: ["The name — React uses display name to identify components", "The reference — React uses the actual function/class object as the identity", "Either — React checks both", "Neither — React uses a component ID"],
          correct: 1,
          explanation: "React identifies component types by their reference (the actual function or class object), not by name. Two functions with the same name but different references are different types.",
          reviewSlug: "component-identity",
        },
        {
          question: "What happens when a parent component remounts — does that remount its children too?",
          options: ["No — children are independent and preserve their state", "Yes — when a parent remounts, its entire subtree is destroyed and rebuilt from scratch", "Only children with no state are rebuilt", "Children remount only if they have the same key as before"],
          correct: 1,
          explanation: "A remount destroys the entire subtree rooted at the remounting component. All descendants are unmounted, and when the parent mounts again, all children start fresh. State in every descendant is lost.",
          reviewSlug: "component-identity",
        },
        {
          question: "How does React.StrictMode affect component mounting in development?",
          options: ["It prevents components from mounting more than once", "It intentionally mounts every component twice (mount → unmount → mount) to surface missing cleanups", "It prevents remounts triggered by key changes", "It has no effect on mounting behavior"],
          correct: 1,
          explanation: "In development, Strict Mode mounts every component, unmounts it, then remounts it. This surfaces effects that don't clean up properly. The double-mount only happens in dev, not production.",
          reviewSlug: "component-identity",
        },
        {
          question: "What determines whether React updates an existing component or mounts a new one?",
          options: ["Whether props changed", "Whether the component's output is different from last render", "The component type at the same position in the tree", "The component's key prop alone"],
          correct: 2,
          explanation: "React's reconciliation algorithm checks the type (function/class reference) at each position. Same type = update existing instance (preserving state). Different type = unmount old, mount new. Key changes override this, forcing a remount even for the same type.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the result of this step-based rendering pattern?",
          code: `function App({ step }) {
  return (
    <div>
      {step === 1 && <StepOne />}
      {step === 2 && <StepTwo />}
      {step === 3 && <StepThree />}
    </div>
  );
}`,
          options: ["All three steps are rendered simultaneously but only one is visible", "Only the active step is rendered; the others are null — their state is lost when inactive", "Steps persist in memory even when their condition is false", "step === 2 would need key={2} to work"],
          correct: 1,
          explanation: "Each {condition && <Component />} renders null when false. null means nothing is mounted. When you switch from step 1 to step 2, StepOne unmounts (state lost) and StepTwo mounts fresh. No state is preserved between steps.",
          reviewSlug: "component-identity",
        },
        {
          question: "What is the most precise definition of 'component identity' in React?",
          options: ["The component's displayName property", "React's determination of whether a component in the new render is the same instance as one from the previous render, based on type + position + key", "The unique ID assigned internally by React Fiber", "The combination of the component's props"],
          correct: 1,
          explanation: "Component identity is React's algorithm: for each position in the tree, compare the type (and key if present). Same type + same key (or no key) = same instance, update it. Otherwise, destroy old and create new.",
          reviewSlug: "component-identity",
        },
      ],
    ],
  },
  {
    slug: "rendering-tracing",
    variants: [
      [
        {
          question: "How many times does Child render?",
          code: `function Child() {
  console.log('child render');
  return <div>child</div>;
}

function Parent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <Child />
    </>
  );
}
// User clicks the button 3 times`,
          options: ["Once — Child has no state", "4 times — initial + 3 re-renders from Parent", "3 times — only on button clicks", "0 — Child is memoized"],
          correct: 1,
          explanation: "By default, when a parent re-renders, all its children re-render too. Child re-renders on mount (1) + 3 times from Parent's state changes = 4 total.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What does count log in the handler?",
          code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(10);
    console.log(count); // ?
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
          options: ["10 — setState updates immediately", "0 — count is the snapshot from this render", "undefined", "TypeError"],
          correct: 1,
          explanation: "setCount doesn't mutate count in the current render. count is the value from when this render's handleClick was created: 0. The re-render will have count = 10.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What triggers a re-render?",
          options: ["Only direct useState setter calls", "Only when props from the parent change", "Own state changes, parent re-rendering, or a consumed context changing", "Only when the component is manually refreshed"],
          correct: 2,
          explanation: "A component re-renders when: (1) its own state changes via a setter, (2) its parent re-renders (unless memoized), or (3) a context it consumes changes.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is a 'render snapshot'?",
          options: ["A screenshot of the component's UI", "The frozen state values captured during a render — they don't change during that render", "React's internal virtual DOM copy", "A cached previous render result"],
          correct: 1,
          explanation: "Each render captures current state/props values. These values are fixed for that render's event handlers and effects — setState doesn't mutate them. The next render gets new values.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is logged?",
          code: `function Message({ count }) {
  const doubled = count * 2;
  return <p>{doubled}</p>;
}

// Parent renders <Message count={5} />`,
          options: ["Nothing — there is no console.log", "5", "10", "undefined"],
          correct: 0,
          explanation: "There is no console.log in Message. It just renders <p>10</p>. doubled = 5 * 2 = 10, but nothing is logged.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "How does React.memo affect Child renders?",
          code: `const Child = React.memo(function Child({ label }) {
  console.log('child render');
  return <div>{label}</div>;
});

function Parent() {
  const [count, setCount] = useState(0);
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <Child label="hello" />
    </>
  );
}
// User clicks the button 3 times`,
          options: ["4 times — memo doesn't prevent renders triggered by parent", "1 time — memo prevents all re-renders", "3 times — memo skips the initial render", "1 time — label never changes so memo skips every re-render after mount"],
          correct: 3,
          explanation: "React.memo compares props with Object.is. label is always 'hello' — it never changes. After the initial render, memo prevents every re-render. Child renders once total.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What happens when setState is called with the same value?",
          code: `const [count, setCount] = useState(5);

function handleClick() {
  setCount(5); // same as current
}`,
          options: ["Component re-renders with count = 5", "React bails out — same value means no re-render", "An error is thrown — no-op state changes are forbidden", "count is reset to its initial value"],
          correct: 1,
          explanation: "React uses Object.is to compare the new value to the current state. If they're the same (5 === 5), React bails out and skips the re-render entirely.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is a 'pure render' in React?",
          options: ["A render that produces no side effects and always returns the same output for the same props/state", "A render that doesn't update the DOM", "A render that uses React.PureComponent", "A render with no children"],
          correct: 0,
          explanation: "A pure render means the component function: (1) produces no side effects (no fetch, no mutations), and (2) returns the same output for the same inputs. This is why React.StrictMode double-invokes renders — to detect impurity.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is the reconciliation algorithm's primary optimization?",
          options: ["Skipping re-renders with React.memo automatically", "Assuming components at the same position with the same type are the same — only updating props, not remounting", "Batching all state updates", "Using Web Workers for diffing"],
          correct: 1,
          explanation: "Reconciliation's core optimization is: same type at same position = update (don't remount). React assumes these are the same component and only passes new props. This is O(n) instead of O(n³) tree diffing.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is logged after clicking the button?",
          code: `function App() {
  const [n, setN] = useState(0);
  console.log('rendering, n =', n);

  return (
    <button onClick={() => {
      setN(1);
      setN(1);
    }}>
      click
    </button>
  );
}`,
          options: ["Logs 'rendering, n = 0' once on mount, 'rendering, n = 1' twice on click", "Logs 'rendering, n = 0' once on mount, 'rendering, n = 1' once on click", "Logs 'rendering, n = 1' twice because two setN calls", "Logs nothing on click — same value"],
          correct: 1,
          explanation: "React batches both setN(1) calls — one re-render. The second setN(1) is a no-op since n is already 1. So clicking logs 'rendering, n = 1' once.",
          reviewSlug: "rendering-tracing",
        },
      ],
      [
        {
          question: "Does a re-render always update the browser DOM?",
          options: ["Yes — every re-render touches the DOM", "No — React diffs the new output against the previous and only applies real changes", "Only if state actually changed", "Only if the component returns different JSX types"],
          correct: 1,
          explanation: "React reconciles (diffs) the new render output against the previous. Only actual differences are applied to the real DOM. Many re-renders result in zero DOM changes.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is logged on click?",
          code: `function App() {
  const [n, setN] = useState(0);

  function handleClick() {
    setN(n + 1);
    setN(n + 1);
    setN(n + 1);
  }

  return <button onClick={handleClick}>{n}</button>;
}`,
          options: ["The button shows 3", "The button shows 1", "The button shows 0", "TypeError"],
          correct: 1,
          explanation: "All three setN calls read the same render's n (0). They all compute 0+1=1. React batches them into a single update. After the click, n is 1, not 3.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is React Strict Mode's render-phase behavior?",
          options: ["It disables re-renders for performance", "It calls component functions twice per render to surface render-phase side effects", "It prevents state updates during rendering", "It enables concurrent mode automatically"],
          correct: 1,
          explanation: "React Strict Mode calls component functions twice in development to help detect unintentional side effects in the render phase. Pure renders are unaffected — they produce the same output both times.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is React's reconciliation?",
          options: ["The process of re-running all effects", "The algorithm React uses to diff new render output against previous and determine minimal DOM changes", "The process of batching state updates", "How React schedules renders"],
          correct: 1,
          explanation: "Reconciliation is React's diffing algorithm. It compares the new render output tree with the previous one and figures out the minimal set of DOM updates needed.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is logged?",
          code: `function Display({ value }) {
  console.log('render:', value);
  return <span>{value}</span>;
}

// First: <Display value={1} />
// Then parent re-renders, still: <Display value={1} />`,
          options: ["'render: 1' once", "'render: 1' twice", "Nothing on the second render", "It depends on React.memo"],
          correct: 1,
          explanation: "By default, when a parent re-renders, children re-render too — even if props didn't change. Without React.memo, Display re-renders both times and logs 'render: 1' twice.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is logged when React.memo receives an object prop?",
          code: `const Child = React.memo(function Child({ config }) {
  console.log('child render');
  return <div>{config.label}</div>;
});

function Parent() {
  const [n, setN] = useState(0);
  return (
    <>
      <button onClick={() => setN(c => c + 1)}>+</button>
      <Child config={{ label: 'hello' }} />
    </>
  );
}
// User clicks 3 times`,
          options: ["Once — React.memo skips when config hasn't changed", "4 times — React.memo can't prevent this because config is a new object reference each render", "3 times — skips initial render", "0 times — memo caches all renders"],
          correct: 1,
          explanation: "React.memo uses Object.is by default. { label: 'hello' } creates a new object reference every render. Object.is({}, {}) is false — different references. Memo sees a changed prop and re-renders Child every time.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is the difference between React.memo and useMemo?",
          options: ["They are identical — both memoize components", "React.memo memoizes a component (prevents re-renders); useMemo memoizes a computed value inside a render", "useMemo wraps components; React.memo wraps values", "React.memo is for class components; useMemo is for function components"],
          correct: 1,
          explanation: "React.memo is a higher-order component that wraps a component and prevents re-renders when props haven't changed. useMemo is a hook that caches a computed value during the render phase.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is 'tearing' in React concurrent mode?",
          options: ["A component that renders incorrectly due to a bug", "When different parts of the UI show inconsistent snapshots of the same state due to concurrent rendering", "When CSS styles conflict between components", "When effects and renders overlap"],
          correct: 1,
          explanation: "Tearing occurs in concurrent rendering when React pauses a render, the state changes, and different parts of the UI end up showing different values of the same state. React 18's concurrent features prevent tearing for React-managed state.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is logged in React 18 when setState is called inside a setTimeout?",
          code: `function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  console.log('render');

  function handleClick() {
    setTimeout(() => {
      setA(1);
      setB(1);
    }, 100);
  }

  return <button onClick={handleClick}>go</button>;
}`,
          options: ["'render' logs twice after the timeout — one per setState", "'render' logs once after the timeout — React 18 batches inside setTimeout", "'render' logs before the timeout fires", "'render' doesn't log — setState in setTimeout is ignored"],
          correct: 1,
          explanation: "React 18 introduced automatic batching for all contexts including setTimeout. Both setA and setB are batched into a single re-render. 'render' logs once after 100ms.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "When does React skip re-rendering a component altogether?",
          options: ["When React.memo is used and all props are the same", "When React.memo is used and all props are the same, OR when useState is called with the same value", "Only when React.PureComponent is used", "Only when shouldComponentUpdate returns false"],
          correct: 1,
          explanation: "React skips re-rendering when: (1) React.memo wraps the component and all props pass the Object.is comparison, or (2) a setState call sets the same value as current state. Both result in a 'bail out' — the render function is not called.",
          reviewSlug: "rendering-tracing",
        },
      ],
      [
        {
          question: "What is logged after clicking the button?",
          code: `function Counter() {
  const [count, setCount] = useState(5);

  function handleClick() {
    console.log('before:', count);
    setCount(prev => prev + 1);
    console.log('after:', count);
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
          options: ["before: 5, after: 6", "before: 5, after: 5", "before: 6, after: 6", "before: undefined, after: undefined"],
          correct: 1,
          explanation: "setCount doesn't mutate the current render's count. Both logs read the snapshot value: 5. The re-render will show count = 6 on the button.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is the render phase?",
          options: ["When React writes changes to the browser DOM", "When React calls your component functions to compute what the UI should look like — no DOM changes here", "When effects run after the DOM update", "When state is committed"],
          correct: 1,
          explanation: "The render phase is React calling your component functions to compute output. It's pure — no DOM mutations happen here. DOM changes only happen in the subsequent commit phase.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "Which state update triggers a re-render?",
          code: `const [obj, setObj] = useState({ count: 0 });

// Option A:
obj.count = 1;

// Option B:
setObj({ count: 1 });`,
          options: ["Both trigger re-renders", "Option A — direct mutation is detected", "Option B only — React only re-renders on setter calls", "Neither — count didn't change structurally"],
          correct: 2,
          explanation: "React only re-renders on setter calls. Option A mutates the object directly — React doesn't see the change and won't re-render. Always use the setter for state updates.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What determines how many times this logs?",
          code: `function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  console.log('render');

  function handleClick() {
    setA(1);
    setB(1);
  }

  return <button onClick={handleClick}>go</button>;
}`,
          options: ["Logs twice — one re-render per setState", "Logs once per click — React batches the two setStates into one re-render", "Logs zero — console.log is in the function body not an effect", "Logs three times — initial + two updates"],
          correct: 1,
          explanation: "React 18 batches multiple setState calls in an event handler into a single re-render. Both setA and setB queue up, then one render happens. 'render' logs once per click.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What causes stale state in an event handler?",
          options: ["React delaying state updates", "Event handlers closing over state values from their render, which may be outdated by the time they fire", "setState being asynchronous", "setTimeout delaying the state update"],
          correct: 1,
          explanation: "Event handlers capture state values from their render via closure. If multiple re-renders happen before a handler fires (e.g. in async code), the handler still reads the old snapshot.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What does React do in the render phase before committing to the DOM?",
          options: ["Updates the DOM immediately as JSX is processed", "Calls all component functions to build a 'virtual' tree, diffs it against the previous tree, then determines the minimal DOM changes", "Runs all useEffect callbacks", "Flushes all pending state updates synchronously"],
          correct: 1,
          explanation: "During the render phase, React calls your component functions to build a new tree of React elements. It then diffs this against the previous committed tree (reconciliation) to compute the minimum necessary DOM operations.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is the result after clicking the button once?",
          code: `function App() {
  const [items, setItems] = useState([]);
  console.log('items:', items.length);

  function handleClick() {
    setItems(prev => [...prev, 'a']);
    setItems(prev => [...prev, 'b']);
  }

  return <button onClick={handleClick}>add</button>;
}`,
          options: ["items: 0, then items: 1 (batched, only last setter wins)", "items: 0, then items: 2 (both functional updaters applied in sequence)", "items: 0, then items: 1, then items: 2 (two re-renders)", "items: 2 immediately (no initial render logged)"],
          correct: 1,
          explanation: "Both functional updaters are queued and applied in sequence: [] → ['a'] → ['a','b']. React batches them into one re-render. The log shows items: 0 (initial), then items: 2 (after click).",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What does it mean that React renders are 'idempotent'?",
          options: ["Renders can only run once", "Running the same render twice produces the same output — no side effects accumulate", "Each render is independent and doesn't share memory", "Re-renders always produce identical DOM"],
          correct: 1,
          explanation: "An idempotent render means the component function produces the same output given the same props/state, with no side effects. This is why Strict Mode double-invokes renders safely — pure renders are unaffected.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is a useRef-based render counter?",
          code: `function App() {
  const renderCount = useRef(0);
  renderCount.current += 1;
  return <div>Rendered {renderCount.current} times</div>;
}`,
          options: ["This always shows 1 — useRef resets on render", "This correctly counts renders without causing re-renders itself", "This is equivalent to useState for render counting", "This throws — refs can't be mutated during render"],
          correct: 1,
          explanation: "useRef.current is mutable and persists across renders without triggering re-renders. Incrementing it during render counts renders correctly. useState would cause infinite re-renders if incremented every render.",
          reviewSlug: "rendering-tracing",
        },
        {
          question: "What is the commit phase's relationship to the render phase?",
          options: ["They are the same phase with different names", "The commit phase applies the DOM changes computed during the render phase — it's separate and sequential", "The commit phase runs before the render phase", "The commit phase cancels any render that didn't produce changes"],
          correct: 1,
          explanation: "React's work has two main phases: Render (pure, can be interrupted — computes what to show) and Commit (synchronous — applies DOM changes and runs effects). They're always sequential: render then commit.",
          reviewSlug: "rendering-tracing",
        },
      ],
    ],
  },
  {
    slug: "custom-hooks",
    variants: [
      [
        {
          question: "What is wrong here?",
          code: `function useData(condition) {
  if (condition) {
    const [data, setData] = useState(null); // conditional hook
  }
  return data;
}`,
          options: ["useState can't be used in custom hooks", "Hooks can't be inside if statements — the order of hook calls must be the same every render", "condition might be false", "data is not returned correctly"],
          correct: 1,
          explanation: "React tracks hooks by their call order. Conditional hooks break this order between renders, corrupting React's internal hook state. This violates the Rules of Hooks.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What do two components that call the same custom hook share?",
          code: `function CompA() { const { count } = useCounter(); ... }
function CompB() { const { count } = useCounter(); ... }`,
          options: ["The same count state — they stay in sync", "The logic only — each component has its own independent count", "Nothing — custom hooks are copied per component", "The state if they're siblings"],
          correct: 1,
          explanation: "Custom hooks share the stateful logic, not the state itself. CompA and CompB each get their own independent count. Incrementing one doesn't affect the other.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What must all custom hook names start with?",
          options: ["Hook", "use", "custom", "React"],
          correct: 1,
          explanation: "Custom hooks must start with use (e.g. useCounter, useWindowSize). This convention lets React and linters enforce the rules of hooks and distinguish hooks from regular functions.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the advantage of this custom hook?",
          code: `function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  const setStored = (newValue) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [value, setStored];
}`,
          options: ["It makes localStorage synchronous", "It encapsulates localStorage + React state sync logic, reusable across any component", "It prevents re-renders on localStorage changes", "It automatically persists all state"],
          correct: 1,
          explanation: "The hook encapsulates the complexity of keeping React state in sync with localStorage. Any component can call useLocalStorage without repeating this logic.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "Can a custom hook call other hooks?",
          code: `function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => { /* ... */ }, []);
  return size;
}`,
          options: ["No — custom hooks can only use primitive state", "Yes — custom hooks can call any other hooks (built-in or custom)", "Only if they're in the same file", "Only useState and useEffect"],
          correct: 1,
          explanation: "Custom hooks can call any hooks — this is their primary purpose. They let you compose existing hooks into higher-level reusable pieces of logic.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What does this custom hook return before data loads?",
          code: `function useAsync(fn) {
  const [state, setState] = useState({ loading: true, data: null, error: null });
  useEffect(() => {
    fn()
      .then(data => setState({ loading: false, data, error: null }))
      .catch(error => setState({ loading: false, data: null, error }));
  }, []);
  return state;
}`,
          options: ["{ loading: false, data: null, error: null }", "{ loading: true, data: null, error: null }", "undefined until the Promise resolves", "{ loading: true, data: undefined, error: undefined }"],
          correct: 1,
          explanation: "useState initializes with the provided object. On first render, before the effect runs, the hook returns { loading: true, data: null, error: null } — the initial value.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "Can a custom hook accept parameters and re-run when they change?",
          code: `function useUser(userId) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]);
  return user;
}`,
          options: ["No — custom hooks are fixed at creation time", "Yes — when userId changes, the effect re-runs and fetches the new user", "Only if userId is a primitive", "Only if the hook is wrapped in useCallback"],
          correct: 1,
          explanation: "useEffect's dependency array [userId] makes the effect re-run whenever userId changes. The hook naturally responds to parameter changes — this is a standard pattern.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is a 'hook composition' pattern?",
          code: `function useDebouncedSearch(query) {
  const debouncedQuery = useDebounce(query, 300);
  const results = useSearch(debouncedQuery);
  return results;
}`,
          options: ["Combining multiple hooks in one hook is invalid", "A custom hook that calls other custom hooks to compose behaviors", "A hook that merges state from multiple components", "A pattern only available in React 18+"],
          correct: 1,
          explanation: "Hook composition means building custom hooks that call other custom hooks. useDebouncedSearch composes useDebounce and useSearch — higher-level behavior built from lower-level primitives.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is wrong with calling a custom hook inside a callback?",
          code: `function App() {
  function handleClick() {
    const data = useData(); // inside callback
  }
  return <button onClick={handleClick}>load</button>;
}`,
          options: ["Nothing — hooks can be called anywhere inside a component", "Hooks must be called at the top level of the component, not inside callbacks or nested functions", "useData isn't a recognized hook name", "The callback can't be async if it uses hooks"],
          correct: 1,
          explanation: "Rules of Hooks require hooks to be called at the top level of the component. Calling a hook inside a callback violates this — the number and order of hook calls must be consistent across every render.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the advantage of a hook that returns a stable callback via useCallback?",
          code: `function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = useCallback(() => setOn(v => !v), []);
  return [on, toggle] as const;
}`,
          options: ["toggle will always toggle correctly even without useCallback", "toggle has a stable reference — components that receive it via props won't re-render unnecessarily", "useCallback inside a custom hook is not allowed", "The stable reference prevents the state from changing"],
          correct: 1,
          explanation: "By memoizing toggle with useCallback([]), any component that receives it as a prop and is wrapped with React.memo won't re-render unnecessarily. The toggle function reference never changes.",
          reviewSlug: "custom-hooks",
        },
      ],
      [
        {
          question: "What is wrong?",
          code: `function fetchUser(id) { // not named useXxx
  const [user, setUser] = useState(null);
  useEffect(() => { loadUser(id).then(setUser); }, [id]);
  return user;
}

function Profile({ id }) {
  const user = fetchUser(id); // used like a hook
}`,
          options: ["fetchUser doesn't start with use — the linter/React won't treat it as a hook, violating rules", "useState and useEffect can't be in the same function", "The effect is missing a cleanup", "id shouldn't be in the dependency array"],
          correct: 0,
          explanation: "Without the use prefix, React doesn't treat fetchUser as a hook. Linters won't warn about Rules of Hooks violations inside it. It also communicates wrongly to other developers.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What can a custom hook return?",
          options: ["Only a tuple [state, setter]", "Only a single value", "Anything — an array, object, function, or nothing", "Only an object with named properties"],
          correct: 2,
          explanation: "Custom hooks are just functions. They can return anything that makes sense for their use case — a tuple, named object, single value, or nothing.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the purpose of extracting logic into a custom hook?",
          options: ["To improve performance automatically", "To reuse stateful logic across multiple components without changing component hierarchy", "To share state between components", "To reduce bundle size"],
          correct: 1,
          explanation: "Custom hooks let you extract and reuse stateful logic. The logic is shared — the state is not. Each component that uses the hook gets independent state.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What does this hook return on initial render, before the fetch resolves?",
          code: `function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url).then(r => r.json()).then(d => {
      setData(d);
      setLoading(false);
    });
  }, [url]);

  return { data, loading };
}`,
          options: ["{ data: undefined, loading: undefined }", "{ data: null, loading: true }", "{ data: null, loading: false }", "It waits for the fetch before returning"],
          correct: 1,
          explanation: "useState initializes with the provided values. On first render, before any effect runs, data is null and loading is true.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "Which statement violates the Rules of Hooks?",
          code: `function useData(type) {
  if (type === 'a') {
    return useState(0); // option A
  }
  const [val, setVal] = useState(0); // option B
  useEffect(() => {}, [val]); // option C
  return [val, setVal];
}`,
          options: ["Option A — hook inside a conditional", "Option B — multiple useState calls", "Option C — useEffect in a custom hook", "All three are valid"],
          correct: 0,
          explanation: "Option A is in an if block — a conditional hook. React relies on hooks being called in the same order every render. Options B and C are both valid.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is a 'stale closure' problem in a custom hook?",
          code: `function useInterval(callback, delay) {
  useEffect(() => {
    const id = setInterval(callback, delay);
    return () => clearInterval(id);
  }, [delay]); // callback NOT in deps
}`,
          options: ["The interval fires too frequently", "callback is captured at setup time and never updates — if the component's callback changes, the interval still uses the old one", "delay can't be a dependency", "setInterval doesn't work in hooks"],
          correct: 1,
          explanation: "callback is used inside the effect but not in the deps array. It closes over the initial value and never updates when the component re-renders with a new callback. Add callback to deps or use a ref.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the correct pattern to avoid stale closures in interval-like hooks?",
          code: `function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}`,
          options: ["This is wrong — refs can't store functions", "This stores the latest callback in a ref so the interval always calls the current version without restarting on every callback change", "This causes the interval to restart on every render", "savedCallback.current is undefined when the interval fires"],
          correct: 1,
          explanation: "The ref stores the latest callback. The interval reads from savedCallback.current, so it always calls the latest version. The interval itself only restarts when delay changes — not on every callback change.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What does this output when two components use the same custom hook?",
          code: `function useCount() {
  const [n, setN] = useState(0);
  return [n, () => setN(c => c + 1)] as const;
}

function A() {
  const [n, inc] = useCount();
  return <button onClick={inc}>A: {n}</button>;
}
function B() {
  const [n, inc] = useCount();
  return <button onClick={inc}>B: {n}</button>;
}`,
          options: ["Clicking A's button increments both A and B", "A and B have independent counts — clicking A only updates A", "They share the same n — both show the same number", "The second useCount call returns the same instance as the first"],
          correct: 1,
          explanation: "Each component call creates independent hook state. A and B each have their own n. Clicking A's button only updates A's state — B is unaffected.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is a good use case for a custom hook vs putting logic directly in a component?",
          options: ["Always put logic in hooks — components should have no logic", "When the same stateful logic appears in two or more components, extract it into a custom hook", "Only when the logic involves useEffect", "Only when the logic is more than 10 lines"],
          correct: 1,
          explanation: "Extract to a custom hook when: (1) the same stateful logic is duplicated across components, (2) the component is getting too complex and logic can be named and isolated. The key signal is reuse or readability, not line count.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is a 'hook factory' pattern?",
          code: `function createUseFeatureFlag(flagName) {
  return function useFeatureFlag() {
    return useContext(FlagsContext)[flagName];
  };
}

const useShowBanner = createUseFeatureFlag('showBanner');`,
          options: ["This is invalid — hooks can't be created inside functions", "A function that returns a custom hook, preconfigured with specific arguments", "A factory component that generates hook instances", "A pattern for memoizing hooks"],
          correct: 1,
          explanation: "createUseFeatureFlag is a function that returns a custom hook. This lets you preconfigure hooks with specific parameters. useShowBanner is a valid hook — it starts with 'use' and follows all hook rules.",
          reviewSlug: "custom-hooks",
        },
      ],
      [
        {
          question: "What is the correct cleanup in this custom hook?",
          code: `function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handler);
    // what goes here?
  }, []);

  return size;
}`,
          options: ["Nothing — event listeners are cleaned up automatically", "return () => window.removeEventListener('resize', handler);", "window.removeEventListener('resize', handler); directly", "return handler;"],
          correct: 1,
          explanation: "Return a cleanup function from useEffect. React calls it on unmount (and before the next effect run if deps change). The cleanup removes the event listener to prevent memory leaks.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "Is this a valid custom hook?",
          code: `function useIsOnline() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  return online;
}`,
          options: ["No — custom hooks can't use browser APIs", "Yes — this is a well-structured custom hook with proper cleanup", "No — useEffect inside custom hooks is not allowed", "No — it needs to return an array"],
          correct: 1,
          explanation: "This is a textbook custom hook: it starts with use, uses useState and useEffect correctly, includes proper cleanup for both event listeners, and returns a single value.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What error does this violate?",
          code: `for (let i = 0; i < 3; i++) {
  const [val, setVal] = useState(i); // inside loop
}`,
          options: ["Loops aren't valid JavaScript inside functions", "Hooks can't be called inside loops — the order of hooks must be consistent across renders", "useState doesn't accept initial values", "Variables can't be declared with const in loops"],
          correct: 1,
          explanation: "Hooks must be called at the top level — never inside loops, conditions, or nested functions. The number of hook calls must be the same on every render.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "When component A and component B both use useCounter(), what happens when A's count changes?",
          options: ["B's count also changes — shared state", "Only A re-renders — their state is independent", "Both re-render — hook state is global", "TypeError — state can't be shared"],
          correct: 1,
          explanation: "Each hook call creates independent state for its component. A and B have completely separate counters. Changing A's count doesn't affect B at all.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the advantage of a custom hook over a utility function for async data?",
          code: `// Utility function (no hooks)
function fetchUser(id) { return fetch(\`/api/\${id}\`).then(r => r.json()); }

// Custom hook
function useUser(id) {
  const [user, setUser] = useState(null);
  useEffect(() => { fetchUser(id).then(setUser); }, [id]);
  return user;
}`,
          options: ["The custom hook is faster", "The custom hook integrates with React's state/lifecycle, automatically triggering re-renders and responding to id changes", "Utility functions can't use fetch", "No difference — they're equivalent"],
          correct: 1,
          explanation: "The utility function just returns a Promise. The custom hook integrates with React — it stores the result in state (triggering re-renders) and re-fetches automatically when id changes.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the purpose of the cleanup return in a custom hook's useEffect?",
          code: `function useDocumentTitle(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    return () => {
      document.title = prev;
    };
  }, [title]);
}`,
          options: ["The return value is what the hook returns to the component", "The returned function is React's cleanup — it restores the previous title when the component unmounts or title changes", "The return is required to signal a successful effect", "cleanup prevents the next title change from firing"],
          correct: 1,
          explanation: "Returning a function from useEffect registers a cleanup. React calls it before the component unmounts and before the effect re-runs (when title changes). This hook politely restores the page title on cleanup.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the difference between a custom hook and a higher-order component (HOC)?",
          options: ["Custom hooks are deprecated in favor of HOCs", "Custom hooks share logic without changing the component tree; HOCs add wrapper components", "HOCs can't use React state; custom hooks can", "They are functionally identical"],
          correct: 1,
          explanation: "Custom hooks extract logic into reusable functions — no extra components in the tree. HOCs wrap components and add layers to the component tree, which can cause 'wrapper hell'. Hooks are the modern preferred approach.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is wrong with this custom hook?",
          code: `function useData() {
  const [data, setData] = useState(null);

  async function load() { // async inside hook body
    const result = await fetch('/api').then(r => r.json());
    setData(result);
  }

  load(); // called directly in hook body — no useEffect

  return data;
}`,
          options: ["Async functions can't be defined inside hooks", "load() is called in the hook body on every render — infinite fetch loop, no cleanup possible", "fetch can't be used in hooks", "useState can't be null"],
          correct: 1,
          explanation: "Calling load() in the hook body means every render fires a fetch. That fetch calls setData, which triggers a re-render, which fires load again — infinite loop. Wrap it in useEffect with proper deps.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the correct way to use an async function inside useEffect?",
          code: `useEffect(() => {
  // Which is correct?
  // A: async () => { const d = await fetch(url); setData(d); }
  // B: async function load() { const d = await fetch(url); setData(d); } load();
  // C: (async () => { const d = await fetch(url); setData(d); })();
}, [url]);`,
          options: ["A — pass the async function directly as the effect", "B or C — define and immediately call an async function inside a synchronous effect callback", "Only B — IIFEs aren't allowed in effects", "None — await is not allowed in useEffect"],
          correct: 1,
          explanation: "useEffect's callback must be synchronous (it can't be async itself). Define an async function inside and call it immediately — option B or C. Option A is wrong because useEffect receiving an async function means it returns a Promise, not a cleanup function.",
          reviewSlug: "custom-hooks",
        },
        {
          question: "What is the convention for a custom hook that exposes a boolean toggle?",
          code: `// Which return shape is most idiomatic?
// A: return { isOpen, setIsOpen }
// B: return [isOpen, toggleOpen]
// C: return isOpen`,
          options: ["A — always use named objects", "B — tuple [value, action] follows useState convention for simple boolean state", "C — return only the state value", "All are equally idiomatic"],
          correct: 1,
          explanation: "The [state, action] tuple convention mirrors useState. It's destructured easily and communicates that the second value is an action on the first. Named objects are better when there are many return values or non-obvious pairing.",
          reviewSlug: "custom-hooks",
        },
      ],
    ],
  },
  {
    slug: "event-handling",
    variants: [
      [
        {
          question: "What is the bug?",
          code: `function Button({ onPress }) {
  return <button onClick={onPress()}>Click me</button>;
}`,
          options: ["onPress is not a valid prop name", "onPress() calls the function immediately on render instead of passing it as a handler", "onClick should be onPress", "Buttons don't support click handlers"],
          correct: 1,
          explanation: "onClick={onPress()} calls onPress at render time and passes its return value to onClick. Usually that's undefined, so clicking does nothing. Use onClick={onPress} to pass the reference.",
          reviewSlug: "event-handling",
        },
        {
          question: "What does e.preventDefault() prevent in a form?",
          code: `function Form() {
  function handleSubmit(e) {
    e.preventDefault();
    submitData();
  }
  return <form onSubmit={handleSubmit}>...</form>;
}`,
          options: ["Prevents the form from firing the submit event", "Prevents the browser from navigating/reloading the page on form submission", "Prevents submitData from being called", "Prevents the form from being rendered"],
          correct: 1,
          explanation: "Without preventDefault(), form submission triggers the browser's default behavior: navigate to the action URL and reload. preventDefault() stops this so your JS can handle submission.",
          reviewSlug: "event-handling",
        },
        {
          question: "What type of event object does React pass to handlers?",
          options: ["The native browser Event object", "A SyntheticEvent wrapping the native event", "A plain object with event data", "Nothing — the event must be fetched separately"],
          correct: 1,
          explanation: "React wraps native events in SyntheticEvent objects to normalize behavior across browsers. The API matches the native interface (target, preventDefault, stopPropagation, etc.).",
          reviewSlug: "event-handling",
        },
        {
          question: "What is logged after one click?",
          code: `function App() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  function handleClick() {
    setA(1);
    setB(2);
    console.log('renders so far');
  }

  return <button onClick={handleClick}>go</button>;
}`,
          options: ["Logs twice — once per setState", "Logs once — React batches both setStates into one re-render", "Logs zero — logging happens after render", "TypeError — can't call two setters in one handler"],
          correct: 1,
          explanation: "React 18 automatic batching groups all setState calls within an event handler into a single re-render. Both setA and setB queue up and one render happens. The log fires once.",
          reviewSlug: "event-handling",
        },
        {
          question: "How do you pass extra arguments to an event handler?",
          code: `function List({ items }) {
  function handleDelete(id, event) { ... }

  return items.map(item => (
    <button onClick={/* ??? */}>Delete</button>
  ));
}`,
          options: ["onClick={handleDelete(item.id)}", "onClick={(e) => handleDelete(item.id, e)}", "onClick={handleDelete, item.id}", "onClick={() => handleDelete(item.id)}"],
          correct: 1,
          explanation: "Use an arrow function: onClick={(e) => handleDelete(item.id, e)}. This creates a function that React calls with the event, and you can pass additional arguments via closure.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the difference between e.target and e.currentTarget?",
          code: `function List() {
  return (
    <ul onClick={e => console.log(e.target, e.currentTarget)}>
      <li>Item 1</li>
      <li>Item 2</li>
    </ul>
  );
}
// User clicks 'Item 1'`,
          options: ["e.target and e.currentTarget are always the same element", "e.target is the li that was clicked; e.currentTarget is the ul where the handler is attached", "e.target is the ul; e.currentTarget is the li", "e.currentTarget is undefined in React"],
          correct: 1,
          explanation: "e.target is the element that actually received the click (the li). e.currentTarget is the element the handler is attached to (the ul). They're only equal when clicking directly on the element with the handler.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is event delegation and why is it useful?",
          code: `// Instead of:
items.map(item => <li onClick={() => handleClick(item.id)}>{item.name}</li>)

// You can:
<ul onClick={e => {
  const id = e.target.dataset.id;
  if (id) handleClick(id);
}}>
  {items.map(item => <li data-id={item.id}>{item.name}</li>)}
</ul>`,
          options: ["Event delegation is an anti-pattern in React", "One handler on a parent handles events from all children via bubbling — avoids creating many handlers", "data-id automatically delegates events", "React does event delegation automatically — this code is redundant"],
          correct: 1,
          explanation: "Event delegation leverages bubbling: one handler on the parent catches events from all children. This is memory-efficient for large lists and React actually implements this pattern internally for all synthetic events.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the controlled input pattern and why does React prefer it?",
          code: `function Form() {
  const [name, setName] = useState('');
  return (
    <input
      value={name}
      onChange={e => setName(e.target.value)}
    />
  );
}`,
          options: ["The input is read-only — the user can't type", "React state is the single source of truth — input value is always in sync with state, enabling validation and manipulation", "React auto-saves the value to localStorage", "The input bypasses the DOM"],
          correct: 1,
          explanation: "In a controlled input, React state drives the value. Any change goes through onChange → setState → re-render → input shows new value. This keeps the UI and state synchronized, enabling features like validation and formatting.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is wrong with an uncontrolled input paired with a submit handler?",
          code: `function Form() {
  function handleSubmit(e) {
    e.preventDefault();
    console.log(inputRef.current.value); // read from DOM
  }
  const inputRef = useRef(null);
  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} />
      <button type="submit">Submit</button>
    </form>
  );
}`,
          options: ["Uncontrolled inputs don't fire submit events", "This works but React state isn't involved — validation, resetting, and deriving UI from input value all become harder", "inputRef.current.value is always empty string", "useRef can't be used with form inputs"],
          correct: 1,
          explanation: "Uncontrolled inputs store value in the DOM, not in React state. This works for simple cases but makes validation, resetting, conditional display based on input value, and testing more complex. Controlled inputs are preferred.",
          reviewSlug: "event-handling",
        },
        {
          question: "What event should you use to detect when a user finishes editing an input (not every keystroke)?",
          options: ["onChange — it fires for every character", "onBlur — fires when the input loses focus, signaling the user is done editing", "onKeyUp with Enter check", "onInput — fires after typing stops"],
          correct: 1,
          explanation: "onBlur fires when the element loses focus — the standard signal that the user has finished editing. onChange fires on every keystroke. For 'save on blur' or 'validate when done' patterns, onBlur is the right event.",
          reviewSlug: "event-handling",
        },
      ],
      [
        {
          question: "What is e.stopPropagation() used for?",
          code: `function Inner() {
  return (
    <button onClick={e => {
      e.stopPropagation();
      console.log('inner');
    }}>
      Click
    </button>
  );
}

function Outer() {
  return (
    <div onClick={() => console.log('outer')}>
      <Inner />
    </div>
  );
}`,
          options: ["Prevents the button from firing its handler", "Stops the event from bubbling up to parent elements — 'outer' won't log", "Prevents the browser default action", "Prevents re-renders after the click"],
          correct: 1,
          explanation: "stopPropagation() stops the event from bubbling up. 'inner' logs, but the click event never reaches Outer's div, so 'outer' does not log.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is wrong with this event handler?",
          code: `function Input() {
  const [text, setText] = useState('');

  return (
    <input
      value={text}
      onKeyPress={() => setText(event.target.value)}
    />
  );
}`,
          options: ["onKeyPress is deprecated", "event is not defined — the handler arrow function doesn't receive it as a parameter", "setText can't be called in event handlers", "value and onKeyPress conflict"],
          correct: 1,
          explanation: "The arrow function doesn't declare event as a parameter. event is not in scope. The fix: (event) => setText(event.target.value). Without the parameter, event is undefined.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the controlled input pattern?",
          code: `const [value, setValue] = useState('');
<input value={value} onChange={e => setValue(e.target.value)} />`,
          options: ["The input is read-only and can't be changed", "React state drives the input value — changes update state which re-renders the input", "The input controls the component's render cycle", "onChange fires before render"],
          correct: 1,
          explanation: "In a controlled input, the React state is the single source of truth. The input displays value, and onChange updates the state, which triggers a re-render with the new value. React controls the input.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is logged when button is clicked?",
          code: `function App() {
  function handleClick(e) {
    console.log(e.type, e.target.tagName);
  }

  return <button onClick={handleClick}>Click</button>;
}`,
          options: ["click BUTTON", "click button", "CLICK BUTTON", "undefined undefined"],
          correct: 0,
          explanation: "e.type is the event type string: 'click'. e.target.tagName returns the uppercase tag name: 'BUTTON'. The DOM spec uses uppercase for tagName.",
          reviewSlug: "event-handling",
        },
        {
          question: "Which statement about React 18 event batching is correct?",
          options: ["Only setState inside event handlers is batched", "In React 18, setState is batched in event handlers, setTimeout, and Promise callbacks", "Batching only works with class components", "setState is never batched — each call triggers a re-render"],
          correct: 1,
          explanation: "React 18 introduced automatic batching for all contexts including setTimeout, Promises, and native event handlers — not just React synthetic event handlers. Each batch causes a single re-render.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is onClickCapture vs onClick?",
          code: `<div
  onClickCapture={() => console.log('capture')}
  onClick={() => console.log('bubble')}
>
  <button onClick={() => console.log('button')}>click</button>
</div>`,
          options: ["capture → button → bubble", "button → capture → bubble", "bubble → button → capture", "They fire simultaneously"],
          correct: 0,
          explanation: "Events travel down the tree in the capture phase first, then bubble up. So: capture (div, top-down) → button (at target) → bubble (div, bottom-up). onClickCapture handles the capture phase.",
          reviewSlug: "event-handling",
        },
        {
          question: "Does a disabled button fire click events?",
          code: `<button disabled onClick={() => console.log('clicked')}>
  Click me
</button>`,
          options: ["Yes — React still fires the synthetic event", "No — disabled elements don't receive pointer events at all", "Only in development mode", "Only if you use onClickCapture instead"],
          correct: 1,
          explanation: "A disabled button does not fire click events. The browser itself suppresses pointer events on disabled form elements. The onClick handler will never be called.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the difference between onChange and onInput in React?",
          options: ["They are identical in React — both fire on every keystroke", "onInput fires on every change; onChange only fires on blur", "onChange fires on every change in React (unlike native onChange). onInput is not a standard React event name", "onChange is deprecated; use onInput instead"],
          correct: 0,
          explanation: "In React, onChange fires on every change to the input (like native oninput), not just on blur like native onchange. React normalizes this behavior. onInput also works in React but onChange is the conventional name.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is wrong with this keyboard shortcut handler?",
          code: `function App() {
  useEffect(() => {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });
  }, []);
}`,
          options: ["keydown is not a valid event name", "The event listener is never removed — it leaks and accumulates across renders", "e.key should be e.code", "closeModal needs to be wrapped in useCallback"],
          correct: 1,
          explanation: "The effect adds a keydown listener but returns no cleanup. On unmount (and in Strict Mode, on every remount), the listener accumulates. Add return () => document.removeEventListener('keydown', handler) as cleanup.",
          reviewSlug: "event-handling",
        },
        {
          question: "When would you use a ref instead of state for an input value?",
          options: ["Never — always use controlled inputs", "When you only need the value at submit time and don't need to react to every keystroke for validation or derived UI", "When the input is inside a form tag", "When performance is critical"],
          correct: 1,
          explanation: "An uncontrolled input with a ref is fine when you only need the value once (on submit) and don't need real-time validation, derived state, or showing the value elsewhere. Controlled inputs are better when you need to react to changes.",
          reviewSlug: "event-handling",
        },
      ],
      [
        {
          question: "What is the difference between these two onClick handlers?",
          code: `// A: onClick={handleClick}
// B: onClick={() => handleClick()}`,
          options: ["They are functionally identical", "A passes the function reference; B creates a new arrow function every render (but both call handleClick on click)", "B doesn't work — arrow functions can't wrap other handlers", "A fires immediately; B fires on click"],
          correct: 1,
          explanation: "Both call handleClick when clicked. The difference: B creates a new function reference every render (minor performance cost, matters for memoized children). Both are functionally equivalent for simple cases.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is wrong?",
          code: `function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={setCount(count + 1)}>
      {count}
    </button>
  );
}`,
          options: ["setCount can't be used in JSX", "setCount(count + 1) calls setCount during render, causing an infinite re-render loop", "count + 1 needs parentheses", "onClick doesn't work with setState"],
          correct: 1,
          explanation: "onClick={setCount(count + 1)} calls setCount immediately during render. That state update triggers another render, which calls setCount again — infinite loop. Use onClick={() => setCount(count + 1)}.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the purpose of e.preventDefault() on an anchor link?",
          code: `<a href="/other" onClick={e => {
  e.preventDefault();
  handleNavigation('/other');
}}>Go</a>`,
          options: ["Prevents the click from firing", "Prevents the browser from following the href and navigating away from the page", "Prevents the anchor from being styled", "Prevents handleNavigation from being called"],
          correct: 1,
          explanation: "By default, clicking an anchor tag navigates the browser to the href. preventDefault() stops this, letting JavaScript (like a router) handle the navigation instead.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is a SyntheticEvent?",
          options: ["A fake event used in testing", "React's cross-browser wrapper around the native event that normalizes differences between browsers", "An event that fires after the real event", "An event created by React.createElement"],
          correct: 1,
          explanation: "SyntheticEvents wrap native browser events to provide a consistent API across all browsers. They have the same interface as native events (target, preventDefault, stopPropagation, etc.).",
          reviewSlug: "event-handling",
        },
        {
          question: "What is logged?",
          code: `function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      setCount(count + 1);
      console.log('count in timeout:', count);
    }, 1000);
  }

  return <button onClick={handleClick}>{count}</button>;
}
// User clicks twice quickly`,
          options: ["count in timeout: 1, count in timeout: 2", "count in timeout: 0, count in timeout: 0", "count in timeout: 1, count in timeout: 1", "count in timeout: 0, count in timeout: 1"],
          correct: 1,
          explanation: "Both timeouts close over the same render's count (0 when clicked). After 1 second, both log count: 0 and both try to setCount(0 + 1) = 1. The count ends at 1, not 2.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the fix for the stale timeout count in the previous question?",
          code: `function handleClick() {
  setTimeout(() => {
    // Fix this: setCount(count + 1); // stale
  }, 1000);
}`,
          options: ["Pass count to setTimeout as a third argument", "Use setCount(prev => prev + 1) — the functional updater always uses the latest state", "Move count out of state into a ref", "Wrap handleClick in useCallback"],
          correct: 1,
          explanation: "The functional updater form setCount(prev => prev + 1) receives the latest state at execution time, not the stale closure value. It's the standard fix for stale state in async callbacks.",
          reviewSlug: "event-handling",
        },
        {
          question: "What does React do with event handlers under the hood?",
          options: ["Attaches each handler directly to its DOM node", "Attaches a single handler to the root container and uses event delegation to dispatch to the correct handler", "Creates a new event listener per component", "Uses Web Workers for event processing"],
          correct: 1,
          explanation: "React uses event delegation: it attaches a single listener to the root container for each event type. When an event fires, React walks up the fiber tree and dispatches to the matching handlers. This is more efficient than per-element listeners.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the right way to prevent a link from navigating AND stop it from bubbling?",
          code: `<a href="/other" onClick={e => {
  // prevent navigation AND stop bubbling to parent handlers
}}>
  Go
</a>`,
          options: ["e.prevent()", "e.preventDefault() and e.stopPropagation()", "return false — React supports this", "e.cancel()"],
          correct: 1,
          explanation: "e.preventDefault() stops the browser's default action (navigation). e.stopPropagation() stops the event from bubbling to parent handlers. These are independent — you need both when you want both effects.",
          reviewSlug: "event-handling",
        },
        {
          question: "What is the correct way to handle a form submission that calls an async function?",
          code: `function Form() {
  async function handleSubmit(e) {
    e.preventDefault();
    await saveData(getFormData(e));
  }
  return <form onSubmit={handleSubmit}>...</form>;
}`,
          options: ["Async event handlers don't work in React", "This is correct — e.preventDefault() runs synchronously before the await, preventing the form from navigating", "await must be wrapped in a try/catch", "onSubmit can't be async"],
          correct: 1,
          explanation: "e.preventDefault() is synchronous and runs immediately when handleSubmit is called — before any await. The browser's default behavior is blocked. The async portion runs after, handling the submission asynchronously.",
          reviewSlug: "event-handling",
        },
        {
          question: "What event fires when a user pastes text into an input?",
          code: `<input
  onPaste={e => {
    const text = e.clipboardData.getData('text');
    console.log('pasted:', text);
  }}
/>`,
          options: ["onChange fires for paste but not onPaste", "onPaste fires with clipboardData available to read the pasted content", "onPaste is not a valid React event", "Paste events only work on textarea"],
          correct: 1,
          explanation: "React supports onPaste (which wraps the native paste event). The ClipboardEvent's clipboardData.getData('text') gives you the pasted text before it's inserted into the input.",
          reviewSlug: "event-handling",
        },
      ],
    ],
  },
  {
    slug: "use-callback",
    variants: [
      [
        {
          question: "What does useCallback return?",
          options: ["The return value of calling the function", "A memoized function reference that stays stable as long as dependencies don't change", "A Promise", "A new function every render"],
          correct: 1,
          explanation: "useCallback memoizes the function reference itself — it doesn't call it. The same reference is returned on subsequent renders unless a dependency changes.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the bug?",
          code: `function Component({ userId }) {
  const fetchUser = useCallback(async () => {
    const data = await getUser(userId);
    setUser(data);
  }, []); // empty deps

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);
}`,
          options: ["useCallback can't wrap async functions", "The empty deps array means fetchUser never updates — it closes over the initial userId and always fetches that user", "useEffect can't depend on a callback", "getUser must be in the deps array"],
          correct: 1,
          explanation: "With [], fetchUser is created once and captures the initial userId. When userId changes, fetchUser still uses the stale value. userId must be in useCallback's deps array.",
          reviewSlug: "use-callback",
        },
        {
          question: "When does useCallback recreate the function?",
          options: ["Every render", "Never", "When a listed dependency changes", "When the component unmounts"],
          correct: 2,
          explanation: "useCallback only recreates the function when a value in its dependency array changes. Stable dependencies = stable function reference.",
          reviewSlug: "use-callback",
        },
        {
          question: "Why does it matter if a function passed to useEffect's deps changes reference?",
          code: `useEffect(() => {
  fetchData();
}, [fetchData]); // fetchData is a prop`,
          options: ["It doesn't — only primitive deps matter", "A new reference means useEffect sees a changed dependency and re-runs the effect", "useEffect only accepts non-function deps", "It makes the effect synchronous"],
          correct: 1,
          explanation: "React uses Object.is to compare deps. A new function reference === a changed dependency. The effect re-runs every time fetchData is a new function. useCallback on the parent stabilizes it.",
          reviewSlug: "use-callback",
        },
        {
          question: "With an empty dependency array, when does useCallback give you a new function?",
          options: ["Whenever the parent component re-renders", "Whenever any state in the component changes", "Only once, on mount — the same one is reused after that", "On every render, so memoised children re-render too"],
          correct: 2,
          explanation: "Empty deps means no dependencies to change. The function is created once on mount and that same reference is returned on every subsequent render.",
          reviewSlug: "use-callback",
        },
        {
          question: "What problem does useCallback solve when passing handlers to memoized children?",
          code: `const MemoChild = React.memo(({ onClick }) => {
  console.log('child render');
  return <button onClick={onClick}>click</button>;
});

function Parent() {
  const [n, setN] = useState(0);
  const handleClick = useCallback(() => setN(c => c + 1), []);
  return <MemoChild onClick={handleClick} />;
}`,
          options: ["Child renders every time Parent renders because of the button", "Child renders only once — useCallback gives handleClick a stable reference that React.memo sees as unchanged", "React.memo prevents ALL renders of Child", "useCallback prevents the button from firing"],
          correct: 1,
          explanation: "Without useCallback, handleClick is a new function every render — React.memo sees a new prop and re-renders Child. With useCallback([]), handleClick is stable — React.memo correctly skips re-renders.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is 'referential equality' and why does it matter for useCallback?",
          options: ["Two values being equal by value (===)", "Two variables pointing to the exact same object in memory — React uses this to compare deps and props", "React's algorithm for comparing component trees", "The comparison used by React.PureComponent"],
          correct: 1,
          explanation: "Referential equality means Object.is(a, b) is true — they're the same reference in memory. React uses this for dep comparison in useEffect/useCallback and for prop comparison in React.memo. Functions fail referential equality unless they're the same instance.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is a potential issue with useCallback and object dependencies?",
          code: `function App({ config }) {
  const handleSave = useCallback(() => {
    saveData(config);
  }, [config]);
}

// Parent always passes: config={{ theme: 'dark' }}`,
          options: ["No issue — objects are compared by value", "config is a new object reference on every parent render — handleSave is recreated every render, defeating the memoization", "useCallback can't depend on objects", "saveData shouldn't be called inside useCallback"],
          correct: 1,
          explanation: "{ theme: 'dark' } creates a new object reference every render. Object.is({}, {}) is false. So config appears 'changed' every render — useCallback recreates handleSave every time. Stabilize config in the parent with useMemo.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the useRef approach as an alternative to useCallback for stable function refs?",
          code: `function useStableCallback(fn) {
  const ref = useRef(fn);
  useEffect(() => { ref.current = fn; }, [fn]);
  return useCallback((...args) => ref.current(...args), []);
}`,
          options: ["This is invalid — useRef can't store functions", "This stores the latest fn in a ref and exposes a wrapper with a permanently stable reference", "ref.current always has the initial fn value", "useCallback inside a custom hook is not allowed"],
          correct: 1,
          explanation: "The ref always holds the latest fn. The wrapper useCallback([]) has a stable reference. This pattern gives you a stable function reference that always calls the latest version — useful when you need stability but also need current state/props.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is logged after clicking the button?",
          code: `function App() {
  const [step, setStep] = useState(0);

  const advance = useCallback(() => {
    setStep(step + 1);
  }, []); // empty deps — stale closure

  return (
    <>
      <p>{step}</p>
      <button onClick={advance}>next</button>
    </>
  );
}
// Clicked 3 times`,
          options: ["3 — step increments correctly", "1 — advance always adds 1 to the stale initial step (0)", "0 — empty deps means no updates", "TypeError — step is undefined in useCallback"],
          correct: 1,
          explanation: "useCallback([]) captures step = 0 on mount. Every click does setStep(0 + 1) = 1. React sets step to 1 and bails (same value). The step is stuck at 1. Fix: use setStep(prev => prev + 1) in the callback.",
          reviewSlug: "use-callback",
        },
      ],
      [
        {
          question: "What is logged on every Parent re-render?",
          code: `function Parent() {
  const [count, setCount] = useState(0);
  const handler = () => console.log('click');

  return <Child onClick={handler} />;
}

// Child is wrapped in React.memo`,
          options: ["Child renders once then never again", "Child re-renders every time Parent does because handler is a new function reference each render", "Child re-renders only when count changes", "TypeError — memo and callbacks conflict"],
          correct: 1,
          explanation: "handler is recreated on every Parent render — a new function reference each time. React.memo compares props with Object.is, so it sees a new onClick every render and re-renders Child.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the fix for the previous question?",
          code: `function Parent() {
  const [count, setCount] = useState(0);
  // fix handler here
  const handler = () => console.log('click');

  return <Child onClick={handler} />;
}`,
          options: ["const handler = useMemo(() => console.log('click'), [])", "const handler = useCallback(() => console.log('click'), [])", "const handler = useRef(() => console.log('click'))", "Move handler outside the component"],
          correct: 1,
          explanation: "useCallback(() => console.log('click'), []) returns the same function reference every render (empty deps). React.memo on Child will now correctly skip re-renders.",
          reviewSlug: "use-callback",
        },
        {
          question: "Does useCallback improve performance for every function?",
          options: ["Yes — always use useCallback for all functions", "No — it adds overhead; only use it when the stable reference is actually needed (memo'd children, effect deps)", "Yes — it prevents all re-renders", "No — it only works with async functions"],
          correct: 1,
          explanation: "useCallback itself has overhead (the memoization logic). It only pays off when: (1) the function is passed to a React.memo component, (2) it's in a useEffect dependency array, or (3) it's passed to a child that uses it as a dep.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is logged?",
          code: `function App() {
  const [n, setN] = useState(0);

  const double = useCallback(() => n * 2, [n]);

  useEffect(() => {
    console.log('effect ran, double:', double());
  }, [double]);

  return <button onClick={() => setN(n + 1)}>+</button>;
}`,
          options: ["Effect runs only on mount", "Effect runs on mount and every time n changes", "Effect runs every render", "TypeError"],
          correct: 1,
          explanation: "double depends on n. When n changes, useCallback returns a new double function. The effect depends on double — a new reference means the effect re-runs. It fires on mount + each n change.",
          reviewSlug: "use-callback",
        },
        {
          question: "useCallback is to functions as _____ is to values.",
          options: ["useState", "useEffect", "useMemo", "useRef"],
          correct: 2,
          explanation: "useMemo memoizes computed values (derived data). useCallback memoizes function references. Both take a deps array and recompute only when deps change.",
          reviewSlug: "use-callback",
        },
        {
          question: "What causes a useCallback to defeat React.memo optimization?",
          code: `function Parent({ userId }) {
  const handleSave = useCallback(() => {
    save(userId);
  }, [userId]);

  return <MemoChild onSave={handleSave} />;
}`,
          options: ["userId in the deps array always recreates the callback", "When userId changes, handleSave is legitimately recreated — React.memo will re-render MemoChild, which is correct", "React.memo ignores function props", "useCallback should have an empty deps array"],
          correct: 1,
          explanation: "This is not a bug — when userId changes, handleSave must update to capture the new userId. React.memo re-renders MemoChild because the prop genuinely changed. This is the correct behavior.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is an infinite loop caused by missing useCallback?",
          code: `function App() {
  const [data, setData] = useState(null);

  const fetchData = async () => { // new ref every render
    const result = await loadData();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, [fetchData]); // fetchData changes every render
}`,
          options: ["No loop — fetchData is in deps so it's always fresh", "Infinite loop: fetchData is new every render → effect re-runs → setData triggers render → fetchData is new again", "fetchData would need to be async to cause this", "Only happens in development"],
          correct: 1,
          explanation: "fetchData is a new function every render. useEffect sees a changed dep and re-runs. setData triggers a re-render. A new fetchData is created. The effect re-runs — infinite loop. Fix: wrap fetchData in useCallback.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the right choice: useCallback or useMemo for this case?",
          code: `// You want to memoize this function reference:
const sortedItems = /* ??? */(() => {
  return [...items].sort((a, b) => a.price - b.price);
}, [items]);`,
          options: ["useCallback — it memoizes functions", "useMemo — you want the return VALUE (the sorted array), not a memoized function reference", "Either — they're interchangeable for arrays", "Neither — sort doesn't need memoization"],
          correct: 1,
          explanation: "useMemo calls the function and memoizes the return value (the sorted array). useCallback memoizes the function itself — you'd have to call it separately to get the array. Use useMemo when you want the computed result.",
          reviewSlug: "use-callback",
        },
        {
          question: "When is it NOT worth using useCallback?",
          code: `function Form() {
  const [name, setName] = useState('');
  const handleChange = useCallback(e => setName(e.target.value), []);
  return <input onChange={handleChange} value={name} />;
}`,
          options: ["Always use useCallback — it never hurts", "handleChange is not passed to a React.memo component or used as an effect dep — useCallback adds overhead with no benefit", "useCallback should only be used with async functions", "Only avoid useCallback in class components"],
          correct: 1,
          explanation: "useCallback has overhead (memoization logic + dep comparison). It only pays off when: the function is passed to a React.memo'd child, or used in an effect's deps. Here, the input re-renders with Form anyway — the stable ref serves no purpose.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is 'useCallback with the exhaustive-deps rule'?",
          options: ["A rule that forbids empty deps arrays", "The ESLint rule that warns when values used inside the callback are missing from the deps array — prevents stale closures", "A TypeScript rule that types callback parameters", "A rule requiring useCallback on all event handlers"],
          correct: 1,
          explanation: "The react-hooks/exhaustive-deps ESLint rule analyzes your callback and deps array. If you use a value inside the callback that isn't in deps, it warns — the callback has a stale closure. This catches bugs like the userId example.",
          reviewSlug: "use-callback",
        },
      ],
      [
        {
          question: "What is wrong?",
          code: `const handleSearch = useCallback((query) => {
  search(query, filters);
}, []);  // filters not listed`,
          options: ["useCallback can't take parameters", "filters is a stale closure — it closes over the initial filters value and never updates", "search must be in the deps array too", "Nothing is wrong here"],
          correct: 1,
          explanation: "filters is used inside the callback but not listed as a dependency. The callback closes over the initial filters value and never sees updates. Add filters to the deps array.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the return value of useCallback(() => 42, [])?",
          options: ["42", "A function that returns 42", "A Promise resolving to 42", "undefined"],
          correct: 1,
          explanation: "useCallback returns the function itself — not the result of calling it. It's a memoized reference to () => 42. You still need to call it to get 42.",
          reviewSlug: "use-callback",
        },
        {
          question: "When would you NOT need useCallback?",
          code: `function App() {
  function handleChange(e) { console.log(e.target.value); }
  return <input onChange={handleChange} />;
}`,
          options: ["Always use it for event handlers", "When the function is not passed to a memoized child or used as an effect dependency — the overhead isn't worth it", "When the function doesn't have closures", "Only when in strict mode"],
          correct: 1,
          explanation: "If handleChange isn't passed to a React.memo'd child or used as an effect dep, useCallback adds overhead with no benefit. The memoized reference serves no purpose here.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the difference between useCallback and useMemo?",
          options: ["No difference — they're interchangeable", "useCallback memoizes a function reference; useMemo memoizes the return value of calling a function", "useMemo is for class components; useCallback for functions", "useCallback is deprecated"],
          correct: 1,
          explanation: "useCallback(fn, deps) returns fn (memoized). useMemo(() => computedValue, deps) calls the function and returns its result. useMemo(() => fn, deps) is equivalent to useCallback(fn, deps).",
          reviewSlug: "use-callback",
        },
        {
          question: "What is logged after one button click?",
          code: `function App() {
  const [n, setN] = useState(0);

  const getN = useCallback(() => n, [n]);

  function handleClick() {
    setN(5);
    console.log(getN()); // logs before re-render
  }

  return <button onClick={handleClick}>{n}</button>;
}`,
          options: ["5", "0", "undefined", "TypeError"],
          correct: 1,
          explanation: "useCallback captures n from the current render (0). Calling getN() inside the same event handler returns that render's n: 0. After the re-render, getN will capture n=5.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the correct fix for a stale closure in a useCallback-wrapped handler?",
          code: `function App() {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount(count + 1); // stale — count is from initial render
  }, []);
}`,
          options: ["Add count to the deps array", "Use setCount(prev => prev + 1) — the functional updater avoids reading stale count from the closure", "Move increment outside the component", "Both A and B fix the stale closure"],
          correct: 3,
          explanation: "Both work: (A) adding count to deps recreates increment when count changes, keeping the closure fresh. (B) the functional updater doesn't read count from the closure at all. Option B is preferred because it avoids recreating the function on every count change.",
          reviewSlug: "use-callback",
        },
        {
          question: "What does useMemo(() => fn, deps) return vs useCallback(fn, deps)?",
          options: ["They return different things", "They return exactly the same thing — both return a memoized version of fn", "useMemo returns the function; useCallback returns the result", "useCallback returns the function; useMemo returns undefined"],
          correct: 1,
          explanation: "useMemo(() => fn, deps) calls the function and returns its result. If the function IS fn itself (not calling it), then useMemo(() => fn, deps) = useCallback(fn, deps). They are equivalent in this case.",
          reviewSlug: "use-callback",
        },
        {
          question: "What happens when useCallback's dependency changes?",
          code: `const [userId, setUserId] = useState(1);

const fetchUser = useCallback(() => {
  return fetch(\`/api/users/\${userId}\`);
}, [userId]);`,
          options: ["fetchUser keeps its old reference — deps don't update it", "fetchUser gets a new function reference with the updated userId in its closure", "userId is undefined inside the new callback", "React throws — dependencies can't include state"],
          correct: 1,
          explanation: "When userId changes, useCallback creates a new function that closes over the new userId value. The returned reference changes. Any useEffect with [fetchUser] in deps will re-run.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is the most important signal that a function NEEDS useCallback?",
          options: ["The function is more than 5 lines long", "The function is passed to a component wrapped with React.memo, or is listed in a useEffect dependency array", "The function uses async/await", "The function is defined outside the component"],
          correct: 1,
          explanation: "useCallback only matters when referential stability is required: (1) passed to React.memo'd children so they don't re-render unnecessarily, or (2) in a useEffect deps array so the effect doesn't re-run unnecessarily. Otherwise it's unnecessary overhead.",
          reviewSlug: "use-callback",
        },
        {
          question: "What is logged in this scenario?",
          code: `function App() {
  const [n, setN] = useState(0);

  const getDouble = useCallback(() => n * 2, [n]);

  return (
    <div>
      <p>{getDouble()}</p>
      <button onClick={() => setN(c => c + 1)}>+</button>
    </div>
  );
}
// Initial render, then click once`,
          options: ["0, then 0 (useCallback prevents updates)", "0, then 2 (n goes from 0 to 1, getDouble returns 1*2=2)", "0, then 1 (useCallback returns n, not n*2)", "TypeError — can't call a memoized function in JSX"],
          correct: 1,
          explanation: "getDouble is a memoized function that returns n*2. On first render: n=0, 0*2=0. After clicking: n=1, useCallback recreates getDouble (n changed), 1*2=2. The paragraph shows 2.",
          reviewSlug: "use-callback",
        },
      ],
    ],
  },
  {
    slug: "error-boundaries",
    variants: [
      [
        {
          question: "Error boundaries must be what kind of component?",
          options: ["Function components with try/catch", "Class components", "Server components", "Components using the useError hook"],
          correct: 1,
          explanation: "There's no hook-based error boundary API. They require class components with the getDerivedStateFromError lifecycle method.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the role of getDerivedStateFromError?",
          code: `static getDerivedStateFromError(error) {
  return { hasError: true };
}`,
          options: ["Logs the error to an external service", "Called in the render phase — returns new state to show the fallback UI", "Called after the DOM updates", "Prevents the error from propagating"],
          correct: 1,
          explanation: "getDerivedStateFromError is a render-phase lifecycle. Return state from it to trigger the fallback render. For side effects (logging), use componentDidCatch instead.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What does an error boundary catch?",
          options: ["All JavaScript errors anywhere in the app", "Errors during rendering, in lifecycle methods, and in constructors of its child tree", "Only errors in its direct children", "Only async errors"],
          correct: 1,
          explanation: "Error boundaries catch rendering errors (including constructors and lifecycle methods) in their child component tree. They don't catch event handler errors, async errors, or SSR errors.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "Does an error boundary catch errors from event handlers?",
          code: `function Button() {
  function handleClick() {
    throw new Error('from handler'); // caught?
  }
  return <button onClick={handleClick}>Click</button>;
}`,
          options: ["Yes — the boundary catches all errors from its children", "No — event handler errors occur outside the render phase; use try/catch inside the handler", "Only if the boundary is a direct parent", "Yes, but only in production"],
          correct: 1,
          explanation: "Event handlers run outside the render phase. Error boundaries only intercept errors during rendering and lifecycle methods. Use try/catch inside event handlers for those errors.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the purpose of componentDidCatch?",
          code: `componentDidCatch(error, { componentStack }) {
  logToService(error, componentStack);
}`,
          options: ["Triggers the fallback render", "Called after the commit phase — used for side effects like error reporting/logging", "Prevents the error from reaching the boundary", "Renders an error message in the DOM"],
          correct: 1,
          explanation: "componentDidCatch is for side effects after an error is caught — like sending the error to a logging service. getDerivedStateFromError handles the fallback render.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "Does an error boundary catch errors from rejected Promises?",
          code: `class Boundary extends React.Component {
  static getDerivedStateFromError(e) { return { hasError: true }; }
  render() {
    return this.state.hasError ? <p>Error</p> : this.props.children;
  }
}

function App() {
  useEffect(() => {
    Promise.reject(new Error('async error'));
  }, []);
  return <div>content</div>;
}

// Wrapped in <Boundary><App /></Boundary>`,
          options: ["Yes — the boundary catches it and shows the fallback", "No — unhandled Promise rejections are not caught by error boundaries; they go to the global unhandledrejection event", "Only if the Promise is awaited inside a lifecycle method", "Yes, but only in React 18+"],
          correct: 1,
          explanation: "Error boundaries only catch errors during rendering and lifecycle methods. Async errors (rejected Promises, setTimeout errors) escape the error boundary. Handle them with try/catch or global window.onunhandledrejection.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is a 'retry' pattern for error boundaries?",
          code: `class Boundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }

  handleRetry = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return <button onClick={this.handleRetry}>Retry</button>;
    }
    return this.props.children;
  }
}`,
          options: ["Retry re-fetches data automatically", "Resetting hasError to false causes React to try rendering children again from scratch", "Retry reloads the entire page", "This throws — you can't call setState inside a boundary"],
          correct: 1,
          explanation: "Setting hasError back to false causes the boundary to render children again. If the underlying error is transient (e.g. network hiccup), the retry may succeed. This is the standard retry pattern for error boundaries.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is a good fallback UI for a production error boundary?",
          options: ["Display the full error stack trace", "Show a user-friendly message with an option to retry or reload, without exposing internal error details", "Show nothing — an empty div", "Redirect to the home page automatically"],
          correct: 1,
          explanation: "Production fallbacks should be user-friendly: an apology message, a retry button, or a 'reload page' option. Stack traces expose internal implementation details and confuse users. Log the error to a service like Sentry instead.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What happens if you need an error boundary around a functional component tree in React?",
          options: ["You can't — functional components don't support error boundaries", "You still use a class component error boundary — there's no hook equivalent yet", "Use try/catch in every functional component", "Use the useError hook"],
          correct: 1,
          explanation: "As of React 18, there is no hook that replicates getDerivedStateFromError. Error boundaries must be class components. Libraries like react-error-boundary wrap this in a reusable class component with a convenient API.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "Can error boundaries catch errors in React Server Components?",
          options: ["Yes — error boundaries work the same in SSR", "No — error boundaries only handle client-side rendering errors; SSR errors must be caught server-side", "Only in Next.js App Router", "Yes, via the error.tsx file convention"],
          correct: 1,
          explanation: "Client-side error boundaries handle client render errors. Server Component errors happen on the server and need server-side error handling. In Next.js, error.tsx provides a client-side boundary that handles RSC errors after hydration.",
          reviewSlug: "error-boundaries",
        },
      ],
      [
        {
          question: "What does the error boundary replace in the UI?",
          options: ["Only the component that threw", "The error boundary component and its entire subtree below it", "The whole page", "The nearest parent of the thrower"],
          correct: 1,
          explanation: "The fallback UI replaces the entire subtree rooted at the boundary. Everything below the boundary is replaced, while components above it continue working normally.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What happens if an error boundary itself throws?",
          options: ["React catches it silently", "It's caught by the nearest error boundary above it in the tree", "React crashes entirely", "componentDidCatch handles it"],
          correct: 1,
          explanation: "An error boundary can't catch errors that it throws itself. Those bubble up to the nearest boundary above it — just like any other component.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the advantage of using multiple error boundaries?",
          code: `<ErrorBoundary>
  <Sidebar />
</ErrorBoundary>
<ErrorBoundary>
  <MainContent />
</ErrorBoundary>`,
          options: ["More boundaries means better error messages", "If Sidebar crashes, only it shows a fallback — MainContent continues working", "Multiple boundaries share state", "Boundaries communicate errors to each other"],
          correct: 1,
          explanation: "Each boundary protects its own subtree independently. A crash in Sidebar is contained — the boundary catches it and shows a fallback, while MainContent is unaffected.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "An error boundary does NOT catch errors from:",
          options: ["Child component constructors", "getDerivedStateFromProps in a child", "setTimeout callbacks inside a child component", "Child render methods"],
          correct: 2,
          explanation: "Error boundaries catch rendering errors (constructors, lifecycle methods, render). setTimeout callbacks are async — they run after the render phase and outside the boundary's scope.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "Which method returns the state to show the fallback UI?",
          options: ["componentDidCatch", "componentWillCatch", "getDerivedStateFromError", "renderFallback"],
          correct: 2,
          explanation: "getDerivedStateFromError is a static method called during the render phase. Return new state from it (e.g. { hasError: true }) to trigger the fallback render in the render() method.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the advantage of multiple fine-grained error boundaries?",
          code: `<ErrorBoundary fallback={<NavError />}>
  <Navigation />
</ErrorBoundary>
<ErrorBoundary fallback={<FeedError />}>
  <Feed />
</ErrorBoundary>
<ErrorBoundary fallback={<SidebarError />}>
  <Sidebar />
</ErrorBoundary>`,
          options: ["More boundaries means better error messages", "Each section fails independently — a Feed crash doesn't take down Navigation or Sidebar", "Error boundaries share state across siblings", "Boundaries must be nested, not sibling"],
          correct: 1,
          explanation: "Fine-grained boundaries provide fault isolation. If Feed crashes, only Feed shows an error state. Navigation and Sidebar continue working. This is better UX than one global boundary that takes down the whole app.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is a 'key reset' pattern for error boundaries?",
          code: `function App() {
  const [boundaryKey, setBoundaryKey] = useState(0);
  return (
    <ErrorBoundary key={boundaryKey}>
      <button onClick={() => setBoundaryKey(k => k + 1)}>Reset</button>
      <UnstableComponent />
    </ErrorBoundary>
  );
}`,
          options: ["Changing key makes the boundary ignore errors", "Changing the boundary's key forces React to remount it — clearing the error state and trying again", "key on an error boundary is ignored", "This would cause an infinite render loop"],
          correct: 1,
          explanation: "Changing the boundary's key causes React to unmount the old boundary (and its subtree) and mount a new one — fresh state, no error. This is a clean way to reset an error boundary without modifying the class component.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What errors does an error boundary NOT catch?",
          options: ["Errors in child component constructors", "Errors in child render methods", "Errors in event handlers, async code (Promises, setTimeout), and SSR", "Errors in child useEffect calls"],
          correct: 2,
          explanation: "Error boundaries catch rendering errors (constructors, lifecycle methods, render). They do NOT catch: event handler errors (use try/catch), async errors (Promises, setTimeout), or errors during SSR.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What does react-error-boundary's useErrorBoundary hook do?",
          options: ["Creates a functional component error boundary", "Lets you imperatively trigger the nearest error boundary from within a component", "Replaces getDerivedStateFromError", "Automatically logs errors to Sentry"],
          correct: 1,
          explanation: "react-error-boundary's useErrorBoundary gives you a showBoundary function. Call showBoundary(error) to programmatically activate the nearest error boundary — useful for catching async errors that you want to display in the boundary's fallback.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is 'error boundary granularity' and how do you decide where to place one?",
          options: ["Always wrap every component in its own boundary", "Place boundaries at logical UI section boundaries — isolate parts that can fail independently without breaking the core experience", "Only at the app root", "At every async operation"],
          correct: 1,
          explanation: "Place boundaries where a failure should be isolated: around non-critical widgets, third-party components, or complex visualizations. The core navigation and layout shouldn't be inside a boundary that could hide it on error.",
          reviewSlug: "error-boundaries",
        },
      ],
      [
        {
          question: "What is the minimum implementation of an error boundary?",
          options: ["A function component with try/catch in its render", "A class component with getDerivedStateFromError and a render method that checks state", "Any component with a catch prop", "A higher-order component wrapping the child"],
          correct: 1,
          explanation: "The minimum is: a class component with static getDerivedStateFromError(error) that returns new state, and a render() method that checks that state to show either children or a fallback.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is logged when Child throws during render?",
          code: `class Boundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error) { console.log('caught:', error.message); }
  render() {
    if (this.state.hasError) return <p>Error!</p>;
    return this.props.children;
  }
}

function Child() { throw new Error('oops'); }`,
          options: ["Nothing — React handles errors silently", "'caught: oops'", "TypeError — getDerivedStateFromError isn't declared right", "React crashes"],
          correct: 1,
          explanation: "Child throws during render. The boundary catches it. getDerivedStateFromError triggers the fallback render. componentDidCatch fires as a side effect and logs 'caught: oops'.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is a good use case for error boundaries in a React app?",
          options: ["Catching all JavaScript errors globally", "Isolating unstable third-party widgets so a crash doesn't take down the whole page", "Replacing try/catch in event handlers", "Catching network errors from fetch"],
          correct: 1,
          explanation: "Error boundaries are ideal for isolating parts of the UI that may crash — third-party components, complex visualizations, etc. The rest of the app continues working.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the componentStack in componentDidCatch's second argument?",
          options: ["The JavaScript call stack", "The trace of React components from the boundary down to the component that threw", "The list of all components in the app", "The error's stack trace"],
          correct: 1,
          explanation: "componentStack shows the React component tree path from the boundary down to the component that threw — like a stack trace but for components, not function calls.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "Can you have an error boundary without componentDidCatch?",
          options: ["No — it's required", "Yes — only getDerivedStateFromError is required to catch errors", "No — both methods are required", "Only in React 18+"],
          correct: 1,
          explanation: "getDerivedStateFromError is what makes a class component an error boundary — it's required. componentDidCatch is optional and used for side effects like logging.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the second argument to componentDidCatch?",
          code: `componentDidCatch(error, info) {
  logError(error, info.componentStack);
}`,
          options: ["The component that threw the error", "An object with componentStack — the React component tree trace from the boundary to the thrower", "The previous state before the error", "The event that triggered the error"],
          correct: 1,
          explanation: "The second argument to componentDidCatch is a ReactErrorInfo object with a componentStack property. This is a string trace of the React component tree showing which components are ancestors of the one that threw.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "When does getDerivedStateFromError run relative to componentDidCatch?",
          options: ["componentDidCatch runs first (render phase), then getDerivedStateFromError", "getDerivedStateFromError runs first (render phase) to trigger fallback, then componentDidCatch runs (commit phase) for side effects", "They run simultaneously", "Only one can run per error"],
          correct: 1,
          explanation: "getDerivedStateFromError runs during the render phase — React needs new state immediately to render the fallback. componentDidCatch runs during the commit phase — it's for side effects like logging after the fallback is painted.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What happens in development vs production when a component throws?",
          options: ["No difference — both behave identically", "In development, React re-throws the error to the console and may show an error overlay. In production, only the boundary's fallback shows.", "In production, React crashes silently. In development, boundaries are ignored.", "Error boundaries only work in production"],
          correct: 1,
          explanation: "In development (with Create React App or Vite), React shows a full-screen error overlay on top of the boundary fallback. Closing the overlay reveals the fallback. In production, only the fallback shows — no overlay.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is a good use of componentStack in an error reporting service?",
          code: `componentDidCatch(error, { componentStack }) {
  Sentry.captureException(error, {
    extra: { componentStack }
  });
}`,
          options: ["componentStack is redundant — JavaScript stack traces contain the same information", "componentStack shows the React component hierarchy, which isn't in JS stack traces — it identifies WHICH component caused the error at the React level", "componentStack replaces the error.stack property", "componentStack only works with class components"],
          correct: 1,
          explanation: "componentStack is a React-specific trace showing the component tree path to the error. The JS error.stack shows the JavaScript call stack. Both together give you full context: where in React's tree AND where in the JavaScript code the error happened.",
          reviewSlug: "error-boundaries",
        },
        {
          question: "What is the render lifecycle inside an error boundary after catching?",
          code: `class Boundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <Fallback />;
    return this.props.children;
  }
}`,
          options: ["getDerivedStateFromError returns state, then React re-renders the boundary with hasError: true, rendering Fallback", "The boundary unmounts and a new one mounts with the fallback", "React skips the render after an error", "The boundary enters an error loop"],
          correct: 0,
          explanation: "getDerivedStateFromError returns { hasError: true }. React merges this into the boundary's state. React then re-renders the boundary with the new state — this.state.hasError is true — so the render method returns <Fallback /> instead of children.",
          reviewSlug: "error-boundaries",
        },
      ],
    ],
  },
  {
    slug: "suspense",
    variants: [
      [
        {
          question: "What does Suspense show while a lazy component loads?",
          options: ["null", "An empty div", "Whatever is in the fallback prop", "A built-in spinner"],
          correct: 2,
          explanation: "Suspense shows whatever element you pass to fallback while the lazy component's Promise is pending. Once loaded, it swaps it for the actual component.",
          reviewSlug: "suspense",
        },
        {
          question: "What is wrong?",
          code: `const LazyPage = React.lazy(() => import('./Page'));

function App() {
  return <LazyPage />; // no Suspense
}`,
          options: ["React.lazy requires a Suspense parent — this throws", "LazyPage needs to be async", "import() doesn't work with React.lazy", "The component needs to be default exported"],
          correct: 0,
          explanation: "React.lazy() requires a Suspense boundary somewhere above it in the tree. Without one, React throws an error when LazyPage starts loading.",
          reviewSlug: "suspense",
        },
        {
          question: "What does React.lazy() accept as its argument?",
          options: ["A module path string", "A function that returns a dynamic import() Promise", "A direct import() call", "A preloaded component object"],
          correct: 1,
          explanation: "React.lazy(() => import('./Component')) — the argument is a function (not a direct import) that returns a Promise. React calls this function when the component first renders.",
          reviewSlug: "suspense",
        },
        {
          question: "Does fetch() inside useEffect trigger the Suspense fallback?",
          code: `function Profile() {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch('/api/profile').then(r => r.json()).then(setData);
  }, []);
  return data ? <div>{data.name}</div> : <p>Loading...</p>;
}`,
          options: ["Yes — Suspense catches all async operations", "No — Suspense only activates for render-phase suspending; useEffect runs after render", "Only if wrapped in a Suspense boundary", "Only in React 18+"],
          correct: 1,
          explanation: "Suspense doesn't intercept useEffect. useEffect runs after the DOM commits — it's invisible to the Suspense mechanism. Manage your own loading state (like the data null check) for useEffect data fetching.",
          reviewSlug: "suspense",
        },
        {
          question: "What happens when React.lazy() fails to load the module?",
          code: `const LazyPage = React.lazy(() => import('./Page')); // network error`,
          options: ["Suspense shows the fallback indefinitely", "The error propagates to the nearest error boundary — combine Suspense with an error boundary to handle load failures", "React retries automatically", "Suspense catches the error and shows the fallback"],
          correct: 1,
          explanation: "If the import() rejects (network error, missing module), React throws the error to the nearest error boundary — not the Suspense fallback. Always pair Suspense with an error boundary for robust lazy loading.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the 'suspense waterfall' anti-pattern?",
          code: `// Parent suspends while loading...
<Suspense fallback={<Loading />}>
  <ParentData>  {/* suspends first */}
    <Suspense fallback={<Loading />}>
      <ChildData />  {/* can't start loading until parent resolves */}
    </Suspense>
  </ParentData>
</Suspense>`,
          options: ["This is the correct pattern for nested data", "Child data loading doesn't start until parent data finishes — requests are sequential instead of parallel", "The inner Suspense prevents the outer one from working", "Waterfalls only happen with REST APIs"],
          correct: 1,
          explanation: "A waterfall means data fetches happen sequentially — child can't start until parent finishes. This is slower than starting both fetches in parallel. Modern data fetching frameworks (React Query, Relay) address this by starting fetches early.",
          reviewSlug: "suspense",
        },
        {
          question: "What is startTransition's relationship to Suspense?",
          code: `function App() {
  const [tab, setTab] = useState('home');

  return (
    <>
      <button onClick={() => startTransition(() => setTab('profile'))}>
        Profile
      </button>
      <Suspense fallback={<Spinner />}>
        {tab === 'profile' ? <LazyProfile /> : <Home />}
      </Suspense>
    </>
  );
}`,
          options: ["startTransition prevents Suspense from triggering", "startTransition marks the navigation as non-urgent — React keeps showing the current UI until LazyProfile is ready instead of immediately showing the fallback", "startTransition replaces Suspense boundaries", "They are unrelated features"],
          correct: 1,
          explanation: "With startTransition, React treats the navigation as a non-urgent transition. It keeps the current UI visible while loading LazyProfile in the background. Only if loading takes too long does it show the Suspense fallback. This prevents jarring fallback flashes.",
          reviewSlug: "suspense",
        },
        {
          question: "What does React.lazy() do with the import() call?",
          options: ["It calls import() immediately when the app loads", "It defers the import() call until the component is first rendered — the module isn't downloaded until needed", "It calls import() once during tree reconciliation", "import() is called at module evaluation time"],
          correct: 1,
          explanation: "React.lazy(() => import('./Page')) wraps the import in a function. React calls this function (and starts downloading the module) only when the lazy component is first rendered — true on-demand loading.",
          reviewSlug: "suspense",
        },
      ],
      [
        {
          question: "Which lazy component uses which fallback?",
          code: `<Suspense fallback={<AppSkeleton />}>
  <Layout>
    <Suspense fallback={<ChartSkeleton />}>
      <LazyChart />
    </Suspense>
    <StaticSidebar />
  </Layout>
</Suspense>`,
          options: ["LazyChart uses AppSkeleton", "LazyChart uses ChartSkeleton; if Layout itself suspended, it would use AppSkeleton", "Both use AppSkeleton", "LazyChart uses both simultaneously"],
          correct: 1,
          explanation: "Each component uses its nearest Suspense ancestor's fallback. LazyChart is inside the inner boundary — it uses ChartSkeleton. If Layout suspended, the outer AppSkeleton would show.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the purpose of nesting Suspense boundaries?",
          code: `<Suspense fallback={<AppSkeleton />}>
  <Header />
  <Suspense fallback={<FeedSkeleton />}>
    <LazyFeed />
  </Suspense>
</Suspense>`,
          options: ["To improve performance", "To control loading granularity — LazyFeed shows FeedSkeleton while Header loads immediately", "Nesting is required for lazy components", "Inner boundaries override outer ones for all children"],
          correct: 1,
          explanation: "Nested Suspense boundaries control which parts of the UI show fallbacks independently. Header (not lazy) shows immediately. Only LazyFeed shows FeedSkeleton while loading.",
          reviewSlug: "suspense",
        },
        {
          question: "What must a module loaded with React.lazy() have?",
          options: ["A named export matching the import", "A default export that is a React component", "A special lazy export", "An export default null fallback"],
          correct: 1,
          explanation: "React.lazy() requires the dynamically imported module to have a default export that is a React component. Named exports aren't directly supported without wrapping.",
          reviewSlug: "suspense",
        },
        {
          question: "What activates the Suspense fallback?",
          options: ["Any asynchronous operation", "A component suspending during the render phase by throwing a Promise", "setState being called with a Promise", "useEffect returning a Promise"],
          correct: 1,
          explanation: "Suspense activates when a component throws a Promise during the render phase. React.lazy() does this automatically. Data-fetching libraries that support Suspense also do this.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the benefit of React.lazy for bundle size?",
          options: ["It compresses the component", "The component's code is not included in the initial bundle — it's loaded on demand", "It tree-shakes unused components", "It caches components between sessions"],
          correct: 1,
          explanation: "React.lazy uses dynamic import() internally. The component's code is only downloaded when it's first needed — not in the initial bundle. This improves initial load time.",
          reviewSlug: "suspense",
        },
        {
          question: "What is wrong with this Suspense usage?",
          code: `function Dashboard() {
  const data = useSuspenseQuery('/api/data'); // hypothetical
  return <div>{data.value}</div>;
}

// Rendered without Suspense boundary
<Dashboard />`,
          options: ["useSuspenseQuery doesn't exist", "Dashboard may suspend but has no Suspense ancestor — React will throw", "data.value will be undefined", "Dashboard needs to be lazy-loaded"],
          correct: 1,
          explanation: "If a component can suspend (by throwing a Promise), it needs a Suspense boundary somewhere above it. Without one, the unhandled suspension becomes an error.",
          reviewSlug: "suspense",
        },
        {
          question: "Can the same React.lazy() component be imported in multiple places?",
          code: `const LazyChart = React.lazy(() => import('./Chart'));

// Used in two routes:
// <Route path="/a"><LazyChart /></Route>
// <Route path="/b"><LazyChart /></Route>`,
          options: ["The module loads twice — once per usage location", "The module loads once — the browser caches the import() result, and React.lazy shares it", "React.lazy creates a separate instance per usage", "The second usage throws because LazyChart is already loaded"],
          correct: 1,
          explanation: "Dynamic import() is cached by the browser's module system. After the first successful load, subsequent import('./Chart') calls return the cached module instantly. The network request happens only once.",
          reviewSlug: "suspense",
        },
        {
          question: "What is useDeferredValue's relationship to Suspense?",
          code: `function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <Results query={deferredQuery} />
    </Suspense>
  );
}`,
          options: ["useDeferredValue prevents Suspense from activating", "useDeferredValue keeps the previous query's results visible while new results load, reducing fallback flashes", "They conflict — can't use both", "useDeferredValue is deprecated in favor of Suspense"],
          correct: 1,
          explanation: "useDeferredValue returns the previous value while a new one is loading. This keeps old results on screen while new results suspend, instead of immediately showing the skeleton. It makes UX smoother for fast-typing search.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the correct way to handle both loading and error states for React.lazy?",
          code: `<ErrorBoundary fallback={<p>Failed to load</p>}>
  <Suspense fallback={<Spinner />}>
    <LazyComponent />
  </Suspense>
</ErrorBoundary>`,
          options: ["ErrorBoundary and Suspense conflict — only one can be used", "ErrorBoundary catches load failures; Suspense handles the loading state — using both covers both cases", "The Suspense fallback shows for errors too", "ErrorBoundary must be inside Suspense"],
          correct: 1,
          explanation: "They work together: Suspense shows the loading state while the module downloads. If the download fails, the error propagates past Suspense to the ErrorBoundary, which shows the error fallback.",
          reviewSlug: "suspense",
        },
        {
          question: "What is 'eager loading' for lazy components?",
          code: `// On hover, preload the component before navigation
function NavLink({ href, component: LazyComp }) {
  return (
    <a
      href={href}
      onMouseEnter={() => {
        // Trigger the import early
        import('./HeavyPage');
      }}
    >
      Go
    </a>
  );
}`,
          options: ["Defeats the purpose of lazy loading", "Preloads the module on hover so it's cached before the user navigates — navigation feels instant", "onMouseEnter doesn't fire in React", "The duplicate import() call causes an error"],
          correct: 1,
          explanation: "Eager loading preloads a module while the user is hovering, before they click. The module downloads during the hover period (typically 100-300ms). By the time they click, the module is cached — React.lazy renders instantly with no fallback.",
          reviewSlug: "suspense",
        },
        {
          question: "What determines how long the Suspense fallback is shown?",
          options: ["A timeout you configure on the Suspense component", "However long it takes for the suspended component's Promise to resolve", "A fixed 2-second minimum to avoid flashing", "The browser's network timeout"],
          correct: 1,
          explanation: "Suspense shows the fallback until the Promise thrown by the lazy/suspended component resolves. For React.lazy, this is the module download time. There's no configurable timeout — React shows the fallback for however long it takes.",
          reviewSlug: "suspense",
        },
      ],
      [
        {
          question: "What is the fallback rendered when multiple lazy components are loading?",
          code: `<Suspense fallback={<Loading />}>
  <LazyA />
  <LazyB />
  <LazyC />
</Suspense>`,
          options: ["A Loading for each component separately", "A single Loading until all three are ready", "Nothing — multiple components can't share a boundary", "Three Loading components in sequence"],
          correct: 1,
          explanation: "The Suspense boundary shows one fallback for the whole subtree. It waits until all lazy components in its subtree are ready, then shows all of them at once.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the relationship between React.lazy and Suspense?",
          options: ["Suspense is built into React.lazy automatically", "React.lazy creates a component that suspends; Suspense catches the suspension and shows the fallback", "They are unrelated features", "Suspense is deprecated in favor of React.lazy"],
          correct: 1,
          explanation: "React.lazy() wraps a dynamic import and creates a component that throws a Promise (suspends) while loading. Suspense is the boundary that catches this suspension and shows the fallback.",
          reviewSlug: "suspense",
        },
        {
          question: "When is the fallback removed and the actual component shown?",
          options: ["After a fixed timeout", "When the lazy component's Promise resolves and the module is available", "When the user scrolls to the component", "After the next render cycle"],
          correct: 1,
          explanation: "React watches the Promise thrown by the lazy component. When it resolves (the module is loaded), React re-renders the boundary and replaces the fallback with the actual component.",
          reviewSlug: "suspense",
        },
        {
          question: "Which async pattern works with Suspense without extra libraries?",
          options: ["fetch() inside useEffect", "fetch() inside event handlers", "React.lazy() for code splitting", "fetch() at the top level of a component"],
          correct: 2,
          explanation: "Out of the box, only React.lazy() integrates with Suspense. For data fetching with Suspense, you need a compatible library (React Query, SWR with suspense mode, etc.).",
          reviewSlug: "suspense",
        },
        {
          question: "What is a good fallback for a Suspense boundary wrapping a heavy chart?",
          options: ["null — just show nothing while loading", "A skeleton that matches the chart's size and shape, to prevent layout shift", "An error message", "The chart component itself with placeholder data"],
          correct: 1,
          explanation: "A skeleton that matches the chart's dimensions prevents layout shift (CLS) and gives users a visual expectation of what's loading. null causes jarring layout jumps.",
          reviewSlug: "suspense",
        },
        {
          question: "What is a 'SuspenseList' used for?",
          options: ["Wrapping multiple Suspense boundaries to coordinate their reveal order", "An alternative name for Suspense in React 18", "A list component that suspends until all items are loaded", "SuspenseList is deprecated"],
          correct: 0,
          explanation: "SuspenseList (experimental) coordinates multiple Suspense boundaries — you can configure them to reveal 'together' (wait for all) or 'forward' (reveal in order from top to bottom). It prevents awkward out-of-order content popping in.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the minimum React version that supports Suspense for data fetching?",
          options: ["React 16 (original Suspense release)", "React 18 — data fetching with Suspense is officially supported in React 18+", "React 17", "All versions support it"],
          correct: 1,
          explanation: "Suspense for lazy loading (React.lazy) was added in React 16. Suspense for data fetching — where libraries can make components suspend during data loads — is officially supported in React 18. Earlier unofficial support existed in some frameworks.",
          reviewSlug: "suspense",
        },
        {
          question: "What component should you wrap around the entire app to catch Suspense at the top level?",
          options: ["ErrorBoundary alone is enough", "A Suspense boundary at the root to catch any lazy components that don't have a closer boundary", "A Router — routing libraries handle Suspense automatically", "No wrapper needed — React handles it globally"],
          correct: 1,
          explanation: "A root-level Suspense boundary acts as a last resort: it catches any suspended component that doesn't have a closer boundary. The fallback might be a full-page loader. Finer boundaries below it provide better UX.",
          reviewSlug: "suspense",
        },
        {
          question: "What happens when the user navigates back to a lazy-loaded route?",
          options: ["The module re-downloads on every navigation", "The module is cached — the component renders immediately without showing the fallback again", "The fallback shows briefly on every visit", "React.lazy throws on the second render"],
          correct: 1,
          explanation: "After the first successful load, the module is cached by the browser's module system. Navigating back doesn't re-download it. The component renders immediately with no Suspense fallback on subsequent visits.",
          reviewSlug: "suspense",
        },
        {
          question: "What is the right fallback for a lazy-loaded modal?",
          code: `const LazyModal = React.lazy(() => import('./Modal'));

function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open</button>
      <Suspense fallback={/* ??? */}>
        {open && <LazyModal onClose={() => setOpen(false)} />}
      </Suspense>
    </>
  );
}`,
          options: ["fallback={<Modal skeleton />} to maintain layout", "fallback={null} — the modal isn't visible yet so a full loading state would be jarring; nothing is acceptable", "fallback={<Spinner />} always", "fallback={<div>Loading...</div>}"],
          correct: 1,
          explanation: "For modals, null is usually fine — the modal isn't visible until loaded, so showing nothing (or leaving the button in place) is less disruptive than showing a skeleton where there was no UI. For large modals with long load times, a minimal spinner is acceptable.",
          reviewSlug: "suspense",
        },
      ],
    ],
  },
  {
    slug: "use-effect",
    variants: [
      [
        {
          question: "What does [] as the dependency array mean?",
          code: `useEffect(() => {
  console.log('ran');
}, []);`,
          options: ["Run after every render", "Never run", "Run once after the initial render", "Run only when the component unmounts"],
          correct: 2,
          explanation: "[] means no dependencies to change. The effect runs once after the first render and never again — the equivalent of componentDidMount.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the bug?",
          code: `function Profile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`).then(r => r.json()).then(setUser);
  }, []); // empty deps

  return <div>{user?.name}</div>;
}`,
          options: ["fetch can't be used in useEffect", "The empty deps array means the effect never re-runs — if userId changes, the stale user is shown", "setUser is not in the deps array", "user will always be null"],
          correct: 1,
          explanation: "With [], the effect runs only on mount with the initial userId. If the userId prop changes, the effect doesn't re-run and the stale user data is shown. Add userId to the deps array.",
          reviewSlug: "use-effect",
        },
        {
          question: "What does returning a function from useEffect do?",
          code: `useEffect(() => {
  const timer = setInterval(() => tick(), 1000);
  return () => clearInterval(timer); // ?
}, []);`,
          options: ["Returns a value from the effect", "Registers a cleanup that runs before the next effect and on unmount", "Prevents the next effect from running", "Automatically retries the effect"],
          correct: 1,
          explanation: "The returned function is a cleanup. React runs it before the next effect fires (if deps changed) and when the component unmounts. Here it clears the interval to prevent memory leaks.",
          reviewSlug: "use-effect",
        },
        {
          question: "Why might an effect in development run twice on mount?",
          options: ["React has a double-render optimization", "React Strict Mode intentionally mounts → effect → cleanup → remount → effect to surface missing cleanups", "The dependency array is processed twice", "It's a known React bug"],
          correct: 1,
          explanation: "React Strict Mode double-invokes effects to help you catch effects that don't clean up properly. If your cleanup is correct, the double-invoke is harmless. It only happens in development.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is wrong?",
          code: `function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(processData());
  }); // no deps array`,
          options: ["processData isn't async-safe", "No deps array means the effect runs after every render — setData triggers a render which triggers the effect again: infinite loop", "setData can't be called in effects", "processData must be in deps"],
          correct: 1,
          explanation: "Without a deps array, the effect runs after every render. setData triggers a re-render, which runs the effect again, which calls setData... infinite loop.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the correct way to use an async function inside useEffect?",
          code: `useEffect(() => {
  // Which is correct?
  // A: async () => { const data = await fetch(url).then(r => r.json()); setData(data); }
  // B: async function load() { const data = await fetch(url).then(r => r.json()); setData(data); } load();
}, [url]);`,
          options: ["A — the async function is passed directly as the effect", "B — define async inside the synchronous effect and call it immediately", "Either A or B", "Neither — async is not allowed in effects"],
          correct: 1,
          explanation: "useEffect's callback must be synchronous — it can return a cleanup function, not a Promise. Option A passes an async function (which returns a Promise) as the effect, breaking cleanup. Option B wraps the async work in a synchronous effect.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the execution order of multiple useEffect calls in the same component?",
          code: `function App() {
  useEffect(() => { console.log('effect 1'); }, []);
  useEffect(() => { console.log('effect 2'); }, []);
  return <div />;
}`,
          options: ["Runs in reverse order: effect 2, then effect 1", "Runs in declaration order: effect 1, then effect 2", "Runs simultaneously", "Order is undefined"],
          correct: 1,
          explanation: "Multiple useEffect hooks in the same component run in the order they are declared, top to bottom. This is part of the hooks call order guarantee.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is a 'derived state from effect' anti-pattern?",
          code: `// Anti-pattern:
function App({ items }) {
  const [sorted, setSorted] = useState([]);
  useEffect(() => {
    setSorted([...items].sort());
  }, [items]);
  return <List items={sorted} />;
}`,
          options: ["Using useEffect to sort is correct", "This causes an extra render — first with stale sorted, then with updated. Use useMemo instead to compute sorted during render.", "setSorted in effects always causes infinite loops", "items can't be sorted in React"],
          correct: 1,
          explanation: "Computing derived state in useEffect causes an extra render: initial render (stale data) → effect runs → state updates → re-render. Use useMemo: const sorted = useMemo(() => [...items].sort(), [items]) for a single render.",
          reviewSlug: "use-effect",
        },
        {
          question: "What problem does the useRef workaround solve for stale closures in effects?",
          code: `function App({ onEvent }) {
  const onEventRef = useRef(onEvent);
  useEffect(() => { onEventRef.current = onEvent; }, [onEvent]);

  useEffect(() => {
    const sub = subscribe(e => onEventRef.current(e));
    return () => unsubscribe(sub);
  }, []); // subscription only created once
}`,
          options: ["The subscription recreates on every onEvent change", "The subscription is created once; onEventRef.current always holds the latest onEvent — no stale closure and no subscription restart", "useRef can't hold functions", "This pattern causes memory leaks"],
          correct: 1,
          explanation: "The subscription is set up once ([] deps). The ref always points to the latest onEvent. When the subscription fires, it calls onEventRef.current — always the current version. This avoids both stale closures and subscription churn.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the exhaustive-deps ESLint rule for useEffect?",
          options: ["Requires all effects to have a deps array", "Warns when values used inside an effect are missing from the deps array — helps prevent stale closures", "Forbids empty deps arrays", "Requires effects to be named"],
          correct: 1,
          explanation: "The react-hooks/exhaustive-deps rule analyzes the effect body and compares it to the deps array. Missing deps mean the effect may read stale values. The rule helps you keep deps honest.",
          reviewSlug: "use-effect",
        },
      ],
      [
        {
          question: "What is the correct cleanup for an event listener?",
          code: `useEffect(() => {
  window.addEventListener('keydown', handleKey);
  // what goes here?
}, []);`,
          options: ["window.removeEventListener('keydown', handleKey);", "return window.removeEventListener('keydown', handleKey);", "return () => window.removeEventListener('keydown', handleKey);", "cleanup(() => window.removeEventListener('keydown', handleKey));"],
          correct: 2,
          explanation: "Return a function from the effect. React calls this cleanup before the component unmounts (and before the next effect if deps change). Option A runs cleanup immediately — not on unmount.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is logged on mount and after n changes to 1?",
          code: `function App() {
  const [n, setN] = useState(0);

  useEffect(() => {
    console.log('effect:', n);
    return () => console.log('cleanup:', n);
  }, [n]);

  return <button onClick={() => setN(1)}>{n}</button>;
}`,
          options: ["effect: 0 → effect: 1", "effect: 0 → cleanup: 0 → effect: 1", "cleanup: 0 → effect: 0 → cleanup: 1 → effect: 1", "effect: 1 only"],
          correct: 1,
          explanation: "Mount: effect runs (logs 'effect: 0'). n changes to 1: cleanup from previous run fires (logs 'cleanup: 0'), then new effect fires (logs 'effect: 1').",
          reviewSlug: "use-effect",
        },
        {
          question: "Which values must be in the dependency array?",
          options: ["All state values", "Only the values that change between renders", "Any value from component scope used inside the effect", "Only primitive values"],
          correct: 2,
          explanation: "Any value from component scope (props, state, variables, functions) used inside the effect must be listed. Otherwise the effect reads stale values. External constants don't need to be listed.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the execution order on first render?",
          options: ["Effect runs, then component renders, then DOM updates", "Component renders, DOM updates, then effect runs", "Component renders, effect runs, then DOM updates", "Effect runs and DOM updates simultaneously"],
          correct: 1,
          explanation: "React renders (calls the function), commits to the DOM, then runs effects. Effects always see the fully updated DOM.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is wrong with this abort controller cleanup?",
          code: `useEffect(() => {
  const controller = new AbortController();
  fetch('/api/data', { signal: controller.signal })
    .then(r => r.json())
    .then(setData);

  return controller.abort; // bug?
}, []);`,
          options: ["AbortController can't be used in effects", "return controller.abort passes the method without binding — this is undefined when React calls it. Should be return () => controller.abort()", "fetch doesn't support signals", "controller should be declared outside the effect"],
          correct: 1,
          explanation: "controller.abort is a method reference but loses its this binding when passed directly. When React calls it as cleanup, this is undefined inside abort(). Use return () => controller.abort() to bind correctly.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is a 'subscription' pattern in useEffect?",
          code: `useEffect(() => {
  const sub = store.subscribe(listener);
  return () => sub.unsubscribe();
}, [store, listener]);`,
          options: ["This is an anti-pattern — subscriptions don't belong in effects", "Subscribe in setup, unsubscribe in cleanup — this is the idiomatic pattern for external subscriptions in React", "sub.unsubscribe() should be called outside the cleanup", "listener must be in a ref, not in deps"],
          correct: 1,
          explanation: "Subscribe to external data sources (WebSocket, store, EventEmitter) in the effect and unsubscribe in the cleanup. This ensures: clean subscription on mount, cleanup on unmount, and re-subscription when deps change.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the difference between useEffect and useLayoutEffect?",
          options: ["useLayoutEffect runs asynchronously; useEffect runs synchronously", "useLayoutEffect runs synchronously after DOM mutations but before the browser paints; useEffect runs after paint", "useLayoutEffect is deprecated", "They are identical in behavior"],
          correct: 1,
          explanation: "useEffect runs asynchronously after the browser paint. useLayoutEffect runs synchronously after DOM mutations but before the browser paints. Use useLayoutEffect when you need to read/modify the DOM before the user sees it (e.g., measuring element size to set a style).",
          reviewSlug: "use-effect",
        },
        {
          question: "What is a good use case for useLayoutEffect?",
          code: `function Tooltip({ anchor }) {
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    const { top, left } = anchor.getBoundingClientRect();
    tooltipRef.current.style.top = top + 'px';
    tooltipRef.current.style.left = left + 'px';
  }, [anchor]);

  return <div ref={tooltipRef} className="tooltip">...</div>;
}`,
          options: ["This should use useEffect instead — layout effects are slower", "Measuring anchor position and setting tooltip position before paint — prevents visible flicker", "getBoundingClientRect() doesn't work in effects", "tooltipRef won't be populated in useLayoutEffect"],
          correct: 1,
          explanation: "useLayoutEffect runs before the browser paints. If you positioned the tooltip with useEffect, the browser would paint the tooltip at a wrong position briefly before the correction — causing a visible flicker. useLayoutEffect prevents this.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is wrong with an empty deps array when the effect uses a prop?",
          code: `function Profile({ userId }) {
  useEffect(() => {
    analytics.track('view', { userId });
  }, []); // userId not in deps
}`,
          options: ["Empty deps is always correct for one-time setup", "The effect runs only on mount — if userId changes (e.g., navigating between profiles), the new userId is never tracked", "analytics.track can't be in effects", "userId would cause an infinite loop in deps"],
          correct: 1,
          explanation: "With [], the effect runs once on mount with the initial userId. If the user navigates to a different profile (userId prop changes), the effect doesn't re-run. The page view for the new profile is never tracked. Add userId to deps.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the correct pattern to run an effect exactly once, regardless of StrictMode?",
          code: `function App() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    initExpensiveOperation();
  }, []);
}`,
          options: ["Using a ref flag is an anti-pattern", "The ref prevents the double-invoke in StrictMode from running initExpensiveOperation twice", "useRef.current resets on every render", "This causes a memory leak"],
          correct: 1,
          explanation: "In Strict Mode, effects run twice (mount → cleanup → mount). The ref flag prevents initExpensiveOperation from running on the second mount. This is a valid workaround when you have a truly one-time operation that can't be cleaned up.",
          reviewSlug: "use-effect",
        },
      ],
      [
        {
          question: "What does useEffect with no dependency array do?",
          code: `useEffect(() => {
  console.log('render count');
});`,
          options: ["Runs once on mount", "Never runs", "Runs after every render", "Runs only when state changes"],
          correct: 2,
          explanation: "No deps array = run after every render. This is the default behavior. With [], it runs once. With [dep], it runs when dep changes.",
          reviewSlug: "use-effect",
        },
        {
          question: "Is this effect correctly avoiding the infinite loop?",
          code: `function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(prev => prev + 1);
  }, []); // runs once
}`,
          options: ["No — setCount always causes an infinite loop", "Yes — empty deps means it runs once; setCount triggers one re-render but the effect doesn't run again", "No — prev is not in the deps array", "Yes, but only because of the functional updater"],
          correct: 1,
          explanation: "With [], the effect runs exactly once after mount. It calls setCount which causes a re-render, but the effect doesn't re-run (deps didn't change). No loop.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is a data race scenario in useEffect?",
          code: `function Profile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`).then(r => r.json()).then(setUser);
  }, [userId]);
}`,
          options: ["The effect runs before the DOM is ready", "If userId changes quickly, an earlier request may resolve after a later one — setting stale data", "fetch doesn't work in useEffect", "setUser may receive null"],
          correct: 1,
          explanation: "If userId changes from 1 to 2 rapidly, both requests are in flight. If the userId=1 response arrives after userId=2's response, setUser gets the stale user. Use an AbortController cleanup to cancel the previous request.",
          reviewSlug: "use-effect",
        },
        {
          question: "When does the cleanup function from useEffect run?",
          options: ["Only when the component unmounts", "Only when deps change", "Before the next effect fires (when deps change) AND when the component unmounts", "Before every render"],
          correct: 2,
          explanation: "The cleanup runs in two situations: (1) before the next effect fires, when any dependency changed, and (2) when the component unmounts. It never runs before the first effect.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the bug?",
          code: `function App({ onLoad }) {
  useEffect(() => {
    onLoad();
  }, [onLoad]);
}

// In the parent:
<App onLoad={() => console.log('loaded')} />`,
          options: ["onLoad can't be called in an effect", "The parent creates a new arrow function every render — onLoad changes reference, so the effect runs every render", "useEffect can't have function deps", "onLoad needs to be async"],
          correct: 1,
          explanation: "The parent creates a new () => console.log('loaded') on every render. A new function reference = changed dep = effect re-runs. Fix: wrap the parent's function in useCallback.",
          reviewSlug: "use-effect",
        },
        {
          question: "What causes an effect to re-run when an object is in the deps array?",
          code: `const [config] = useState({ theme: 'dark' });

useEffect(() => {
  applyConfig(config);
}, [config]); // object dep`,
          options: ["The effect re-runs when config's properties change", "With useState, config has a stable reference and the effect runs only once", "The effect re-runs every render because object comparison is by reference", "Objects can't be in deps arrays"],
          correct: 1,
          explanation: "config is from useState — it has a stable reference (useState returns the same object unless setConfig is called). The effect runs once. The issue arises when objects are created inline (e.g., as props) — those get new references every render.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the purpose of the cleanup function when subscribing to a WebSocket?",
          code: `useEffect(() => {
  const ws = new WebSocket(url);
  ws.onmessage = e => setMessages(prev => [...prev, e.data]);
  return () => ws.close();
}, [url]);`,
          options: ["To save the WebSocket for the next effect", "To close the WebSocket when the component unmounts or url changes — prevents multiple active connections and memory leaks", "ws.close() is called automatically by React", "To reset the messages state"],
          correct: 1,
          explanation: "Without cleanup, old WebSockets would stay open when url changes or the component unmounts. Each re-run would add more connections. The cleanup ensures only one active WebSocket at a time.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is a 'synchronization' use case for useEffect?",
          code: `function VideoPlayer({ src, isPlaying }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);
}`,
          options: ["This is an anti-pattern — use event handlers for play/pause", "useEffect synchronizes external state (the video DOM node) with React state (isPlaying)", "videoRef.current is null in effects", "useEffect can't call DOM methods"],
          correct: 1,
          explanation: "useEffect is about synchronizing with external systems. Here it syncs the video element's play/pause state with React's isPlaying state. When isPlaying changes, the effect runs and brings the DOM in sync. This is the canonical use of useEffect.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the risk of removing a dependency from useEffect's deps array manually?",
          code: `function App({ onUserAction }) {
  useEffect(() => {
    document.addEventListener('click', onUserAction);
    return () => document.removeEventListener('click', onUserAction);
  }, []); // onUserAction deliberately omitted
}`,
          options: ["The effect won't run at all", "onUserAction is stale — the listener always calls the initial version even after the parent updates the callback", "The event listener won't attach", "No risk — intentionally empty deps is always safe"],
          correct: 1,
          explanation: "By omitting onUserAction from deps, the effect runs once and captures the initial callback. If the parent passes a new onUserAction, the listener still calls the old one. This is a stale closure bug. Use a ref pattern or add onUserAction to deps.",
          reviewSlug: "use-effect",
        },
        {
          question: "What is the correct way to remove an item from a state array inside an effect?",
          code: `useEffect(() => {
  const timer = setTimeout(() => {
    setItems(items.filter(item => item.id !== expiredId));
  }, 3000);
  return () => clearTimeout(timer);
}, [expiredId]);`,
          options: ["This is correct but items might be stale — use setItems(prev => prev.filter(...))", "items in the closure is always up to date", "setItems can't be called inside setTimeout", "The filter needs to be in a separate useCallback"],
          correct: 0,
          explanation: "items in the closure may be stale if items changes before the timeout fires. Use the functional updater: setItems(prev => prev.filter(item => item.id !== expiredId)) to always operate on the latest state.",
          reviewSlug: "use-effect",
        },
      ],
    ],
  },
  {
    slug: "functional-state",
    variants: [
      [
        {
          question: "What is count after this click handler runs?",
          code: `const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}`,
          options: ["3", "1", "0", "Throws an error"],
          correct: 1,
          explanation: "All three calls read the same render snapshot: count = 0. Each computes 0+1=1. React batches them into a single update. After re-render, count is 1, not 3.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is count after this click handler runs?",
          code: `const [count, setCount] = useState(0);

function handleClick() {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}`,
          options: ["1", "3", "0", "Throws an error"],
          correct: 1,
          explanation: "The updater function receives the latest queued state. First: prev=0 → 1. Second: prev=1 → 2. Third: prev=2 → 3. React chains them correctly. count is 3.",
          reviewSlug: "functional-state",
        },
        {
          question: "When should you always use the functional updater form?",
          options: ["Never — it's just an alternative style", "Always, as a habit regardless of need", "When the new state depends on the previous state value", "Only inside async code"],
          correct: 2,
          explanation: "Use the updater form (prev => ...) when the new state derives from the previous state. This guarantees you always get the latest value, not a stale snapshot.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is logged in this async handler?",
          code: `const [count, setCount] = useState(5);

async function handleClick() {
  await someOperation();
  console.log(count); // after await
  setCount(count + 1);
}`,
          options: ["The latest count value", "5 — the snapshot from when the handler was created", "undefined", "TypeError"],
          correct: 1,
          explanation: "The handler closes over count = 5 from its render. The await doesn't change this — after the await resumes, count is still 5 from the closure. If count changed during the await, this would be stale.",
          reviewSlug: "functional-state",
        },
        {
          question: "Which update is safe inside useEffect when the dep changes frequently?",
          code: `useEffect(() => {
  // Which is correct?
  // A: setCount(count + 1);
  // B: setCount(prev => prev + 1);
}, [count]);`,
          options: ["Both are equivalent here", "A — count is in the deps so it's fresh", "B — updater form avoids potential stale closure issues even when dep is listed", "Neither — don't update state in effects"],
          correct: 2,
          explanation: "Even with count in deps, the updater form is safer and clearer — it explicitly says 'increment from whatever it was.' Option A works here but is fragile if deps ever change.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is a 'lazy initializer' for useState?",
          code: `// A: useState(parseJSON(localStorage.getItem('prefs')))
// B: useState(() => parseJSON(localStorage.getItem('prefs')))`,
          options: ["They are identical", "B is a lazy initializer — the function is only called on mount, not on every render. A computes the value on every render (expensive for localStorage reads)", "A is the correct way; B creates a new function every render", "B doesn't work — useState doesn't accept functions"],
          correct: 1,
          explanation: "useState's lazy form accepts a function. React calls it only once (on mount) to compute the initial value. Option A computes parseJSON(localStorage.getItem('prefs')) on every render, which is unnecessary after the first.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the correct way to do a partial update of a state object?",
          code: `const [user, setUser] = useState({ name: 'Jason', role: 'admin' });

// Update only name:
setUser(/* ??? */);`,
          options: ["setUser({ name: 'Sam' }) — React merges automatically", "setUser(prev => ({ ...prev, name: 'Sam' })) — spread the previous state and override name", "setUser.name = 'Sam' — direct mutation is fine", "setUser(null, { name: 'Sam' }) — pass partial update as second arg"],
          correct: 1,
          explanation: "Unlike setState in class components, useState's setter doesn't merge — it replaces. Use the spread pattern to preserve other fields: setUser(prev => ({ ...prev, name: 'Sam' })). Without spreading, role would be lost.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the correct way to remove an item from a state array?",
          code: `const [items, setItems] = useState([1, 2, 3, 4]);

// Remove item with value 3:`,
          options: ["items.splice(items.indexOf(3), 1); setItems(items)", "setItems(items.filter(item => item !== 3))", "setItems(items.remove(3))", "delete items[2]; setItems(items)"],
          correct: 1,
          explanation: "filter returns a new array without the target item. This is the correct immutable approach. Options A and C mutate the existing array — React sees the same reference and may not re-render.",
          reviewSlug: "functional-state",
        },
        {
          question: "When is useState NOT the right tool?",
          options: ["When the value needs to persist across renders", "When the value doesn't need to trigger a re-render (use useRef instead)", "When the value is a string", "When the value needs to be shared between components"],
          correct: 1,
          explanation: "useState triggers a re-render on every change. For values that need to persist across renders but don't affect the UI (like a timer ID, previous props, or a subscription handle), use useRef — it persists without re-rendering.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the result after clicking the button?",
          code: `function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(c => c + 1);
    setCount(0); // reset last
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
          options: ["3 — the three increments win", "0 — the reset wins because it's last", "1 — partial application", "Throws — can't mix updater and value forms"],
          correct: 1,
          explanation: "React processes the update queue in order. The three functional updaters bring count to 3. The final setCount(0) replaces the queued state with 0. The last setter wins when it passes a concrete value, not a function.",
          reviewSlug: "functional-state",
        },
      ],
      [
        {
          question: "What is the stale state problem?",
          options: ["State that is never updated", "Event handlers reading state values from an old render snapshot rather than the current state", "State that persists after unmount", "State that causes infinite loops"],
          correct: 1,
          explanation: "Event handlers close over state values from their render. If multiple re-renders happen before the handler fires, it reads the outdated snapshot — called stale state.",
          reviewSlug: "functional-state",
        },
        {
          question: "What does setCount(0) do when the current count is already 0?",
          options: ["Triggers a re-render", "Does nothing — React skips the update if the new value equals the current state", "Resets all state", "Throws an error"],
          correct: 1,
          explanation: "React uses Object.is to compare the new state to the current. If they're the same (0 === 0), React bails out and skips the re-render.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is logged?",
          code: `function App() {
  const [n, setN] = useState(0);

  function handleClick() {
    setN(n + 1);
    setN(n + 1);
    console.log('n is:', n);
  }

  return <button onClick={handleClick}>{n}</button>;
}`,
          options: ["'n is: 2'", "'n is: 1'", "'n is: 0'", "'n is: undefined'"],
          correct: 2,
          explanation: "setN doesn't mutate the current render's n (0). Both console.log and the setN calls all read n = 0 from the same snapshot. After re-render, n becomes 1 (not 2).",
          reviewSlug: "functional-state",
        },
        {
          question: "Which pattern correctly toggles a boolean state?",
          options: ["setOn(!on)", "setOn(prev => !prev)", "Both are equivalent in simple cases, but setOn(prev => !prev) is safer for concurrent updates", "setOn(on === false)"],
          correct: 2,
          explanation: "setOn(!on) reads the current render's on and may be stale if multiple updates happen. setOn(prev => !prev) always toggles from the latest state. Both work for simple click handlers; the updater form is safer.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is 'state initialized from props' anti-pattern?",
          code: `function Input({ defaultValue }) {
  const [value, setValue] = useState(defaultValue);
  return <input value={value} onChange={e => setValue(e.target.value)} />;
}`,
          options: ["Using props as initial state is always wrong", "This is fine for initial state; the problem arises only if you expect changes to defaultValue to update value after mount", "defaultValue will always override value on re-renders", "value will reset on every render"],
          correct: 1,
          explanation: "useState(defaultValue) only uses defaultValue on the first render. If the parent changes defaultValue later, value doesn't update — the component is now 'out of sync'. This is the anti-pattern. Either use a fully controlled component or add a key to remount on prop change.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the correct way to merge state from two separate useState calls?",
          code: `const [name, setName] = useState('');
const [age, setAge] = useState(0);

// vs.
const [form, setForm] = useState({ name: '', age: 0 });`,
          options: ["Separate useState calls are always better", "Object form is always better for related data", "Separate calls are fine for unrelated values; group into an object when values change together or represent a single concept", "React requires all state to be a flat primitive"],
          correct: 2,
          explanation: "No single rule — it depends. Separate useState is simpler when values update independently. Group them in an object when they're closely related and often updated together (like form fields). Both are valid.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the result after clicking 'add' three times?",
          code: `function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setTimeout(() => {
      setCount(prev => prev + 1); // functional updater
    }, 1000);
  }

  return <button onClick={handleClick}>add ({count})</button>;
}
// Clicked 3 times quickly`,
          options: ["count ends at 1 — stale closure", "count ends at 3 — functional updater chains correctly even across async updates", "count ends at 2 — one update is dropped", "count throws — multiple timeouts conflict"],
          correct: 1,
          explanation: "Each setTimeout uses the functional updater prev => prev + 1. Even though they all close over the same render, the functional form chains off the latest queued state. After all three fire: 0 → 1 → 2 → 3.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is a 'reducer' pattern and when should you prefer it over useState?",
          options: ["Always — useReducer is more powerful than useState", "When state transitions are complex, involve multiple sub-values, or the next state depends on the action type rather than a simple value", "Only for class components", "Only when state is an array"],
          correct: 1,
          explanation: "useReducer shines for complex state logic: multiple sub-values that update together, state transitions with named actions, or when the update logic is too complex for inline setter calls. For simple independent values, useState is cleaner.",
          reviewSlug: "functional-state",
        },
      ],
      [
        {
          question: "What is the result after clicking the button?",
          code: `function App() {
  const [items, setItems] = useState([1, 2, 3]);

  function handleAdd() {
    setItems([...items, 4]);
    setItems([...items, 5]); // items still the same snapshot
  }

  return <button onClick={handleAdd}>{items.join(',')}</button>;
}`,
          options: ["1,2,3,4,5", "1,2,3,4 or 1,2,3,5 depending on batching", "1,2,3,5", "1,2,3,4"],
          correct: 2,
          explanation: "Both setItems calls read the same items snapshot: [1,2,3]. The first sets [1,2,3,4], the second (using the same snapshot) sets [1,2,3,5]. The last one wins: [1,2,3,5].",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the correct way to add an item to a state array?",
          options: ["items.push(newItem); setItems(items);", "setItems(items.concat(newItem));", "setItems([...items, newItem]);", "Both B and C are correct"],
          correct: 3,
          explanation: "Both .concat() and spread create a new array (required for React to detect the change). Option A mutates the existing array — React sees the same reference and may not re-render.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is logged in the second click?",
          code: `function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(c => c + 1);
    console.log('after set:', count);
  }

  return <button onClick={handleClick}>{count}</button>;
}
// Initial render: count=0, click once, click again`,
          options: ["First click: 1, second click: 2", "First click: 0, second click: 1", "Both clicks: 0", "Both clicks: 1"],
          correct: 1,
          explanation: "console.log reads the render snapshot. On first click (count=0 render): logs 0. On second click (count=1 render): logs 1. setCount doesn't mutate the current snapshot.",
          reviewSlug: "functional-state",
        },
        {
          question: "Why should you NOT mutate state directly?",
          code: `const [user, setUser] = useState({ name: 'Jason' });
user.name = 'Sam'; // direct mutation`,
          options: ["JavaScript doesn't allow object mutation", "React won't detect the change — same reference means no re-render", "setUser must always be called with a new object", "user is frozen by React"],
          correct: 1,
          explanation: "React uses reference equality to detect state changes. Mutating user changes the object in place — the reference is the same. React sees no change and doesn't re-render. Always create a new object: setUser({ ...user, name: 'Sam' }).",
          reviewSlug: "functional-state",
        },
        {
          question: "What does the functional updater form guarantee that direct value form doesn't?",
          options: ["Better performance", "The function always receives the most recent state, not a potentially stale snapshot", "Synchronous state updates", "Avoidance of re-renders"],
          correct: 1,
          explanation: "setCount(prev => prev + 1) always receives the latest queued state as prev, even if multiple updates are batched. setCount(count + 1) reads from the closure, which may be stale.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is wrong with this async update?",
          code: `const [list, setList] = useState([]);

async function addItem(item) {
  await saveToServer(item);
  setList([...list, item]); // might be stale
}`,
          options: ["Async functions can't use setList", "list is captured at call time — if another update happened during the await, list is stale and the new item overwrites those changes", "await blocks React's state updates", "spread doesn't work after await"],
          correct: 1,
          explanation: "During the await, another update might have added items to the list. When setList runs with the stale spread, it overwrites those changes. Fix: setList(prev => [...prev, item]).",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the correct immutable update for a nested state object?",
          code: `const [profile, setProfile] = useState({
  user: { name: 'Jason', address: { city: 'NY' } }
});

// Update city to 'LA':`,
          options: ["profile.user.address.city = 'LA'; setProfile(profile)", "setProfile({ ...profile, user: { ...profile.user, address: { ...profile.user.address, city: 'LA' } } })", "setProfile({ city: 'LA' })", "profile.user.address = { city: 'LA' }; setProfile({ ...profile })"],
          correct: 1,
          explanation: "Each level must be spread to create new references. Mutating nested objects directly (option A, C, D) means React sees the same top-level reference and may not re-render. The spread at each level ensures new references propagate correctly.",
          reviewSlug: "functional-state",
        },
        {
          question: "What does React do when useState receives a function as the initial value vs as an updater?",
          code: `// A — initial value as function (lazy init):
useState(() => computeExpensiveValue())

// B — updater as function:
setCount(prev => prev + 1)`,
          options: ["Both are identical — React treats functions the same way", "A: React calls the function once on mount to get the initial value. B: React calls the function with the latest state to compute the next state", "A is invalid; B is the only correct usage", "B is deprecated; use direct value form instead"],
          correct: 1,
          explanation: "useState(fn) calls fn once on mount — lazy initialization. setCount(fn) passes the function to React's update queue — React calls it with the current state at update time. Different contexts, different meanings.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is the correct way to update an item in a state array?",
          code: `const [todos, setTodos] = useState([
  { id: 1, done: false },
  { id: 2, done: false },
]);

// Mark id=1 as done:`,
          options: ["todos[0].done = true; setTodos(todos)", "setTodos(todos.map(t => t.id === 1 ? { ...t, done: true } : t))", "setTodos([...todos, { id: 1, done: true }])", "todos.find(t => t.id === 1).done = true;"],
          correct: 1,
          explanation: "Use map to create a new array where the matching item is replaced with a new object (spread + override). This avoids mutation and creates new references that React can detect.",
          reviewSlug: "functional-state",
        },
        {
          question: "What is 'state colocation' and why is it beneficial?",
          options: ["Moving all state to the root component", "Keeping state as close as possible to where it's used — avoids unnecessary prop drilling and re-renders of unrelated components", "Using localStorage to colocate state with components", "Duplicating state across multiple components"],
          correct: 1,
          explanation: "State colocation means putting state where it's used. If only one component needs a piece of state, it should own it. Lifting state unnecessarily to a parent causes unrelated components to re-render when that state changes.",
          reviewSlug: "functional-state",
        },
        {
          question: "What happens when you call setCount inside a render (not in an effect or handler)?",
          code: `function App() {
  const [count, setCount] = useState(0);
  if (count < 3) {
    setCount(count + 1); // called during render
  }
  return <div>{count}</div>;
}`,
          options: ["count increments normally each render", "React re-renders immediately in a loop until count reaches 3, then stabilizes", "React throws — setState can't be called during render", "count stays at 0 — render-phase setters are ignored"],
          correct: 1,
          explanation: "React allows setState during render (for derived state calculations) and re-renders immediately with the new value. It repeats until setState is not called. Here it renders for count = 0, 1, 2, 3 — then stops. Use with caution.",
          reviewSlug: "functional-state",
        },
      ],
    ],
  },
  {
    slug: "key-remounting",
    variants: [
      [
        {
          question: "What happens when key changes from 'a' to 'b'?",
          code: `function App({ id }) {
  return <Counter key={id} />;
}`,
          options: ["Counter's props update with the new id", "Counter is fully unmounted and a fresh one is mounted — all state resets", "React throws — key can't be a prop", "Counter re-renders but state is preserved"],
          correct: 1,
          explanation: "Changing the key tells React this is a completely different component. It unmounts the old Counter (running all cleanups) and mounts a brand new one with fresh state.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the bug?",
          code: `const users = [
  { id: 1, name: 'Jason' },
  { id: 2, name: 'Sam' },
];

users.map((user, index) => (
  <UserCard key={index} user={user} />
))`,
          options: ["Nothing — index keys work fine", "Index keys cause state bugs when items reorder — React matches by key so old state stays on the wrong item", "UserCard needs an id prop", "Arrays can't be used in JSX"],
          correct: 1,
          explanation: "With index keys, if items reorder, React matches the first item (index 0) to whatever component was at index 0 before — even if it's a different user. Use stable IDs like user.id.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the idiomatic React way to reset a form when the user switches records?",
          code: `function App({ recordId }) {
  // Form has its own input state
  return <Form recordId={recordId} />;
}`,
          options: ["Pass a reset prop and handle it inside Form with useEffect", "Call a reset() method on Form using a ref", "Add key={recordId} to Form", "Lift all state up to App"],
          correct: 2,
          explanation: "Adding key={recordId} means when recordId changes, the key changes. React remounts Form with fresh state. No reset logic needed inside Form itself.",
          reviewSlug: "key-remounting",
        },
        {
          question: "Keys must be unique among:",
          options: ["All components in the entire application", "All components of the same type", "Sibling elements in the same list", "All components in the same file"],
          correct: 2,
          explanation: "Keys only need to be unique among siblings in the same array/list. The same key value can appear in different lists or different parts of the tree without conflict.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the difference between a re-render and a remount?",
          options: ["They are the same thing", "Re-render: component function called again, state preserved. Remount: component destroyed and rebuilt, state resets", "Remount: only happens on prop changes. Re-render: happens on state changes", "Re-render is slower than remount"],
          correct: 1,
          explanation: "Re-render: React calls the function again to compute new output — state and refs persist. Remount: React destroys the instance entirely (cleanup runs) and creates a fresh one with initial state.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is a 'key' on a React.Fragment?",
          code: `const items = data.map(item => (
  <React.Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.definition}</dd>
  </React.Fragment>
));`,
          options: ["Fragments can't have keys", "A key on a Fragment lets React track multi-element groups in a list — works the same as key on any element", "The key applies only to the first child (dt)", "Fragment keys are ignored by React"],
          correct: 1,
          explanation: "React.Fragment can receive a key prop when rendering lists of multi-element groups. This lets React correctly track, update, and remove the group as a unit. The shorthand (<>) syntax doesn't support key.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the key-based tab reset pattern?",
          code: `function App() {
  const [activeTab, setActiveTab] = useState('home');
  return (
    <>
      <TabBar onChange={setActiveTab} />
      <TabContent key={activeTab} tab={activeTab} />
    </>
  );
}`,
          options: ["The key causes TabContent to re-render on every render", "Changing tabs changes the key — TabContent remounts with fresh state on each tab switch", "key={activeTab} passes activeTab as a prop", "This pattern only works for strings"],
          correct: 1,
          explanation: "With key={activeTab}, switching tabs changes the key. React unmounts the old TabContent and mounts a new one — fresh state, fresh effects. This ensures each tab starts clean without any reset logic inside TabContent.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the problem if keys are not stable across page loads?",
          code: `// Using auto-increment counter for keys:
let nextId = 0;
const items = data.map(item => ({
  ...item,
  id: nextId++
}));`,
          options: ["No problem — keys just need to be unique within the list", "If the component remounts or the page reloads, items get new IDs — React can't match old items to new ones, causing all items to remount", "nextId++ generates collisions", "Keys only need to be stable within a single render"],
          correct: 1,
          explanation: "Keys need to be stable for the same logical item across renders (not just within one render). Auto-increment IDs assigned at render time are unstable — the same item gets a different ID after a remount. Use database IDs or slugs.",
          reviewSlug: "key-remounting",
        },
        {
          question: "When you have a list that never changes order or size, is using index as key safe?",
          code: `const STATIC_ITEMS = ['Home', 'About', 'Contact'];

function Nav() {
  return (
    <ul>
      {STATIC_ITEMS.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}`,
          options: ["No — always use stable IDs", "Yes — static lists that never reorder, add, or remove items can safely use index keys", "Only if the items are strings", "Index keys are never safe, even for static lists"],
          correct: 1,
          explanation: "For truly static lists that never change order or items, index keys work fine. The issue with index keys only manifests when items reorder, insert, or delete — none of which happen with STATIC_ITEMS.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the difference between key-based remounting and state lifting?",
          options: ["They are equivalent techniques", "Key remounting destroys and recreates the component with fresh state. State lifting moves state to a parent so it persists across the component's lifecycle", "State lifting is deprecated in favor of key remounting", "Key remounting only works for class components"],
          correct: 1,
          explanation: "They solve opposite problems. Key remounting: you want state to RESET when something changes (e.g., switching users). State lifting: you want state to PERSIST when the component remounts (e.g., keeping form data). Different tools for different needs.",
          reviewSlug: "key-remounting",
        },
      ],
      [
        {
          question: "What is logged when key changes?",
          code: `function Child() {
  useEffect(() => {
    console.log('mounted');
    return () => console.log('unmounted');
  }, []);
  return <div>child</div>;
}

// Parent changes Child's key from 1 to 2`,
          options: ["Nothing — key changes don't affect effects", "'unmounted' only", "'mounted' only", "'unmounted' then 'mounted'"],
          correct: 3,
          explanation: "Changing the key unmounts the old instance (cleanup fires: 'unmounted') and mounts a new one (effect fires: 'mounted'). The [] effect fires again because it's a fresh component.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the problem with this key strategy?",
          code: `const items = fetchedItems.map((item, i) => (
  <Item key={Math.random()} item={item} />
));`,
          options: ["Math.random() is too slow", "A new random key on every render means every item remounts every render — losing state and causing unnecessary DOM work", "Keys must be integers", "Math.random() generates duplicate keys"],
          correct: 1,
          explanation: "Math.random() generates a new key on every render. React sees all new keys = all new components = all remount. This is extremely wasteful and breaks any state inside Item.",
          reviewSlug: "key-remounting",
        },
        {
          question: "When is using index as a key acceptable?",
          options: ["Never — always use stable IDs", "When the list is static (never reorders, adds, or removes items) and items have no internal state", "When items are primitives", "When the list has fewer than 10 items"],
          correct: 1,
          explanation: "Index keys are safe for static, non-interactive lists that never change order and whose items don't have internal state. For dynamic lists or items with state, use stable IDs.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What does this component do with key?",
          code: `function App() {
  const [version, setVersion] = useState(0);

  return (
    <>
      <button onClick={() => setVersion(v => v + 1)}>Reset Form</button>
      <Form key={version} />
    </>
  );
}`,
          options: ["The key is ignored — Form always persists", "Clicking Reset increments version, changing Form's key — Form remounts with fresh state", "Form rerenders but keeps state", "TypeError — key can't be a number"],
          correct: 1,
          explanation: "This is the key-based reset pattern. Incrementing version changes Form's key, causing a remount. The form state is completely reset without any reset logic inside Form.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the key prop for?",
          options: ["Improving render performance always", "Giving React a stable identity for components in a list to correctly match, update, or unmount them between renders", "Passing data to child components", "Setting component priority"],
          correct: 1,
          explanation: "Keys give React a stable way to identify items in a list between renders. Same key = same component (update). Different key = different component (remount). No key = React uses position.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What happens when two items swap positions in a keyed list?",
          code: `// Before: [{ id: 1, name: 'A' }, { id: 2, name: 'B' }]
// After:  [{ id: 2, name: 'B' }, { id: 1, name: 'A' }]

items.map(item => <Item key={item.id} name={item.name} />)`,
          options: ["Both items remount because positions changed", "React matches by key — id:1 stays as the same instance and id:2 stays as the same instance; React moves them, updating props", "React re-renders both items from scratch", "Keys prevent reordering"],
          correct: 1,
          explanation: "With stable keys, React matches by key regardless of position. id:1 is the same instance before and after — React moves it in the DOM and updates props. No remount, no state loss. This is the core value of key-based reconciliation.",
          reviewSlug: "key-remounting",
        },
        {
          question: "Can key be a string or a number?",
          options: ["Only strings — React converts everything to string internally anyway", "Only numbers for performance", "Both strings and numbers — React coerces to string internally, so key={1} and key={'1'} are identical", "Only stable UUIDs are valid"],
          correct: 2,
          explanation: "React accepts both strings and numbers as keys. Internally they're compared as strings. key={1} and key={'1'} refer to the same React component. Use whatever is naturally stable in your data — usually a database ID.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the effect of adding a key to a non-list component in terms of lifecycle?",
          code: `function App({ userId }) {
  return <UserProfile key={userId} userId={userId} />;
}`,
          options: ["The key is ignored for non-list components", "When userId changes, the key changes — UserProfile unmounts (cleanup runs) and a new one mounts (effects re-run from scratch)", "The key only affects styling", "UserProfile re-renders without remounting"],
          correct: 1,
          explanation: "key works the same everywhere. When userId changes, the key changes — React treats this as a completely different component. The old UserProfile is fully unmounted (effects cleaned up, state destroyed) and a new one is mounted fresh.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is 'positional key' inference and when does React use it?",
          options: ["React always requires explicit keys", "When no key is provided, React uses the item's position (index) as an implicit key — works fine for static lists, breaks for dynamic ones", "React generates random keys automatically", "Positional keys are the same as index keys provided manually"],
          correct: 1,
          explanation: "Without a key, React falls back to position in the array as the implicit key. For static lists, this is fine. For dynamic lists (reordering, inserts, deletes), this causes incorrect state/DOM matching — always provide explicit keys for dynamic lists.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the 'key as reset' vs 'key as identity' distinction?",
          options: ["They are the same thing — key always resets", "Key as identity: stable key on a list item (preserve state). Key as reset: intentionally changing key on a non-list component (force remount). Same mechanism, different intent.", "Key as identity only works in lists", "Key as reset is an anti-pattern"],
          correct: 1,
          explanation: "The key mechanism is one thing — React uses key for identity. But developers use it in two ways: stable keys in lists (identity: 'this is the same item') and intentional key changes on forms/views (reset: 'treat this as new'). Both are valid uses of the same feature.",
          reviewSlug: "key-remounting",
        },
      ],
      [
        {
          question: "What is the output?",
          code: `function Counter({ id }) {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>id:{id} count:{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  );
}

// User increments counter to 3, then parent changes id from 1 to 2`,
          options: ["id:2 count:3 — id updates but count persists", "id:2 count:0 — key would be needed to reset state", "id:2 count:3 — component remounts automatically", "TypeError"],
          correct: 1,
          explanation: "Without a key, React reuses the same Counter instance and just passes the new id prop. count persists. To reset count on id change, add key={id} to Counter.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What happens if you add key={id} to the previous Counter?",
          code: `<Counter key={id} id={id} />
// User increments to 3, then id changes from 1 to 2`,
          options: ["count stays at 3 — key doesn't affect state", "count resets to 0 — key change causes a full remount", "count becomes 1 — key uses id as initial value", "TypeError — key conflicts with id"],
          correct: 1,
          explanation: "With key={id}, when id changes (1 to 2), the key changes. React unmounts the old Counter and mounts a fresh one. count starts at 0.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is a 'stable key'?",
          options: ["A key that is always a string", "A key that doesn't change between renders for the same logical item", "A key derived from useState", "A key provided by React automatically"],
          correct: 1,
          explanation: "A stable key consistently identifies the same logical item across renders. Database IDs are ideal. Index-based and random keys are unstable — they change when items move or on every render.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is the problem with this filter + map pattern?",
          code: `const visible = items
  .filter(item => item.active)
  .map((item, index) => <Item key={index} item={item} />);`,
          options: ["filter returns a new array every render", "If filtering changes which items are visible, the index reassignment causes React to map wrong state to wrong items", "map needs to return a fragment", "filter can't be chained with map"],
          correct: 1,
          explanation: "After filtering, item indices change. Item that was at index 2 might now be at index 0. React matches components by key, so the wrong component gets the wrong item's state.",
          reviewSlug: "key-remounting",
        },
        {
          question: "Does React.memo interact with key?",
          options: ["Yes — React.memo prevents remounts", "No — key-based remounts always happen regardless of React.memo", "Yes — React.memo ignores key changes", "Only for class components"],
          correct: 1,
          explanation: "React.memo only prevents re-renders when props haven't changed. A key change causes a full unmount and remount — this bypasses React.memo entirely because it's not a re-render.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is a 'controlled reset' pattern — when would you choose key vs useEffect for resetting?",
          options: ["Always use key", "Always use useEffect with a reset flag", "Key is simpler for full resets (mount fresh). useEffect is better for partial resets (keep some state, reset specific fields)", "useEffect can't reset state"],
          correct: 2,
          explanation: "Key causes a full remount — all state resets. useEffect with a dependency gives you surgical control — reset specific fields while keeping others. Use key for 'start over completely'; use useEffect for 'reset the form but keep user preferences'.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is an animated list item's key requirement?",
          code: `// Animation library tracks component lifecycle
const items = sortedItems.map(item => (
  <AnimatedItem key={item.id} item={item} />
));`,
          options: ["Animated items don't need keys", "Stable keys are essential — the animation library hooks into mount/unmount, which key changes trigger. Random or unstable keys would cause constant remounts and broken animations", "Keys only matter for the animation library's internal tracking", "Use index keys for animated lists"],
          correct: 1,
          explanation: "Animation libraries (Framer Motion, React Spring) hook into React's mount/unmount lifecycle. With unstable keys, components remount on every render — triggering entry animations repeatedly. Stable keys ensure animations fire only on actual additions/removals.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What happens to useEffect cleanup when a key changes?",
          code: `function Child() {
  useEffect(() => {
    const sub = subscribe();
    return () => sub.unsubscribe(); // cleanup
  }, []);
}

// Parent changes Child's key`,
          options: ["The cleanup is deferred until the next render", "The cleanup runs immediately as part of the unmount caused by the key change", "useEffect cleanup only runs on unmount at app exit", "The subscription continues on the new instance"],
          correct: 1,
          explanation: "Key change = unmount + mount. The unmount phase runs all cleanup functions. The old subscription is unsubscribed. The new instance mounts and runs the effect again, creating a fresh subscription.",
          reviewSlug: "key-remounting",
        },
        {
          question: "What is a good rule of thumb for choosing keys in a list?",
          options: ["Use Math.random() for uniqueness", "Use the item's position (index) always", "Use the item's unique, stable identifier from your data source (database ID, slug, UUID)", "Generate a UUID at render time for each item"],
          correct: 2,
          explanation: "Keys should be: (1) unique among siblings, (2) stable across renders for the same item, (3) sourced from your data, not generated at render time. Database IDs, slugs, and UUIDs assigned at creation time are ideal.",
          reviewSlug: "key-remounting",
        },
        {
          question: "Does changing a list item's key affect its parent or siblings?",
          options: ["Yes — it triggers a full tree re-render", "No — only the specific item with the changed key is affected", "Yes — siblings reorder in response to key changes", "It depends on whether the parent uses React.memo"],
          correct: 1,
          explanation: "Key changes are scoped to the individual item. Unmounting and remounting one item in a list doesn't affect the parent or other list items. Each item is managed independently by its key.",
          reviewSlug: "key-remounting",
        },
      ],
    ],
  },
  {
    slug: "render-effect-order",
    variants: [
      [
        {
          question: "What is the correct order on initial mount?",
          code: `function Child() {
  useEffect(() => { console.log('child effect'); }, []);
  return <div>child</div>;
}

function Parent() {
  useEffect(() => { console.log('parent effect'); }, []);
  return <Child />;
}`,
          options: ["parent effect → child effect", "child effect → parent effect", "Both fire simultaneously", "parent effect only"],
          correct: 1,
          explanation: "React commits from bottom to top. Children are fully mounted before parents. Child's effect runs first, then Parent's.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What runs before the new effect when a dependency changes?",
          code: `useEffect(() => {
  console.log('effect:', n);
  return () => console.log('cleanup:', n);
}, [n]);
// n changes from 0 to 1`,
          options: ["effect: 1 (cleanup doesn't fire)", "cleanup: 0 → effect: 1", "effect: 0 → effect: 1", "cleanup: 1 → effect: 1"],
          correct: 1,
          explanation: "When n changes: render, commit DOM, run cleanup from previous effect (logs 'cleanup: 0'), then run new effect (logs 'effect: 1').",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the render phase?",
          options: ["When React writes DOM changes to the browser", "When React calls your component functions to compute output — no DOM mutations", "When effects run after the DOM updates", "When state is committed"],
          correct: 1,
          explanation: "The render phase is React calling your component functions to compute what the UI should look like. It's pure — no DOM mutations happen here.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the commit phase?",
          options: ["When React calls component functions", "When effects run", "When React applies the computed changes to the real DOM", "When state setters are called"],
          correct: 2,
          explanation: "After the render phase computes the output, the commit phase applies the minimal changes to the real DOM. Effects run after the commit phase.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "In React Strict Mode, why do component functions run twice?",
          options: ["To improve performance via caching", "To surface render-phase side effects — pure functions should produce the same output both times", "To initialize state twice for safety", "It's a known bug"],
          correct: 1,
          explanation: "Strict Mode calls component functions twice to detect unintentional side effects in what should be a pure render phase. Pure components are unaffected — they produce the same output.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the execution order when a sibling component updates?",
          code: `function App() {
  const [n, setN] = useState(0);
  return (
    <>
      <A n={n} />
      <B />
      <button onClick={() => setN(c => c + 1)}>+</button>
    </>
  );
}`,
          options: ["Only A re-renders — B is a sibling", "Both A and B re-render — the parent re-renders so all children re-render", "Only B re-renders — A received new props", "React skips siblings that didn't receive new props"],
          correct: 1,
          explanation: "When App re-renders (n changed), all of its children re-render by default: A and B both re-render. To prevent B from re-rendering, wrap it in React.memo.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What runs synchronously in the render phase vs what is deferred?",
          options: ["Nothing — all React work is asynchronous", "Component function bodies and hooks run synchronously in the render phase; useEffect is deferred to after paint", "useEffect runs synchronously; component functions are deferred", "All of React's work is synchronous"],
          correct: 1,
          explanation: "Component functions and hooks (useState, useMemo, useCallback) run synchronously during the render phase. useEffect is intentionally deferred to after the browser paint. useLayoutEffect is synchronous but after DOM updates.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "When a child component's key changes, what is the lifecycle order?",
          options: ["Child mounts first, then old child unmounts", "Old child cleanup runs (effects cleaned up) → old child unmounts → new child mounts → new child effects run", "Only the effect cleanup runs — no mount/unmount", "Mount and unmount run simultaneously"],
          correct: 1,
          explanation: "Key change triggers: cleanup functions of old instance run, old instance unmounts, new instance mounts, new instance's effects run. This is a full destroy-and-rebuild cycle.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the render order for a deeply nested tree?",
          code: `function App() {
  return <A />;
}
function A() { return <B />; }
function B() { return <C />; }`,
          options: ["Renders bottom-up: C, B, A", "Renders top-down during render phase: App → A → B → C. Commits effects bottom-up: C's effects, then B's, then A's.", "Renders in parallel", "Renders in declaration order: App, A, B, C for both render and effects"],
          correct: 1,
          explanation: "React calls component functions top-down (App → A → B → C) during the render phase to build the tree. After commit, effects fire bottom-up (C → B → A) because children must be ready before parents can use them.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the purpose of React Fiber's ability to pause renders?",
          options: ["To skip rendering expensive components", "To allow high-priority updates (like user input) to interrupt and preempt low-priority renders (like data loading)", "To batch all state updates", "To defer all effects to idle time"],
          correct: 1,
          explanation: "React Fiber's concurrent rendering lets React pause a low-priority render (like a large list) when a high-priority update arrives (like a keypress). The keypress is handled immediately, then rendering continues. This keeps UIs responsive.",
          reviewSlug: "render-effect-order",
        },
      ],
      [
        {
          question: "What is the full sequence on unmount for a component with a [] effect?",
          options: ["Effect fires one more time, then cleanup", "Only the cleanup fires", "Nothing — effects don't run on unmount", "Render fires, then cleanup"],
          correct: 1,
          explanation: "On unmount, React runs the cleanup function from the last effect run. The effect itself doesn't run again on unmount — only the cleanup.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is logged in this sequence?",
          code: `function App() {
  const [n, setN] = useState(0);

  useEffect(() => {
    console.log('effect', n);
    return () => console.log('cleanup', n);
  }, [n]);

  return <button onClick={() => setN(2)}>{n}</button>;
}
// Initial render, then click (sets n to 2)`,
          options: ["effect 0 → effect 2", "effect 0 → cleanup 0 → effect 2", "cleanup 0 → effect 0 → cleanup 2 → effect 2", "effect 2 only"],
          correct: 1,
          explanation: "Mount: effect 0. Click (n becomes 2): cleanup from n=0 render fires (cleanup 0), then new effect fires (effect 2).",
          reviewSlug: "render-effect-order",
        },
        {
          question: "When does useLayoutEffect run relative to useEffect?",
          options: ["They run at the same time", "useLayoutEffect runs after the DOM update but before the browser paints; useEffect runs after the paint", "useLayoutEffect runs before the render phase", "useEffect always runs before useLayoutEffect"],
          correct: 1,
          explanation: "useLayoutEffect fires synchronously after DOM mutations but before the browser paints. useEffect fires after the paint. useLayoutEffect is used for DOM measurements that need to happen before the user sees the result.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the execution order for a component with both useMemo and useEffect?",
          options: ["useEffect → useMemo → render", "useMemo runs during render; useEffect runs after the commit phase (after render)", "They run simultaneously", "useMemo runs only once; useEffect runs every time"],
          correct: 1,
          explanation: "useMemo runs during the render phase (synchronously, like any other hook call during render). useEffect runs after the DOM is committed. Very different phases.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is logged in this nested component scenario?",
          code: `function Inner() {
  useEffect(() => { console.log('inner mount'); }, []);
  return <div>inner</div>;
}

function Outer() {
  useEffect(() => { console.log('outer mount'); }, []);
  return <Inner />;
}
// Initial mount of <Outer />`,
          options: ["outer mount → inner mount", "inner mount → outer mount", "They log simultaneously", "outer mount only"],
          correct: 1,
          explanation: "React commits the entire tree first, then runs effects bottom-up. Inner's effect fires before Outer's because children are fully set up before parents.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is useLayoutEffect's primary use case?",
          code: `function Tooltip({ anchor }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    // measure DOM before browser paints
    const rect = ref.current.getBoundingClientRect();
    adjustPosition(rect);
  }, [anchor]);

  return <div ref={ref} />;
}`,
          options: ["Use useLayoutEffect for all DOM reads", "useLayoutEffect is for reading/mutating the DOM before the browser paints — prevents visible layout flicker", "useLayoutEffect runs before the render phase", "useLayoutEffect is slower than useEffect"],
          correct: 1,
          explanation: "Use useLayoutEffect when you need to read DOM layout (size, position) and immediately make synchronous corrections before the browser paints. Without it, users briefly see the uncorrected layout.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the execution order when both useState and useMemo are in the same component?",
          code: `function App() {
  const [n, setN] = useState(0);
  const doubled = useMemo(() => n * 2, [n]);
  return <div>{doubled}</div>;
}`,
          options: ["useMemo runs before useState initializes", "During render: useState runs, then useMemo runs (both synchronous, in declaration order)", "useMemo is deferred to after mount", "useState initializes asynchronously; useMemo runs first"],
          correct: 1,
          explanation: "All hooks run in declaration order during the render phase. useState runs first (returns current state), then useMemo runs (computes n * 2 from the just-returned state). Both are synchronous render-phase operations.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What happens if you trigger a state update inside useLayoutEffect?",
          code: `function App() {
  const [height, setHeight] = useState(0);
  const ref = useRef(null);

  useLayoutEffect(() => {
    setHeight(ref.current.offsetHeight);
  }, []);

  return <div ref={ref} style={{ height: height > 0 ? height : 'auto' }}>{height}</div>;
}`,
          options: ["The state update is deferred to the next render", "React synchronously re-renders before the browser paints — the user sees only the final layout", "setHeight in useLayoutEffect causes an error", "The component enters an infinite loop"],
          correct: 1,
          explanation: "setState inside useLayoutEffect triggers a synchronous re-render before painting. The user never sees the first render's layout — they see the corrected version directly. This is intentional for avoiding flicker.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the execution order difference between effects and cleanup across two renders?",
          code: `// Render 1 (n=0): effect-0 runs
// Render 2 (n=1): ???`,
          options: ["Render 2: cleanup-0, then effect-1", "Render 2: effect-1 first, then cleanup-0", "Render 2: cleanup-0 and effect-1 simultaneously", "Render 2: nothing — effects only run on mount"],
          correct: 0,
          explanation: "When deps change: React re-renders and commits the DOM, then runs cleanup from the previous effect (cleanup-0), then runs the new effect (effect-1). Cleanup always precedes the new effect.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is React's 'concurrent features' impact on render ordering?",
          options: ["Renders always happen sequentially — concurrent is a misnomer", "With concurrent features enabled, React can interrupt, pause, and resume renders — lower-priority work yields to higher-priority updates", "Concurrent rendering runs effects in parallel", "Concurrent features eliminate the render phase entirely"],
          correct: 1,
          explanation: "Concurrent React can pause a render in progress (e.g., a heavy list) if a high-priority update arrives (e.g., user typing). The high-priority render completes first, then the paused render resumes. This keeps UIs responsive.",
          reviewSlug: "render-effect-order",
        },
      ],
      [
        {
          question: "What is the phase order in React?",
          options: ["Commit → Render → Effects", "Effects → Render → Commit", "Render → Commit → Effects", "Render → Effects → Commit"],
          correct: 2,
          explanation: "React's phases: Render (call component functions to compute output) → Commit (apply DOM changes) → Effects (run useEffect callbacks).",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is logged?",
          code: `function App() {
  console.log('render');
  useEffect(() => {
    console.log('effect');
  }, []);
  return <div>app</div>;
}`,
          options: ["effect → render", "render → effect", "They log simultaneously", "Only 'render' in Strict Mode"],
          correct: 1,
          explanation: "'render' logs during the render phase (synchronous). 'effect' logs after the commit phase (asynchronous, after the DOM is updated). Always: render first, then effect.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "In Strict Mode development, what is the effect/cleanup sequence?",
          options: ["effect → cleanup → effect", "effect → effect → cleanup", "cleanup → effect → cleanup → effect", "effect only — cleanup is a development optimization"],
          correct: 0,
          explanation: "Strict Mode: mount → effect → cleanup → remount → effect. The purpose is to simulate unmount/remount to surface effects that don't clean up. The sequence: effect, cleanup, effect.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "Does console.log inside a component function log during render or during paint?",
          options: ["During paint — when the browser draws the pixels", "During render — synchronously when React calls the function to compute output", "After effects run", "It depends on when the component is first visible"],
          correct: 1,
          explanation: "Component function bodies run during the render phase — before DOM updates and before painting. console.log in the body is synchronous render-phase code.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is the correct order for a dependency change (n: 0 → 1)?",
          options: ["Re-render → cleanup → new effect → commit", "Re-render → commit DOM → cleanup → new effect", "Cleanup → re-render → commit → new effect", "Re-render → new effect → cleanup → commit"],
          correct: 1,
          explanation: "The correct sequence: re-render (compute new output) → commit (update the DOM) → cleanup (previous effect's return) → new effect (current effect). DOM is always updated before effects run.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is a 'render-phase side effect'?",
          options: ["An effect that runs during rendering", "A side effect (mutation, subscription, fetch) that happens inside the component function body — wrong because renders must be pure and may run multiple times", "A side effect that the render triggers in the browser", "An effect that uses the DOM"],
          correct: 1,
          explanation: "Component function bodies must be pure — no side effects (fetch, mutations, subscriptions). React may call them multiple times (Strict Mode, concurrent features). Side effects belong in useEffect, not in the render phase.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is logged in this scenario with sibling effects?",
          code: `function App() {
  useEffect(() => { console.log('A'); }, []);
  useEffect(() => { console.log('B'); }, []);
  useEffect(() => { console.log('C'); }, []);
  return null;
}`,
          options: ["C → B → A (reverse order)", "A → B → C (declaration order)", "They log in an unpredictable order", "Only A — the other effects are skipped"],
          correct: 1,
          explanation: "Multiple useEffect calls in the same component run in declaration order after the commit phase. All three effects run once on mount: A, then B, then C.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "In what order do effects run in a list of components?",
          code: `function App() {
  return (
    <>
      <Item id={1} />
      <Item id={2} />
      <Item id={3} />
    </>
  );
}
// Each Item has: useEffect(() => { console.log('effect', id); }, []);`,
          options: ["effect 3, effect 2, effect 1 (reverse DOM order)", "effect 1, effect 2, effect 3 (DOM order, bottom-up per subtree)", "All simultaneously", "Unpredictable"],
          correct: 1,
          explanation: "Effects run bottom-up: children before parents, and within siblings, in the order they appear in the DOM. All three Items are siblings — their effects run in DOM order: 1, then 2, then 3.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What does React guarantee about the DOM during useEffect?",
          options: ["The DOM may still be updating when useEffect runs", "The DOM is fully committed and the browser has painted before useEffect runs", "useEffect runs before the DOM is updated", "useEffect only sees a virtual DOM snapshot"],
          correct: 1,
          explanation: "useEffect runs after the DOM has been committed and the browser has painted. You can safely read DOM measurements, access refs, or start subscriptions — the DOM reflects the latest render.",
          reviewSlug: "render-effect-order",
        },
        {
          question: "What is a 'tearing' scenario that React's concurrent mode prevents?",
          options: ["CSS styles briefly applying incorrectly", "Different parts of the UI reading different values of the same state mid-render, showing an inconsistent snapshot", "Effects and renders overlapping", "State updates being lost during re-renders"],
          correct: 1,
          explanation: "In concurrent mode, React could pause a render, causing different components to read state at different points in time — some with old values, some with new. React prevents this for useState/useReducer by ensuring a consistent snapshot within a single render pass.",
          reviewSlug: "render-effect-order",
        },
      ],
    ],
  },
  {
    slug: "context-providers",
    variants: [
      [
        {
          question: "When is the createContext default value used?",
          code: `const ThemeContext = createContext('light');

function Component() {
  const theme = useContext(ThemeContext);
  return <div>{theme}</div>;
}

// No Provider anywhere above Component`,
          options: ["Never — it's a placeholder only", "'light' — the default is used when there's no Provider in the ancestor tree", "undefined", "null"],
          correct: 1,
          explanation: "The default value is a fallback for consumers that have no Provider above them. Without a Provider, useContext returns the createContext default: 'light'.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the bug?",
          code: `function App() {
  const [theme, setTheme] = useState('dark');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}`,
          options: ["ThemeContext must be imported from React", "value={{ theme, setTheme }} creates a new object every render, causing all consumers to re-render unnecessarily", "setTheme can't be passed through context", "Toolbar doesn't need to be a child"],
          correct: 1,
          explanation: "An object literal { theme, setTheme } creates a new reference on every render. All useContext(ThemeContext) consumers re-render even when theme hasn't changed. Use useMemo to stabilize the value.",
          reviewSlug: "context-providers",
        },
        {
          question: "What does a consumer receive if two nested Providers supply different values?",
          code: `<ThemeContext.Provider value="dark">
  <ThemeContext.Provider value="light">
    <Button /> {/* what does Button's useContext return? */}
  </ThemeContext.Provider>
</ThemeContext.Provider>`,
          options: ["'dark' — outermost wins", "'light' — nearest ancestor Provider wins", "Both — context resolves to an array", "undefined"],
          correct: 1,
          explanation: "useContext reads from the nearest Provider ancestor. Button is inside the inner 'light' Provider, so it gets 'light'.",
          reviewSlug: "context-providers",
        },
        {
          question: "What triggers re-renders in context consumers?",
          options: ["Any state change in the app", "Only when the consuming component itself re-renders", "When the Provider's value prop changes", "When createContext is called again"],
          correct: 2,
          explanation: "All components consuming a context re-render when the Provider's value prop changes. This is determined by Object.is comparison on the value.",
          reviewSlug: "context-providers",
        },
        {
          question: "What problem does Context solve?",
          options: ["Slow re-renders in large trees", "Prop drilling — passing data through many intermediate components that don't use it", "Sharing state between unrelated apps", "Replacing all useState calls"],
          correct: 1,
          explanation: "Context solves prop drilling: when you need to get data from a component at the top of the tree down to a deeply nested component, without passing through every component in between.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the 'Provider pattern' custom hook?",
          code: `const ThemeContext = createContext<string | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState('light');
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}`,
          options: ["This is an anti-pattern", "Encapsulates context creation and consumption — components use useTheme() without directly importing ThemeContext", "useTheme() will always return null", "Only works with class components"],
          correct: 1,
          explanation: "The Provider pattern hides ThemeContext behind a custom hook. Components call useTheme() — no direct ThemeContext imports. This keeps the API clean, centralizes logic, and lets you add validation or default handling in one place.",
          reviewSlug: "context-providers",
        },
        {
          question: "How do you stabilize a context value to prevent unnecessary consumer re-renders?",
          code: `function App() {
  const [theme, setTheme] = useState('dark');

  // A: <Ctx.Provider value={{ theme, setTheme }}>
  // B: const val = useMemo(() => ({ theme, setTheme }), [theme]);
  //    <Ctx.Provider value={val}>`,
          options: ["A — no difference between A and B", "B — useMemo creates a new object only when theme changes, preventing consumers from re-rendering on unrelated parent re-renders", "A — useMemo inside JSX is not allowed", "Neither — always split the context instead"],
          correct: 1,
          explanation: "Option A creates a new object on every parent render — all consumers re-render. useMemo in option B only creates a new object when theme changes. Consumers skip re-renders when only unrelated state in App changes.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is 'context splitting' and why does it help performance?",
          code: `// One context — all consumers re-render on any change:
const AppCtx = createContext({ user, theme, setTheme });

// Split:
const UserCtx = createContext(user);
const ThemeCtx = createContext({ theme, setTheme });`,
          options: ["No performance difference — consumers re-render regardless", "Split by what changes together: UserCtx consumers only re-render on user changes; theme changes don't affect them", "Splitting requires twice as many Providers", "Only class components benefit from split contexts"],
          correct: 1,
          explanation: "All consumers of a context re-render when its value changes. With one context, changing theme re-renders every consumer — including components that only care about user. Splitting by change group minimizes unnecessary re-renders.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the TypeScript pattern for a required Provider?",
          code: `const AuthCtx = createContext<User | undefined>(undefined);

function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
}`,
          options: ["The throw is unnecessary — TypeScript catches missing Providers at compile time", "Using undefined as default + runtime check gives a clear error when Provider is missing, narrowing the return type to User", "createContext should receive null not undefined", "This pattern disables TypeScript inference"],
          correct: 1,
          explanation: "createContext(undefined) makes the type User | undefined. The runtime check narrows it to User after the if-check, satisfying TypeScript. The throw gives developers a clear error message instead of a confusing 'undefined is not an object'.",
          reviewSlug: "context-providers",
        },
        {
          question: "When should you NOT use context for state management?",
          options: ["Never — context is always the right choice over prop drilling", "When state updates are frequent and many components subscribe — context re-renders all consumers; consider a state manager (Zustand, Redux) for high-frequency updates", "Context is always slower than prop drilling", "Only when the app has more than 10 components"],
          correct: 1,
          explanation: "Context works well for low-to-medium frequency updates (theme, auth, locale). For high-frequency state like a search input or animation position that many components subscribe to, context causes too many re-renders. State managers with selector-based subscriptions are better.",
          reviewSlug: "context-providers",
        },
      ],
      [
        {
          question: "What is logged?",
          code: `const Ctx = createContext(0);

function Display() {
  const val = useContext(Ctx);
  console.log('val:', val);
  return <div>{val}</div>;
}

function App() {
  const [n, setN] = useState(5);
  return (
    <Ctx.Provider value={n}>
      <Display />
      <button onClick={() => setN(10)}>Change</button>
    </Ctx.Provider>
  );
}
// User clicks the button`,
          options: ["Nothing — context doesn't trigger logs", "'val: 5' on mount, 'val: 10' on click", "'val: 5' only", "'val: 10' only"],
          correct: 1,
          explanation: "Display consumes Ctx. On mount, val is 5 (logs 'val: 5'). When n changes to 10, the Provider's value changes — Display re-renders (logs 'val: 10').",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the advantage of createContext's default value over always requiring a Provider?",
          options: ["Better performance", "Components can be tested or used in isolation without wrapping them in a Provider", "The default value is cached globally", "It prevents re-renders"],
          correct: 1,
          explanation: "A meaningful default value lets you use the consuming component in isolation (e.g. in unit tests or Storybook) without having to wrap it in a Provider every time.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is wrong?",
          code: `function App() {
  return (
    <ThemeContext value="dark">
      <Toolbar />
    </ThemeContext>
  );
}`,
          options: ["Nothing — this is correct", "Should be ThemeContext.Provider, not ThemeContext directly", "ThemeContext can't have children", "value should be in curly braces"],
          correct: 1,
          explanation: "To supply a value, you must use the .Provider on the context object: <ThemeContext.Provider value=\"dark\">. Using <ThemeContext> directly doesn't work as a Provider.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is a performance concern with context?",
          options: ["Context is synchronous so it blocks rendering", "Any change to the Provider's value re-renders all consumers — even ones that don't use the changed part of the value", "Context can only be read once per render", "context values are shallow-compared per property"],
          correct: 1,
          explanation: "Context uses Object.is on the whole value. If value is an object and it changes (new reference), all consumers re-render — even those only needing a stable property. Split contexts by update frequency to minimize unnecessary renders.",
          reviewSlug: "context-providers",
        },
        {
          question: "Can a child component update context from below the Provider?",
          code: `const Ctx = createContext({ theme: 'light', setTheme: () => {} });

function Child() {
  const { setTheme } = useContext(Ctx);
  return <button onClick={() => setTheme('dark')}>Dark</button>;
}`,
          options: ["No — only the Provider's parent can update the value", "Yes — if the Provider exposes a setter function in the value, children can call it to update state", "Yes — context values are mutable references", "No — useContext is read-only"],
          correct: 1,
          explanation: "By including a setter in the context value, children can call it. This triggers a state update in the Provider's parent, which flows down as a new context value. This is the standard pattern.",
          reviewSlug: "context-providers",
        },
        {
          question: "What does React.memo do when a component consumes context?",
          code: `const MemoChild = React.memo(function Child() {
  const theme = useContext(ThemeCtx);
  return <div className={theme}>hello</div>;
});`,
          options: ["React.memo prevents re-renders even when context changes", "React.memo doesn't protect against context changes — the component still re-renders when ThemeCtx value changes", "React.memo skips re-renders only for prop changes, not context changes", "Options B and C are both correct — same meaning"],
          correct: 3,
          explanation: "React.memo only skips re-renders when props haven't changed. Context bypasses the prop-based memoization — if ThemeCtx value changes, MemoChild re-renders regardless of React.memo. Options B and C state the same thing.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the advantage of a context value that includes both state and dispatch?",
          code: `const Store = createContext<{ state: AppState; dispatch: Dispatch } | null>(null);

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <Store.Provider value={{ state, dispatch }}>{children}</Store.Provider>;
}`,
          options: ["It prevents all re-renders automatically", "Components can both read state and dispatch actions through a single context — a lightweight Redux-like pattern", "dispatch will change reference on every render", "useReducer and context can't be combined"],
          correct: 1,
          explanation: "Pairing useReducer with context creates a lightweight state management pattern. Components read from state and dispatch actions — no prop drilling. dispatch is stable (useReducer guarantees this), so components that only dispatch don't re-render on state changes.",
          reviewSlug: "context-providers",
        },
        {
          question: "What happens if you read context value in an event handler?",
          code: `function Button() {
  const { theme } = useContext(ThemeCtx);

  function handleClick() {
    console.log('current theme:', theme); // from render snapshot
  }

  return <button onClick={handleClick}>click</button>;
}`,
          options: ["theme in the handler always reads the latest context value", "theme in the handler reads the snapshot from when the component last rendered — may be stale if context changes rapidly", "Event handlers can't access context values", "theme is always undefined in event handlers"],
          correct: 1,
          explanation: "useContext returns the current value during render. The handler closes over that value. If the context changes after this render but before the handler fires, the handler reads the stale snapshot. For most use cases this is fine, but be aware for async handlers.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the class component equivalent of useContext?",
          code: `// In a class component:
class MyComponent extends React.Component {
  static contextType = ThemeContext;
  render() {
    const theme = this.context;
    return <div className={theme}>hello</div>;
  }
}`,
          options: ["Class components can't use context", "contextType — assign the context object to static contextType and access it via this.context", "Class components use ThemeContext.Consumer only", "this.props.context is automatically populated"],
          correct: 1,
          explanation: "Class components use static contextType = ThemeContext to subscribe to a single context. The value is available as this.context. For multiple contexts in a class component, you must use the Context.Consumer render prop.",
          reviewSlug: "context-providers",
        },
      ],
      [
        {
          question: "What is the CSS inheritance analogy for Context?",
          options: ["Context styles the components like CSS does", "Like CSS color: red on a parent making all child text red — context passes a value down without each level explicitly passing it", "Context is compiled like CSS preprocessors", "Context and CSS share the same cascade rules"],
          correct: 1,
          explanation: "Just like CSS color inherits down the DOM tree without every element explicitly setting it, context passes values down the React tree without prop drilling at each level.",
          reviewSlug: "context-providers",
        },
        {
          question: "What happens if you call useContext outside of a function component?",
          options: ["Returns the default value", "Throws — hooks can only be called inside function components or custom hooks", "Returns null", "Creates a new context"],
          correct: 1,
          explanation: "useContext is a hook and must be called at the top level of a function component or custom hook. Calling it elsewhere violates the Rules of Hooks.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is a good way to avoid unnecessary re-renders from context?",
          options: ["Use React.memo on the Provider", "Split context by update frequency — separate frequently-changing values from stable ones", "Use useCallback on the Provider's value", "Avoid using context entirely"],
          correct: 1,
          explanation: "Split contexts: put stable config in one context (UserContext) and frequently-changing state in another (ThemeContext). Components only subscribe to what they need.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the output?",
          code: `const Ctx = createContext('default');

function Inner() {
  return <Ctx.Consumer>{value => <p>{value}</p>}</Ctx.Consumer>;
}

function App() {
  return (
    <Ctx.Provider value="provided">
      <Inner />
    </Ctx.Provider>
  );
}`,
          options: ["default", "provided", "undefined", "TypeError"],
          correct: 1,
          explanation: "Ctx.Consumer is the older render-prop API for context (pre-hooks). It works the same as useContext — it reads from the nearest Provider. The Provider supplies 'provided'.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the difference between Context and state?",
          options: ["Context is global; state is local — there is no other difference", "State stores data and triggers re-renders of its component. Context is a transport mechanism that shares data down the tree without prop drilling", "Context replaces state entirely", "State is for primitives; context is for objects"],
          correct: 1,
          explanation: "State is data with a re-render mechanism. Context is a way to pass any data (including state values and setters) down the tree without prop drilling. They're complementary — context typically wraps state.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the render-prop (Consumer) API for context?",
          code: `<ThemeContext.Consumer>
  {theme => <div className={theme}>hello</div>}
</ThemeContext.Consumer>`,
          options: ["This is the modern recommended way to consume context", "This is the pre-hooks API — equivalent to useContext(ThemeContext) but more verbose. useContext is preferred in function components.", "Consumer requires a Provider to be directly above it", "Consumer can only receive string values"],
          correct: 1,
          explanation: "Context.Consumer is the original render-prop API from before hooks. It works the same as useContext but is more verbose. It's still useful in class components and in cases where you need multiple contexts in older code.",
          reviewSlug: "context-providers",
        },
        {
          question: "What does useContext do when the nearest Provider's value changes?",
          options: ["Nothing — the component must call useContext again manually", "React re-renders the consuming component with the new context value", "The old value is kept until the component unmounts", "Only components that call useContext inside useEffect update"],
          correct: 1,
          explanation: "useContext subscribes the component to the context. When the nearest Provider's value changes (determined by Object.is), React automatically re-renders all components that consume that context.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the depth limitation of context propagation?",
          options: ["Context can only go 10 levels deep", "Context propagates to any depth — a Provider at the root reaches any descendant regardless of nesting", "Context only works for direct children of the Provider", "Depth is limited by the browser's call stack"],
          correct: 1,
          explanation: "Context has no depth limit. A Provider at the app root can be consumed by a component 50 levels deep. React efficiently updates only the components that consume the changed context — the depth doesn't impact performance.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the right decision point for 'prop drilling vs context'?",
          options: ["Always use context — prop drilling is an anti-pattern", "If you're passing through 2+ intermediate components that don't use the value, context is worth considering", "Only use context for global state like auth and theme", "Context is only for values used in more than 10 components"],
          correct: 1,
          explanation: "The rule of thumb: if a prop passes through 2+ components that don't use it and only forward it, that's the smell. Context removes the indirection. For 1 level of passing, props are simpler. For deeply nested consumption, context is cleaner.",
          reviewSlug: "context-providers",
        },
        {
          question: "What is the difference between context and a module-level singleton?",
          code: `// Module singleton:
export let currentTheme = 'light';

// Context:
const ThemeCtx = createContext('light');`,
          options: ["They are equivalent for React components", "Module singletons don't trigger re-renders when changed and can't be scoped to a subtree. Context integrates with React's render cycle and can be overridden per-subtree.", "Module singletons are always faster", "Context is a module-level singleton under the hood"],
          correct: 1,
          explanation: "Module singletons are shared globally and mutations don't cause React re-renders. Context is React-aware: changes trigger re-renders of consumers. Context can also be scoped — different subtrees can have different Provider values for the same context.",
          reviewSlug: "context-providers",
        },
      ],
    ],
  },
];
