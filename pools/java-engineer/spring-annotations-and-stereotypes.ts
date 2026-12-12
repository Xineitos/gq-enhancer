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
    q(A, "What is a Spring bean?", ["Any Java class in the project", "An object the container creates and manages", "A JSON payload sent to a controller", "A database row loaded by JPA"], 1, "Beans are objects whose creation, wiring and lifecycle Spring manages."),
    q(A, "Which interface represents the Spring container that holds beans?", ["BeanList", "ApplicationContext", "SpringRunner", "ServletContext"], 1, "The ApplicationContext creates and wires beans."),
    q(A, "How does Spring discover classes annotated with @Component?", ["Reflection on every class in the JVM", "Component scanning of configured packages", "XML only", "Manual registration only"], 1, "Component scanning finds stereotype-annotated classes."),
    q(A, "With @SpringBootApplication on com.shop.ShopApplication, which packages are scanned by default?", ["Only com.shop, without sub-packages", "com.shop and all its sub-packages", "Every package on the classpath", "None until @ComponentScan is added"], 1, "Scanning starts at the annotated class's package and goes down."),
    q(A, "The app class is in com.shop. A @Service sits in com.other. What happens?", ["It's found by the default scan", "It isn't scanned, so no bean is made", "Startup crashes immediately", "It's found but never injected"], 1, "It's outside the default scan path."),
    q(A, "@SpringBootApplication combines which annotations?", ["@Component, @Service and @Repository", "@Configuration, auto-configuration and scanning", "@Bean, @Autowired and @Value together", "@Controller and @ResponseBody together"], 1, "It's a convenience shortcut for those three."),
    q(A, "What is the default bean name for @Service public class OrderService?", ["OrderService", "orderService", "order-service", "service"], 1, "The class name with a lower-case first letter."),
    q(A, "What bean name does @Service(\"orders\") give the class?", ["orderService", "orders", "OrderService", "service"], 1, "The value sets an explicit bean name."),
    q(A, "How can you fetch a bean manually from the context?", ["new OrderService() in the code", "context.getBean(OrderService.class)", "Spring.get(OrderService.class)", "@Lookup on a field, only"], 1, "getBean retrieves a managed instance (constructor injection is usually better)."),
    q(A, "What does Inversion of Control mean in Spring?", ["Methods run in reverse order", "The framework creates and wires objects for you", "Controllers invert each incoming request", "Beans take control of the JVM"], 1, "Control over object creation moves to the container."),
    q(A, "What does @ComponentScan(basePackages = \"com.shop.extra\") do?", ["Excludes that package from scanning", "Scans that package for components", "Creates that package at startup", "Disables scanning elsewhere"], 1, "It tells Spring which package(s) to scan."),

    q(B, "Which annotation is the generic 'this class is a Spring bean' marker?", ["@Service", "@Component", "@Bean", "@Repository"], 1, "@Component is the base stereotype."),
    q(B, "@Service, @Repository and @Controller are...", ["Unrelated to @Component", "Specialisations of @Component", "Only for XML config", "Deprecated"], 1, "They register beans like @Component and add meaning or behaviour."),
    q(B, "Which layer is @Service intended for?", ["Data access", "Business logic", "Web requests", "Configuration"], 1, "Services hold business rules."),
    q(B, "What extra behaviour does @Repository add?", ["Caching for every method on the repository", "Turning persistence errors into DataAccessException", "Transactions opened for every repository method", "Validation of each entity's fields before saving"], 1, "Database-specific exceptions become consistent Spring exceptions."),
    q(B, "What do the handler methods of a @Controller usually return?", ["JSON", "View names to render", "Database rows", "Nothing"], 1, "Classic MVC controllers return views."),
    q(B, "@RestController is equivalent to...", ["@Controller + @Service", "@Controller + @ResponseBody", "@Component + @Bean", "@Controller + @RequestMapping"], 1, "Every method's return value goes into the response body."),
    q(B, "What happens to the object returned from a @RestController method?", ["It's ignored by Spring MVC", "It's serialized into the response body", "It's rendered as a Thymeleaf view", "It's stored in the HTTP session"], 1, "Jackson converts it to JSON by default."),
    q(B, "Which annotation fits a class that exposes REST endpoints?", ["@Service", "@Repository", "@RestController", "@Configuration"], 2, "REST APIs use @RestController."),
    q(B, "Which annotation fits a data access class?", ["@Service", "@Repository", "@Controller", "@Bean"], 1, "Repositories handle persistence."),
    q(B, "Which annotation fits a general utility like PriceFormatter?", ["@Repository", "@Controller", "@Component", "@Configuration"], 2, "@Component suits beans that aren't services, repositories or controllers."),
    q(B, "Functionally, how does @Service differ from @Component when registering a bean?", ["Services are singletons; components aren't", "No difference for registration — it documents the role", "Services get transactions automatically", "Components can't be injected into services"], 1, "The difference is semantic (plus tooling and pointcuts)."),
    q(B, "Is Spring's DataAccessException checked or unchecked?", ["Checked, so it must be caught", "Unchecked (a RuntimeException)", "An Error, like OutOfMemoryError", "Neither checked nor unchecked"], 1, "You aren't forced to catch it."),
    q(B, "What happens when a method in a @Controller class is annotated @ResponseBody?", ["It renders a view, as usual", "It returns data in the body, not a view", "It becomes an asynchronous method", "It causes a compile error"], 1, "@ResponseBody switches that method to returning data."),
    q(B, "Is a @Configuration class also picked up by component scanning?", ["No — only @Component itself is scanned", "Yes — it's meta-annotated with @Component", "Only when the class is declared public", "Only when running inside test contexts"], 1, "Configuration classes are components too."),
    q(B, "Should you put @Service on an interface to register its implementation?", ["Yes — the interface registers it", "No — annotate the implementing class", "Either one works the same way", "Only for generic interfaces"], 1, "Spring instantiates classes, not interfaces."),
    q(B, "Does a Spring Data interface extending JpaRepository need @Repository?", ["Yes, always, or it won't load", "No — Spring Data detects it", "Only together with @Service", "Only for MySQL databases"], 1, "Spring Data generates the implementation automatically."),
    q(B, "What is @ControllerAdvice for?", ["Logging every request that comes in", "Shared controller concerns like error handling", "Validating beans before they're used", "Scheduling recurring background tasks"], 1, "It applies @ExceptionHandler and similar methods to every controller."),
    q(B, "A custom annotation @UseCase is meta-annotated with @Component. What happens to classes using @UseCase?", ["Nothing — custom annotations are ignored", "They're scanned and registered as beans", "They fail to compile without @Component", "They become prototype-scoped beans"], 1, "Stereotypes are inherited through meta-annotations."),
    q(B, "Which stereotype fits a class that sends order-confirmation emails as part of business logic?", ["@Repository", "@Service", "@Controller", "@Configuration"], 1, "It's business behaviour, so @Service."),
    q(B, "A @Repository bean throws a vendor SQLException wrapped by JPA. What does Spring do?", ["Rethrows it unchanged to the caller", "Translates it into a DataAccessException", "Swallows it and returns null instead", "Retries the operation automatically"], 1, "That's the exception translation @Repository enables."),

    q(C, "When should you use a @Bean method instead of @Component?", ["Never — @Component always works", "For third-party classes you can't annotate", "For controllers that return views", "For JPA entity classes"], 1, "You can't add @Component to library classes like RestTemplate."),
    q(C, "Where do @Bean methods normally live?", ["In JPA entity classes", "In @Configuration classes", "In interfaces", "In the main() method"], 1, "@Configuration classes are the home for bean factory methods."),
    q(C, "What is the bean's name here?", ["RestTemplate", "restTemplate", "appConfig", "template"], 1, "A @Bean's name defaults to the method name.", `@Configuration
public class AppConfig {
    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}`),
    q(C, "What name does @Bean(name = \"client\") give the bean?", ["The method name", "client", "The return type", "default"], 1, "name/value overrides the method name."),
    q(C, "Inside a @Configuration class, paymentClient() calls httpClient(). How many HttpClient beans exist?", ["Two separate HttpClient beans", "One — the proxied call returns it", "Zero, since it's called directly", "One for each incoming request"], 1, "@Configuration classes are proxied so inter-bean calls return the managed singleton."),
    q(C, "What does @Configuration(proxyBeanMethods = false) change?", ["Nothing about how the beans work", "Inter-@Bean calls create new instances", "Disables every bean method in the class", "Makes all of its beans prototype-scoped"], 1, "It skips the CGLIB proxy for faster startup."),
    q(C, "How are parameters of a @Bean method supplied?", ["Always null", "Injected by Spring as dependencies", "From the command line", "From environment variables"], 1, "Spring resolves them like constructor arguments."),
    q(C, "What does @Import(SecurityConfig.class) do on a configuration class?", ["Copies its code into this class", "Includes another config class's beans", "Imports a package for scanning", "Imports a properties file"], 1, "It composes configuration classes."),
    q(C, "What do @Bean(initMethod = \"start\", destroyMethod = \"stop\") attributes do?", ["Rename the bean to start/stop", "Run lifecycle methods after creation and on shutdown", "Schedule the methods to run periodically", "Nothing — the attributes are ignored"], 1, "Useful for third-party classes you can't annotate with @PostConstruct."),
    q(C, "@Bean methods inside a plain @Component (not @Configuration) class — what's different?", ["They don't register any beans at all", "They register, but calls aren't proxied", "It's a compile error to declare them", "They become prototype-scoped beans"], 1, "This 'lite mode' creates a new object on each direct call."),

    q(D, "Startup fails with 'No qualifying bean of type OrderService'. Most likely cause?", ["There are too many beans of that type", "It isn't registered or isn't scanned", "A syntax error in the OrderService class", "The wrong Java version is being used"], 1, "Spring can't find any bean of that type."),
    q(D, "An API class uses @Controller and returns an Order object. What does Spring do?", ["Returns the order serialized as JSON", "Treats it as a view name to render", "A compile error for the return type", "Returns the order serialized as XML"], 1, "Use @RestController (or @ResponseBody) for APIs."),
    q(D, "What happens to the dependencies of an OrderService you create with new OrderService()?", ["They're injected normally by Spring", "Nothing's injected — it isn't a bean", "They're injected lazily on first use", "They're copied from the Spring bean"], 1, "Only container-created beans get injected."),
    q(D, "Two beans implement the same interface and you inject the interface type with no qualifier. What happens?", ["The first bean found is used", "NoUniqueBeanDefinitionException", "Both beans are injected as a list", "null is injected into the field"], 1, "Spring can't choose without @Primary or @Qualifier."),
    q(D, "What happens to an @Autowired field in an object created with new instead of by Spring?", ["It's injected", "It stays null", "Compile error", "It throws at construction"], 1, "Annotations only work on Spring-managed beans."),
    q(D, "By default in Spring Boot, what happens when two beans have the same name?", ["The second silently replaces the first", "Startup fails — overriding is disabled", "Both beans are kept under one name", "The first bean is renamed"], 1, "Enable spring.main.allow-bean-definition-overriding only if you really mean it."),
    q(D, "What happens when @Component is placed on an abstract class?", ["A bean is created for it anyway", "No bean — it can't be instantiated", "A compile error is raised for it", "A proxy is created in its place"], 1, "Spring skips abstract classes during scanning."),
    q(D, "Why might you choose @Repository over @Component for a JDBC DAO?", ["It's required for the code to compile", "It documents the role and enables exception translation", "It makes repository methods run faster", "It makes the class transactional automatically"], 1, "The stereotype adds meaning and behaviour."),
    q(A, "What does @EnableAutoConfiguration (part of @SpringBootApplication) do?", ["Scans the classpath for @Component classes", "Configures beans based on libraries on the classpath", "Enables caching for every bean method", "Starts an embedded database for the app"], 1, "e.g. adding spring-boot-starter-web auto-configures an embedded web server."),
  ],
};
