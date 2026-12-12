import type { Lesson } from "../types";

// SDET — Java (own topics), Performance Testing with LoadRunner, BDD with Cucumber
export const sdetToolsLessons: Lesson[] = [
  {
    slug: "classes-and-constructors",
    title: "Classes and Constructors",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every Page Object, test data builder and API client in a Java test framework is a class, and how it's constructed decides whether it's easy to use. Use case 1: A LoginPage class takes a WebDriver in its constructor so every test gets a ready-to-use page. Use case 2: A User test-data class with overloaded constructors lets tests create a default user in one line or customise it. Use case 3: A forgotten constructor call or a missing no-arg constructor breaks a framework that creates objects by reflection. The GQ checks default constructors, overloading, this() chaining and initialisation order.",
      },
      {
        heading: "Classes, Fields and Objects",
        content:
          "A class is a blueprint defining fields (state) and methods (behaviour). new creates an object (instance) on the heap and returns a reference to it. Instance fields get default values if not set: 0 for numbers, false for boolean, null for references. Static fields belong to the class and are shared by all instances — change one through any object and every object sees the new value.",
        code: `public class LoginPage {
    private final WebDriver driver;      // instance field
    private static int created = 0;      // shared by all LoginPage objects

    public LoginPage(WebDriver driver) {
        this.driver = driver;            // 'this' disambiguates field vs parameter
        created++;
    }
}

LoginPage page = new LoginPage(driver);  // object created, constructor runs`,
      },
      {
        heading: "Constructors",
        content:
          "A constructor has the same name as the class and no return type (not even void). If you write no constructor, the compiler adds a public no-argument default constructor. As soon as you write any constructor, the default one is no longer generated — new User() then fails to compile unless you add it yourself. A method named like the class with a return type is just a method, not a constructor.",
      },
      {
        heading: "Overloading and this() Chaining",
        content:
          "Constructors can be overloaded (different parameter lists). One constructor can call another with this(...), which must be the first statement. This keeps defaults in one place: to change the default email you edit one line, not every constructor.",
        code: `public class User {
    private final String email;
    private final String role;

    public User() { this("test@example.com"); }          // default user
    public User(String email) { this(email, "STUDENT"); }
    public User(String email, String role) {             // the 'real' one
        this.email = email;
        this.role = role;
    }
}`,
      },
      {
        heading: "Inheritance and super()",
        content:
          "A subclass constructor always calls a superclass constructor first — explicitly with super(...) as the first statement, or implicitly with super() (no args). If the parent has no no-arg constructor, the child must call super(args) explicitly or it won't compile. Constructors are not inherited.",
        code: `abstract class BasePage {
    protected final WebDriver driver;
    BasePage(WebDriver driver) { this.driver = driver; }
}

class DashboardPage extends BasePage {
    DashboardPage(WebDriver driver) {
        super(driver);          // required: BasePage has no no-arg constructor
    }
}`,
      },
      {
        heading: "Initialisation Order",
        content:
          "When a class is first loaded, static fields and static blocks run once, top to bottom. For each new object: the superclass constructor runs first, then the subclass's instance field initialisers and instance blocks, then the rest of the subclass constructor body. final fields must be assigned exactly once — by the end of every constructor, or the class doesn't compile.",
      },
    ],
  },
  {
    slug: "streams-api",
    title: "Streams API",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Streams let you filter, transform and summarise collections in a readable pipeline. Use case 1: From a list of WebElements, collect the visible product names — one line instead of a loop with if statements. Use case 2: Count failed results by error type for a test report with groupingBy. Use case 3: Verify every price on a page is sorted ascending. The GQ checks laziness, intermediate vs terminal operations, and common collectors.",
      },
      {
        heading: "Creating a Pipeline",
        content:
          "A stream pipeline has a source (a collection, array, Stream.of, IntStream.range, Files.lines), zero or more intermediate operations, and one terminal operation. Streams don't store data and don't modify the source. A stream can be consumed only once — reusing it throws IllegalStateException.",
        code: `List<String> names = products.stream()          // source
    .filter(p -> p.price() > 20)                    // intermediate
    .map(Product::name)                             // intermediate
    .sorted()                                       // intermediate
    .toList();                                      // terminal (Java 16+)`,
      },
      {
        heading: "Intermediate Operations Are Lazy",
        content:
          "Intermediate operations (filter, map, flatMap, sorted, distinct, limit, skip, peek) return a new stream and do nothing until a terminal operation runs. Elements flow through the pipeline one at a time, so limit can short-circuit an infinite stream. A pipeline with no terminal operation never executes — a common bug when peek or map is used for side effects.",
        code: `Stream.of("a", "b", "c").peek(System.out::println);   // prints nothing — no terminal op
Stream.iterate(1, n -> n * 2).limit(5).forEach(System.out::println); // 1 2 4 8 16`,
      },
      {
        heading: "Terminal Operations",
        content:
          "forEach, collect, toList, count, reduce, min/max, findFirst/findAny (return Optional, which is empty when nothing matches instead of null), anyMatch/allMatch/noneMatch (short-circuit booleans), and sum/average on primitive streams. reduce combines elements with an identity and an accumulator. mapToInt/mapToDouble give IntStream/DoubleStream with sum(), average() and summaryStatistics().",
        code: `int total = orders.stream().mapToInt(Order::qty).sum();
boolean allSorted = IntStream.range(1, prices.size())
    .allMatch(i -> prices.get(i - 1) <= prices.get(i));
Optional<User> admin = users.stream().filter(User::isAdmin).findFirst();`,
      },
      {
        heading: "Collectors",
        content:
          "collect(Collectors.toList()/toSet()/toMap(k, v)), joining(\", \"), groupingBy(classifier) for Map<K, List<V>>, groupingBy(classifier, counting()) for counts, and partitioningBy(predicate) for Map<Boolean, List<V>>. toMap throws IllegalStateException on duplicate keys unless you pass a merge function.",
        code: `Map<String, Long> failuresByType = results.stream()
    .filter(r -> !r.passed())
    .collect(Collectors.groupingBy(Result::errorType, Collectors.counting()));

String csv = names.stream().collect(Collectors.joining(","));`,
      },
      {
        heading: "Pitfalls",
        content:
          "Don't modify the source collection inside a pipeline — adding to a list while streaming it typically throws ConcurrentModificationException. Avoid side effects in map/filter: they may run fewer times than you expect (laziness, short-circuiting) or in any order in parallel; use forEach or collect for results. flatMap flattens nested collections (List<List<T>> → Stream<T>). Parallel streams (parallelStream()) can speed CPU-heavy work on large data but add thread overhead and give wrong results or exceptions when threads change shared mutable state (e.g. an ArrayList outside the stream). They're rarely useful in test code, where time is spent waiting for browsers and networks, not CPU.",
      },
    ],
  },
  {
    slug: "vugen-scripting",
    title: "VuGen Scripting",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "LoadRunner's Virtual User Generator (VuGen) is where performance test scripts are created — every load test starts with a script that simulates one user's journey. Use case 1: Recording a login → search → checkout flow over HTTP so 500 virtual users can replay it. Use case 2: A script replays fine for one user but fails for many — understanding script structure tells you where to look. Use case 3: Choosing the wrong protocol makes recording capture nothing useful. The GQ checks protocols, script sections, recording and replay.",
      },
      {
        heading: "LoadRunner Components",
        content:
          "VuGen creates and debugs scripts. The Controller designs and runs scenarios (how many Vusers, ramp-up, duration) and monitors servers. Load Generators are machines that actually run the Vusers. Analysis produces graphs and reports after the run. OpenText (formerly Micro Focus/HP) LoadRunner Professional, Enterprise and Cloud share these concepts.",
      },
      {
        heading: "Protocols",
        content:
          "A Vuser script works at the protocol level — it sends the network traffic a real client would, not mouse clicks. Pick the protocol that matches client–server communication: Web - HTTP/HTML for most web apps and REST APIs, TruClient for browser-level scripting of JavaScript-heavy apps, Web Services for SOAP, plus protocols for Citrix, SAP, databases and more. Multi-protocol scripts are possible.",
      },
      {
        heading: "Script Structure",
        content:
          "A VuGen script (C-based for Web HTTP) has three main sections: vuser_init runs once per Vuser at the start (e.g. login), Action runs repeatedly for each iteration (the business process), and vuser_end runs once at the end (e.g. logout). You can add more Action blocks and control their order and iterations in Run-time Settings.",
        code: `vuser_init()  { /* login once */            return 0; }

Action() {
    web_url("Home", "URL=https://shop.example.com/", LAST);
    web_submit_data("Search", "Action=https://shop.example.com/search",
        "Method=POST", ITEMDATA, "Name=q", "Value=laptop", ENDITEM, LAST);
    return 0;
}

vuser_end()   { /* logout once */           return 0; }`,
      },
      {
        heading: "Recording and Replay",
        content:
          "Recording captures the traffic between client and server while you perform the flow, generating functions like web_url, web_submit_data and web_custom_request. Recording modes include HTML-based (one step per page) and URL-based (one step per resource). After recording, replay in VuGen to verify the script works for a single user, using the replay log and Snapshot view to compare recorded vs replayed responses. A script that replays successfully once is still not ready for load — it still sends the recorded session values and the same user data every time, so it usually needs correlation and parameterisation.",
      },
      {
        heading: "Run-time Settings",
        content:
          "Run-time settings control how the script behaves: number of iterations and pacing (delay between iterations), think time handling (replay as recorded, ignore, multiply, random %), logging level (disable extended logging under load: writing detailed logs for hundreds of Vusers eats load-generator CPU and disk and slows the measured times), browser emulation and caching, and network speed simulation. Settings in VuGen apply to debugging; the Controller can override them per group.",
      },
    ],
  },
  {
    slug: "script-enhancement",
    title: "Script Enhancement",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "A raw recorded script replays the exact same session with the same data — under load that's unrealistic and often simply broken. Use case 1: Every Vuser logs in as the same user and the server rejects concurrent sessions — parameterisation fixes it. Use case 2: Replay fails because the server issues a new session token each time — correlation fixes it. Use case 3: Reporting asks 'how long does checkout take?' — transactions measure it. The GQ checks parameters, correlation, transactions, think time and checkpoints.",
      },
      {
        heading: "Parameterisation",
        content:
          "Parameterisation replaces hard-coded values (usernames, search terms, product IDs) with parameters fed from data files, so each Vuser and iteration uses different data. Parameters are written {ParamName}. Settings decide how the next row is selected (sequential, random, unique) and when it updates (each iteration, each occurrence, once). Unique is required when the server rejects reuse, such as one login per account.",
        code: `web_submit_data("Login", "Action=https://shop.example.com/login", "Method=POST",
    ITEMDATA,
    "Name=user", "Value={Username}", ENDITEM,
    "Name=pass", "Value={Password}", ENDITEM,
    LAST);`,
      },
      {
        heading: "Correlation",
        content:
          "Correlation captures dynamic values the server generates (session IDs, CSRF tokens, view states, order IDs) from a response and reuses them in later requests. Without it, the script sends the stale recorded value and fails. web_reg_save_param_ex (or web_reg_save_param) is registered before the request whose response contains the value, using left and right boundaries. VuGen can auto-correlate with rules or scan for differences between recording and replay.",
        code: `web_reg_save_param_ex("ParamName=CsrfToken",
    "LB=name=\\"csrf\\" value=\\"", "RB=\\"", SEARCH_FILTERS, "Scope=Body", LAST);
web_url("LoginPage", "URL=https://shop.example.com/login", LAST);   // token captured here

web_submit_data("Login", ..., "Name=csrf", "Value={CsrfToken}", ENDITEM, LAST);`,
      },
      {
        heading: "Transactions",
        content:
          "Transactions measure the response time of a business step. Wrap the requests with lr_start_transaction and lr_end_transaction; the end status can be LR_AUTO, LR_PASS or LR_FAIL. Analysis reports average, 90th percentile and max times per transaction. Don't include think time inside a transaction: the user's pause is added to the measured time, so a 1-second search with 8 seconds of think time inside reports about 9 seconds (if you can't avoid it, exclude think time in Analysis).",
        code: `lr_start_transaction("02_Search");
web_submit_data("Search", ..., LAST);
lr_end_transaction("02_Search", LR_AUTO);`,
      },
      {
        heading: "Think Time and Pacing",
        content:
          "Think time (lr_think_time(seconds)) simulates the pause a real user takes between actions, keeping load realistic. Pacing controls the time between iterations. Without think time, a few Vusers fire requests back-to-back, a request rate no real user population produces, so results don't predict production; with it, each Vuser sends less often, so you need more Vusers to reach the target throughput.",
      },
      {
        heading: "Checkpoints and Error Handling",
        content:
          "A request can return HTTP 200 with an error page. Text checks (web_reg_find with Text= registered before the request) verify the expected content is present and fail the step if it isn't. Add SaveCount and it stores the number of matches instead of failing, so you test the count yourself, as below. Combine with lr_error_message and lr_exit or conditional logic for robust scripts. lr_output_message and lr_log_message help debugging.",
        code: `web_reg_find("Text=Welcome back", "SaveCount=WelcomeCount", LAST);
web_submit_data("Login", ..., LAST);
if (atoi(lr_eval_string("{WelcomeCount}")) == 0) lr_error_message("Login failed for %s", lr_eval_string("{Username}"));`,
      },
    ],
  },
  {
    slug: "scenario-design-and-execution",
    title: "Scenario Design and Execution",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Scripts simulate one user; scenarios decide how many users, doing what, over what time, and that's what answers 'will the system handle launch day?'. Use case 1: A goal-oriented scenario finds the Vuser count that achieves 200 transactions per second. Use case 2: A slow ramp-up reveals at which load response times start climbing. Use case 3: Analysis shows the 90th percentile for checkout breaches the 3-second SLA at 400 users while the DB server's CPU hits 95%. The GQ checks scenario types, load profiles and key metrics.",
      },
      {
        heading: "Scenario Types",
        content:
          "Manual scenarios: you define the number of Vusers and the schedule (ramp-up, duration, ramp-down), optionally as a percentage split between scripts (e.g. 60% browse, 30% search, 10% checkout). Goal-oriented scenarios: you set a target (Vusers, hits per second, transactions per second, transaction response time, pages per minute) and the Controller adjusts the load to reach it.",
      },
      {
        heading: "Load Profiles and Test Types",
        content:
          "Ramp-up adds Vusers gradually (e.g. 10 every 30 seconds) so you can see where performance degrades; a steady state holds the load for measurement; ramp-down removes users. Load test: expected peak load. Stress test: beyond peak to find the breaking point. Spike test: sudden jumps. Endurance/soak test: normal load for hours to find memory leaks and resource exhaustion. Use rendezvous points (lr_rendezvous) to make Vusers hit one step simultaneously.",
        code: `Schedule (manual scenario)
  Start 0 Vusers → +20 every 1 min → 200 Vusers
  Hold 200 Vusers for 60 min (steady state — measure here)
  Ramp down 20 every 30 s`,
      },
      {
        heading: "Execution and Monitoring",
        content:
          "The Controller distributes Vuser groups across Load Generators (keep generator CPU/memory below ~70–80%, or the generator becomes the bottleneck: it sends requests late and reads responses slowly, so the times it records look worse than the application really is). During the run, monitor running Vusers, transaction response times, hits per second, throughput, errors, and server resources (CPU, memory, disk, network, DB metrics) via monitors or APM tools. Run from a network location representative of real users — load sent from inside the data centre skips the network delay real users have, so response times look better than they will be.",
      },
      {
        heading: "Analysing Results",
        content:
          "Key metrics: transaction response time (average, and especially 90th/95th percentile, because an average hides the slow responses that one user in ten still gets), throughput (bytes per second), hits per second, transactions per second, error rate, and running Vusers. Correlate graphs — e.g. response times rise exactly when CPU saturates, or throughput plateaus while hits keep rising (a bottleneck). Compare against SLAs and the baseline from previous runs. Use the Analysis tool's merged and correlated graphs and the summary report.",
      },
      {
        heading: "Good Practice",
        content:
          "Agree on measurable non-functional requirements first (e.g. 95% of searches under 2 s at 500 concurrent users). Use production-like environments and data volumes. Run a baseline (single user, then small load) before the big test, to catch script errors cheaply and have a reference to compare against. Change one thing at a time between runs, or you can't tell which change caused a difference, and re-run to confirm results are repeatable.",
      },
    ],
  },
  {
    slug: "gherkin-syntax",
    title: "Gherkin Syntax",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Gherkin is the plain-language format BDD teams use to write executable specifications that business people can read. Use case 1: A product owner reviews scenarios in a pull request and spots a missing rule before code ships. Use case 2: A Scenario Outline replaces ten copy-pasted scenarios that differed only in data. Use case 3: A Background removes repeated login steps from every scenario. The GQ checks keywords and their correct use.",
      },
      {
        heading: "Feature, Scenario and Steps",
        content:
          "A .feature file starts with Feature: and a short description of the capability. Each Scenario: describes one concrete example of behaviour. Steps begin with Given (context/preconditions), When (the action or event), and Then (the expected outcome). And and But continue the previous step type. Each scenario should test one behaviour (so a failure tells you which behaviour broke) and be independent of the others, because scenarios may run alone, filtered by tag, in parallel or in any order.",
        code: `Feature: Account login
  Registered users can sign in to see their dashboard

  Scenario: Successful login with valid credentials
    Given a registered user "ana@test.com" with password "Secret123"
    When she signs in with "ana@test.com" and "Secret123"
    Then she sees her dashboard
    And the header shows "Hi, Ana"`,
      },
      {
        heading: "Background",
        content:
          "Background: holds Given steps shared by every scenario in the feature; it runs before each scenario (not once per feature). Keep it short, because readers must scroll back to it to understand each scenario, and only include context every scenario needs — if only some scenarios need a step, it doesn't belong in Background (the others would run setup they don't use).",
      },
      {
        heading: "Scenario Outline and Examples",
        content:
          "Scenario Outline: (or Scenario Template:) runs the same steps with different data. Placeholders in angle brackets are filled from each row of the Examples: table, producing one scenario run per row. You can have several Examples blocks, each with its own tags.",
        code: `Scenario Outline: Login is rejected for bad input
  When I sign in with "<email>" and "<password>"
  Then I see the error "<message>"

  Examples:
    | email         | password  | message                     |
    | ana@test.com  | wrong     | Invalid email or password   |
    |               | Secret123 | Email is required           |`,
      },
      {
        heading: "Data Tables, Doc Strings and Comments",
        content:
          "A data table under a step passes structured data to that one step (e.g. a list of items in a cart). A doc string (between \"\"\" lines) passes a multi-line block such as JSON. Lines starting with # are comments. Rule: (Gherkin 6+) groups scenarios under a business rule. Example: is a synonym for Scenario:.",
        code: `Given the cart contains:
  | product | qty |
  | Laptop  | 1   |
  | Mouse   | 2   |
When I POST to "/orders" with body:
  """
  { "coupon": "SAVE10" }
  """`,
      },
      {
        heading: "Writing Good Gherkin",
        content:
          "Write declaratively (what the user achieves: 'When she signs in') rather than imperatively (UI mechanics: 'When she clicks the #email field and types…'). Use business language, one When per scenario, concrete example data, and third-person or consistent voice. Avoid technical details that make scenarios brittle and unreadable to stakeholders — if a step names the #email field, renaming that field breaks the scenario even though sign-in still works.",
      },
    ],
  },
  {
    slug: "feature-files-and-step-definitions",
    title: "Feature Files and Step Definitions",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Gherkin only becomes a test when each step is glued to code. Use case 1: A step shows as 'undefined' in the run — Cucumber printed a snippet you can paste to start the step definition. Use case 2: Two step definitions match the same text and the run fails with an ambiguous step error. Use case 3: A Before hook launches the browser and an After hook takes a screenshot on failure. The GQ checks how steps are matched, parameters, glue configuration and hooks.",
      },
      {
        heading: "Organising Feature Files",
        content:
          "Feature files live under src/test/resources/features (Maven/Gradle convention), grouped by business capability (login/, checkout/, search/). One feature per file, named after the capability. Step definition classes live under src/test/java in a package configured as the glue. Organise step classes by domain, not by feature file, so steps are reused: every step definition in the glue is available to every feature, so per-feature classes tend to duplicate the same step and cause ambiguous-step errors.",
      },
      {
        heading: "Step Definitions",
        content:
          "A step definition is a Java method annotated with @Given, @When, @Then (or @And/@But) whose expression matches step text. The keyword doesn't affect matching — only the text does. Cucumber Expressions use parameter types like {string}, {int}, {double}, {word}; regular expressions are also supported. Captured values arrive as method parameters.",
        code: `public class LoginSteps {
    @Given("a registered user {string} with password {string}")
    public void aRegisteredUser(String email, String password) { users.create(email, password); }

    @When("she signs in with {string} and {string}")
    public void signsIn(String email, String password) { loginPage.signIn(email, password); }

    @Then("she sees her dashboard")
    public void seesDashboard() { assertTrue(dashboardPage.isDisplayed()); }
}`,
      },
      {
        heading: "Undefined, Ambiguous and Pending",
        content:
          "Undefined: no step definition matches — Cucumber skips the remaining steps, prints a suggested snippet, and (in current versions, which are strict) the scenario counts as failed. Ambiguous: more than one definition matches — the run errors; make expressions more specific. Pending: the definition throws io.cucumber.java.PendingException as a placeholder. Steps after a failed step are skipped.",
      },
      {
        heading: "Runner and Glue",
        content:
          "With JUnit 5 (Platform Suite) you use @Suite, @IncludeEngines(\"cucumber\") and @SelectClasspathResource(\"features\") plus configuration parameters such as cucumber.glue and cucumber.plugin. Older JUnit 4 projects use @RunWith(Cucumber.class) with @CucumberOptions(features, glue, tags, plugin). Plugins generate reports: pretty, html, json, junit.",
        code: `@RunWith(Cucumber.class)
@CucumberOptions(
    features = "src/test/resources/features",
    glue = "com.acme.steps",
    tags = "@smoke and not @wip",
    plugin = {"pretty", "html:target/cucumber.html", "json:target/cucumber.json"})
public class RunCucumberTest {}`,
      },
      {
        heading: "Hooks and Sharing State",
        content:
          "@Before and @After hooks run before/after each scenario (ordered with order=, filterable by tag expression); @BeforeStep/@AfterStep run around each step; @BeforeAll/@AfterAll run once per run (static). After hooks receive a Scenario object so you can attach screenshots on failure. Share state between step classes with dependency injection (cucumber-picocontainer, Spring, Guice) — a new instance is created per scenario, so don't rely on static fields: they keep their value into the next scenario, leaking data between scenarios and clashing when scenarios run in parallel.",
        code: `@After
public void tearDown(Scenario scenario) {
    if (scenario.isFailed()) {
        byte[] png = ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
        scenario.attach(png, "image/png", "failure");
    }
    driver.quit();
}`,
      },
    ],
  },
  {
    slug: "tags-and-test-organization",
    title: "Tags and Test Organization",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "As a suite grows to hundreds of scenarios you need to run subsets: smoke on every commit, full regression nightly, skip work in progress. Use case 1: CI runs only @smoke scenarios in 5 minutes. Use case 2: @wip scenarios are excluded so unfinished work doesn't break the build. Use case 3: A @requires-db hook starts a test database only for scenarios that need it. The GQ checks tag placement, inheritance and tag expressions.",
      },
      {
        heading: "Adding Tags",
        content:
          "Tags start with @ and go on the line above Feature, Rule, Scenario, Scenario Outline or Examples. You can put several on one line. Tags are inherited: a tag on a Feature applies to every scenario in it; a tag on an Examples block applies only to the rows in that block.",
        code: `@checkout
Feature: Checkout

  @smoke @critical
  Scenario: Pay with saved card
    ...

  @regression
  Scenario Outline: Apply coupons
    ...
    @negative
    Examples: invalid coupons
      | code    |
      | EXPIRED |`,
      },
      {
        heading: "Tag Expressions",
        content:
          "Tag expressions select scenarios with and, or, not and parentheses: \"@smoke\", \"@smoke and @critical\", \"@smoke or @regression\", \"not @wip\", \"(@smoke or @regression) and not @slow\". Pass them via @CucumberOptions(tags = ...), the cucumber.filter.tags property, or the command line (-Dcucumber.filter.tags=\"@smoke\").",
      },
      {
        heading: "Tagged Hooks",
        content:
          "Hooks can be limited to tagged scenarios: @Before(\"@requires-db\") runs only before scenarios with that tag. This keeps expensive setup (database seeding, mock servers, special browsers) off scenarios that don't need it.",
        code: `@Before("@requires-db")
public void seedDatabase() { testDb.reset().load("orders.sql"); }

@After("@ui")
public void closeBrowser() { driver.quit(); }`,
      },
      {
        heading: "Organisation Strategies",
        content:
          "Common tag families: suite (@smoke, @regression), priority (@critical), type (@ui, @api), status (@wip, @flaky, @manual), and traceability (@JIRA-1234 linking a scenario to a story). Keep a documented tag vocabulary so tags stay consistent — tags are case-sensitive, so a filter for @smoke silently skips scenarios tagged @Smoke or @smoke-test. Combine with the folder structure (features grouped by capability) and parallel execution in CI. Quarantine flaky tests with a tag and fix them rather than deleting them silently — deleting loses that coverage without anyone noticing, and the flakiness may be hiding a real timing bug.",
      },
    ],
  },
];
