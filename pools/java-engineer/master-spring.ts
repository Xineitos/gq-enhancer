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
    ST("What does @Component tell Spring?", ["Run this class's main method at startup", "Find it while scanning and register it as a bean", "Expose this class as a REST endpoint", "Run this class on its own singleton thread"], 1, "It's the generic stereotype."),
    ST("Which stereotype marks the persistence layer and enables exception translation?", ["@Service", "@Repository", "@Controller", "@Bean"], 1, "Database exceptions become DataAccessException."),
    ST("Which stereotype marks business logic classes?", ["@Repository", "@Service", "@Entity", "@Configuration"], 1, "Functionally a @Component, semantically business logic."),
    ST("What does @RestController combine?", ["@Service + @Bean", "@Controller + @ResponseBody", "@Component + @Repository", "@Controller + @RequestMapping"], 1, "Return values are written to the response body."),
    ST("What three annotations does @SpringBootApplication combine?", ["@Bean, @Service and @Value together", "@Configuration, auto-config and @ComponentScan", "@Controller, @Service and @Repository", "@Profile, @Value and @Bean together"], 1, "The usual entry-point annotation."),
    ST("Which packages does @ComponentScan scan by default?", ["Every package on the classpath", "That class's package and its sub-packages", "Only packages that start with java.", "None until packages are listed"], 1, "Keep the main class at the root package."),
    ST("Your @Service is in com.other while @SpringBootApplication is in com.app. What happens?", ["It's found by the default scan", "It isn't scanned, so injecting it fails", "It's scanned twice and registered twice", "Spring moves it into com.app"], 1, "It's outside the scanned packages."),
    ST("Where do @Bean methods normally live?", ["In @Entity classes", "In @Configuration classes", "In controllers", "In interfaces"], 1, "Each method's return value becomes a bean."),
    ST("When would you use @Bean instead of @Component?", ["Never — @Component always works fine", "For classes you can't annotate yourself", "For controllers that return views", "For JPA entity classes in the model"], 1, "You construct it yourself in the method."),
    ST("By default, what is the bean name for class OrderService annotated @Service?", ["OrderService", "orderService", "service", "order"], 1, "Class name with the first letter lowercased."),
    ST("Does @Controller (without @ResponseBody) return JSON by default?", ["Yes — controllers always return JSON", "No — the return value is treated as a view name", "Only when returning lists", "Only when Jackson is on the classpath"], 1, "Use @RestController for APIs."),
    ST("What does @Configuration add beyond @Component?", ["Nothing beyond what @Component does", "@Bean calls are proxied to return the same singleton", "Its beans are always created first", "It disables component scanning in its package"], 1, "Inter-bean calls stay consistent."),

    DI("What is dependency injection?", ["Creating objects with new everywhere", "The container hands objects their dependencies", "A database feature for injecting data", "A logging pattern for tracing calls"], 1, "It decouples classes."),
    DI("Which injection style is recommended for required dependencies?", ["Field injection", "Constructor injection", "Setter injection", "Static injection"], 1, "Fields can be final and it's easy to test."),
    DI("With a single constructor, do you need @Autowired on it?", ["Yes", "No — Spring uses it automatically", "Only for interfaces", "Only for private constructors"], 1, "Since Spring 4.3."),
    DI("Two beans implement PaymentGateway and you inject PaymentGateway. What happens?", ["The first matching bean found is chosen", "NoUniqueBeanDefinitionException", "Both beans are injected as a list", "null is injected into the field"], 1, "Use @Primary or @Qualifier."),
    DI("What does @Qualifier(\"stripe\") do at an injection point?", ["Creates a new bean named stripe", "Selects the bean named stripe", "Marks that bean as primary", "Makes the dependency optional"], 1, "Resolves ambiguity."),
    DI("What does @Primary do?", ["Loads the bean before all others", "Makes it the default when several match", "Makes the bean a singleton", "Disables the other matching beans"], 1, "@Qualifier still overrides it."),
    DI("What happens if no bean matches a required dependency?", ["null is injected for it", "Startup fails: NoSuchBeanDefinitionException", "A default instance is created for it", "Only a warning is logged at startup"], 1, "Fail fast."),
    DI("How do you inject every bean of a type?", ["You can't inject them all at once", "Inject a List<PaymentGateway>", "Mark one of them with @Primary", "Use @Value with the type name"], 1, "Spring collects all matching beans."),
    DI("Why is field injection discouraged?", ["It doesn't work with modern Spring", "Fields can't be final; deps hidden; tests need reflection", "It's noticeably slower than constructors", "It's been deprecated and removed in Spring 6"], 1, "Prefer constructor injection."),
    DI("A depends on B and B depends on A, both via constructors. What happens?", ["It works, using lazy proxies", "Startup fails: circular dependency", "One of them gets null injected", "Spring creates two of each bean"], 1, "Redesign to remove the cycle."),
    DI("How can a dependency be made optional?", ["Mark it with @Primary", "Inject Optional<T> or ObjectProvider<T>", "Add @Qualifier to the parameter", "Make the dependency static"], 1, "Startup no longer fails if it's missing."),
    DI("What is Inversion of Control?", ["Reversing the order that methods run in", "The framework creates and wires objects", "A sorting algorithm Spring uses internally", "A security rule applied to controllers"], 1, "DI is one form of IoC."),

    SC("What is the default bean scope?", ["prototype", "singleton", "request", "session"], 1, "One instance per container."),
    SC("What does prototype scope do?", ["One shared instance for the app", "A new instance each time it's requested", "One instance per HTTP request", "One instance per thread"], 1, "Spring doesn't manage its destruction."),
    SC("Which scope gives one instance per HTTP request?", ["singleton", "request", "session", "application"], 1, "Web-aware scopes need a web context."),
    SC("Which scope keeps one instance per user HTTP session?", ["request", "session", "prototype", "singleton"], 1, "Good for per-user state."),
    SC("When does a @PostConstruct method run?", ["Before the constructor itself runs", "After creation and injection", "At application shutdown", "On every incoming request"], 1, "Use it for initialisation."),
    SC("When does a @PreDestroy method run?", ["At application startup", "When the context closes, for singletons", "After each method call on the bean", "Never, for singleton beans"], 1, "Release resources here."),
    SC("Is @PreDestroy called for prototype beans?", ["Yes — like singleton beans", "No — Spring doesn't destroy them", "Only inside test contexts", "Only in web applications"], 1, "The caller must clean them up."),
    SC("Why must singleton beans avoid mutable instance fields?", ["Mutable fields make beans slow", "One instance serves every thread, so state races", "Spring forbids fields on singleton beans", "Singletons are serialised between calls"], 1, "Keep singletons stateless."),
    SC("A prototype bean is injected into a singleton. How many prototype instances does the singleton use?", ["A new one for each method call", "One — injected once with the singleton", "None until it's requested", "One for each calling thread"], 1, "Use ObjectProvider or lookup methods for fresh instances."),
    SC("Are singleton beans created eagerly at startup by default?", ["No", "Yes", "Only with @Lazy", "Only prototypes are"], 1, "@Lazy defers creation until first use."),
    SC("Which interface offers an afterPropertiesSet() hook?", ["DisposableBean", "InitializingBean", "BeanFactory", "Aware"], 1, "Same purpose as @PostConstruct."),
    SC("What is the correct order of a bean's life?", ["Init, then inject, then construct", "Construct, inject, init, use, destroy", "Inject, then construct, then destroy", "Construct, then destroy, then init"], 1, "Dependencies are ready by @PostConstruct."),

    CF("What does @Value(\"${app.timeout:30}\") inject when app.timeout isn't set?", ["null", "30", "An error", "0"], 1, "After : comes the default."),
    CF("What does @ConfigurationProperties(prefix = \"mail\") do?", ["Sends mail using those property values", "Binds mail.* properties onto its fields", "Creates a profile that's named mail", "Loads mail settings from an XML file"], 1, "Type-safe grouped settings."),
    CF("Which file holds properties for the prod profile?", ["prod.properties in the root", "application-prod.properties", "application.prod in resources", "config-prod.xml in resources"], 1, "Loaded on top of application.properties."),
    CF("How do you activate the prod profile when starting a jar?", ["--profile=prod on the command line", "--spring.profiles.active=prod", "-Pprod when starting the jar", "--env prod when starting the jar"], 1, "Or the SPRING_PROFILES_ACTIVE environment variable."),
    CF("What does @Profile(\"dev\") on a bean do?", ["Deletes the bean when dev is active", "Registers it only when dev is active", "Logs every use of the bean in dev", "Nothing unless a property is set"], 1, "Swap implementations per environment."),
    CF("Which wins: a value in application.properties or the same environment variable?", ["application.properties", "The environment variable", "Whichever loads first alphabetically", "Neither — startup fails"], 1, "External config overrides packaged files."),
    CF("How does SERVER_PORT=9090 map to properties?", ["It doesn't map to any property", "It sets server.port via relaxed binding", "It sets serverPort, and nothing else", "It sets the active profile to 9090"], 1, "Uppercase with underscores maps to dotted names."),
    CF("Where should secrets like database passwords come from?", ["Hard-coded in application.properties in git", "Environment variables or a secrets manager", "Source code constants", "Logs"], 1, "Keep secrets out of the repository."),
    CF("What does @Profile(\"!prod\") mean?", ["Only when prod is active", "Every profile except prod", "No profiles at all", "A syntax error"], 1, "! negates."),

    MV("What does @GetMapping(\"/orders/{id}\") with @PathVariable Long id do?", ["Reads a query parameter named id", "Binds the URL's id segment to the parameter", "Reads the id from the request body", "Reads the id from a header"], 1, "GET /orders/42 gives id = 42."),
    MV("What does @RequestParam(defaultValue = \"0\") int page bind?", ["A segment of the URL path", "?page= from the query, default 0", "The JSON request body", "A cookie named page"], 1, "Query string values."),
    MV("What does @RequestBody do?", ["Writes the object into the response", "Turns the JSON body into the object", "Reads the request headers into it", "Validates the request's URL format"], 1, "Jackson does the conversion."),
    MV("What is ResponseEntity used for?", ["Accessing the database from controllers", "Setting the response's status, headers, body", "Validating incoming request bodies", "Logging every response that's sent"], 1, "e.g. ResponseEntity.status(201).body(order)."),
    MV("Which status code fits a successful POST that created a resource?", ["200", "201", "204", "302"], 1, "201 Created, often with a Location header."),
    MV("Which status code fits a successful DELETE with no body?", ["200", "204", "404", "201"], 1, "204 No Content."),
    MV("What does DispatcherServlet do?", ["Stores the HTTP sessions of users", "Routes requests to controller methods", "Validates every bean at startup", "Manages database transactions"], 1, "Spring MVC's front controller."),
    MV("What does @RequestMapping(\"/api/orders\") on a controller class do?", ["Nothing on its own, without methods", "Prefixes each handler path with /api/orders", "Restricts the controller to POST only", "Enables CORS for the whole controller"], 1, "Method paths are relative to it."),
    MV("What does @ResponseStatus(HttpStatus.CREATED) on a handler do?", ["Logs the status for each call", "Makes the method respond with 201, not 200", "Throws if the status isn't 201", "Nothing unless it returns ResponseEntity"], 1, "Simple alternative to ResponseEntity."),
    MV("What does @RequestHeader(\"X-Request-Id\") String id bind?", ["A cookie named X-Request-Id", "That request header's value", "A query parameter of that name", "A path variable of that name"], 1, "Missing required headers give 400."),
    MV("A client sends malformed JSON to a @RequestBody endpoint. What status does Spring return by default?", ["500", "400", "404", "200"], 1, "HttpMessageNotReadableException maps to 400."),
    MV("Which mapping updates part of a resource?", ["@GetMapping", "@PatchMapping", "@DeleteMapping", "@HeadMapping"], 1, "PUT replaces; PATCH partially updates."),

    VA("What triggers Bean Validation on a @RequestBody parameter?", ["Nothing — it's always automatic", "Annotating the parameter with @Valid", "@Validated on the entity class", "@NotNull on the handler method"], 1, "Without @Valid the constraints are ignored."),
    VA("What does @NotBlank check on a String?", ["Not null, and nothing more than that", "Not null, with a non-space character", "Not empty, but spaces alone are fine", "A length of more than 10 characters"], 1, "Strictest of the three."),
    VA("What's the difference between @NotNull and @NotEmpty for a String?", ["None", "@NotEmpty also rejects \"\"", "@NotNull rejects whitespace", "@NotEmpty allows null"], 1, "@NotBlank also rejects \"   \"."),
    VA("Which annotation enforces a String's length?", ["@Min", "@Size(min = 2, max = 50)", "@Length only for numbers", "@Max"], 1, "@Size works on Strings and collections."),
    VA("Which annotation checks a number is at least 1?", ["@Size(min = 1)", "@Min(1)", "@Positive(1)", "@NotZero"], 1, "@Min and @Max are for numbers."),
    VA("Which annotation checks an email format?", ["@Pattern(email)", "@Email", "@Mail", "@Format"], 1, "Part of jakarta.validation."),
    VA("Which exception is thrown when @Valid @RequestBody validation fails?", ["ConstraintViolationException", "MethodArgumentNotValidException", "IllegalArgumentException", "BindException only"], 1, "Spring returns 400 by default."),
    VA("Why add @Valid on a nested object field such as Address address?", ["It's required syntax for any nested field", "So the nested object's constraints run too", "To make the nested object optional", "To skip validation for the nested object"], 1, "Cascaded validation."),
    VA("What does @Pattern(regexp = \"[A-Z]{3}\") check?", ["Only the length of the String", "That the String matches the regex", "That it's converted to uppercase", "Nothing without @Valid"], 1, "e.g. currency codes."),
    VA("What does @Validated on a @Service class enable?", ["Nothing on service classes at all", "Validation of constrained parameters", "Transactions on every public method", "Caching of the methods' results"], 1, "Failures throw ConstraintViolationException."),
    VA("Which annotation requires a date in the future?", ["@After", "@Future", "@Later", "@NotPast"], 1, "@Past and @PastOrPresent also exist."),
    VA("Which validation dependency does Spring Boot need?", ["spring-boot-starter-jdbc", "spring-boot-starter-validation", "spring-boot-starter-mail", "None — it's always included"], 1, "Brings Hibernate Validator."),

    EX("What does a class annotated @RestControllerAdvice do?", ["Logs every incoming request", "Handles exceptions for every controller", "Validates every request body", "Secures every endpoint in the app"], 1, "Holds @ExceptionHandler methods."),
    EX("What does @ExceptionHandler(OrderNotFoundException.class) mark?", ["A class that throws the exception", "A method that builds the response for it", "A filter that catches the exception", "A test that expects the exception"], 1, "Return a ResponseEntity with the right status."),
    EX("Which status code fits a resource that doesn't exist?", ["400", "404", "500", "409"], 1, "404 Not Found."),
    EX("What status does an unhandled RuntimeException produce by default?", ["400", "500", "404", "200"], 1, "Internal Server Error."),
    EX("What does @ResponseStatus(HttpStatus.NOT_FOUND) on a custom exception class do?", ["Nothing unless something catches it", "404 when it's thrown and unhandled", "It's logged at the WARN level", "The request is retried automatically"], 1, "Simple status mapping."),
    EX("What is ProblemDetail in Spring 6?", ["A logger for error responses", "A standard (RFC 7807/9457) error body", "A validator for request bodies", "A base class for exceptions"], 1, "type, title, status, detail, instance."),
    EX("Should error responses include stack traces?", ["Yes — they make debugging easier", "No — they leak internals; log them", "Only for 404 responses", "Only in JSON responses"], 1, "Return a clean message to clients."),
    EX("Which status fits a duplicate resource or version conflict?", ["400", "409", "401", "500"], 1, "409 Conflict."),
    EX("A local @ExceptionHandler in a controller and a global one both match. Which runs?", ["The global handler, always", "The local one in the controller", "Both handlers, in order", "Neither, as it's ambiguous"], 1, "Controller-level handlers take priority."),

    JP("What does extending JpaRepository<Order, Long> give you?", ["Nothing until you implement it", "CRUD, paging and sorting, no code needed", "Only a findAll method, nothing else", "A REST API generated for the entity"], 1, "Spring generates the implementation."),
    JP("What does a method named findByStatusAndCustomerId(...) do?", ["Nothing until a @Query is added to it", "Spring derives a query on both fields", "It fails to compile without a @Query", "It returns every row in the table"], 1, "Derived queries."),
    JP("What does @Entity mark?", ["A REST controller class", "A class mapped to a DB table", "A service bean in the app", "A DTO used for responses"], 1, "Needs an @Id field."),
    JP("What does @GeneratedValue(strategy = GenerationType.IDENTITY) do?", ["Generates UUIDs in Java before insert", "Lets the database auto-increment the id", "Copies the id from another entity", "Nothing until a sequence exists"], 1, "Common with MySQL/Postgres identity columns."),
    JP("What does findById return in Spring Data?", ["The entity or null", "An Optional of the entity", "A List", "An exception if missing"], 1, "Handle absence with orElseThrow."),
    JP("What does @Query(\"select o from Order o where o.total > :min\") use?", ["Native SQL, in every case", "JPQL, over entities and fields", "MongoDB query syntax", "GraphQL query syntax"], 1, "nativeQuery = true switches to SQL."),
    JP("What is the N+1 query problem?", ["Too many tables joined in one query", "One query for a list, plus one per item", "A syntax error in a derived query", "A missing index on a foreign key"], 1, "Fix with JOIN FETCH or entity graphs."),
    JP("What's the default fetch type for @OneToMany?", ["EAGER", "LAZY", "NONE", "BATCH"], 1, "@ManyToOne defaults to EAGER."),
    JP("What causes LazyInitializationException?", ["A table missing from the database", "Using a lazy relation after closing", "A null id on the entity", "Too many rows being returned"], 1, "Fetch what you need inside the transaction."),
    JP("What does Pageable in findAll(Pageable p) provide?", ["Sorting information, nothing more", "Page, size and sort; returns a Page", "Caching of the query's results", "Locking of the returned rows"], 1, "PageRequest.of(0, 20)."),
    JP("What does mappedBy on @OneToMany(mappedBy = \"customer\") mean?", ["It creates a join table for the relation", "Order.customer owns the relationship's foreign key", "It's ignored by Hibernate", "It deletes orphaned orders"], 1, "Only the owning side writes the column."),
    JP("What does @Column(nullable = false, unique = true) affect?", ["Validation inside the controllers", "The generated schema's column definition", "Nothing at all, at any point", "Only the indexes on the table"], 1, "It's a schema hint, not request validation."),

    TX("What does @Transactional on a service method provide?", ["Caching of the method's results", "Commit on success, rollback on failure", "Logging for every call to it", "Security checks on the method"], 1, "All-or-nothing database work."),
    TX("By default, which exceptions trigger a rollback?", ["Every exception, checked or not", "Unchecked (RuntimeException) and Error", "Only checked exceptions", "None — rollback is manual"], 1, "Use rollbackFor for checked exceptions."),
    TX("A method calls another @Transactional method in the same class via this. Is the inner annotation applied?", ["Yes — every call is intercepted", "No — self-invocation bypasses the proxy", "Only with REQUIRES_NEW", "Only if the method is public"], 1, "Move it to another bean."),
    TX("What does the default propagation REQUIRED do?", ["Always starts a new transaction", "Joins the current one, or starts one", "Fails if no transaction exists", "Runs without any transaction"], 1, "Most common setting."),
    TX("What does REQUIRES_NEW do?", ["Joins the current transaction", "Suspends the current one and starts a new one", "Disables transactions for the method", "Throws if a transaction exists"], 1, "Useful for audit logs that must commit regardless."),
    TX("What does @Transactional(readOnly = true) suggest?", ["The data will be deleted", "It only reads, allowing optimisations", "It locks the tables it reads", "It caches the method's results"], 1, "Common on query methods."),
    TX("On which methods does @Transactional work with Spring's default proxies?", ["private methods of the bean", "public ones called from outside", "static methods of the class", "the bean's constructors"], 1, "Proxies intercept external public calls."),
    TX("A method catches an exception and doesn't rethrow it. Does the transaction roll back?", ["Yes — any exception rolls it back", "No — Spring never sees the exception", "Only for SQL exceptions", "Randomly, depending on timing"], 1, "Rethrow or mark rollback-only."),
    TX("What does the A in ACID stand for?", ["Availability", "Atomicity", "Accuracy", "Authority"], 1, "All operations succeed or none do."),
    TX("Which isolation problem is a 'dirty read'?", ["Reading data that's been committed", "Reading another's uncommitted changes", "Reading the same row twice", "Reading nothing at all"], 1, "Prevented by READ_COMMITTED and above."),
    TX("What does @Transactional(rollbackFor = IOException.class) do?", ["Ignores IOException for rollback", "Also rolls back for that checked exception", "Retries the method on IOException", "Logs the exception only"], 1, "Checked exceptions don't roll back by default."),
    TX("Where is @Transactional usually placed?", ["On controller handler methods", "On service methods doing the work", "On the JPA entity classes", "On the DTO classes"], 1, "The service layer defines business transactions."),

    AO("What is a cross-cutting concern?", ["A join between two database tables", "Behaviour needed in many places, e.g. logging", "A circular dependency between two beans", "A REST endpoint shared by several services"], 1, "AOP keeps it out of business code."),
    AO("What is advice in AOP?", ["A comment describing a method", "The code that runs at a join point (before, after, around)", "A pointcut expression naming the methods to advise", "A bean name used to select the aspect's target"], 1, "What to run."),
    AO("What is a pointcut?", ["The code that runs at a match", "An expression that selects join points", "The proxy wrapped around the bean", "An exception thrown by advice"], 1, "Where to run it."),
    AO("Which advice can run code before and after a method and even skip it?", ["@Before", "@Around", "@AfterReturning", "@AfterThrowing"], 1, "It calls proceed() to continue."),
    AO("What happens if an @Around advice never calls joinPoint.proceed()?", ["The method still runs", "The target method doesn't run", "An exception", "It runs twice"], 1, "Return a value yourself in that case."),
    AO("When does @AfterThrowing advice run?", ["Always, after every call", "Only when the method throws", "Before the method runs", "Only when it succeeds"], 1, "Useful for error logging."),
    AO("How does Spring AOP apply aspects at runtime by default?", ["Bytecode rewriting at compile time", "Proxies that wrap beans", "Reflection on every call", "Separate threads"], 1, "JDK dynamic proxies or CGLIB."),
    AO("What does execution(* com.app.service.*.*(..)) match?", ["Only constructors in that package", "Any method of any class in com.app.service", "Only void methods in that package", "Nothing without a return type"], 1, "Return type *, class *, method *, any args."),
    AO("Which annotation marks a class as an aspect?", ["@Advice on the class", "@Aspect, plus being a bean", "@Pointcut on the class", "@Proxy on the class"], 1, "Usually combined with @Component."),

    SE("What is the difference between authentication and authorization?", ["There's no difference", "Authentication: who you are. Authorization: what you may do", "Authentication: what you may do. Authorization: who you are", "Both are forms of encryption"], 1, "401 vs 403."),
    SE("Which status means 'not logged in / bad credentials'?", ["403", "401", "404", "400"], 1, "401 Unauthorized."),
    SE("Which status means 'logged in but not allowed'?", ["401", "403", "500", "409"], 1, "403 Forbidden."),
    SE("How should passwords be stored?", ["Plain text", "Hashed with a slow algorithm such as BCrypt", "Base64", "Encrypted with a shared key in code"], 1, "Use a PasswordEncoder."),
    SE("How is security configured in modern Spring Security?", ["Extending WebSecurityConfigurerAdapter", "Declaring a SecurityFilterChain bean", "XML only", "@EnableWebMvc"], 1, "The adapter class was removed."),
    SE("What does .requestMatchers(\"/admin/**\").hasRole(\"ADMIN\") enforce?", ["Logging for admin users only", "Only ADMIN users may access /admin paths", "Admins are blocked from /admin paths", "Nothing without method security"], 1, "Rules are checked in order."),
    SE("What does @PreAuthorize(\"hasRole('ADMIN')\") on a method do?", ["Logs access to the method", "Checks the caller's role before it runs", "Grants the caller the admin role", "Encrypts the method's results"], 1, "Requires method security to be enabled."),
    SE("Why is CSRF protection often disabled for stateless JWT APIs?", ["CSRF protection is broken for APIs", "No cookie auth, so CSRF doesn't apply", "It speeds up every API request", "It never is — CSRF is always needed"], 1, "Keep it on for cookie-based sessions."),
    SE("Where does a JWT usually travel in a request?", ["In the URL path", "The Authorization: Bearer header", "In a query string, always", "In the response body"], 1, "The server validates its signature."),
  ],
};
