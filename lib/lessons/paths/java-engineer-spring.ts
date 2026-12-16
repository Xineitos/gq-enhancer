import type { Lesson } from "../types";

// Java Engineer — Spring Core, Spring Web, Spring Data & Security
export const javaSpringLessons: Lesson[] = [
  // ── Spring Core Concepts ────────────────────────────────────────────────
  {
    slug: "spring-annotations-and-stereotypes",
    title: "Spring Annotations and Stereotypes",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Spring builds your application for you — but only for classes it knows about. Stereotype annotations are how you tell it \"manage this class\", and choosing the right one documents what each class does. Use case 1: Marking an OrderService with @Service and an OrderRepository with @Repository so Spring creates them and wires them together at startup. Use case 2: Using @Repository so database exceptions are translated into Spring's consistent DataAccessException hierarchy — your service catches the same exceptions whichever database sits underneath. Use case 3: Using @RestController on an API class so every method's return value is written straight to the response as JSON. The GQ asks what each stereotype means and what's different about them.",
      },
      {
        heading: "Beans and the Application Context",
        content:
          "A bean is an object created and managed by the Spring container (the ApplicationContext). Instead of calling new yourself, you let Spring create beans, inject their dependencies and manage their lifecycle. Spring finds annotated classes through component scanning, which by default scans the package of your @SpringBootApplication class and everything below it.",
        code: `@SpringBootApplication          // includes @ComponentScan on this package
public class ShopApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShopApplication.class, args);
    }
}
// Classes in com.shop and its sub-packages are scanned.
// A @Service in com.other would NOT be found.`,
      },
      {
        heading: "The Stereotype Annotations",
        content:
          "@Component is the generic \"this is a Spring bean\" annotation. @Service, @Repository and @Controller are specialisations of @Component — they register a bean the same way, but they signal the class's role and some add behaviour. @Repository adds persistence exception translation. @Controller marks a web MVC controller whose methods return view names. @RestController is @Controller + @ResponseBody, so return values become the response body (usually JSON).",
        code: `@Component
public class PriceFormatter {          // general-purpose bean
}

@Service
public class OrderService {            // business logic layer
}

@Repository
public class JdbcOrderRepository {     // data access + exception translation
}

@RestController
public class OrderController {         // REST API: returns JSON

    @GetMapping("/orders/{id}")
    public Order get(@PathVariable Long id) {
        ...
    }
}`,
      },
      {
        heading: "@Bean and @Configuration",
        content:
          "Stereotype annotations only work on classes you own. For third-party classes (like an ObjectMapper or a RestTemplate) you write a @Bean method inside a @Configuration class; Spring calls it and registers the returned object as a bean. The bean name defaults to the method name.",
        code: `@Configuration
public class AppConfig {
    @Bean
    public RestTemplate restTemplate() {     // bean named "restTemplate"
        return new RestTemplate();
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "A class outside the scanned packages is silently ignored, which shows up later as \"No qualifying bean of type ...\" at startup. Annotating an interface instead of its implementation doesn't create a bean, because Spring can't create an object from an interface (Spring Data repository interfaces are the exception — Spring generates their class). Using @Controller instead of @RestController on an API makes Spring look for a view template named after your return value, so the request ends in an error instead of returning your JSON.",
      },
    ],
  },
  {
    slug: "dependency-injection",
    title: "Dependency Injection",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Dependency Injection means a class receives the objects it needs instead of creating them. It's the core idea of Spring and the reason Spring code is easy to test and change. Use case 1: An OrderService that needs a PaymentGateway — in tests you inject a fake gateway, in production the real one, with no code change. Use case 2: Switching from one email provider to another by registering a different bean. Use case 3: Avoiding a tangle of new calls where every class builds its own dependencies and nothing can be replaced. The GQ asks you to compare constructor, setter and field injection and how Spring resolves which bean to inject.",
      },
      {
        heading: "Constructor Injection (Recommended)",
        content:
          "Dependencies are passed in through the constructor. Fields can be final, the object can never exist half-built, and it's trivial to construct in a unit test with plain new. If a class has exactly one constructor, Spring uses it automatically — @Autowired is optional.",
        code: `@Service
public class OrderService {
    private final PaymentGateway gateway;      // final — set once
    private final OrderRepository repo;

    public OrderService(PaymentGateway gateway, OrderRepository repo) {
        this.gateway = gateway;                 // no @Autowired needed (single constructor)
        this.repo = repo;
    }
}

// Unit test: new OrderService(new FakeGateway(), new InMemoryRepo());`,
      },
      {
        heading: "Setter and Field Injection",
        content:
          "Setter injection uses an @Autowired setter method — useful for optional dependencies that have a sensible default. Field injection puts @Autowired directly on a field. It's short, but the field can't be final, the dependency is hidden from the constructor, and the class can't be created in a test without Spring or reflection, so it's discouraged.",
        code: `@Service
public class ReportService {
    private Formatter formatter = new DefaultFormatter();

    @Autowired(required = false)        // setter: optional dependency
    public void setFormatter(Formatter f) {
        this.formatter = f;
    }

    @Autowired
    private AuditLog audit;             // field injection — avoid
}`,
      },
      {
        heading: "Resolving Which Bean: @Primary and @Qualifier",
        content:
          "Spring injects by type. If exactly one bean of that type exists, it's used. If several match, startup fails with NoUniqueBeanDefinitionException unless you mark one as @Primary (the default choice) or name the one you want with @Qualifier. If none match, startup fails with NoSuchBeanDefinitionException.",
        code: `public interface Notifier {
    void send(String msg);
}

@Component
@Primary
public class EmailNotifier implements Notifier {
    ...
}

@Component("sms")
public class SmsNotifier implements Notifier {
    ...
}

@Service
public class AlertService {

    public AlertService(Notifier defaultNotifier,                 // EmailNotifier (@Primary)
                        @Qualifier("sms") Notifier urgentNotifier) {
        ...
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Circular dependencies (A needs B, B needs A) fail at startup with constructor injection, because neither object can be built first — that's a design smell telling you to split responsibilities. Since Spring Boot 2.6, cycles through field or setter injection are rejected at startup too, unless you set spring.main.allow-circular-references=true. Calling new OrderService() yourself skips Spring entirely, so its dependencies stay null and the first call that uses one throws NullPointerException. Injecting a List<Notifier> gives you every Notifier bean, which is handy for plugin-style designs.",
      },
    ],
  },
  {
    slug: "bean-scopes-and-lifecycle",
    title: "Bean Scopes and Lifecycle",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A bean's scope decides how many instances Spring creates and how long they live; its lifecycle callbacks let you run setup and cleanup code at the right moment. Use case 1: A stateless OrderService shared by every request as one singleton — cheap and fast. Use case 2: A shopping cart that must be separate per user, using session scope. Use case 3: Opening a connection pool when the app starts (@PostConstruct) and closing it cleanly on shutdown (@PreDestroy). The GQ tests the default scope and what happens when a singleton holds per-request state.",
      },
      {
        heading: "The Scopes",
        content:
          "singleton (the default) — one instance per Spring container, shared everywhere. prototype — a new instance every time the bean is requested. Web-aware scopes: request (one per HTTP request), session (one per HTTP session) and application (one per ServletContext). Set the scope with @Scope.",
        code: `@Service                       // singleton by default
public class PriceService { }

@Component
@Scope("prototype")            // new instance on every injection / getBean
public class ReportBuilder { }

@Component
@SessionScope                  // one per user session
public class ShoppingCart { }`,
      },
      {
        heading: "Singletons Must Be Stateless",
        content:
          "Because one singleton instance serves all threads and requests, storing per-request data in a field causes users to see each other's data. Keep singletons stateless (only final dependencies), or move state into a request/session-scoped bean or into method variables.",
        code: `@Service
public class CheckoutService {
    private String currentUser;               // BUG: shared by every request

    public void checkout(String user) {
        this.currentUser = user;              // another thread may overwrite this
        ...
    }
}`,
      },
      {
        heading: "Lifecycle Callbacks",
        content:
          "Spring creates the bean, injects its dependencies, then calls any @PostConstruct method — that's the place for initialization that needs the dependencies. On shutdown it calls @PreDestroy for cleanup. For @Bean methods you can use @Bean(initMethod = \"...\", destroyMethod = \"...\"). Spring does not call @PreDestroy on prototype beans — it stops tracking a prototype once it hands it out, so if you don't clean it up yourself, whatever it opened (files, connections) stays open. In Spring Boot 3 both annotations come from jakarta.annotation (javax.annotation in Boot 2).",
        code: `@Component
public class CacheWarmer {
    private final ProductRepository repo;

    public CacheWarmer(ProductRepository repo) {
        this.repo = repo;
    }

    @PostConstruct
    void warmUp() {                 // runs after injection, before use
        repo.findTopSellers();
    }

    @PreDestroy
    void cleanUp() {                // runs on context shutdown
        System.out.println("closing");
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Injecting a prototype bean into a singleton gives the singleton one prototype instance forever, because injection happens once. Use ObjectProvider<T> (or a scoped proxy) to get a fresh instance each time. Doing setup work in the constructor fails with NullPointerException if it needs field-injected dependencies, because Spring only fills fields after the constructor finishes — use @PostConstruct.",
        code: `@Service
public class ReportService {
    private final ObjectProvider<ReportBuilder> builders;

    public ReportService(ObjectProvider<ReportBuilder> builders) {
        this.builders = builders;
    }

    public Report build() {
        ReportBuilder b = builders.getObject();   // new prototype each call
        return b.build();
    }
}`,
      },
    ],
  },
  {
    slug: "configuration-and-profiles",
    title: "Configuration and Profiles",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "The same build has to run on a laptop, in test and in production with different databases, URLs and secrets. Spring configuration and profiles let you change behaviour per environment without changing code. Use case 1: An H2 in-memory database for local development and PostgreSQL in production, chosen by the active profile. Use case 2: Reading a payment API key from an environment variable in production instead of hard-coding it. Use case 3: Grouping related settings (timeouts, URLs, retries) into a typed @ConfigurationProperties class instead of scattered strings. The GQ tests @Configuration/@Bean, @Value, profiles and property precedence.",
      },
      {
        heading: "Java-Based Configuration",
        content:
          "A @Configuration class contains @Bean methods that build and register beans. Spring wraps @Configuration classes in a proxy — a generated subclass that intercepts calls to @Bean methods — so calling one @Bean method from another returns the existing singleton instead of creating a second object with its own settings and resources.",
        code: `@Configuration
public class HttpConfig {
    @Bean
    public HttpClient httpClient() {
        return HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
    }

    @Bean
    public PaymentClient paymentClient() {
        return new PaymentClient(httpClient());   // same singleton, not a new one
    }
}`,
      },
      {
        heading: "Properties, @Value and @ConfigurationProperties",
        content:
          "Settings live in application.properties or application.yml. @Value(\"${key}\") injects a single value, with an optional default after a colon. @ConfigurationProperties binds a whole group of properties with a common prefix to a typed class: every setting in one place with real types instead of strings scattered across classes, and with @Validated a bad value stops the app at startup instead of failing on first use. Register the class with @ConfigurationPropertiesScan (or @EnableConfigurationProperties) — the annotation alone doesn't create a bean.",
        code: `# application.properties
payment.url=https://pay.example.com
payment.timeout-seconds=10

@Value("\${payment.url}")
String paymentUrl;

@Value("\${payment.retries:3}")                    // default 3 if missing
int retries;

@ConfigurationProperties(prefix = "payment")
public record PaymentProperties(String url, int timeoutSeconds) {
}

@SpringBootApplication
@ConfigurationPropertiesScan   // finds and registers PaymentProperties
public class ShopApplication {
    ...
}`,
      },
      {
        heading: "Profiles",
        content:
          "A profile is a named set of beans and properties. @Profile(\"dev\") only registers a bean when the dev profile is active. application-dev.properties is loaded on top of application.properties when dev is active. Activate profiles with spring.profiles.active=prod (in properties, an environment variable or a command-line argument).",
        code: `@Configuration
public class DataSourceConfig {

    @Bean
    @Profile("dev")
    DataSource devDb() {
        return new EmbeddedDatabaseBuilder().build();
    }

    @Bean
    @Profile("prod")
    DataSource prodDb() {
        ...
    }
}

// Run with:  java -jar app.jar --spring.profiles.active=prod
// Loads application.properties, then application-prod.properties on top`,
      },
      {
        heading: "Property Precedence and Common Traps",
        content:
          "Spring Boot reads many sources and later/higher sources override earlier ones. From strongest to weakest, the common ones are: command-line arguments, environment variables, profile-specific files (application-prod.properties), then application.properties. A missing property used by @Value without a default fails startup (\"Could not resolve placeholder\"). Never commit secrets to application.properties — everyone with access to the repository can read them and they stay in its history even after you delete them; inject them from the environment instead.",
        code: `# application.properties
server.port=8080

# Environment variable SERVER_PORT=9090 overrides it
# --server.port=7070 on the command line overrides both`,
      },
    ],
  },

  // ── Spring Web Development ──────────────────────────────────────────────
  {
    slug: "spring-mvc",
    title: "Spring MVC",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Spring MVC is how most Java services expose REST APIs. Knowing how requests map to methods and how data gets in and out is the daily work of a backend Java engineer. Use case 1: A GET /orders/{id} endpoint that returns an order as JSON to a front end. Use case 2: A POST /orders endpoint that receives a JSON body, creates the order and returns 201 Created. Use case 3: A search endpoint like GET /products?category=books&page=2 that reads query parameters. The GQ tests the mapping annotations and how path variables, query parameters and request bodies are bound.",
      },
      {
        heading: "Controllers and Request Mapping",
        content:
          "@RestController marks a class whose methods return data written to the response body (converted to JSON by Jackson). @RequestMapping on the class sets a base path. Method-level shortcuts — @GetMapping, @PostMapping, @PutMapping, @PatchMapping, @DeleteMapping — map an HTTP method plus path to a handler.",
        code: `@RestController
@RequestMapping("/api/orders")            // base path for every method
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @GetMapping                           // GET /api/orders
    public List<Order> all() {
        return service.findAll();
    }

    @GetMapping("/{id}")                  // GET /api/orders/42
    public Order one(@PathVariable Long id) {
        return service.find(id);
    }
}`,
      },
      {
        heading: "Binding Request Data",
        content:
          "@PathVariable reads a value from the URL path. @RequestParam reads a query-string parameter (required by default — use required = false or defaultValue). @RequestBody converts the JSON body into a Java object. @RequestHeader reads a header.",
        code: `@GetMapping("/search")
public List<Product> search(@RequestParam String category,
                            @RequestParam(defaultValue = "0") int page) {
    ...
}
// GET /api/products/search?category=books        → page = 0
// GET /api/products/search                       → 400 Bad Request (category missing)

@PostMapping
public Order create(@RequestBody CreateOrderRequest body,
                    @RequestHeader("X-Request-Id") String requestId) {
    ...
}`,
      },
      {
        heading: "ResponseEntity and Status Codes",
        content:
          "Returning an object gives 200 OK. To control the status code and headers, return ResponseEntity<T>, or annotate the method with @ResponseStatus. Use 201 Created with a Location header for creates and 204 No Content for deletes.",
        code: `@PostMapping
public ResponseEntity<Order> create(@RequestBody CreateOrderRequest req) {
    Order saved = service.create(req);
    return ResponseEntity
        .created(URI.create("/api/orders/" + saved.id()))   // 201 + Location
        .body(saved);
}

@DeleteMapping("/{id}")
@ResponseStatus(HttpStatus.NO_CONTENT)                       // 204
public void delete(@PathVariable Long id) {
    service.delete(id);
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Using @Controller instead of @RestController makes Spring treat the return value as a view name, so the client gets an error page instead of your data. Forgetting @RequestBody leaves the object's fields null or 0 with no error, because Spring tries to bind it from query parameters instead of the JSON body. A path variable name must match the placeholder (or be named explicitly: @PathVariable(\"id\") Long orderId) — otherwise every call fails with MissingPathVariableException, a 500.",
      },
    ],
  },
  {
    slug: "validation",
    title: "Validation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every API receives bad input sooner or later — blank names, negative quantities, malformed emails. Validating at the edge stops bad data before it reaches the database and gives clients a clear error instead of a 500. Use case 1: Rejecting a sign-up request with a missing email and returning 400 with a field-level message. Use case 2: Making sure an order quantity is between 1 and 100. Use case 3: A custom rule like \"end date must be after start date\" enforced in one reusable annotation. The GQ tests the common constraint annotations and what @Valid does.",
      },
      {
        heading: "Constraint Annotations",
        content:
          "Bean Validation (Jakarta Validation) annotations describe the rules on the fields of a request class. The important differences: @NotNull allows an empty string; @NotEmpty rejects null and empty (\"\"); @NotBlank also rejects whitespace-only strings (\"   \"). @Size checks the length of strings and collections, @Min/@Max check numeric values, @Email checks format, @Pattern checks a regex, @Positive and @Past/@Future are also common. In Spring Boot 3 they're imported from jakarta.validation.constraints (javax.validation in Boot 2).",
        code: `public record SignUpRequest(
    @NotBlank String name,                     // not null, not "", not "  "
    @NotBlank @Email String email,
    @Size(min = 8, max = 64) String password,
    @Min(18) @Max(120) int age
) {
}`,
      },
      {
        heading: "Triggering Validation with @Valid",
        content:
          "Annotations do nothing on their own. Put @Valid (or @Validated) on the @RequestBody parameter and Spring validates the object before your method runs. If validation fails, your method is never called and Spring throws MethodArgumentNotValidException, which becomes a 400 Bad Request by default. @Valid on a field also cascades validation into nested objects.",
        code: `@PostMapping("/users")
public ResponseEntity<User> signUp(@Valid @RequestBody SignUpRequest req) {
    return ResponseEntity.ok(service.register(req));   // only runs if valid
}

public record OrderRequest(
    @NotEmpty List<@Valid OrderLine> lines              // validates each line too
) {
}`,
      },
      {
        heading: "Validating Path and Query Parameters",
        content:
          "To validate simple parameters like @PathVariable or @RequestParam, put constraints directly on the parameters. The classic way is to add @Validated to the controller class: Spring then checks the parameters through a proxy and violations throw ConstraintViolationException, which becomes a 500 unless you map it to 400 yourself. Since Spring 6.1 (Spring Boot 3.2), Spring MVC also checks parameter constraints without @Validated: violations then throw HandlerMethodValidationException, which is a 400 by default. Don't mix the two — @Validated on the class switches the controller to the proxy style.",
        code: `@RestController
@Validated
public class ProductController {

    @GetMapping("/products")
    public List<Product> list(@RequestParam @Min(1) @Max(100) int pageSize) {
        ...
    }
}
// GET /products?pageSize=500 → ConstraintViolationException (list never runs)`,
      },
      {
        heading: "Custom Validators",
        content:
          "For rules the built-in annotations can't express, create your own annotation marked with @Constraint and a class implementing ConstraintValidator. Put it on a field for single-field rules or on the class for cross-field rules.",
        code: `@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = DateRangeValidator.class)
public @interface ValidDateRange {
    String message() default "end must be after start";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}

public class DateRangeValidator implements ConstraintValidator<ValidDateRange, Booking> {

    @Override
    public boolean isValid(Booking b, ConstraintValidatorContext ctx) {
        return b.end().isAfter(b.start());
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting @Valid is the classic bug — the annotations are ignored and invalid data goes straight through. The same happens if spring-boot-starter-validation is missing: since Spring Boot 2.3 the web starter no longer includes it, and without a validator on the classpath @Valid checks nothing. Constraints like @Size and @Email treat null as valid, so pair them with @NotNull/@NotBlank when the field is required. Primitive int fields can never be null, so @NotNull on them is meaningless — use Integer if \"missing\" must be detectable.",
      },
    ],
  },
  {
    slug: "exception-handling",
    title: "Exception Handling",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "When something goes wrong, an API should return a consistent, useful error with the right status code. Left alone, Spring Boot answers every uncaught exception with a bare 500 Internal Server Error — even for \"order not found\", which is the client's mistake (404), not a server crash — so clients can't tell what went wrong or whether retrying helps. Centralised exception handling fixes that in one place. Use case 1: Returning 404 with a clear message when an order ID doesn't exist. Use case 2: Turning validation failures into a 400 response that lists each invalid field. Use case 3: Logging unexpected errors once while returning a safe generic message to the client. The GQ tests @ControllerAdvice, @ExceptionHandler and how status codes are chosen.",
      },
      {
        heading: "@ExceptionHandler",
        content:
          "A method annotated with @ExceptionHandler(SomeException.class) runs when a handler method throws that exception (or a subclass), and whatever it returns becomes the response instead of the default 500. Placed inside a controller, it only applies to that controller. Without @ResponseStatus (or a ResponseEntity) the response goes out as 200, so set the status explicitly.",
        code: `@RestController
public class OrderController {
    @GetMapping("/orders/{id}")
    public Order get(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() -> new OrderNotFoundException(id));
    }

    @ExceptionHandler(OrderNotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public Map<String, String> notFound(OrderNotFoundException ex) {
        return Map.of("error", ex.getMessage());
    }
}`,
      },
      {
        heading: "@ControllerAdvice: One Place for Every Controller",
        content:
          "A class annotated with @RestControllerAdvice (= @ControllerAdvice + @ResponseBody, so each handler's return value is written as the JSON body) holds @ExceptionHandler methods that apply to all controllers. This is how you return the same error format across the whole API. When several handlers could match, Spring picks the most specific exception type.",
        code: `@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(OrderNotFoundException.class)
    public ResponseEntity<ApiError> notFound(OrderNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                             .body(new ApiError("NOT_FOUND", ex.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> invalid(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors().stream()
            .map(e -> e.getField() + ": " + e.getDefaultMessage())
            .collect(Collectors.joining(", "));
        return ResponseEntity.badRequest().body(new ApiError("VALIDATION_FAILED", msg));
    }

    @ExceptionHandler(Exception.class)                 // last-resort catch-all
    public ResponseEntity<ApiError> unexpected(Exception ex) {
        log.error("Unhandled error", ex);
        return ResponseEntity.internalServerError().body(new ApiError("ERROR", "Something went wrong"));
    }
}`,
      },
      {
        heading: "@ResponseStatus and ResponseStatusException",
        content:
          "Putting @ResponseStatus(HttpStatus.NOT_FOUND) on a custom exception class tells Spring which status to use when it's thrown and not otherwise handled. For a quick one-off, throw new ResponseStatusException(HttpStatus.CONFLICT, \"message\") directly. Since Spring 6 / Boot 3 there is also ProblemDetail, a standard error body (RFC 9457, which replaced RFC 7807) that clients and tools already know how to read: return one from a handler, or set spring.mvc.problemdetails.enabled=true so Spring's own errors use it.",
        code: `@ResponseStatus(HttpStatus.NOT_FOUND)
public class OrderNotFoundException extends RuntimeException {
    public OrderNotFoundException(Long id) {
        super("Order " + id + " not found");
    }
}

throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");

@ExceptionHandler(OrderNotFoundException.class)
public ProblemDetail notFound(OrderNotFoundException ex) {
    return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    // body: {"type":"about:blank","title":"Not Found","status":404,"detail":"Order 7 not found",...}
}`,
      },
      {
        heading: "Common Traps",
        content:
          "A catch-all Exception handler that returns 200 hides real failures: clients treat the error as success, and monitoring that counts 5xx responses never raises an alert. Returning the exception's internal message or stack trace can leak sensitive details — table names, SQL, file paths — that help an attacker; log them and send a generic message. A handler in one controller doesn't apply to others, so their errors fall back to the default 500 — use @ControllerAdvice for anything shared.",
      },
    ],
  },

  // ── Spring Data & Security ──────────────────────────────────────────────
  {
    slug: "spring-data-jpa",
    title: "Spring Data JPA",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Spring Data JPA removes most of the boilerplate of talking to a relational database: you declare an interface and Spring writes the implementation. Use case 1: Saving and loading orders with save() and findById() without writing any SQL. Use case 2: Finding all active customers in a city with a method named findByCityAndActiveTrue — Spring builds the query from the name. Use case 3: Paginating a product list of a million rows with Pageable so the API returns 20 at a time. The GQ tests repository interfaces, derived query method names and @Query.",
      },
      {
        heading: "Entities",
        content:
          "An entity is a class mapped to a table. @Entity marks it, @Id marks the primary key and @GeneratedValue lets the database generate it. @Column customises a column, and relationships use @OneToMany, @ManyToOne and similar annotations. JPA needs a no-argument constructor (it may be protected): when it loads a row it first creates an empty object and then fills in the fields, so without one loading fails at runtime.",
        code: `@Entity
@Table(name = "customers")
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String city;
    private boolean active;

    protected Customer() {
        // required by JPA
    }

    public Customer(String name, String city) { // for your own code
        this.name = name;
        this.city = city;
    }
}`,
      },
      {
        heading: "Repository Interfaces",
        content:
          "Extend JpaRepository<EntityType, IdType> and Spring generates an implementation at runtime with save, saveAll, findById (returns Optional), findAll, count, existsById, deleteById and paging/sorting support. You don't annotate it or implement it: Spring Boot finds every interface that extends a Spring Data repository and creates a bean for it, ready to inject.",
        code: `public interface CustomerRepository extends JpaRepository<Customer, Long> {
}

Customer c = repo.save(new Customer("Ana", "Lisbon"));
Optional<Customer> found = repo.findById(c.getId());
long total = repo.count();
Page<Customer> page = repo.findAll(PageRequest.of(0, 20, Sort.by("name")));`,
      },
      {
        heading: "Derived Query Methods",
        content:
          "Spring parses the method name to build the query: findBy / countBy / existsBy / deleteBy, followed by property names joined with And / Or, plus keywords like GreaterThan, Between, Like, Containing, In, IsNull, True/False, OrderBy...Asc/Desc and Top/First. A property name that doesn't exist on the entity fails at startup — annoying, but it means a typo is caught when the app boots, not when a user first hits that query.",
        code: `public interface CustomerRepository extends JpaRepository<Customer, Long> {
    List<Customer> findByCity(String city);
    List<Customer> findByCityAndActiveTrue(String city);
    List<Customer> findByNameContainingIgnoreCase(String part);
    Optional<Customer> findFirstByOrderByIdDesc();
    long countByActiveFalse();
    boolean existsByName(String name);
}`,
      },
      {
        heading: "@Query: JPQL and Native SQL",
        content:
          "When a name would get too long, write the query with @Query. By default it's JPQL, which queries entity classes and their fields (not table and column names). Set nativeQuery = true for raw SQL. Bind parameters with :name and @Param — the value is sent separately from the query text, so user input can't change the query (no SQL injection). Update or delete queries also need @Modifying (without it Spring runs the query as a read and it fails) and a transaction (without one JPA refuses to run a write and throws).",
        code: `@Query("SELECT c FROM Customer c WHERE c.city = :city AND c.active = true")
List<Customer> activeIn(@Param("city") String city);

@Query(value = "SELECT * FROM customers WHERE city = :city", nativeQuery = true)
List<Customer> nativeByCity(@Param("city") String city);

@Modifying
@Transactional
@Query("UPDATE Customer c SET c.active = false WHERE c.city = :city")
int deactivateCity(@Param("city") String city);`,
      },
      {
        heading: "Common Traps",
        content:
          "The N+1 problem: loading 100 orders and then touching each order's lazy customer triggers 101 queries — each one a separate round trip to the database, so the page gets slower as the list grows — fix it with a JOIN FETCH query or @EntityGraph. Accessing a lazy relationship after the transaction (and its persistence context) has closed throws LazyInitializationException, because the session that would run the extra query is gone. (Spring Boot's spring.jpa.open-in-view=true default keeps it open until a web request ends, which hides this in controllers but not in scheduled jobs or async code.) findById returns Optional, so calling get() on an empty result throws NoSuchElementException. JPQL uses entity and field names, so writing table names in a non-native @Query fails.",
        code: `@Query("SELECT o FROM Order o JOIN FETCH o.customer")   // one query, no N+1
List<Order> findAllWithCustomer();`,
      },
    ],
  },
  {
    slug: "transaction-management",
    title: "Transaction Management",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A transaction makes a group of database changes all-or-nothing. Without it, a failure halfway through leaves your data half-updated. Use case 1: Transferring money — debit one account and credit another; if the credit fails, the debit must be rolled back. Use case 2: Placing an order that inserts the order, its lines and a stock update together. Use case 3: Writing an audit log entry that must be saved even when the main operation fails (a separate transaction with REQUIRES_NEW). The GQ tests @Transactional, propagation levels and which exceptions trigger a rollback.",
      },
      {
        heading: "@Transactional",
        content:
          "Annotating a method (or a whole class) with @Transactional makes Spring start a transaction before the method runs, commit it if the method returns normally and roll it back if it throws. Use it on public methods; since Spring 6, protected and package-private methods also work with Spring Boot's default class-based proxies, but private methods never do. readOnly = true hints that no writes happen: Hibernate then skips checking every loaded entity for changes at commit, and some setups route the query to a read-only database replica.",
        code: `@Service
public class TransferService {
    @Transactional
    public void transfer(Long fromId, Long toId, BigDecimal amount) {
        Account from = repo.findById(fromId).orElseThrow();
        Account to = repo.findById(toId).orElseThrow();
        from.debit(amount);
        to.credit(amount);       // if this throws, the debit is rolled back too
    }

    @Transactional(readOnly = true)
    public Account get(Long id) {
        return repo.findById(id).orElseThrow();
    }
}`,
      },
      {
        heading: "Rollback Rules",
        content:
          "By default Spring rolls back only on unchecked exceptions (RuntimeException and its subclasses) and Errors. A checked exception (like IOException or a custom Exception subclass) commits the transaction unless you add rollbackFor — Spring follows the older Java enterprise convention that a checked exception is an expected business outcome (like \"payment declined\"), not a failure. So an import that saves half its rows and then hits an IOException keeps those half-saved rows. Use noRollbackFor to keep changes for a specific runtime exception. Catching an exception inside the method and not rethrowing it means no rollback happens, because Spring only sees exceptions that leave the method.",
        code: `@Transactional                                   // checked exception → still COMMITS
public void importFile() throws IOException {
    // ...
}

@Transactional(rollbackFor = Exception.class)    // roll back on checked exceptions too
public void importFileSafely() throws IOException {
    // ...
}`,
      },
      {
        heading: "Propagation",
        content:
          "Propagation decides what happens when a transactional method calls another. REQUIRED (the default) joins the existing transaction or starts one if none exists. REQUIRES_NEW suspends the current transaction and runs in a brand-new one that commits or rolls back independently. Others: SUPPORTS (use one if present), MANDATORY (fail if none), NOT_SUPPORTED (run without one), NEVER (fail if one exists) and NESTED (a savepoint inside the current one).",
        code: `@Service
public class AuditService {
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void record(String event) {
        auditRepo.save(new AuditEntry(event));
    }
}

@Service
public class OrderService {
    @Transactional
    public void place(Order o) {
        audit.record("order attempted");   // committed in its own transaction
        orderRepo.save(o);
        throw new IllegalStateException(); // order rolls back, audit entry stays
    }
}`,
      },
      {
        heading: "Common Traps: Proxies and Self-Invocation",
        content:
          "@Transactional works through a proxy: other beans are handed a wrapper object that starts and ends the transaction, then passes the call on to your real bean. Calling a @Transactional method from another method in the same class (this.saveReport()) goes straight to the real object, bypassing the proxy, so no transaction starts — and nothing warns you; the saves just aren't rolled back on failure. The annotation is also ignored on private methods, because the proxy can't override them. The usual fix: move the transactional method into a separate bean and call it through that bean, so the call passes through its proxy.",
        code: `@Service
public class ReportService {
    public void runAll() {
        this.saveReport();      // self-invocation: @Transactional is IGNORED here
    }

    @Transactional
    public void saveReport() {
        // ...
    }
}`,
      },
    ],
  },
  {
    slug: "aspect-oriented-programming",
    title: "Aspect-Oriented Programming",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Some concerns — logging, timing, auditing, security checks — apply to many methods across the codebase. AOP lets you write them once and apply them declaratively, instead of copying the same lines into every method. Use case 1: Logging how long every service method takes, to find slow endpoints. Use case 2: Recording an audit entry whenever a method annotated with @Audited runs. Use case 3: Understanding how @Transactional and @Cacheable work — they are aspects themselves. The GQ tests the AOP vocabulary (aspect, advice, pointcut, join point) and the advice types.",
      },
      {
        heading: "The Vocabulary",
        content:
          "Aspect: the class holding the cross-cutting logic (@Aspect, and it must also be a bean). Join point: a point where advice can run — in Spring AOP, always a method execution. Pointcut: an expression that selects which join points to apply to. Advice: the code that runs at those join points. Weaving: linking aspects to the target — Spring does it at runtime with proxies (wrapper objects that run the advice and then call your real bean), which is why only calls that come in through the proxy are advised.",
      },
      {
        heading: "Advice Types",
        content:
          "@Before runs before the method. @AfterReturning runs after it returns normally (and can read the return value). @AfterThrowing runs if it throws. @After runs after either outcome, like finally. @Around wraps the call: it decides whether to proceed, can change arguments or the result, and must call joinPoint.proceed() or the real method never runs.",
        code: `@Aspect
@Component
public class TimingAspect {

    @Around("execution(* com.shop.service..*(..))")       // every method in service packages
    public Object time(ProceedingJoinPoint jp) throws Throwable {
        long start = System.nanoTime();
        try {
            return jp.proceed();                         // call the real method
        } finally {
            long ms = (System.nanoTime() - start) / 1_000_000;
            log.info("{} took {} ms", jp.getSignature().getName(), ms);
        }
    }

    @AfterThrowing(pointcut = "execution(* com.shop.service..*(..))", throwing = "ex")
    public void logError(Exception ex) {
        log.error("Service failed", ex);   // the exception still reaches the caller
    }
}`,
      },
      {
        heading: "Pointcut Expressions",
        content:
          "execution(* com.shop.service.*.*(..)) matches any method of any class directly in that package. The .. in a package means \"and sub-packages\"; (..) in the parameters means any arguments. @annotation(Audited) matches methods carrying a specific annotation — a clean way to opt methods in. The annotation needs @Retention(RetentionPolicy.RUNTIME); without it the annotation isn't visible while the program runs, so the pointcut never sees it and the advice silently never runs. within(com.shop..*) matches every method in classes inside a package.",
        code: `@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Audited {
}

@Before("@annotation(com.shop.audit.Audited)")
public void audit(JoinPoint jp) {
    auditLog.record(jp.getSignature().toShortString());
}

@Service
public class AccountService {
    @Audited
    public void close(Long id) {
        // audit advice runs before this body
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Spring AOP is proxy-based, so — just like @Transactional — calls from one method to another in the same class skip the aspect, and it only applies to Spring beans (not objects you create with new). Forgetting jp.proceed() in @Around silently stops the real method from running: no error, the caller just gets whatever the advice returns (often null). An @Aspect class that isn't also a @Component is never picked up, because @Aspect only describes the class — it doesn't register it as a bean, so Spring never knows it exists.",
      },
    ],
  },
  {
    slug: "spring-security",
    title: "Spring Security",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every real API has to answer two questions on each request: who is calling (authentication) and are they allowed to do this (authorization). Spring Security handles both through a chain of filters. Use case 1: Requiring a valid JWT on every /api/** request and rejecting the rest with 401. Use case 2: Allowing only ADMIN users to call DELETE endpoints, returning 403 for everyone else. Use case 3: Storing passwords as BCrypt hashes so a database leak doesn't expose them. The GQ tests the authentication/authorization difference, 401 vs 403, and how endpoints are secured.",
      },
      {
        heading: "Authentication vs Authorization",
        content:
          "Authentication checks identity (\"you are Ana\") — failing it gives 401 Unauthorized. Authorization checks permissions (\"Ana may delete orders\") — failing it gives 403 Forbidden. Spring Security processes each request through a filter chain before it reaches your controller and stores the authenticated user in the SecurityContext.",
      },
      {
        heading: "Configuring the Filter Chain",
        content:
          "In modern Spring Security you declare a SecurityFilterChain bean and describe the rules with authorizeHttpRequests, using lambdas for each part. (Spring Security 6 removed the old WebSecurityConfigurerAdapter base class and antMatchers, and deprecated authorizeRequests, so many older tutorials no longer compile.) Rules are checked in order and the first match wins, so put specific paths before general ones — a general rule placed first swallows the specific one below it. Stateless REST APIs usually disable CSRF and sessions and use a token (such as a JWT via oauth2ResourceServer) instead: CSRF attacks ride on cookies the browser sends automatically, and a token in the Authorization header is never sent automatically.",
        code: `@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())                         // stateless API
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/public/**").permitAll()
                .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
                .anyRequest().authenticated())                    // everything else needs login
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()));
        return http.build();
    }
}`,
      },
      {
        heading: "Users, Passwords and Roles",
        content:
          "Spring loads users through a UserDetailsService and checks passwords with a PasswordEncoder. Always store passwords hashed with BCryptPasswordEncoder — never in plain text: a hash can't be turned back into the password, and BCrypt is deliberately slow, so if the database leaks, attackers can only guess passwords one slow attempt at a time. Roles are authorities prefixed with ROLE_: hasRole(\"ADMIN\") checks for the authority ROLE_ADMIN, while hasAuthority(\"ROLE_ADMIN\") needs the full name.",
        code: `@Bean
PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
}

String hash = encoder.encode("s3cret");          // store this, e.g. "$2a$10$..." (60 chars)
boolean ok = encoder.matches("s3cret", hash);    // true
boolean bad = encoder.matches("S3cret", hash);   // false`,
      },
      {
        heading: "Method-Level Security",
        content:
          "With @EnableMethodSecurity (which replaced the older @EnableGlobalMethodSecurity) you can protect individual service methods using @PreAuthorize with a SpEL expression, which can also compare against method arguments — for example letting users read only their own data. Without @EnableMethodSecurity the annotations are silently ignored. It works through a proxy, like @Transactional, so a call from inside the same class skips the check.",
        code: `@Configuration
@EnableMethodSecurity
public class MethodSecurityConfig {
}

@Service
public class AccountService {

    @PreAuthorize("hasRole('ADMIN')")
    public void closeAccount(Long id) {
        // ...
    }

    @PreAuthorize("#username == authentication.name")    // only your own account
    public Account getAccount(String username) {
        // ...
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Rule order matters: rules are checked from top to bottom and the first match wins, so anyRequest().authenticated() must be the last rule — Spring refuses to start if you add another rule after it. Writing hasRole(\"ROLE_ADMIN\") instead of hasRole(\"ADMIN\") — hasRole adds the ROLE_ prefix itself, so in authorizeHttpRequests Spring rejects the already-prefixed name at startup (use hasRole(\"ADMIN\") or hasAuthority(\"ROLE_ADMIN\")). Disabling CSRF is fine for stateless token-based APIs but dangerous for browser apps that use session cookies: another site could then make the user's browser submit requests as them. Returning 403 when the user isn't logged in at all (should be 401) confuses clients: a 401 tells the app to send the user to log in, while a 403 tells it to show \"access denied\", so the user is never asked to sign in.",
      },
    ],
  },
];
