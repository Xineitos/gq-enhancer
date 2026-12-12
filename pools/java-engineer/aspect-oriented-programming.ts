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
    q(A, "Which is a typical cross-cutting concern?", ["A Customer entity mapped to a table", "Logging or timing many methods", "A REST endpoint that returns orders", "A DTO passed between layers"], 1, "Concerns that span many classes suit AOP."),
    q(A, "What is an aspect?", ["A scope that controls bean lifetimes", "A class holding cross-cutting logic", "A database view used by repositories", "A test that checks advice runs"], 1, "Annotated with @Aspect."),
    q(A, "In Spring AOP, what is a join point?", ["Any line of code", "A method execution", "A field access", "A constructor"], 1, "Spring AOP only supports method execution join points."),
    q(A, "What is a pointcut?", ["The advice code that runs at a match", "An expression that selects join points", "The proxy that's created around a bean", "The bean whose methods are advised"], 1, "It decides where advice applies."),
    q(A, "What is advice?", ["A config file listing the aspects", "The code run at the selected join points", "The pointcut expression itself", "A log level used by aspects"], 1, "@Before, @Around and so on."),
    q(A, "How does Spring weave aspects into beans?", ["At compile time", "At runtime using proxies", "By editing class files", "Through the database"], 1, "Spring wraps beans in proxies."),
    q(A, "What is the target object?", ["The aspect that holds the advice", "The bean whose methods are advised", "The pointcut that selects methods", "The proxy that wraps the bean"], 1, "The proxy delegates to the target."),
    q(A, "What enables @Aspect support in a non-Boot Spring app?", ["@EnableAop on a config class", "@EnableAspectJAutoProxy", "@Aspect alone, with nothing else", "@EnableProxy on the main class"], 1, "Spring Boot turns it on automatically."),
    q(A, "Besides @Aspect, what must an aspect class be?", ["An abstract class with no fields", "A Spring bean, e.g. @Component", "A final class that can't be extended", "A static nested class of a config"], 1, "Spring only applies aspects that are beans."),
    q(A, "Spring AOP uses which annotation style?", ["XML configuration files only", "AspectJ annotations on Spring proxies", "Lombok annotations on the target class", "JUnit annotations on the aspect class"], 1, "It borrows AspectJ's annotations without full AspectJ weaving."),

    q(B, "When does @Before advice run?", ["After the method", "Before the method executes", "Only on exceptions", "Instead of the method"], 1, "It can't prevent the call unless it throws."),
    q(B, "When does @AfterReturning run?", ["Always, whatever happens in the method", "After a normal return, able to read the result", "Only when the method throws an exception", "Before the method is invoked"], 1, "returning = \"result\" binds the value."),
    q(B, "When does @AfterThrowing run?", ["Always, after every single call", "When the method throws an exception", "Before the method starts to run", "Only when the method succeeds"], 1, "throwing = \"ex\" binds the exception."),
    q(B, "When does @After run?", ["Only when the method succeeds", "After it, success or not — like finally", "Before the method starts to run", "Never, unless it's configured to"], 1, "It's the 'finally' advice."),
    q(B, "What makes @Around different from the others?", ["It runs faster than the other advice types", "It wraps the call and decides on proceeding", "It can only log calls, not change them", "It runs the advised method twice"], 1, "Around advice controls the invocation."),
    q(B, "What must @Around advice call for the real method to run?", ["jp.run()", "jp.proceed()", "super()", "invoke()"], 1, "Without proceed(), the target never executes."),
    q(B, "An @Around advice forgets to call proceed(). What happens?", ["The method runs anyway, after the advice", "The method never runs; the advice's value returns", "A compile error for the missing call", "An exception is always thrown at runtime"], 1, "A silent, nasty bug."),
    q(B, "What can @Around advice change?", ["Nothing about the call itself", "The arguments passed and the returned value", "Only the logging around the call", "Only the exceptions that are thrown"], 1, "proceed(newArgs) and returning a different value."),
    q(B, "Which advice type receives a ProceedingJoinPoint?", ["@Before", "@Around", "@After", "@AfterReturning"], 1, "Only around advice can proceed."),
    q(B, "What does a JoinPoint parameter give you?", ["Nothing useful for the advice", "The signature, arguments and target", "A database connection for logging", "The current HTTP request object"], 1, "Useful for logging what was called."),
    q(B, "Which advice type is the natural fit for measuring how long a method takes?", ["@Before", "@Around", "@After", "@AfterThrowing"], 1, "Record the time before and after proceed()."),
    q(B, "Can @AfterThrowing advice stop the exception from propagating?", ["Yes — it can swallow the exception", "No — it propagates (use @Around for that)", "Only for checked exceptions", "Only with @Order on the aspect"], 1, "@AfterThrowing only observes."),
    q(B, "How do you control the order when several aspects apply to the same method?", ["Alphabetically", "@Order on the aspects", "File order", "You can't"], 1, "Lower order values run first (outermost)."),
    q(B, "Which advice type suits implementing retries?", ["@Before", "@Around", "@After", "@AfterReturning"], 1, "It can call proceed() again on failure."),

    q(C, "What does execution(* com.shop.service.*.*(..)) match?", ["Only public methods that are named service", "Any method of a class directly in that package", "Methods in sub-packages of service only", "Constructors of the classes in service"], 1, "Classes in that package, any method, any arguments."),
    q(C, "In a package pattern like com.shop..*, what does .. mean?", ["Nothing special in the pattern", "The package and all its sub-packages", "One package level up from shop", "A single wildcard character"], 1, ".. spans sub-packages."),
    q(C, "In a pointcut, what does (..) in the parameter list mean?", ["No arguments at all", "Any number and type of arguments", "Exactly one argument of any type", "Varargs parameters only"], 1, "(..) matches any argument list."),
    q(C, "In execution(* com.shop..*(..)), what does the first * match?", ["Any class", "Any return type", "Any package", "Any annotation"], 1, "The first slot is the return type."),
    q(C, "What does @annotation(com.shop.audit.Audited) match?", ["Classes that are named Audited", "Methods carrying the @Audited annotation", "Every method in the application", "Fields that are annotated @Audited"], 1, "Annotation-driven pointcuts let methods opt in."),
    q(C, "What does within(com.shop..*) match?", ["Only the interfaces in that package", "Every method of classes in that package tree", "Only the constructors in that package", "Nothing — within needs a single class name"], 1, "within restricts by type location."),
    q(C, "What does bean(orderService) match?", ["All beans in the context", "Methods of the bean named orderService", "Classes named OrderService", "Static methods of orderService"], 1, "A Spring-specific designator."),
    q(C, "What is @Pointcut on an empty method for?", ["Running code before each method", "Declaring a reusable, named pointcut", "Disabling advice for that method", "Testing that pointcuts match"], 1, "Advice can refer to it by method name."),
    q(C, "How do you combine pointcut expressions?", ["With + and -", "With &&, || and !", "With commas only", "You can't"], 1, "Boolean operators combine pointcuts."),
    q(C, "What does args(id, ..) do in a pointcut?", ["Nothing beyond counting the arguments", "Binds the first argument to id for the advice", "Counts the arguments passed to each method", "Requires exactly one argument named id"], 1, "args binds argument values."),
    q(C, "What does execution(public * *(..)) match?", ["Nothing", "Any public method", "Only static methods", "Only void methods"], 1, "Visibility, any return, any name, any args."),
    q(C, "A custom annotation used in an @annotation pointcut needs which retention?", ["SOURCE", "CLASS", "RUNTIME", "None"], 2, "The proxy must see it at runtime."),

    q(D, "A bean method calls another method on this. Does advice apply to the inner call?", ["Yes — every call is intercepted", "No — self-invocation skips the proxy", "Only @Before advice is applied", "Only for public methods"], 1, "The same reason @Transactional fails on self-calls."),
    q(D, "Is an object you create with new advised by Spring aspects?", ["Yes — every object is advised", "No — only Spring beans get proxies", "Only if the class is annotated", "Only inside test contexts"], 1, "Aspects apply to container-managed beans."),
    q(D, "Which join points does Spring AOP support?", ["Fields, constructors and methods", "Method executions only", "Static initialisers", "Everything AspectJ supports"], 1, "Use full AspectJ for more."),
    q(D, "Are private methods advised by Spring AOP?", ["Yes", "No", "Only with @Around", "Only static"], 1, "Proxies can't intercept private calls."),
    q(D, "Why can't CGLIB proxies advise final methods or final classes?", ["They're too fast to intercept", "CGLIB subclasses, and final can't be overridden", "Final methods are implicitly static", "They can — CGLIB handles final methods"], 1, "Subclass proxies need overridable methods."),
    q(D, "Which Spring features are implemented with AOP proxies?", ["@Entity and @Table", "@Transactional and @Cacheable", "@Value and @Bean", "@Bean and @Configuration"], 1, "Both wrap your beans in proxies."),
    q(D, "How do JDK dynamic proxies differ from CGLIB proxies?", ["There's no difference between them", "JDK proxies need an interface; CGLIB subclasses", "CGLIB needs an interface; JDK subclasses", "JDK proxies are generated at compile time"], 1, "Different proxy mechanisms."),
    q(D, "Which proxy type does Spring Boot use by default?", ["JDK dynamic proxies", "CGLIB class-based proxies", "None", "AspectJ weaving"], 1, "Boot sets proxyTargetClass to true."),
    q(D, "An @Aspect class has no @Component and isn't registered as a bean. What happens?", ["It works", "It's never applied", "Startup fails", "It applies to all beans"], 1, "Spring only considers bean aspects."),
    q(D, "What's the risk of a very broad pointcut such as execution(* *(..))?", ["None — broad pointcuts are perfectly fine", "Advising far more methods than intended", "A compile error for the double wildcard", "It matches nothing at all in practice"], 1, "Keep pointcuts narrow."),
    q(D, "@Before advice throws an exception. Does the target method run?", ["Yes — the method runs anyway afterwards", "No — it propagates and the method is skipped", "It runs twice in order to recover", "It runs after the exception is logged"], 1, "Throwing in @Before blocks the call."),
    q(D, "Inside @Around advice, how do you get the advised method's name?", ["jp.getName()", "jp.getSignature().getName()", "this.getClass().getName()", "jp.getArgs()[0]"], 1, "The signature describes the method."),
    q(D, "What can full AspectJ weaving do that Spring AOP can't?", ["Nothing beyond what Spring AOP does", "Advise constructors, fields and self-calls", "Use annotation-based aspect classes", "Log the method calls to a file"], 1, "Compile/load-time weaving goes beyond proxies."),
    q(D, "Are static methods advised by Spring AOP?", ["Yes", "No", "Only with @Around", "Only in services"], 1, "Proxies intercept instance method calls."),
  ],
};
