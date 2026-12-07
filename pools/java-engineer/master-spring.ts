import type { MasterPool, MasterSeedQuestion, SeedQuestion } from "../types";

const m = (topic: string, section: string) =>
  (question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): MasterSeedQuestion =>
    ({ topic, section, question, options, correct, explanation, ...(code ? { code } : {}) });

const ST = m("spring-annotations-and-stereotypes", "Spring Annotations and Stereotypes");
const DI = m("dependency-injection", "Dependency Injection");
const SC = m("bean-scopes-and-lifecycle", "Bean Scopes and Lifecycle");
const CF = m("configuration-and-profiles", "Configuration and Profiles");
const MV = m("spring-mvc", "Spring MVC");
const VA = m("validation", "Validation");
const EX = m("exception-handling", "Exception Handling");
const JP = m("spring-data-jpa", "Spring Data JPA");
const TX = m("transaction-management", "Transaction Management");
const AO = m("aspect-oriented-programming", "Aspect-Oriented Programming");
const SE = m("spring-security", "Spring Security");

export const pool: MasterPool = {
  kind: "master",
  pathId: "java-engineer",
  domain: "spring-framework",
  idPrefix: "je.m.spring",
  questions: [
    ST("What does @Component tell Spring?", ["Run this class at startup", "Detect this class during component scanning and register it as a bean", "Make it a REST endpoint", "Make it a singleton thread"], 1, "It's the generic stereotype."),
    ST("Which stereotype marks the persistence layer and enables exception translation?", ["@Service", "@Repository", "@Controller", "@Bean"], 1, "Database exceptions become DataAccessException."),
    ST("Which stereotype marks business logic classes?", ["@Repository", "@Service", "@Entity", "@Configuration"], 1, "Functionally a @Component, semantically business logic."),
    ST("What does @RestController combine?", ["@Service + @Bean", "@Controller + @ResponseBody", "@Component + @Repository", "@Controller + @RequestMapping"], 1, "Return values are written to the response body."),
    ST("What three annotations does @SpringBootApplication combine?", ["@Bean, @Service, @Value", "@Configuration, @EnableAutoConfiguration, @ComponentScan", "@Controller, @Service, @Repository", "@Profile, @Value, @Bean"], 1, "The usual entry-point annotation."),
    ST("Which packages does @ComponentScan scan by default?", ["All on the classpath", "The annotated class's package and its sub-packages", "Only java.*", "None"], 1, "Keep the main class at the root package."),
    ST("Your @Service is in com.other while @SpringBootApplication is in com.app. What happens?", ["It's found", "It isn't scanned, so injecting it fails", "It's scanned twice", "Spring moves it"], 1, "It's outside the scanned packages."),
    ST("Where do @Bean methods normally live?", ["In @Entity classes", "In @Configuration classes", "In controllers", "In interfaces"], 1, "Each method's return value becomes a bean."),
    ST("When would you use @Bean instead of @Component?", ["Never", "To register a class you can't annotate, e.g. from a third-party library", "For controllers", "For entities"], 1, "You construct it yourself in the method."),
    ST("By default, what is the bean name for class OrderService annotated @Service?", ["OrderService", "orderService", "service", "order"], 1, "Class name with the first letter lowercased."),
    ST("Does @Controller (without @ResponseBody) return JSON by default?", ["Yes", "No — the return value is treated as a view name", "Only for lists", "Only with Jackson"], 1, "Use @RestController for APIs."),
    ST("What does @Configuration add beyond @Component?", ["Nothing", "Its @Bean methods are proxied so calling one returns the same singleton", "It runs first", "It disables scanning"], 1, "Inter-bean calls stay consistent."),

    DI("What is dependency injection?", ["Creating objects with new everywhere", "The container supplies an object's dependencies instead of the object building them", "A database feature", "A logging pattern"], 1, "It decouples classes."),
    DI("Which injection style is recommended for required dependencies?", ["Field injection", "Constructor injection", "Setter injection", "Static injection"], 1, "Fields can be final and it's easy to test."),
    DI("With a single constructor, do you need @Autowired on it?", ["Yes", "No — Spring uses it automatically", "Only for interfaces", "Only for private constructors"], 1, "Since Spring 4.3."),
    DI("Two beans implement PaymentGateway and you inject PaymentGateway. What happens?", ["The first is chosen", "NoUniqueBeanDefinitionException unless you disambiguate", "Both are injected", "null is injected"], 1, "Use @Primary or @Qualifier."),
    DI("What does @Qualifier(\"stripe\") do at an injection point?", ["Creates a bean", "Selects the bean named stripe", "Marks it primary", "Makes it optional"], 1, "Resolves ambiguity."),
    DI("What does @Primary do?", ["Loads the bean first", "Makes the bean the default choice when several match", "Makes it a singleton", "Disables others"], 1, "@Qualifier still overrides it."),
    DI("What happens if no bean matches a required dependency?", ["null is injected", "Startup fails with NoSuchBeanDefinitionException", "A default is created", "A warning only"], 1, "Fail fast."),
    DI("How do you inject every bean of a type?", ["You can't", "Inject a List<PaymentGateway>", "Use @Primary", "Use @Value"], 1, "Spring collects all matching beans."),
    DI("Why is field injection discouraged?", ["It doesn't work", "Fields can't be final, dependencies are hidden and tests need reflection", "It's slower", "It's deprecated"], 1, "Prefer constructor injection."),
    DI("A depends on B and B depends on A, both via constructors. What happens?", ["It works", "Startup fails with a circular dependency error", "One gets null", "Spring creates two of each"], 1, "Redesign to remove the cycle."),
    DI("How can a dependency be made optional?", ["@Primary", "Inject Optional<T> or ObjectProvider<T>", "@Qualifier", "Make it static"], 1, "Startup no longer fails if it's missing."),
    DI("What is Inversion of Control?", ["Reversing method order", "The framework, not your code, controls object creation and wiring", "A sorting algorithm", "A security rule"], 1, "DI is one form of IoC."),

    SC("What is the default bean scope?", ["prototype", "singleton", "request", "session"], 1, "One instance per container."),
    SC("What does prototype scope do?", ["One shared instance", "A new instance each time the bean is requested", "One per HTTP request", "One per thread"], 1, "Spring doesn't manage its destruction."),
    SC("Which scope gives one instance per HTTP request?", ["singleton", "request", "session", "application"], 1, "Web-aware scopes need a web context."),
    SC("Which scope keeps one instance per user HTTP session?", ["request", "session", "prototype", "singleton"], 1, "Good for per-user state."),
    SC("When does a @PostConstruct method run?", ["Before the constructor", "After the bean is created and its dependencies injected", "At shutdown", "On every request"], 1, "Use it for initialisation."),
    SC("When does a @PreDestroy method run?", ["At startup", "Before a singleton bean is destroyed when the context closes", "After each call", "Never"], 1, "Release resources here."),
    SC("Is @PreDestroy called for prototype beans?", ["Yes", "No — Spring doesn't manage their destruction", "Only in tests", "Only in web apps"], 1, "The caller must clean them up."),
    SC("Why must singleton beans avoid mutable instance fields?", ["They're slow", "One instance serves all threads, so shared state causes race conditions", "Spring forbids it", "They're serialised"], 1, "Keep singletons stateless."),
    SC("A prototype bean is injected into a singleton. How many prototype instances does the singleton use?", ["A new one per call", "One — injected once when the singleton was created", "None", "One per thread"], 1, "Use ObjectProvider or lookup methods for fresh instances."),
    SC("Are singleton beans created eagerly at startup by default?", ["No", "Yes", "Only with @Lazy", "Only prototypes are"], 1, "@Lazy defers creation until first use."),
    SC("Which interface offers an afterPropertiesSet() hook?", ["DisposableBean", "InitializingBean", "BeanFactory", "Aware"], 1, "Same purpose as @PostConstruct."),
    SC("What is the correct order of a bean's life?", ["Init, inject, construct", "Construct, inject dependencies, @PostConstruct, use, @PreDestroy", "Inject, construct, destroy", "Construct, destroy, init"], 1, "Dependencies are ready by @PostConstruct."),

    CF("What does @Value(\"${app.timeout:30}\") inject when app.timeout isn't set?", ["null", "30", "An error", "0"], 1, "After : comes the default."),
    CF("What does @ConfigurationProperties(prefix = \"mail\") do?", ["Sends mail", "Binds properties starting with mail. onto the class's fields", "Creates a profile", "Loads XML"], 1, "Type-safe grouped settings."),
    CF("Which file holds properties for the prod profile?", ["prod.properties", "application-prod.properties (or .yml)", "application.prod", "config-prod.xml"], 1, "Loaded on top of application.properties."),
    CF("How do you activate the prod profile when starting a jar?", ["--profile=prod", "--spring.profiles.active=prod", "-Pprod", "--env prod"], 1, "Or the SPRING_PROFILES_ACTIVE environment variable."),
    CF("What does @Profile(\"dev\") on a bean do?", ["Deletes it in dev", "Registers the bean only when the dev profile is active", "Logs in dev", "Nothing"], 1, "Swap implementations per environment."),
    CF("Which wins: a value in application.properties or the same environment variable?", ["application.properties", "The environment variable", "Whichever loads first alphabetically", "Neither — startup fails"], 1, "External config overrides packaged files."),
    CF("How does SERVER_PORT=9090 map to properties?", ["It doesn't", "It sets server.port through relaxed binding", "It sets serverPort only", "It sets the profile"], 1, "Uppercase with underscores maps to dotted names."),
    CF("Where should secrets like database passwords come from?", ["Hard-coded in application.properties in git", "Environment variables or a secrets manager", "Source code constants", "Logs"], 1, "Keep secrets out of the repository."),
    CF("What does @Profile(\"!prod\") mean?", ["Only prod", "Every profile except prod", "No profiles", "A syntax error"], 1, "! negates."),

    MV("What does @GetMapping(\"/orders/{id}\") with @PathVariable Long id do?", ["Reads a query parameter", "Binds the id segment of the URL to the parameter", "Reads the body", "Reads a header"], 1, "GET /orders/42 gives id = 42."),
    MV("What does @RequestParam(defaultValue = \"0\") int page bind?", ["A path segment", "The ?page= query parameter, defaulting to 0", "The body", "A cookie"], 1, "Query string values."),
    MV("What does @RequestBody do?", ["Writes the response", "Converts the request's JSON body into the parameter object", "Reads headers", "Validates input"], 1, "Jackson does the conversion."),
    MV("What is ResponseEntity used for?", ["Database access", "Controlling the status code, headers and body of a response", "Validation", "Logging"], 1, "e.g. ResponseEntity.status(201).body(order)."),
    MV("Which status code fits a successful POST that created a resource?", ["200", "201", "204", "302"], 1, "201 Created, often with a Location header."),
    MV("Which status code fits a successful DELETE with no body?", ["200", "204", "404", "201"], 1, "204 No Content."),
    MV("What does DispatcherServlet do?", ["Stores sessions", "Receives requests and routes them to matching controller methods", "Validates beans", "Manages transactions"], 1, "Spring MVC's front controller."),
    MV("What does @RequestMapping(\"/api/orders\") on a controller class do?", ["Nothing", "Prefixes every handler method's path with /api/orders", "Restricts to POST", "Enables CORS"], 1, "Method paths are relative to it."),
    MV("What does @ResponseStatus(HttpStatus.CREATED) on a handler do?", ["Logs the status", "Makes the method respond with 201 instead of 200", "Throws", "Nothing"], 1, "Simple alternative to ResponseEntity."),
    MV("What does @RequestHeader(\"X-Request-Id\") String id bind?", ["A cookie", "That request header's value", "A query parameter", "A path variable"], 1, "Missing required headers give 400."),
    MV("A client sends malformed JSON to a @RequestBody endpoint. What status does Spring return by default?", ["500", "400", "404", "200"], 1, "HttpMessageNotReadableException maps to 400."),
    MV("Which mapping updates part of a resource?", ["@GetMapping", "@PatchMapping", "@DeleteMapping", "@HeadMapping"], 1, "PUT replaces; PATCH partially updates."),

    VA("What triggers Bean Validation on a @RequestBody parameter?", ["Nothing, it's automatic", "Annotating the parameter with @Valid", "@Validated on the entity", "@NotNull on the method"], 1, "Without @Valid the constraints are ignored."),
    VA("What does @NotBlank check on a String?", ["Not null only", "Not null and contains at least one non-whitespace character", "Not empty only", "Length > 10"], 1, "Strictest of the three."),
    VA("What's the difference between @NotNull and @NotEmpty for a String?", ["None", "@NotEmpty also rejects \"\"", "@NotNull rejects whitespace", "@NotEmpty allows null"], 1, "@NotBlank also rejects \"   \"."),
    VA("Which annotation enforces a String's length?", ["@Min", "@Size(min = 2, max = 50)", "@Length only for numbers", "@Max"], 1, "@Size works on Strings and collections."),
    VA("Which annotation checks a number is at least 1?", ["@Size(min = 1)", "@Min(1)", "@Positive(1)", "@NotZero"], 1, "@Min and @Max are for numbers."),
    VA("Which annotation checks an email format?", ["@Pattern(email)", "@Email", "@Mail", "@Format"], 1, "Part of jakarta.validation."),
    VA("Which exception is thrown when @Valid @RequestBody validation fails?", ["ConstraintViolationException", "MethodArgumentNotValidException", "IllegalArgumentException", "BindException only"], 1, "Spring returns 400 by default."),
    VA("Why add @Valid on a nested object field such as Address address?", ["It's required syntax", "So the nested object's own constraints are validated too", "To make it optional", "To skip validation"], 1, "Cascaded validation."),
    VA("What does @Pattern(regexp = \"[A-Z]{3}\") check?", ["Length", "The String matches the regular expression", "Uppercase conversion", "Nothing"], 1, "e.g. currency codes."),
    VA("What does @Validated on a @Service class enable?", ["Nothing", "Validation of method parameters annotated with constraints", "Transactions", "Caching"], 1, "Failures throw ConstraintViolationException."),
    VA("Which annotation requires a date in the future?", ["@After", "@Future", "@Later", "@NotPast"], 1, "@Past and @PastOrPresent also exist."),
    VA("Which validation dependency does Spring Boot need?", ["spring-boot-starter-jdbc", "spring-boot-starter-validation", "spring-boot-starter-mail", "None — it's always included"], 1, "Brings Hibernate Validator."),

    EX("What does a class annotated @RestControllerAdvice do?", ["Logs requests", "Handles exceptions globally for all controllers", "Validates input", "Secures endpoints"], 1, "Holds @ExceptionHandler methods."),
    EX("What does @ExceptionHandler(OrderNotFoundException.class) mark?", ["A class that throws", "A method that builds the response when that exception is thrown", "A filter", "A test"], 1, "Return a ResponseEntity with the right status."),
    EX("Which status code fits a resource that doesn't exist?", ["400", "404", "500", "409"], 1, "404 Not Found."),
    EX("What status does an unhandled RuntimeException produce by default?", ["400", "500", "404", "200"], 1, "Internal Server Error."),
    EX("What does @ResponseStatus(HttpStatus.NOT_FOUND) on a custom exception class do?", ["Nothing", "Spring responds 404 whenever it's thrown and not otherwise handled", "Logs it", "Retries"], 1, "Simple status mapping."),
    EX("What is ProblemDetail in Spring 6?", ["A logger", "A standard (RFC 7807/9457) error response body", "A validator", "An exception"], 1, "type, title, status, detail, instance."),
    EX("Should error responses include stack traces?", ["Yes", "No — they leak internals; log them server-side", "Only for 404", "Only in JSON"], 1, "Return a clean message to clients."),
    EX("Which status fits a duplicate resource or version conflict?", ["400", "409", "401", "500"], 1, "409 Conflict."),
    EX("A local @ExceptionHandler in a controller and a global one both match. Which runs?", ["The global one", "The local one in the controller", "Both", "Neither"], 1, "Controller-level handlers take priority."),

    JP("What does extending JpaRepository<Order, Long> give you?", ["Nothing", "CRUD, paging and sorting methods without writing an implementation", "Only findAll", "A REST API"], 1, "Spring generates the implementation."),
    JP("What does a method named findByStatusAndCustomerId(...) do?", ["Nothing", "Spring derives a query matching both fields from the name", "Fails to compile", "Returns all rows"], 1, "Derived queries."),
    JP("What does @Entity mark?", ["A REST controller", "A class mapped to a database table", "A service", "A DTO"], 1, "Needs an @Id field."),
    JP("What does @GeneratedValue(strategy = GenerationType.IDENTITY) do?", ["Generates UUIDs in Java", "Lets the database auto-increment the id", "Copies ids", "Nothing"], 1, "Common with MySQL/Postgres identity columns."),
    JP("What does findById return in Spring Data?", ["The entity or null", "An Optional of the entity", "A List", "An exception if missing"], 1, "Handle absence with orElseThrow."),
    JP("What does @Query(\"select o from Order o where o.total > :min\") use?", ["Native SQL always", "JPQL, which refers to entities and fields", "MongoDB syntax", "GraphQL"], 1, "nativeQuery = true switches to SQL."),
    JP("What is the N+1 query problem?", ["Too many tables", "Loading a list, then one extra query per item to fetch a lazy relation", "A syntax error", "A missing index"], 1, "Fix with JOIN FETCH or entity graphs."),
    JP("What's the default fetch type for @OneToMany?", ["EAGER", "LAZY", "NONE", "BATCH"], 1, "@ManyToOne defaults to EAGER."),
    JP("What causes LazyInitializationException?", ["A missing table", "Accessing a lazy relation after the session/transaction has closed", "A null id", "Too many rows"], 1, "Fetch what you need inside the transaction."),
    JP("What does Pageable in findAll(Pageable p) provide?", ["Sorting only", "Page number, page size and sort, returning a Page", "Caching", "Locking"], 1, "PageRequest.of(0, 20)."),
    JP("What does mappedBy on @OneToMany(mappedBy = \"customer\") mean?", ["It creates a join table", "The other side (Order.customer) owns the relationship's foreign key", "It's ignored", "It deletes orphans"], 1, "Only the owning side writes the column."),
    JP("What does @Column(nullable = false, unique = true) affect?", ["Validation in controllers", "The column definition when the schema is generated", "Nothing", "Indexing only"], 1, "It's a schema hint, not request validation."),

    TX("What does @Transactional on a service method provide?", ["Caching", "Runs the method in a transaction: commit on success, rollback on failure", "Logging", "Security"], 1, "All-or-nothing database work."),
    TX("By default, which exceptions trigger a rollback?", ["All exceptions", "Unchecked (RuntimeException) and Error", "Only checked exceptions", "None"], 1, "Use rollbackFor for checked exceptions."),
    TX("A method calls another @Transactional method in the same class via this. Is the inner annotation applied?", ["Yes", "No — self-invocation bypasses the proxy", "Only for REQUIRES_NEW", "Only if public"], 1, "Move it to another bean."),
    TX("What does the default propagation REQUIRED do?", ["Always starts a new transaction", "Joins the current transaction or starts one if none exists", "Fails without a transaction", "Runs without a transaction"], 1, "Most common setting."),
    TX("What does REQUIRES_NEW do?", ["Joins the current transaction", "Suspends the current transaction and starts an independent one", "Disables transactions", "Throws"], 1, "Useful for audit logs that must commit regardless."),
    TX("What does @Transactional(readOnly = true) suggest?", ["The data is deleted", "The method only reads, allowing optimisations", "It locks tables", "It caches results"], 1, "Common on query methods."),
    TX("On which methods does @Transactional work with Spring's default proxies?", ["private methods", "public methods called from outside the bean", "static methods", "constructors"], 1, "Proxies intercept external public calls."),
    TX("A method catches an exception and doesn't rethrow it. Does the transaction roll back?", ["Yes", "No — Spring never sees the exception", "Only for SQL errors", "Randomly"], 1, "Rethrow or mark rollback-only."),
    TX("What does the A in ACID stand for?", ["Availability", "Atomicity", "Accuracy", "Authority"], 1, "All operations succeed or none do."),
    TX("Which isolation problem is a 'dirty read'?", ["Reading committed data", "Reading another transaction's uncommitted changes", "Reading twice", "Reading nothing"], 1, "Prevented by READ_COMMITTED and above."),
    TX("What does @Transactional(rollbackFor = IOException.class) do?", ["Ignores IOException", "Also rolls back when that checked exception is thrown", "Retries", "Logs only"], 1, "Checked exceptions don't roll back by default."),
    TX("Where is @Transactional usually placed?", ["Controllers", "Service methods that coordinate the unit of work", "Entities", "DTOs"], 1, "The service layer defines business transactions."),

    AO("What is a cross-cutting concern?", ["A database join", "Behaviour needed across many classes, like logging, security or transactions", "A circular dependency", "A REST endpoint"], 1, "AOP keeps it out of business code."),
    AO("What is advice in AOP?", ["A comment", "The code that runs at a join point (before, after, around)", "A pointcut", "A bean name"], 1, "What to run."),
    AO("What is a pointcut?", ["Code that runs", "An expression selecting which join points advice applies to", "A proxy", "An exception"], 1, "Where to run it."),
    AO("Which advice can run code before and after a method and even skip it?", ["@Before", "@Around", "@AfterReturning", "@AfterThrowing"], 1, "It calls proceed() to continue."),
    AO("What happens if an @Around advice never calls joinPoint.proceed()?", ["The method still runs", "The target method doesn't run", "An exception", "It runs twice"], 1, "Return a value yourself in that case."),
    AO("When does @AfterThrowing advice run?", ["Always", "Only when the method throws an exception", "Before the method", "On success"], 1, "Useful for error logging."),
    AO("How does Spring AOP apply aspects at runtime by default?", ["Bytecode rewriting at compile time", "Proxies that wrap beans", "Reflection on every call", "Separate threads"], 1, "JDK dynamic proxies or CGLIB."),
    AO("What does execution(* com.app.service.*.*(..)) match?", ["Only constructors", "Any method in any class in com.app.service", "Only void methods", "Nothing"], 1, "Return type *, class *, method *, any args."),
    AO("Which annotation marks a class as an aspect?", ["@Advice", "@Aspect (plus making it a bean)", "@Pointcut", "@Proxy"], 1, "Usually combined with @Component."),

    SE("What is the difference between authentication and authorization?", ["None", "Authentication: who you are. Authorization: what you may do", "The reverse", "Both are encryption"], 1, "401 vs 403."),
    SE("Which status means 'not logged in / bad credentials'?", ["403", "401", "404", "400"], 1, "401 Unauthorized."),
    SE("Which status means 'logged in but not allowed'?", ["401", "403", "500", "409"], 1, "403 Forbidden."),
    SE("How should passwords be stored?", ["Plain text", "Hashed with a slow algorithm such as BCrypt", "Base64", "Encrypted with a shared key in code"], 1, "Use a PasswordEncoder."),
    SE("How is security configured in modern Spring Security?", ["Extending WebSecurityConfigurerAdapter", "Declaring a SecurityFilterChain bean", "XML only", "@EnableWebMvc"], 1, "The adapter class was removed."),
    SE("What does .requestMatchers(\"/admin/**\").hasRole(\"ADMIN\") enforce?", ["Logging for admins", "Only users with role ADMIN may access /admin paths", "Admins are blocked", "Nothing"], 1, "Rules are checked in order."),
    SE("What does @PreAuthorize(\"hasRole('ADMIN')\") on a method do?", ["Logs access", "Checks the caller's role before the method runs", "Grants admin", "Encrypts results"], 1, "Requires method security to be enabled."),
    SE("Why is CSRF protection often disabled for stateless JWT APIs?", ["It's broken", "They don't rely on browser cookies for authentication, so CSRF doesn't apply", "To speed up requests", "It never is"], 1, "Keep it on for cookie-based sessions."),
    SE("Where does a JWT usually travel in a request?", ["The URL path", "The Authorization: Bearer <token> header", "A query string always", "The response body"], 1, "The server validates its signature."),
  ],
};
