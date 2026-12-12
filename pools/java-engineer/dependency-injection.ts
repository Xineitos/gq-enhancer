import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Constructor Injection (Recommended)";
const B = "Setter and Field Injection";
const C = "Resolving Which Bean: @Primary and @Qualifier";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "dependency-injection",
  idPrefix: "je.di",
  questions: [
    q(A, "What is dependency injection?", ["A class creates its own dependencies with new", "A class receives the objects it needs from outside", "Injecting SQL into queries", "Loading classes at runtime"], 1, "Dependencies are supplied (injected) rather than constructed internally."),
    q(A, "Which injection style does Spring recommend?", ["Field injection", "Setter injection", "Constructor injection", "Static injection"], 2, "Constructor injection gives final fields and fully built objects."),
    q(A, "Which is a benefit of constructor injection?", ["It needs fewer lines of code than fields", "Dependencies can be final; never half-built", "It avoids the need for any interfaces", "It makes every bean a prototype bean"], 1, "Required dependencies are guaranteed at construction time."),
    q(A, "A bean class has exactly one constructor. Is @Autowired needed on it?", ["Yes — every constructor needs it", "No — Spring uses the only constructor", "Only if the constructor has parameters", "Only when it injects interfaces"], 1, "Since Spring 4.3 a single constructor is used implicitly."),
    q(A, "A bean class has two constructors. How does Spring know which to use?", ["The first one declared in the class", "Mark the intended one with @Autowired", "The one with the most parameters", "It always fails at startup"], 1, "With several constructors, annotate the one Spring should use."),
    q(A, "How do you unit-test a service that uses constructor injection?", ["Start the whole Spring context for every test", "Call new OrderService(fakeGateway, fakeRepo)", "Inject the mocks into private fields by reflection", "It can't be unit-tested without Spring"], 1, "Plain constructors make tests simple."),
    q(A, "With Lombok, what does @RequiredArgsConstructor do for a class with final fields?", ["Nothing that matters for Spring", "Generates a constructor for the final fields", "Adds @Autowired to each of the fields", "Makes the class a prototype-scoped bean"], 1, "It's a common shortcut for constructor injection."),
    q(A, "Why are final fields recommended with constructor injection?", ["Final fields make the bean faster", "They're set once, never null or swapped later", "Spring requires final fields to inject", "They allow Spring to create proxies"], 1, "Immutability makes the object safer."),
    q(A, "A constructor needs 9 dependencies. What does that usually suggest?", ["Nothing — large constructors are normal", "The class does too much and should be split", "You should switch to field injection", "Spring can't inject that many parameters"], 1, "Many dependencies is a design smell, not an injection problem."),
    q(A, "Which injection style makes it easiest to build immutable beans?", ["Field", "Setter", "Constructor", "Method"], 2, "Final fields can only be set in the constructor."),
    q(A, "How does Spring supply the parameters of a @Bean method?", ["From application properties only", "It injects matching beans by type", "They're always passed in as null", "From command-line arguments"], 1, "@Bean method parameters are resolved as dependencies."),

    q(B, "When is setter injection a good fit?", ["Required dependencies the bean can't run without", "Optional dependencies with a sensible default", "Static fields shared by every bean in the app", "Never — setter injection is always discouraged"], 1, "Setters suit dependencies that may or may not be present."),
    q(B, "What does @Autowired(required = false) do on a setter?", ["Makes the dependency mandatory", "If no bean matches, the setter isn't called", "Creates a default bean if none exists", "Throws later, when the bean is first used"], 1, "The dependency becomes optional."),
    q(B, "Which is a valid way to accept an optional dependency?", ["An Optional<Formatter> or ObjectProvider<Formatter> parameter", "A static Formatter field, set by Spring at startup", "A raw Formatter type, with generics removed", "A final Formatter field with no constructor to set it"], 0, "Optional and ObjectProvider express optional injection cleanly."),
    q(B, "What is a drawback of field injection?", ["It's slower at runtime than constructors", "Fields can't be final; deps hide; tests need Spring", "It doesn't work when injecting interfaces", "It breaks component scanning in the package"], 1, "That's why constructor injection is preferred."),
    q(B, "How does Spring set a private @Autowired field?", ["Via a setter", "Via reflection", "It can't", "Via the constructor"], 1, "Reflection bypasses private access."),
    q(B, "Will Spring inject an @Autowired static field?", ["Yes — like any other field", "No — static fields are ignored", "Only in test configurations", "Only once, at startup"], 1, "Injection targets instances, not static state."),
    q(B, "What does @Lazy on an injection point do?", ["Skips injection for that dependency", "Injects a proxy, resolving the bean on first use", "Makes the injected bean a prototype", "Delays application startup until it's used"], 1, "Useful to break cycles or defer expensive beans."),
    q(B, "What does ObjectProvider<T>.getIfAvailable() return when no bean exists?", ["Throws", "null", "A new instance", "An empty list"], 1, "It's a safe lookup for optional dependencies."),
    q(B, "@Inject (JSR-330) compared with @Autowired is...", ["Completely different in behaviour", "Largely equivalent for injection", "Usable only on fields, not constructors", "Deprecated in modern Spring"], 1, "Spring supports both."),
    q(B, "@Resource (Jakarta) resolves dependencies primarily by...", ["Type", "Name", "Order", "Scope"], 1, "@Resource matches by name first, then type."),
    q(B, "Why is field injection harder to unit test?", ["Fields are slower to read than constructors", "Mocks can't go in via a constructor", "Mockito can't create mocks for fields", "It isn't harder — it's the same"], 1, "There's no public way to set the dependency."),
    q(B, "When might setter injection be preferable to constructor injection?", ["For required collaborators of the bean", "When it's optional or may be reconfigured later", "Never — constructor injection is always better", "For final fields that must be set once"], 1, "Setters allow later or optional wiring."),

    q(C, "How does Spring choose what to inject by default?", ["By name", "By type", "Randomly", "By scope"], 1, "Matching is by type first."),
    q(C, "Exactly one bean matches the required type. What happens?", ["Startup fails", "That bean is injected", "null is injected", "A new one is created"], 1, "A single match is straightforward."),
    q(C, "No bean matches a required constructor parameter. What happens?", ["null is injected into the parameter", "NoSuchBeanDefinitionException at startup", "A default bean is created automatically", "The parameter is skipped"], 1, "Required dependencies must exist."),
    q(C, "Two beans match and neither is marked. What happens?", ["The first bean found wins", "NoUniqueBeanDefinitionException", "Both beans are injected", "A random one is chosen"], 1, "Spring needs a hint to pick one."),
    q(C, "What does @Primary on a bean do?", ["Makes it load before every other bean", "Makes it the default when several match", "Makes it a singleton-scoped bean", "Makes it required by every other bean"], 1, "@Primary resolves ambiguity by default."),
    q(C, "What does @Qualifier(\"sms\") on an injection point do?", ["Renames the bean", "Selects the bean named sms", "Makes it optional", "Creates an sms bean"], 1, "It picks a specific bean by name or qualifier."),
    q(C, "One bean is @Primary, but the injection point says @Qualifier(\"sms\"). Which is injected?", ["The @Primary bean, as the default", "The sms bean — @Qualifier wins", "Startup fails as ambiguous", "Both beans, in a list"], 1, "An explicit qualifier beats the default."),
    q(C, "What do you get by injecting List<Notifier>?", ["The first Notifier", "Every Notifier bean", "An empty list always", "An error"], 1, "Collections receive all matching beans."),
    q(C, "What do you get by injecting Map<String, Notifier>?", ["An error, since maps aren't supported", "Bean names mapped to every Notifier bean", "Only the @Primary Notifier, keyed by name", "Class names mapped to each bean"], 1, "Handy for strategy lookups by name."),
    q(C, "What bean name does @Component(\"sms\") give?", ["smsNotifier", "sms", "SmsNotifier", "default"], 1, "The value sets the name."),
    q(C, "Two beans of the same type are both marked @Primary. What happens?", ["The first one registered is used", "NoUniqueBeanDefinitionException", "The newest one registered wins", "Both of them are injected"], 1, "More than one primary is still ambiguous."),
    q(C, "Can a bean of type EmailNotifier be injected where Notifier is required?", ["No", "Yes — it's a subtype", "Only with a cast", "Only with @Qualifier"], 1, "Injection by type includes subtypes."),
    q(C, "Repository<User> and Repository<Order> are both beans. You inject Repository<User>. What happens?", ["An ambiguity error is thrown at startup", "The generic type picks the User repository", "Both repositories are injected as a list", "null is injected into the field"], 1, "Generic type arguments act as qualifiers."),
    q(C, "Can you create custom qualifier annotations?", ["No — only @Qualifier is supported", "Yes — one meta-annotated with @Qualifier", "Only in XML configuration", "Only for primitive values"], 1, "e.g. @Urgent instead of @Qualifier(\"sms\")."),

    q(D, "Two beans need each other through their constructors. What happens at startup?", ["It works, using lazy proxies", "A circular dependency error at startup", "Both beans are injected as null", "One of the beans is skipped"], 1, "Constructor cycles can't be satisfied."),
    q(D, "What's the best long-term fix for a circular dependency?", ["Switch both beans over to field injection", "Refactor — move shared logic to a third class", "Use static fields to break the cycle", "Give the JVM more memory to resolve it"], 1, "Cycles indicate tangled responsibilities; @Lazy is only a workaround."),
    q(D, "Why should you inject an interface type rather than a concrete class where possible?", ["Spring requires interface types", "Loose coupling — swap implementations freely", "Injection by interface is faster", "Spring can't inject concrete classes"], 1, "Callers depend on the abstraction."),
    q(D, "What is the IoC container's job in DI?", ["Compiling the application's code", "Creating beans and wiring dependencies", "Running SQL queries for repositories", "Serving HTTP requests to controllers"], 1, "The container builds the object graph."),
    q(D, "What does @Value(\"${payment.url}\") inject?", ["A bean named payment.url", "A configuration property value", "The result of a system call", "A compile-time constant"], 1, "@Value injects values from configuration."),
    q(D, "Can Spring inject into the constructor of an object you create yourself with new?", ["Yes", "No", "Only with @Autowired", "Only in tests"], 1, "Only the container's own instances are injected."),
    q(D, "A required dependency's bean fails to be created. What happens to the application?", ["It starts anyway", "Context startup fails", "The dependency is null", "It retries forever"], 1, "Spring fails fast on broken wiring."),
    q(D, "In a Spring Boot test, what does @MockitoBean (formerly @MockBean) do?", ["Creates a real bean for the test context", "Replaces a context bean with a Mockito mock", "Disables the bean for the whole test", "Logs every call made to the bean"], 1, "It swaps the real dependency for a mock."),
    q(D, "Pulling beans out of the ApplicationContext everywhere with getBean is known as...", ["Best practice for most applications", "The service locator anti-pattern", "A form of constructor injection", "A way of scoping beans"], 1, "It hides dependencies; prefer injection."),
    q(D, "How does DI support the Dependency Inversion Principle?", ["It doesn't relate to that principle", "High-level code depends on abstractions; the container supplies them", "It removes the need for interfaces in high-level code", "It inverts the order methods are called in"], 1, "DI is how abstractions get concrete implementations."),
    q(D, "In what order does Spring perform constructor injection and field injection on the same bean?", ["Fields first, then the constructor", "Constructor first, then the fields", "Both at the same time, in parallel", "In a random order each startup"], 1, "Fields can only be set after the object exists."),
    q(D, "What makes swapping one email provider for another easy in a DI-based app?", ["Rewriting every class that sends email", "Registering another bean for the same interface", "Restarting the JVM with a new flag", "Using reflection to swap the class"], 1, "Callers never construct the provider themselves."),
    q(D, "Why does constructor injection surface missing dependencies earlier than field injection?", ["It doesn't — both fail at the same time", "The bean can't be built without them, so startup fails", "Fields are checked first, so they fail earlier", "It only logs warnings, so nothing fails"], 1, "Required constructor arguments must be resolved to create the object."),
  ],
};
