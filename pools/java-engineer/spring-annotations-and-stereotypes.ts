import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Beans and the Application Context";
const B = "The Stereotype Annotations";
const C = "@Bean and @Configuration";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "spring-annotations-and-stereotypes",
  idPrefix: "je.stereo",
  questions: [
    q(A, "What is a Spring bean?", ["Any Java class", "An object created and managed by the Spring container", "A JSON payload", "A database row"], 1, "Beans are objects whose creation, wiring and lifecycle Spring manages."),
    q(A, "Which interface represents the Spring container that holds beans?", ["BeanList", "ApplicationContext", "SpringRunner", "ServletContext"], 1, "The ApplicationContext creates and wires beans."),
    q(A, "How does Spring discover classes annotated with @Component?", ["Reflection on every class in the JVM", "Component scanning of configured packages", "XML only", "Manual registration only"], 1, "Component scanning finds stereotype-annotated classes."),
    q(A, "With @SpringBootApplication on com.shop.ShopApplication, which packages are scanned by default?", ["Only com.shop", "com.shop and all its sub-packages", "Every package", "None"], 1, "Scanning starts at the annotated class's package and goes down."),
    q(A, "The app class is in com.shop. A @Service sits in com.other. What happens?", ["It's found", "It isn't scanned, so no bean is created", "Startup crashes immediately", "It's found but not injected"], 1, "It's outside the default scan path."),
    q(A, "@SpringBootApplication combines which annotations?", ["@Component, @Service, @Repository", "@Configuration, @EnableAutoConfiguration, @ComponentScan", "@Bean, @Autowired, @Value", "@Controller, @ResponseBody"], 1, "It's a convenience shortcut for those three."),
    q(A, "What is the default bean name for @Service public class OrderService?", ["OrderService", "orderService", "order-service", "service"], 1, "The class name with a lower-case first letter."),
    q(A, "What bean name does @Service(\"orders\") give the class?", ["orderService", "orders", "OrderService", "service"], 1, "The value sets an explicit bean name."),
    q(A, "How can you fetch a bean manually from the context?", ["new OrderService()", "context.getBean(OrderService.class)", "Spring.get(OrderService)", "@Lookup only"], 1, "getBean retrieves a managed instance (constructor injection is usually better)."),
    q(A, "What does Inversion of Control mean in Spring?", ["Methods run backwards", "The framework creates and wires objects instead of your code doing it", "Controllers invert requests", "Beans control the JVM"], 1, "Control over object creation moves to the container."),
    q(A, "What does @ComponentScan(basePackages = \"com.shop.extra\") do?", ["Excludes that package", "Scans that package for components", "Creates a package", "Disables scanning"], 1, "It tells Spring which package(s) to scan."),

    q(B, "Which annotation is the generic 'this class is a Spring bean' marker?", ["@Service", "@Component", "@Bean", "@Repository"], 1, "@Component is the base stereotype."),
    q(B, "@Service, @Repository and @Controller are...", ["Unrelated to @Component", "Specialisations of @Component", "Only for XML config", "Deprecated"], 1, "They register beans like @Component and add meaning or behaviour."),
    q(B, "Which layer is @Service intended for?", ["Data access", "Business logic", "Web requests", "Configuration"], 1, "Services hold business rules."),
    q(B, "What extra behaviour does @Repository add?", ["Caching", "Translating persistence exceptions into Spring's DataAccessException hierarchy", "Transactions", "Validation"], 1, "Database-specific exceptions become consistent Spring exceptions."),
    q(B, "What do the handler methods of a @Controller usually return?", ["JSON", "View names to render", "Database rows", "Nothing"], 1, "Classic MVC controllers return views."),
    q(B, "@RestController is equivalent to...", ["@Controller + @Service", "@Controller + @ResponseBody", "@Component + @Bean", "@Controller + @RequestMapping"], 1, "Every method's return value goes into the response body."),
    q(B, "What happens to the object returned from a @RestController method?", ["It's ignored", "It's serialized into the response body (usually JSON)", "It's rendered as a view", "It's stored in the session"], 1, "Jackson converts it to JSON by default."),
    q(B, "Which annotation fits a class that exposes REST endpoints?", ["@Service", "@Repository", "@RestController", "@Configuration"], 2, "REST APIs use @RestController."),
    q(B, "Which annotation fits a data access class?", ["@Service", "@Repository", "@Controller", "@Bean"], 1, "Repositories handle persistence."),
    q(B, "Which annotation fits a general utility like PriceFormatter?", ["@Repository", "@Controller", "@Component", "@Configuration"], 2, "@Component suits beans that aren't services, repositories or controllers."),
    q(B, "Functionally, how does @Service differ from @Component when registering a bean?", ["Services are singletons, components aren't", "No difference for registration — @Service documents the role", "Services get transactions automatically", "Components can't be injected"], 1, "The difference is semantic (plus tooling and pointcuts)."),
    q(B, "Is Spring's DataAccessException checked or unchecked?", ["Checked", "Unchecked (a RuntimeException)", "An Error", "Neither"], 1, "You aren't forced to catch it."),
    q(B, "What happens when a method in a @Controller class is annotated @ResponseBody?", ["It renders a view", "It returns data in the response body instead of a view", "It becomes async", "Compile error"], 1, "@ResponseBody switches that method to returning data."),
    q(B, "Is a @Configuration class also picked up by component scanning?", ["No", "Yes — @Configuration is itself meta-annotated with @Component", "Only if public", "Only in tests"], 1, "Configuration classes are components too."),
    q(B, "Should you put @Service on an interface to register its implementation?", ["Yes", "No — annotate the implementing class", "Either works", "Only for generics"], 1, "Spring instantiates classes, not interfaces."),
    q(B, "Does a Spring Data interface extending JpaRepository need @Repository?", ["Yes, always", "No — Spring Data detects and implements it", "Only with @Service too", "Only for MySQL"], 1, "Spring Data generates the implementation automatically."),
    q(B, "What is @ControllerAdvice for?", ["Logging requests", "Concerns shared across controllers, such as global exception handling", "Validating beans", "Scheduling"], 1, "It applies @ExceptionHandler and similar methods to every controller."),
    q(B, "A custom annotation @UseCase is meta-annotated with @Component. What happens to classes using @UseCase?", ["Nothing", "They're scanned and registered as beans", "They fail to compile", "They become prototypes"], 1, "Stereotypes are inherited through meta-annotations."),
    q(B, "Which stereotype fits a class that sends order-confirmation emails as part of business logic?", ["@Repository", "@Service", "@Controller", "@Configuration"], 1, "It's business behaviour, so @Service."),
    q(B, "A @Repository bean throws a vendor SQLException wrapped by JPA. What does Spring do?", ["Rethrows it unchanged", "Translates it into a DataAccessException subclass", "Swallows it", "Retries automatically"], 1, "That's the exception translation @Repository enables."),

    q(C, "When should you use a @Bean method instead of @Component?", ["Never", "For third-party classes you can't annotate", "For controllers", "For entities"], 1, "You can't add @Component to library classes like RestTemplate."),
    q(C, "Where do @Bean methods normally live?", ["In entities", "In @Configuration classes", "In interfaces", "In main()"], 1, "@Configuration classes are the home for bean factory methods."),
    q(C, "What is the bean's name here?", ["RestTemplate", "restTemplate", "appConfig", "template"], 1, "A @Bean's name defaults to the method name.", `@Configuration
public class AppConfig {
    @Bean
    public RestTemplate restTemplate() { return new RestTemplate(); }
}`),
    q(C, "What name does @Bean(name = \"client\") give the bean?", ["The method name", "client", "The return type", "default"], 1, "name/value overrides the method name."),
    q(C, "Inside a @Configuration class, paymentClient() calls httpClient(). How many HttpClient beans exist?", ["Two", "One — the proxied call returns the existing singleton", "Zero", "One per request"], 1, "@Configuration classes are proxied so inter-bean calls return the managed singleton."),
    q(C, "What does @Configuration(proxyBeanMethods = false) change?", ["Nothing", "Calling one @Bean method from another creates a new instance instead of returning the singleton", "Disables all beans", "Makes beans prototypes"], 1, "It skips the CGLIB proxy for faster startup."),
    q(C, "How are parameters of a @Bean method supplied?", ["Always null", "Injected by Spring as dependencies", "From the command line", "From environment variables"], 1, "Spring resolves them like constructor arguments."),
    q(C, "What does @Import(SecurityConfig.class) do on a configuration class?", ["Copies its code", "Includes another configuration class's beans", "Imports a package", "Imports properties"], 1, "It composes configuration classes."),
    q(C, "What do @Bean(initMethod = \"start\", destroyMethod = \"stop\") attributes do?", ["Rename the bean", "Run lifecycle methods after creation and on shutdown", "Schedule methods", "Nothing"], 1, "Useful for third-party classes you can't annotate with @PostConstruct."),
    q(C, "@Bean methods inside a plain @Component (not @Configuration) class — what's different?", ["They don't register beans", "Beans register, but calls between @Bean methods aren't proxied", "Compile error", "They become prototypes"], 1, "This 'lite mode' creates a new object on each direct call."),

    q(D, "Startup fails with 'No qualifying bean of type OrderService'. Most likely cause?", ["Too many beans", "The class isn't registered — missing stereotype or outside scanned packages", "A syntax error", "Wrong Java version"], 1, "Spring can't find any bean of that type."),
    q(D, "An API class uses @Controller and returns an Order object. What does Spring do?", ["Returns JSON", "Treats the return value as a view name and tries to render a template", "Compile error", "Returns XML"], 1, "Use @RestController (or @ResponseBody) for APIs."),
    q(D, "What happens to the dependencies of an OrderService you create with new OrderService()?", ["Injected normally", "Not injected — Spring doesn't manage that object", "Injected lazily", "Copied from the bean"], 1, "Only container-created beans get injected."),
    q(D, "Two beans implement the same interface and you inject the interface type with no qualifier. What happens?", ["The first is used", "NoUniqueBeanDefinitionException at startup", "Both are injected", "null is injected"], 1, "Spring can't choose without @Primary or @Qualifier."),
    q(D, "What happens to an @Autowired field in an object created with new instead of by Spring?", ["It's injected", "It stays null", "Compile error", "It throws at construction"], 1, "Annotations only work on Spring-managed beans."),
    q(D, "By default in Spring Boot, what happens when two beans have the same name?", ["The second silently replaces the first", "Startup fails — bean definition overriding is disabled", "Both are kept", "The first is renamed"], 1, "Enable spring.main.allow-bean-definition-overriding only if you really mean it."),
    q(D, "What happens when @Component is placed on an abstract class?", ["A bean is created", "No bean is created — it can't be instantiated", "Compile error", "A proxy is created"], 1, "Spring skips abstract classes during scanning."),
    q(D, "Why might you choose @Repository over @Component for a JDBC DAO?", ["It's required to compile", "It documents the role and enables exception translation", "It's faster", "It makes the class transactional"], 1, "The stereotype adds meaning and behaviour."),
    q(A, "What does @EnableAutoConfiguration (part of @SpringBootApplication) do?", ["Scans for @Component", "Configures beans automatically based on the libraries on the classpath", "Enables caching", "Starts a database"], 1, "e.g. adding spring-boot-starter-web auto-configures an embedded web server."),
  ],
};
