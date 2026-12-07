import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Why Context Exists: The Prop Drilling Problem";
const B = "createContext and the Default Value";
const C = "Provider and useContext";
const D = "Inline Object as Value Re-renders All Consumers";
const E = "Provider Overrides the Context Default";

export const pool: TopicPool = {
  kind: "topic",
  subject: "react",
  topicSlug: "context-providers",
  idPrefix: "react.ctx",
  questions: [
    q(A, "What is prop drilling?", ["Testing props", "Passing props through intermediate components that don't use them, just to reach a deep child", "Validating props", "Spreading props"], 1, "Context removes the middlemen."),
    q(A, "Which data is a good fit for context?", ["A button's label", "App-wide data like the current user, theme or locale", "A loop counter", "Every piece of state"], 1, "Data many components need."),
    q(A, "Is context a replacement for all props?", ["Yes", "No — use props for most data flow; context for widely shared data", "Only in large apps", "Only for functions"], 1, "Props keep data flow explicit."),
    q(A, "What's a downside of putting frequently changing data in one big context?", ["None", "Every consumer re-renders on each change", "It's not allowed", "It's slower to write"], 1, "Split contexts by concern."),
    q(A, "Before reaching for context, what's another way to avoid drilling?", ["Global variables", "Component composition — pass components as children", "localStorage", "Refs"], 1, "Often simpler."),
    q(A, "Does context manage state by itself?", ["Yes", "No — it passes a value down; state still lives in a component (useState/useReducer)", "Only with Redux", "Only for objects"], 1, "Context is a transport."),
    q(A, "Three levels pass user to a deep Avatar that only Avatar uses. What does context fix?", ["Nothing", "The middle components no longer need a user prop", "Rendering speed", "Styling"], 1, "Avatar reads it directly."),
    q(A, "Is context a good fit for a value used only by a direct child?", ["Yes", "No — just pass a prop", "Required", "Only for numbers"], 1, "Don't over-engineer."),

    q(B, "What does createContext(defaultValue) return?", ["A hook", "A context object with a Provider", "A component tree", "A state value"], 1, "Usually created at module level."),
    q(B, "When is the default value used?", ["Always", "Only when a component reads the context with no matching Provider above it", "Never", "On the first render only"], 1, "It's a fallback."),
    q(B, "What does useContext return with no Provider above it?", ["undefined always", "The createContext default value", "null", "It throws"], 1, "Fallback to the default."),
    q(B, "Why do many teams use createContext(null) and throw in a custom hook if it's null?", ["Style", "To catch components used outside their Provider with a clear error", "For speed", "Required"], 1, "Fail loudly."),
    q(B, "Where should createContext usually be called?", ["Inside a component", "At module level, outside components", "In an effect", "In render"], 1, "Inside a component creates a new context every render."),
    q(B, "Is the default value updated when the Provider's value changes?", ["Yes", "No — the default is static", "Only for objects", "Only once"], 1, "Only Provider values change."),
    q(B, "What does this render?", ["dark", "light", "undefined", "Nothing"], 1, "No Provider, so the default is used.", `const Theme = createContext("light");
function Label() { return <p>{useContext(Theme)}</p>; }
// rendered as <Label /> with no Provider`),

    q(C, "How do you supply a context value?", ["<Theme value=\"dark\" /> only", "<ThemeContext.Provider value=\"dark\">...</ThemeContext.Provider>", "createContext(\"dark\") each render", "setContext(\"dark\")"], 1, "React 19 also allows <ThemeContext value>."),
    q(C, "How does a function component read a context?", ["props.context", "useContext(ThemeContext)", "this.context", "ThemeContext.value"], 1, "Returns the nearest Provider's value."),
    q(C, "Which Provider value does a component get with nested Providers?", ["The outermost", "The nearest one above it", "Both merged", "The default"], 1, "Inner Providers override outer ones."),
    q(C, "What re-renders when a Provider's value changes?", ["Only the Provider", "Every component that reads that context", "The whole app", "Nothing"], 1, "Even through React.memo."),
    q(C, "How can a child update a context value?", ["It can't", "The Provider passes a setter function in the value, e.g. { user, setUser }", "By mutating the value", "With refs"], 1, "State lives in the Provider's component."),
    q(C, "What's a common pattern for exposing a context?", ["Export the raw context only", "A Provider component plus a custom hook like useAuth()", "Global variable", "Prop drilling"], 1, "Encapsulates the details."),
    q(C, "What does this render?", ["light", "dark", "undefined", "Nothing"], 1, "The Provider overrides the default.", `const Theme = createContext("light");
<Theme.Provider value="dark">
  <Label /> {/* Label renders useContext(Theme) */}
</Theme.Provider>`),
    q(C, "Can a component use several contexts?", ["No", "Yes — call useContext once per context", "Only two", "Only with classes"], 1, "e.g. theme and auth."),
    q(C, "Can useContext be called conditionally?", ["Yes", "No — it's a hook, so top level only", "Only in effects", "Only in classes"], 1, "Rules of hooks. (React 19's use() can be.)"),

    q(D, "Why does value={{ user, setUser }} re-render all consumers on every Provider render?", ["It doesn't", "A new object is created each render, so the value always looks changed", "Objects are slow", "setUser changes"], 1, "Context compares with Object.is."),
    q(D, "How do you fix the inline-object problem?", ["Use a string", "Memoise the value: useMemo(() => ({ user, setUser }), [user])", "Use a ref", "Remove the Provider"], 1, "Stable reference until user changes."),
    q(D, "Does wrapping a consumer in React.memo stop context-triggered re-renders?", ["Yes", "No — context changes bypass memo", "Only for primitives", "Only once"], 1, "Consumers always update."),
    q(D, "A Provider holds both a rarely changing user and a fast-changing cursor position. What's better?", ["One context", "Split them into separate contexts", "Use props", "Use refs"], 1, "Consumers re-render only for what they use."),
    q(D, "What does a Provider value of a primitive like \"dark\" do on re-render?", ["Always re-renders consumers", "Doesn't trigger consumers unless the string changes", "Throws", "Resets"], 1, "Primitives compare by value."),
    q(D, "Why memoise functions passed through context, e.g. login?", ["Required", "So the memoised value object stays stable", "For security", "No reason"], 1, "useCallback for the function."),
    q(D, "What's the cost of a context value that changes on every keystroke near the root?", ["None", "Every consumer re-renders on each keystroke", "Data loss", "Memory leak"], 1, "Keep fast-changing state local."),
    q(D, "Splitting state and dispatch into two contexts helps because...", ["It's required", "Components that only dispatch don't re-render when state changes", "It's shorter", "It's faster to write"], 1, "dispatch is stable."),

    q(E, "Three nested Providers set \"red\", \"green\", \"blue\" (outer to inner). What does a component inside all three read?", ["red", "blue", "green", "The default"], 1, "The nearest Provider wins."),
    q(E, "A component sits outside every Provider. What does it read?", ["The last Provider's value", "The createContext default", "undefined always", "It throws"], 1, "No Provider above it."),
    q(E, "Can a Provider override part of an app, like one section in dark mode?", ["No", "Yes — wrap just that section in another Provider", "Only at the root", "Only once"], 1, "Nested overrides."),
    q(E, "<Theme.Provider value={undefined}> — what do consumers get?", ["The default", "undefined — a Provider with undefined still overrides the default", "null", "It throws"], 1, "The default only applies with no Provider at all."),
    q(E, "Why does a test that renders a consumer without its Provider see different behaviour?", ["Tests are broken", "It falls back to the default value", "Context needs a browser", "It throws always"], 1, "Wrap test renders in the Provider."),
    q(E, "What does this render?", ["light", "dark", "blue", "Nothing"], 2, "The inner Provider is nearest.", `<Theme.Provider value="dark">
  <Theme.Provider value="blue">
    <Label />
  </Theme.Provider>
</Theme.Provider>`),
    q(E, "What does this render for the second Label?", ["blue", "dark", "light", "Nothing"], 1, "It's only inside the outer Provider.", `<Theme.Provider value="dark">
  <Theme.Provider value="blue"><Label /></Theme.Provider>
  <Label />
</Theme.Provider>`),
    q(E, "Where is the best place for an AuthProvider?", ["Inside each page", "High in the tree, around everything that needs auth", "In a leaf component", "Nowhere"], 1, "Usually in the root layout."),
    q(E, "Can different Providers of the same context be siblings with different values?", ["No", "Yes — each subtree gets its own value", "Only two", "Only with keys"], 1, "Values are scoped to subtrees."),
    q(A, "Which hook reads a context in a function component?", ["useState", "useContext", "useRef", "useEffect"], 1, "Pass it the context object."),
    q(A, "What problem does context NOT solve on its own?", ["Prop drilling", "Complex state logic and caching of server data", "Sharing a theme", "Sharing the current user"], 1, "Pair it with useReducer or a data library."),
    q(B, "What is passed to useContext?", ["The Provider", "The context object returned by createContext", "A string key", "The default value"], 1, "useContext(ThemeContext)."),
    q(B, "Can a context default value be an object with functions?", ["No", "Yes — e.g. { user: null, login: () => {} }", "Only strings", "Only numbers"], 1, "Helpful for editor hints and tests."),
    q(C, "In class components, how is a single context read?", ["useContext", "static contextType plus this.context", "props.context", "Not possible"], 1, "Function components use useContext."),
    q(C, "What does a custom hook useTheme() usually wrap?", ["useState", "useContext(ThemeContext), often with a missing-Provider check", "useRef", "useEffect"], 1, "Keeps consumers simple."),
    q(D, "A consumer only needs setUser but re-renders whenever user changes. Why?", ["Bug", "It reads a context whose value object includes user", "memo is missing", "Keys"], 1, "Split the setter into its own context."),
    q(E, "Does a Provider affect components rendered outside its children?", ["Yes", "No — only its descendants", "Only siblings", "Only parents"], 1, "Context flows down the tree."),
    q(E, "What does a consumer get when the nearest Provider later changes its value?", ["The old value forever", "The new value, on a re-render", "The default", "An error"], 1, "Consumers stay in sync."),
  ],
};
