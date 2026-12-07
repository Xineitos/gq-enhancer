import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Vocabulary";
const B = "Advice Types";
const C = "Pointcut Expressions";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "aspect-oriented-programming",
  idPrefix: "je.aop",
  questions: [
    q(A, "Which is a typical cross-cutting concern?", ["A Customer entity", "Logging or timing many methods", "A REST endpoint", "A DTO"], 1, "Concerns that span many classes suit AOP."),
    q(A, "What is an aspect?", ["A bean scope", "A class holding cross-cutting logic", "A database view", "A test"], 1, "Annotated with @Aspect."),
    q(A, "In Spring AOP, what is a join point?", ["Any line of code", "A method execution", "A field access", "A constructor"], 1, "Spring AOP only supports method execution join points."),
    q(A, "What is a pointcut?", ["The advice code", "An expression that selects which join points to advise", "A proxy", "A bean"], 1, "It decides where advice applies."),
    q(A, "What is advice?", ["A config file", "The code that runs at the selected join points", "A pointcut", "A log level"], 1, "@Before, @Around and so on."),
    q(A, "How does Spring weave aspects into beans?", ["At compile time", "At runtime using proxies", "By editing class files", "Through the database"], 1, "Spring wraps beans in proxies."),
    q(A, "What is the target object?", ["The aspect", "The bean whose methods are being advised", "The pointcut", "The proxy"], 1, "The proxy delegates to the target."),
    q(A, "What enables @Aspect support in a non-Boot Spring app?", ["@EnableAop", "@EnableAspectJAutoProxy", "@Aspect alone", "@EnableProxy"], 1, "Spring Boot turns it on automatically."),
    q(A, "Besides @Aspect, what must an aspect class be?", ["Abstract", "A Spring bean (e.g. @Component)", "Final", "Static"], 1, "Spring only applies aspects that are beans."),
    q(A, "Spring AOP uses which annotation style?", ["XML only", "AspectJ annotations (@Aspect, @Before…) applied with Spring proxies", "Lombok", "JUnit"], 1, "It borrows AspectJ's annotations without full AspectJ weaving."),

    q(B, "When does @Before advice run?", ["After the method", "Before the method executes", "Only on exceptions", "Instead of the method"], 1, "It can't prevent the call unless it throws."),
    q(B, "When does @AfterReturning run?", ["Always", "After the method returns normally — it can read the return value", "On exceptions", "Before"], 1, "returning = \"result\" binds the value."),
    q(B, "When does @AfterThrowing run?", ["Always", "When the method throws an exception", "Before", "On success"], 1, "throwing = \"ex\" binds the exception."),
    q(B, "When does @After run?", ["Only on success", "After the method, whether it succeeded or threw — like finally", "Before", "Never"], 1, "It's the 'finally' advice."),
    q(B, "What makes @Around different from the others?", ["It's faster", "It wraps the call and decides whether and how to proceed", "It only logs", "It runs twice"], 1, "Around advice controls the invocation."),
    q(B, "What must @Around advice call for the real method to run?", ["jp.run()", "jp.proceed()", "super()", "invoke()"], 1, "Without proceed(), the target never executes."),
    q(B, "An @Around advice forgets to call proceed(). What happens?", ["The method runs anyway", "The real method never runs, and the caller gets whatever the advice returns (often null)", "Compile error", "Exception"], 1, "A silent, nasty bug."),
    q(B, "What can @Around advice change?", ["Nothing", "The arguments passed in and the value returned", "Only logging", "Only exceptions"], 1, "proceed(newArgs) and returning a different value."),
    q(B, "Which advice type receives a ProceedingJoinPoint?", ["@Before", "@Around", "@After", "@AfterReturning"], 1, "Only around advice can proceed."),
    q(B, "What does a JoinPoint parameter give you?", ["Nothing", "Details like the method signature, arguments and target", "A database connection", "The HTTP request"], 1, "Useful for logging what was called."),
    q(B, "Which advice type is the natural fit for measuring how long a method takes?", ["@Before", "@Around", "@After", "@AfterThrowing"], 1, "Record the time before and after proceed()."),
    q(B, "Can @AfterThrowing advice stop the exception from propagating?", ["Yes", "No — the exception still propagates (use @Around to handle it)", "Only checked ones", "Only with @Order"], 1, "@AfterThrowing only observes."),
    q(B, "How do you control the order when several aspects apply to the same method?", ["Alphabetically", "@Order on the aspects", "File order", "You can't"], 1, "Lower order values run first (outermost)."),
    q(B, "Which advice type suits implementing retries?", ["@Before", "@Around", "@After", "@AfterReturning"], 1, "It can call proceed() again on failure."),

    q(C, "What does execution(* com.shop.service.*.*(..)) match?", ["Only public methods named service", "Any method of any class directly in com.shop.service", "Sub-packages only", "Constructors"], 1, "Classes in that package, any method, any arguments."),
    q(C, "In a package pattern like com.shop..*, what does .. mean?", ["Nothing", "The package and all its sub-packages", "One level up", "A wildcard character"], 1, ".. spans sub-packages."),
    q(C, "In a pointcut, what does (..) in the parameter list mean?", ["No arguments", "Any number and type of arguments", "One argument", "Varargs only"], 1, "(..) matches any argument list."),
    q(C, "In execution(* com.shop..*(..)), what does the first * match?", ["Any class", "Any return type", "Any package", "Any annotation"], 1, "The first slot is the return type."),
    q(C, "What does @annotation(com.shop.audit.Audited) match?", ["Classes named Audited", "Methods carrying the @Audited annotation", "All methods", "Fields"], 1, "Annotation-driven pointcuts let methods opt in."),
    q(C, "What does within(com.shop..*) match?", ["Only interfaces", "Every method of classes inside that package tree", "Only constructors", "Nothing"], 1, "within restricts by type location."),
    q(C, "What does bean(orderService) match?", ["All beans", "Methods of the Spring bean named orderService", "Classes named OrderService", "Static methods"], 1, "A Spring-specific designator."),
    q(C, "What is @Pointcut on an empty method for?", ["Running code", "Declaring a reusable, named pointcut expression", "Disabling advice", "Testing"], 1, "Advice can refer to it by method name."),
    q(C, "How do you combine pointcut expressions?", ["With + and -", "With &&, || and !", "With commas only", "You can't"], 1, "Boolean operators combine pointcuts."),
    q(C, "What does args(id, ..) do in a pointcut?", ["Nothing", "Matches methods whose first argument binds to id, passing it to the advice", "Counts arguments", "Requires exactly one argument"], 1, "args binds argument values."),
    q(C, "What does execution(public * *(..)) match?", ["Nothing", "Any public method", "Only static methods", "Only void methods"], 1, "Visibility, any return, any name, any args."),
    q(C, "A custom annotation used in an @annotation pointcut needs which retention?", ["SOURCE", "CLASS", "RUNTIME", "None"], 2, "The proxy must see it at runtime."),

    q(D, "A bean method calls another method on this. Does advice apply to the inner call?", ["Yes", "No — self-invocation bypasses the proxy", "Only @Before", "Only for public methods"], 1, "The same reason @Transactional fails on self-calls."),
    q(D, "Is an object you create with new advised by Spring aspects?", ["Yes", "No — only Spring beans get proxies", "Only if annotated", "Only in tests"], 1, "Aspects apply to container-managed beans."),
    q(D, "Which join points does Spring AOP support?", ["Fields, constructors and methods", "Method executions only", "Static initialisers", "Everything AspectJ supports"], 1, "Use full AspectJ for more."),
    q(D, "Are private methods advised by Spring AOP?", ["Yes", "No", "Only with @Around", "Only static"], 1, "Proxies can't intercept private calls."),
    q(D, "Why can't CGLIB proxies advise final methods or final classes?", ["They're too fast", "CGLIB works by subclassing, and final can't be overridden", "Final methods are static", "They can"], 1, "Subclass proxies need overridable methods."),
    q(D, "Which Spring features are implemented with AOP proxies?", ["@Entity", "@Transactional and @Cacheable", "@Value", "@Bean"], 1, "Both wrap your beans in proxies."),
    q(D, "How do JDK dynamic proxies differ from CGLIB proxies?", ["No difference", "JDK proxies need an interface; CGLIB subclasses the class", "CGLIB needs interfaces", "JDK proxies are compile-time"], 1, "Different proxy mechanisms."),
    q(D, "Which proxy type does Spring Boot use by default?", ["JDK dynamic proxies", "CGLIB class-based proxies", "None", "AspectJ weaving"], 1, "Boot sets proxyTargetClass to true."),
    q(D, "An @Aspect class has no @Component and isn't registered as a bean. What happens?", ["It works", "It's never applied", "Startup fails", "It applies to all beans"], 1, "Spring only considers bean aspects."),
    q(D, "What's the risk of a very broad pointcut such as execution(* *(..))?", ["None", "Advising far more methods than intended, with performance cost and surprises", "Compile errors", "It matches nothing"], 1, "Keep pointcuts narrow."),
    q(D, "@Before advice throws an exception. Does the target method run?", ["Yes", "No — the exception propagates and the method is skipped", "It runs twice", "It runs after"], 1, "Throwing in @Before blocks the call."),
    q(D, "Inside @Around advice, how do you get the advised method's name?", ["jp.getName()", "jp.getSignature().getName()", "this.getClass()", "args[0]"], 1, "The signature describes the method."),
    q(D, "What can full AspectJ weaving do that Spring AOP can't?", ["Nothing", "Advise constructors, field access and self-invocations", "Use annotations", "Log"], 1, "Compile/load-time weaving goes beyond proxies."),
    q(D, "Are static methods advised by Spring AOP?", ["Yes", "No", "Only with @Around", "Only in services"], 1, "Proxies intercept instance method calls."),
  ],
};
