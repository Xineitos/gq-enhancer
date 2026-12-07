import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Java-Based Configuration";
const B = "Properties, @Value and @ConfigurationProperties";
const C = "Profiles";
const D = "Property Precedence and Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "configuration-and-profiles",
  idPrefix: "je.config",
  questions: [
    q(A, "What does a @Configuration class with @Bean methods do?", ["Defines REST endpoints", "Builds and registers beans in Java code", "Loads properties files", "Creates database tables"], 1, "Each @Bean method returns an object Spring manages."),
    q(A, "Inside a @Configuration class, one @Bean method calls another. What does the call return?", ["A new instance", "The existing singleton bean", "null", "A proxy of a proxy"], 1, "@Configuration classes are proxied so inter-bean calls return the managed bean."),
    q(A, "How does Spring proxy @Configuration classes?", ["JDK dynamic proxies", "CGLIB subclass proxies", "Reflection only", "They aren't proxied"], 1, "A CGLIB subclass intercepts @Bean method calls."),
    q(A, "Can a @Bean method declare parameters?", ["No", "Yes — Spring injects them", "Only primitives", "Only Strings"], 1, "Parameters are resolved as dependencies."),
    q(A, "What does @Import(OtherConfig.class) do?", ["Copies files", "Brings another configuration class's beans into this one", "Imports a jar", "Imports properties"], 1, "Configuration classes can be composed."),
    q(A, "What does @ConditionalOnProperty(name = \"feature.enabled\", havingValue = \"true\") do on a @Bean?", ["Always registers it", "Registers the bean only when that property is true", "Sets the property", "Disables properties"], 1, "Conditions control whether beans exist."),
    q(A, "What does @ConditionalOnMissingBean do in Spring Boot?", ["Registers only if no bean of that type already exists", "Removes missing beans", "Logs missing beans", "Fails startup"], 0, "It lets your own beans override auto-configured defaults."),
    q(A, "What's an advantage of Java configuration over XML?", ["It's slower", "Type safety and refactoring support", "No compilation needed", "It can't use beans"], 1, "The compiler checks your configuration."),

    q(B, "Where does application.properties normally live?", ["src/main/java", "src/main/resources", "The project root", "/etc"], 1, "It's loaded from the classpath."),
    q(B, "What is the YAML alternative to application.properties?", ["application.xml", "application.yml", "config.json", "spring.yaml"], 1, "Spring Boot reads application.yml too."),
    q(B, "What does @Value(\"${payment.url}\") inject?", ["A bean named payment", "The value of the payment.url property", "A URL object always", "An environment variable only"], 1, "${...} is a property placeholder."),
    q(B, "payment.retries isn't defined. What does @Value(\"${payment.retries:3}\") inject?", ["null", "3", "0", "Startup fails"], 1, "The value after the colon is the default."),
    q(B, "@Value(\"${payment.url}\") refers to a property that doesn't exist and has no default. What happens?", ["null is injected", "Startup fails", "An empty string", "A warning only"], 1, "Unresolvable placeholders stop the context."),
    q(B, "What does @ConfigurationProperties(prefix = \"payment\") do?", ["Defines a profile", "Binds all payment.* properties onto a typed class", "Encrypts properties", "Creates beans"], 1, "It groups related settings into one object."),
    q(B, "The property is payment.timeout-seconds. Which Java field does it bind to?", ["timeout_seconds", "timeoutSeconds", "TIMEOUTSECONDS", "It can't bind"], 1, "Relaxed binding maps kebab-case to camelCase."),
    q(B, "How do you validate @ConfigurationProperties values at startup?", ["You can't", "Add @Validated and constraint annotations like @NotBlank", "Use @Value", "Use profiles"], 1, "Invalid configuration fails fast."),
    q(B, "How is a @ConfigurationProperties class registered?", ["Automatically always", "@EnableConfigurationProperties or @ConfigurationPropertiesScan (or @Component)", "In XML only", "With @Bean only"], 1, "It must be registered to be bound."),
    q(B, "Can a Java record be used for @ConfigurationProperties?", ["No", "Yes — bound through its constructor", "Only with setters", "Only in Java 8"], 1, "Records give immutable configuration objects."),
    q(B, "What does @Value(\"#{2 * 60}\") do?", ["Reads a property", "Evaluates a SpEL expression — injects 120", "Compile error", "Injects \"2 * 60\""], 1, "#{...} is SpEL; ${...} is a property placeholder."),
    q(B, "hosts=a.com,b.com is injected with @Value(\"${hosts}\") into a List<String>. What do you get?", ["One string", "[a.com, b.com]", "Startup fails", "null"], 1, "Comma-separated values convert to lists and arrays."),
    q(B, "How can code read a property programmatically?", ["System.getProperty only", "Inject Environment and call env.getProperty(\"key\")", "Read the file manually", "You can't"], 1, "Environment exposes resolved properties."),
    q(B, "timeout=10 is bound to an int field. What happens?", ["Error — properties are strings", "It's converted to 10 automatically", "It's 0", "It's \"10\""], 1, "Spring converts types during binding."),
    q(B, "timeout=30s is bound to a java.time.Duration field. What value results?", ["Error", "30 seconds", "30 milliseconds", "30 minutes"], 1, "Duration binding understands units like s, m, h."),
    q(B, "Where should production secrets like API keys come from?", ["application.properties in Git", "Environment variables or a secret manager", "Hard-coded constants", "Comments"], 1, "Never commit secrets."),

    q(C, "What is a Spring profile?", ["A user account", "A named set of beans and properties for an environment", "A log level", "A JVM flag"], 1, "Profiles switch configuration per environment."),
    q(C, "When is a @Profile(\"dev\") bean registered?", ["Always", "Only when the dev profile is active", "Never in tests", "Only in production"], 1, "Inactive profiles' beans aren't created."),
    q(C, "When is application-dev.properties loaded?", ["Always", "When dev is active, on top of application.properties", "Instead of application.properties always", "Only in tests"], 1, "Profile files layer over the base file."),
    q(C, "Which property activates the prod profile?", ["spring.env=prod", "spring.profiles.active=prod", "profile=prod", "spring.prod=true"], 1, "spring.profiles.active lists active profiles."),
    q(C, "How do you activate prod from the command line?", ["-prod", "--spring.profiles.active=prod", "--prod=true", "-Dprofile prod"], 1, "Command-line args set Spring properties."),
    q(C, "Which environment variable activates the prod profile?", ["PROFILE=prod", "SPRING_PROFILES_ACTIVE=prod", "SPRING_PROD=1", "ACTIVE=prod"], 1, "Relaxed binding maps it to spring.profiles.active."),
    q(C, "Which profile is active when none is set?", ["None at all", "default", "dev", "prod"], 1, "Beans with @Profile(\"default\") apply then."),
    q(C, "What does @Profile(\"!prod\") mean?", ["Only prod", "Active whenever prod is NOT active", "Never active", "Syntax error"], 1, "! negates a profile."),
    q(C, "Can more than one profile be active at once?", ["No", "Yes, e.g. spring.profiles.active=dev,metrics", "Only two", "Only in tests"], 1, "Profiles can be combined."),
    q(C, "server.port is 8080 in application.properties and 9090 in application-prod.properties. With prod active, which wins?", ["8080", "9090", "Both", "Startup fails"], 1, "Profile-specific files override the base file."),
    q(C, "What does spring.profiles.group.production=prod,metrics do?", ["Nothing", "Activating production also activates prod and metrics", "Creates users", "Disables profiles"], 1, "Profile groups bundle profiles together."),
    q(C, "How do you activate a profile in a Spring test?", ["@Profile on the test", "@ActiveProfiles(\"test\")", "@SpringProfile", "It's automatic"], 1, "@ActiveProfiles sets profiles for the test context."),
    q(C, "A bean only exists under @Profile(\"dev\") and is injected elsewhere, but prod is active. What happens?", ["null is injected", "Startup fails — NoSuchBeanDefinitionException", "The dev bean is used", "It's skipped silently"], 1, "The bean doesn't exist in that profile."),
    q(C, "In a multi-document application.yml, which key marks a document for one profile?", ["profile:", "spring.config.activate.on-profile", "spring.yaml.profile", "on:"], 1, "That key scopes the YAML document."),

    q(D, "Which of these sources has the highest precedence?", ["application.properties", "Environment variables", "Command-line arguments", "application-prod.properties"], 2, "Command-line args override almost everything."),
    q(D, "server.port=8080 is in application.properties and SERVER_PORT=9090 is set in the environment. Which port is used?", ["8080", "9090", "Both", "Startup fails"], 1, "Environment variables override properties files."),
    q(D, "Which environment variable overrides payment.url?", ["payment.url", "PAYMENT_URL", "PaymentUrl", "SPRING_PAYMENT"], 1, "Dots become underscores and letters are upper-cased."),
    q(D, "Order these from strongest to weakest: application.properties, command line, environment variables, application-prod.properties.", ["application.properties > env > command line > prod file", "command line > env vars > application-prod.properties > application.properties", "env > command line > prod file > application.properties", "They're equal"], 1, "Later, more specific sources override earlier ones."),
    q(D, "Why shouldn't secrets be committed to application.properties?", ["They'd be ignored", "Anyone with repo access can read them", "Spring can't read them", "They slow startup"], 1, "Inject secrets from the environment or a vault."),
    q(D, "A property key in a @ConfigurationProperties class has a typo. What usually happens?", ["Compile error", "The field silently keeps its default — unless validation is added", "Startup always fails", "Spring guesses"], 1, "Validation catches missing or wrong values."),
    q(D, "Does @Value work on a static field?", ["Yes", "No — static fields aren't injected", "Only for Strings", "Only with @Lazy"], 1, "Injection targets instances."),
    q(D, "@Value is placed in a class created with new. What happens?", ["Injected", "Ignored — the object isn't a Spring bean", "Compile error", "Throws"], 1, "Only managed beans are processed."),
    q(D, "You edit application.properties while the app is running. What happens?", ["Changes apply immediately", "Nothing until restart (unless you add refresh support)", "The app crashes", "Spring reloads it hourly"], 1, "Properties are read at startup."),
    q(D, "What is spring.config.import used for?", ["Importing classes", "Pulling in extra configuration sources (files, config trees, vaults)", "Importing beans", "Importing profiles only"], 1, "It adds configuration sources declaratively."),
    q(D, "How would you use H2 in development and PostgreSQL in production?", ["Two separate apps", "@Profile(\"dev\") and @Profile(\"prod\") DataSource @Bean methods (or profile property files)", "Comment code in and out", "Environment checks in main()"], 1, "Profiles switch the data source per environment."),
    q(D, "Why use @ConfigurationProperties instead of many @Value annotations?", ["It's required", "Settings are grouped, typed and validated in one place", "@Value is deprecated", "It's faster"], 1, "It keeps related configuration together."),
  ],
};
