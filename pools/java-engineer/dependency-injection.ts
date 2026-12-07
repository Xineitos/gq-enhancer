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
    q(A, "Which is a benefit of constructor injection?", ["Fewer lines of code than fields", "Dependencies can be final and the object is never half-built", "It avoids interfaces", "It makes beans prototypes"], 1, "Required dependencies are guaranteed at construction time."),
    q(A, "A bean class has exactly one constructor. Is @Autowired needed on it?", ["Yes, always", "No — Spring uses the only constructor automatically", "Only if it has parameters", "Only for interfaces"], 1, "Since Spring 4.3 a single constructor is used implicitly."),
    q(A, "A bean class has two constructors. How does Spring know which to use?", ["The first one", "Mark the intended one with @Autowired", "The longest one", "It fails always"], 1, "With several constructors, annotate the one Spring should use."),
    q(A, "How do you unit-test a service that uses constructor injection?", ["Start the whole Spring context", "Call new OrderService(fakeGateway, fakeRepo) directly", "Use reflection", "It can't be tested"], 1, "Plain constructors make tests simple."),
    q(A, "With Lombok, what does @RequiredArgsConstructor do for a class with final fields?", ["Nothing for Spring", "Generates a constructor for the final fields, enabling constructor injection", "Adds @Autowired fields", "Makes the class a prototype"], 1, "It's a common shortcut for constructor injection."),
    q(A, "Why are final fields recommended with constructor injection?", ["They're faster", "They guarantee dependencies are set once and never null or swapped later", "Spring requires them", "They enable proxies"], 1, "Immutability makes the object safer."),
    q(A, "A constructor needs 9 dependencies. What does that usually suggest?", ["Nothing", "The class is doing too much and should be split", "Use field injection instead", "Spring can't handle it"], 1, "Many dependencies is a design smell, not an injection problem."),
    q(A, "Which injection style makes it easiest to build immutable beans?", ["Field", "Setter", "Constructor", "Method"], 2, "Final fields can only be set in the constructor."),
    q(A, "How does Spring supply the parameters of a @Bean method?", ["From properties only", "It injects matching beans by type, like constructor parameters", "They're always null", "From the command line"], 1, "@Bean method parameters are resolved as dependencies."),

    q(B, "When is setter injection a good fit?", ["Required dependencies", "Optional dependencies with a sensible default", "Static fields", "Never"], 1, "Setters suit dependencies that may or may not be present."),
    q(B, "What does @Autowired(required = false) do on a setter?", ["Makes it mandatory", "If no matching bean exists, the setter isn't called and startup continues", "Creates a default bean", "Throws later"], 1, "The dependency becomes optional."),
    q(B, "Which is a valid way to accept an optional dependency?", ["Optional<Formatter> or ObjectProvider<Formatter> parameter", "A static field", "A raw type", "A final field without a constructor"], 0, "Optional and ObjectProvider express optional injection cleanly."),
    q(B, "What is a drawback of field injection?", ["It's slower at runtime", "Fields can't be final, dependencies are hidden and tests need Spring or reflection", "It doesn't work with interfaces", "It breaks scanning"], 1, "That's why constructor injection is preferred."),
    q(B, "How does Spring set a private @Autowired field?", ["Via a setter", "Via reflection", "It can't", "Via the constructor"], 1, "Reflection bypasses private access."),
    q(B, "Will Spring inject an @Autowired static field?", ["Yes", "No — static fields are ignored", "Only in tests", "Only once"], 1, "Injection targets instances, not static state."),
    q(B, "What does @Lazy on an injection point do?", ["Skips injection", "Injects a proxy and resolves the real bean on first use", "Makes it a prototype", "Delays startup"], 1, "Useful to break cycles or defer expensive beans."),
    q(B, "What does ObjectProvider<T>.getIfAvailable() return when no bean exists?", ["Throws", "null", "A new instance", "An empty list"], 1, "It's a safe lookup for optional dependencies."),
    q(B, "@Inject (JSR-330) compared with @Autowired is...", ["Totally different", "Largely equivalent for injection", "Field-only", "Deprecated"], 1, "Spring supports both."),
    q(B, "@Resource (Jakarta) resolves dependencies primarily by...", ["Type", "Name", "Order", "Scope"], 1, "@Resource matches by name first, then type."),
    q(B, "Why is field injection harder to unit test?", ["Fields are slower", "You can't pass mocks through a constructor, so you need Spring or reflection", "Mocks can't be fields", "It isn't harder"], 1, "There's no public way to set the dependency."),
    q(B, "When might setter injection be preferable to constructor injection?", ["For required collaborators", "When the dependency is optional or may be reconfigured later", "Never", "For final fields"], 1, "Setters allow later or optional wiring."),

    q(C, "How does Spring choose what to inject by default?", ["By name", "By type", "Randomly", "By scope"], 1, "Matching is by type first."),
    q(C, "Exactly one bean matches the required type. What happens?", ["Startup fails", "That bean is injected", "null is injected", "A new one is created"], 1, "A single match is straightforward."),
    q(C, "No bean matches a required constructor parameter. What happens?", ["null is injected", "NoSuchBeanDefinitionException at startup", "It's created automatically", "It's skipped"], 1, "Required dependencies must exist."),
    q(C, "Two beans match and neither is marked. What happens?", ["The first wins", "NoUniqueBeanDefinitionException", "Both are injected", "Random choice"], 1, "Spring needs a hint to pick one."),
    q(C, "What does @Primary on a bean do?", ["Makes it load first", "Makes it the default choice when several beans match", "Makes it a singleton", "Makes it required"], 1, "@Primary resolves ambiguity by default."),
    q(C, "What does @Qualifier(\"sms\") on an injection point do?", ["Renames the bean", "Selects the bean named sms", "Makes it optional", "Creates an sms bean"], 1, "It picks a specific bean by name or qualifier."),
    q(C, "One bean is @Primary, but the injection point says @Qualifier(\"sms\"). Which is injected?", ["The @Primary bean", "The sms bean — @Qualifier takes precedence", "Startup fails", "Both"], 1, "An explicit qualifier beats the default."),
    q(C, "What do you get by injecting List<Notifier>?", ["The first Notifier", "Every Notifier bean", "An empty list always", "An error"], 1, "Collections receive all matching beans."),
    q(C, "What do you get by injecting Map<String, Notifier>?", ["An error", "Bean names mapped to every Notifier bean", "Only @Primary", "Class names to beans"], 1, "Handy for strategy lookups by name."),
    q(C, "What bean name does @Component(\"sms\") give?", ["smsNotifier", "sms", "SmsNotifier", "default"], 1, "The value sets the name."),
    q(C, "Two beans of the same type are both marked @Primary. What happens?", ["The first is used", "NoUniqueBeanDefinitionException", "The newest wins", "Both are injected"], 1, "More than one primary is still ambiguous."),
    q(C, "Can a bean of type EmailNotifier be injected where Notifier is required?", ["No", "Yes — it's a subtype", "Only with a cast", "Only with @Qualifier"], 1, "Injection by type includes subtypes."),
    q(C, "Repository<User> and Repository<Order> are both beans. You inject Repository<User>. What happens?", ["Ambiguity error", "Spring uses the generic type to pick the User one", "Both are injected", "null"], 1, "Generic type arguments act as qualifiers."),
    q(C, "Can you create custom qualifier annotations?", ["No", "Yes — an annotation meta-annotated with @Qualifier", "Only in XML", "Only for primitives"], 1, "e.g. @Urgent instead of @Qualifier(\"sms\")."),

    q(D, "Two beans need each other through their constructors. What happens at startup?", ["Works fine", "A circular dependency error (BeanCurrentlyInCreationException)", "Both are null", "One is skipped"], 1, "Constructor cycles can't be satisfied."),
    q(D, "What's the best long-term fix for a circular dependency?", ["Switch to field injection", "Refactor — e.g. extract the shared logic into a third class", "Use static fields", "Increase memory"], 1, "Cycles indicate tangled responsibilities; @Lazy is only a workaround."),
    q(D, "Why should you inject an interface type rather than a concrete class where possible?", ["It's required", "Loose coupling — implementations can be swapped without changing callers", "Faster injection", "Spring can't inject classes"], 1, "Callers depend on the abstraction."),
    q(D, "What is the IoC container's job in DI?", ["Compiling code", "Creating beans and wiring their dependencies", "Running SQL", "Serving HTTP"], 1, "The container builds the object graph."),
    q(D, "What does @Value(\"${payment.url}\") inject?", ["A bean", "A configuration property value", "A system call", "A constant"], 1, "@Value injects values from configuration."),
    q(D, "Can Spring inject into the constructor of an object you create yourself with new?", ["Yes", "No", "Only with @Autowired", "Only in tests"], 1, "Only the container's own instances are injected."),
    q(D, "A required dependency's bean fails to be created. What happens to the application?", ["It starts anyway", "Context startup fails", "The dependency is null", "It retries forever"], 1, "Spring fails fast on broken wiring."),
    q(D, "In a Spring Boot test, what does @MockitoBean (formerly @MockBean) do?", ["Creates a real bean", "Replaces a bean in the test context with a Mockito mock", "Disables a bean", "Logs bean calls"], 1, "It swaps the real dependency for a mock."),
    q(D, "Pulling beans out of the ApplicationContext everywhere with getBean is known as...", ["Best practice", "The service locator anti-pattern", "Constructor injection", "Bean scoping"], 1, "It hides dependencies; prefer injection."),
    q(D, "How does DI support the Dependency Inversion Principle?", ["It doesn't", "High-level code depends on abstractions, and the container supplies the implementations", "It removes interfaces", "It inverts method order"], 1, "DI is how abstractions get concrete implementations."),
    q(D, "In what order does Spring perform constructor injection and field injection on the same bean?", ["Fields first", "Constructor first (at instantiation), then fields", "Simultaneously", "Random"], 1, "Fields can only be set after the object exists."),
    q(D, "What makes swapping one email provider for another easy in a DI-based app?", ["Rewriting every caller", "Registering a different bean that implements the same interface", "Restarting the JVM", "Using reflection"], 1, "Callers never construct the provider themselves."),
    q(D, "Why does constructor injection surface missing dependencies earlier than field injection?", ["It doesn't", "The bean can't even be constructed without them, so startup fails immediately", "Fields are checked first", "It logs warnings"], 1, "Required constructor arguments must be resolved to create the object."),
  ],
};
