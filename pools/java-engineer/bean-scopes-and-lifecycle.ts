import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Scopes";
const B = "Singletons Must Be Stateless";
const C = "Lifecycle Callbacks";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "bean-scopes-and-lifecycle",
  idPrefix: "je.scope",
  questions: [
    q(A, "What is the default scope of a Spring bean?", ["prototype", "singleton", "request", "session"], 1, "Beans are singletons unless told otherwise."),
    q(A, "What does singleton scope mean in Spring?", ["One instance per JVM forever", "One instance per Spring container", "One per request", "One per thread"], 1, "Each ApplicationContext holds one shared instance."),
    q(A, "What does prototype scope mean?", ["One shared instance for the whole app", "A new instance each time it's requested", "One instance for each HTTP session", "One instance for each HTTP request"], 1, "Prototype beans are created fresh on each lookup."),
    q(A, "What does request scope mean?", ["One instance per application", "One instance per HTTP request", "One instance per user", "One instance per thread pool"], 1, "Request-scoped beans live for a single HTTP request."),
    q(A, "What does session scope mean?", ["One instance per HTTP request", "One instance per HTTP session", "One instance per container", "One instance per method call"], 1, "Each user session gets its own instance."),
    q(A, "What does application scope mean?", ["One per request", "One per ServletContext", "One per bean", "One per thread"], 1, "Shared across the whole web application."),
    q(A, "How do you make a bean prototype-scoped?", ["@Prototype", "@Scope(\"prototype\")", "@Bean(prototype = true)", "@Lazy"], 1, "@Scope sets the scope."),
    q(A, "What does @SessionScope on a class do?", ["Makes it a singleton bean for the app", "Registers it as a session-scoped bean", "Stores the bean inside a browser cookie", "Disables the bean outside of sessions"], 1, "It's shorthand for session scope with a scoped proxy."),
    q(A, "Two services both inject a singleton PriceService. Do they get the same object?", ["No", "Yes", "Only in tests", "Only if final"], 1, "Singletons are shared."),
    q(A, "You call context.getBean(ReportBuilder.class) twice on a prototype bean. What do you get?", ["The same object twice", "Two different objects", "An exception", "null the second time"], 1, "Each request creates a new prototype."),
    q(A, "Which scope suits a stateless OrderService?", ["prototype", "singleton", "session", "request"], 1, "Stateless services are cheap to share."),
    q(A, "Which scope suits a per-user shopping cart in a web app?", ["singleton", "session", "prototype", "application"], 1, "Each user needs their own cart."),
    q(A, "A request-scoped bean is used from a background thread with no HTTP request. What happens?", ["It works exactly the same as usual", "It fails — no request scope is active", "It quietly becomes a singleton bean", "It's injected into the thread as null"], 1, "Request scope only exists during a web request."),
    q(A, "How does Spring's singleton differ from the classic GoF Singleton pattern?", ["They're identical in every way", "Spring's is per container, not per classloader", "Spring's singleton is one per thread", "Spring's singleton isn't shared at all"], 1, "Two contexts would hold two separate instances."),
    q(A, "What does a scoped proxy (proxyMode = TARGET_CLASS) let you do?", ["Make scoped beans faster to create", "Inject request beans into singletons safely", "Turn singleton beans into prototype beans", "Disable scopes for beans that use the proxy"], 1, "The proxy looks up the right instance per call."),
    q(A, "Two separate ApplicationContexts each define a singleton bean of the same class. How many instances exist?", ["One", "Two", "Zero", "It depends on the JVM"], 1, "Singleton is per container."),

    q(B, "Why must singleton beans normally be stateless?", ["Spring requires singletons to be stateless", "One instance serves every request at once", "Singletons can't have any fields at all", "They're recreated on every method call"], 1, "Shared mutable state causes races and data leaks."),
    q(B, "What's wrong with this singleton?", ["Nothing — it's thread-safe as written", "currentUser is shared; requests overwrite it", "It won't compile without synchronized", "It's actually a prototype bean"], 1, "Per-request data must not live in singleton fields.", `@Service
public class CheckoutService {
    private String currentUser;
    public void checkout(String user) {
        this.currentUser = user;
                ...
    }
}`),
    q(B, "Where should per-request data live instead of singleton fields?", ["Static fields on the singleton", "Method variables or request-scoped beans", "System properties set per request", "The singleton's own instance fields"], 1, "Local variables are per call, so per thread."),
    q(B, "Which singleton fields are safe?", ["Mutable counters and per-request data fields", "Final injected dependencies and immutable config", "Data that belongs to the current request", "Details about the current user's session"], 1, "Things that never change after startup are safe to share."),
    q(B, "Are singleton beans thread-safe automatically?", ["Yes — Spring makes them thread-safe", "No — guard or avoid shared mutable state", "Only @Service beans are thread-safe", "Only when marked @Lazy"], 1, "Spring doesn't add synchronization for you."),
    q(B, "A singleton increments an int field on every request. What goes wrong under load?", ["Nothing", "Race conditions lose updates", "Spring blocks requests", "It throws"], 1, "Use AtomicInteger or avoid the shared counter."),
    q(B, "A singleton keeps a cache in a ConcurrentHashMap. Is that reasonable?", ["No, never — caches can't be shared", "Yes — it's thread-safe shared state", "Only in a prototype-scoped bean", "Only when every access is synchronized"], 1, "Concurrent collections make shared caches safe."),
    q(B, "Which design is preferred for most services?", ["Stateful singleton", "Stateless singleton", "Prototype everything", "Session scope everything"], 1, "Stateless singletons are simple and fast."),

    q(C, "In what order does a singleton bean's lifecycle run?", ["@PostConstruct, then instantiate, then inject", "Instantiate, inject, @PostConstruct, then @PreDestroy", "Inject, then instantiate, then destroy", "@PreDestroy first, then construction"], 1, "Initialization happens after dependencies are set."),
    q(C, "When does a @PostConstruct method run?", ["Before the constructor runs", "After dependencies are injected", "On application shutdown", "On every method call"], 1, "It's the place for setup that needs dependencies."),
    q(C, "When does a @PreDestroy method run?", ["Straight after construction", "When the container shuts down", "Before each request is handled", "Never, for singleton beans"], 1, "It's for cleanup like closing resources."),
    q(C, "Setup code needs field-injected dependencies. Where should it go?", ["The constructor", "A @PostConstruct method", "A static block", "main()"], 1, "Fields aren't set yet when the constructor runs."),
    q(C, "Does Spring call @PreDestroy on prototype beans?", ["Yes — just like singletons", "No — you must clean them up yourself", "Only if they're also singleton-scoped", "Only when an error occurs"], 1, "Spring hands prototypes over and forgets them."),
    q(C, "How do you add lifecycle callbacks to a third-party class you can't annotate?", ["You can't add them to third-party classes", "@Bean(initMethod/destroyMethod)", "Subclass Spring's bean factory class", "Use @Scope on the third-party class"], 1, "The @Bean definition names the methods."),
    q(C, "What is InitializingBean.afterPropertiesSet() for?", ["Destroying the bean on shutdown", "An init callback once properties are set", "Validating the properties files", "Scheduling the bean's tasks"], 1, "It's the interface-based equivalent."),
    q(C, "What is DisposableBean.destroy() for?", ["An init callback after injection", "A destroy callback on shutdown", "Deleting the bean from the context", "Logging the bean's state"], 1, "Interface-based cleanup."),
    q(C, "In Spring Boot 3, which package do @PostConstruct and @PreDestroy come from?", ["javax.annotation", "jakarta.annotation", "org.springframework.beans", "java.lang"], 1, "Boot 3 moved to Jakarta EE namespaces."),
    q(C, "What does @Lazy on a singleton bean do?", ["Makes it a prototype-scoped bean", "Creates it on first use, not startup", "Skips all of its lifecycle callbacks", "Disables the bean entirely at runtime"], 1, "Lazy beans don't slow startup until needed."),
    q(C, "When are singleton beans created by default?", ["On first use", "Eagerly at startup", "Every request", "Never"], 1, "Eager creation surfaces wiring errors early."),
    q(C, "When are prototype beans created?", ["At application startup", "Each time they're requested", "Once, then reused", "On shutdown"], 1, "Creation happens on demand."),
    q(C, "A @PostConstruct method throws an exception. What happens?", ["It's ignored, and startup continues", "Bean creation fails, so startup fails", "It's retried until it succeeds", "It's logged, but nothing else happens"], 1, "Initialization failures stop the context."),
    q(C, "What triggers the destroy callbacks of singleton beans?", ["Garbage collection of the beans", "Closing the ApplicationContext", "Each incoming request", "Calling new on the bean"], 1, "context.close() (or app shutdown) runs them."),
    q(C, "A bean has @PostConstruct, afterPropertiesSet() and an initMethod. In which order do they run?", ["initMethod, afterPropertiesSet, @PostConstruct", "@PostConstruct, afterPropertiesSet, initMethod", "Random", "Only one runs"], 1, "That's Spring's documented order."),
    q(C, "What is a BeanPostProcessor used for?", ["Deleting beans that are never used by the app", "Hooking in around init, e.g. adding proxies", "Scanning packages to find new components", "Loading properties files at startup"], 1, "AOP proxies are created by post-processors."),

    q(D, "A prototype bean is injected into a singleton. How many prototype instances does the singleton use?", ["A new one for each method call", "One — injection happens once", "None until it's requested", "One for each thread"], 1, "The singleton keeps the instance it got at creation."),
    q(D, "How can a singleton get a fresh prototype instance each time?", ["Inject it as a normal field", "ObjectProvider, @Lookup or a scoped proxy", "Make the singleton class static", "Mark the prototype bean @Primary"], 1, "Ask the container each time instead of holding one instance."),
    q(D, "What does ObjectProvider<ReportBuilder>.getObject() return for a prototype bean?", ["The same instance", "A new instance each call", "null", "A list"], 1, "Each call asks the container again."),
    q(D, "Setup code in the constructor uses an @Autowired field. What happens?", ["It works, since fields are set first", "NullPointerException — not injected yet", "A compile error for the field", "Spring calls the constructor twice"], 1, "Use constructor injection or @PostConstruct."),
    q(D, "A request-scoped bean is injected directly into a singleton without a scoped proxy. What happens at startup?", ["It works without any problem at all", "It fails — no request scope during creation", "It's quietly turned into a singleton", "It's injected into the singleton as null"], 1, "A scoped proxy defers lookup to request time."),
    q(D, "Where should you close a connection pool a bean opened at startup?", ["The constructor", "A @PreDestroy method", "finalize()", "It closes itself"], 1, "Clean shutdown releases resources."),
    q(D, "A prototype bean opens a database connection. What's the risk?", ["None — Spring closes it for you", "Leaks — Spring never calls its destroy callbacks", "The connection is shared by every bean", "It's created eagerly at startup"], 1, "Prototypes need manual cleanup."),
    q(D, "Is @Scope(\"singleton\") different from no @Scope at all?", ["Yes — it changes the bean's behaviour", "No — singleton is already the default", "It actually makes it a prototype", "It makes the bean lazy"], 1, "It's just explicit."),
    q(D, "A user opens two browser tabs that hit a session-scoped bean at the same time. What should you consider?", ["Nothing — sessions are single-threaded", "Two tabs may hit one session bean at once", "Each browser tab gets its own new bean", "Sessions can't be accessed concurrently"], 1, "Both tabs share one session."),
    q(D, "Which scope would you pick for a bean holding the current HTTP request's correlation ID?", ["singleton", "request", "application", "prototype"], 1, "The value belongs to one request only."),
  ],
};
