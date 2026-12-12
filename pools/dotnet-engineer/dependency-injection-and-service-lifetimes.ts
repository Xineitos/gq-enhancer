import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Registering and Injecting Services";
const B = "The Three Lifetimes";
const C = "Captive Dependencies";
const D = "Multiple Implementations and Keyed Services";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "dependency-injection-and-service-lifetimes",
  idPrefix: "net.di",
  questions: [
    q(A, "What is dependency injection?", ["A database feature that injects data into classes", "Supplying a class's dependencies from outside it", "A logging tool that injects messages into methods", "A routing rule that injects parameters into actions"], 1, "Inversion of control."),
    q(A, "Where are services registered in a modern ASP.NET Core app?", ["In web.config, under services", "builder.Services in Program.cs", "In each controller's constructor", "In appsettings.json, by type name"], 1, "Service collection."),
    q(A, "What does builder.Services.AddScoped<IOrderService, OrderService>() register?", ["A singleton OrderService shared by every request", "OrderService as IOrderService, with a scoped lifetime", "A controller named OrderService for the app", "A middleware that handles order requests"], 1, "Interface → implementation."),
    q(A, "How does a controller usually receive a service?", ["new OrderService()", "Through its constructor", "A static property", "ViewBag"], 1, "Constructor injection."),
    q(A, "Why depend on interfaces like IOrderService?", ["DI requires interfaces for every service", "Easier testing (mocks) and swapping implementations", "Interfaces make method calls run faster", "It makes the code noticeably shorter"], 1, "Loose coupling."),
    q(A, "What happens if a required service isn't registered?", ["null is injected for that parameter", "An exception when the container creates the consumer", "A default instance is created automatically", "Only a warning is written to the log"], 1, "Unable to resolve service."),
    q(A, "What does the primary constructor syntax public class OrdersController(IOrderService orders) do (C# 12)?", ["Nothing — it's only documentation", "Declares a constructor parameter usable throughout the class", "Creates a public property for the service automatically", "It's a compile error for controller classes"], 1, "Concise DI."),
    q(A, "What does [FromServices] on an action parameter do?", ["Binds the parameter from the request body", "Resolves that parameter from DI for one action", "Reads the parameter from configuration", "Nothing — it's ignored by MVC"], 1, "Per-action injection."),
    q(A, "What is IServiceProvider?", ["A database of registered services", "The container used to resolve services", "A middleware that provides services", "A logger for service creation"], 1, "Service locator (use sparingly)."),
    q(A, "Why avoid calling serviceProvider.GetService everywhere?", ["It's slow compared with constructors", "It hides dependencies (service locator)", "It isn't allowed in ASP.NET Core", "There's no real reason to avoid it"], 1, "Prefer constructor injection."),
    q(B, "What does a transient lifetime mean?", ["One instance shared by the whole app", "A new instance on every request for it", "One instance per HTTP request", "One instance per worker thread"], 1, "Short-lived."),
    q(B, "What does a scoped lifetime mean in ASP.NET Core?", ["One instance for the whole app", "One instance per HTTP request", "A new instance on every injection", "One instance per user, forever"], 1, "Per-request."),
    q(B, "What does a singleton lifetime mean?", ["One instance per HTTP request", "One instance for the whole application", "A new instance on every injection", "One instance per thread"], 1, "App-wide."),
    q(B, "Which lifetime does AddDbContext use by default?", ["Singleton", "Scoped", "Transient", "None"], 1, "One DbContext per request."),
    q(B, "Which lifetime suits an in-memory cache shared by all requests?", ["Transient", "Singleton", "Scoped", "Any"], 1, "Shared state — must be thread-safe."),
    q(B, "Which lifetime suits a lightweight stateless helper?", ["Singleton only, for every helper", "Transient (or singleton if thread-safe)", "Scoped only, for every helper", "None — helpers shouldn't be registered"], 1, "Stateless can be either."),
    q(B, "Must singletons be thread-safe?", ["No — each request gets its own copy", "Yes — many requests use it at once", "Only in Release builds", "Only if they're static classes"], 1, "Concurrency."),
    q(B, "Two classes in the same request ask for a scoped service. How many instances?", ["Two — one for each class", "One — shared within the request", "Zero until the request ends", "A random number each time"], 1, "Same scope."),
    q(B, "Two classes in the same request ask for a transient service. How many instances?", ["One", "Two", "Zero", "One per app"], 1, "New each time."),
    q(B, "Who disposes IDisposable services created by the container?", ["You, manually, in every case", "The container, when the scope ends", "Nobody — they're never disposed", "The GC, immediately after each use"], 1, "Container-managed disposal."),
    q(C, "What is a captive dependency?", ["A circular dependency between two services", "A longer-lived service holding a shorter-lived one", "A service that's missing from the container", "A static class used instead of a service"], 1, "Lifetime mismatch."),
    q(C, "Why is injecting a DbContext into a singleton a bug?", ["It isn't — singletons can use anything", "The context is shared across requests and threads", "It's faster, since one context is reused everywhere", "It's required, because DbContext is thread-safe"], 1, "Not thread-safe."),
    q(C, "How does ASP.NET Core help catch captive dependencies in development?", ["It doesn't — they only fail in production", "Scope validation throws on scoped-in-singleton", "Warnings are written to the logs only", "The compiler reports an error"], 1, "ValidateScopes."),
    q(C, "How can a singleton safely use a scoped service?", ["Inject it directly into the constructor", "Inject IServiceScopeFactory and create a scope", "Make the scoped service a static field", "Register the scoped service as transient"], 1, "Create a scope."),
    q(C, "Is a scoped service injected into a transient service fine within a request?", ["No — transients can't use scoped services", "Yes — the transient lives no longer than the request", "Only if the scoped service is a singleton", "Never, in any situation"], 1, "Shorter lifetime is OK."),
    q(C, "A BackgroundService needs a DbContext. How?", ["Inject the DbContext through the constructor", "Create a scope inside ExecuteAsync for each unit of work", "Store the DbContext in a static field", "It isn't possible from a BackgroundService"], 1, "Hosted services are singletons."),
    q(C, "What's the rule of thumb for lifetimes?", ["Anything goes, as long as it compiles", "Don't depend on services with a shorter lifetime", "Always use singletons where possible", "Always use transients to be safe"], 1, "Avoid captives."),
    q(D, "Two implementations of INotifier are registered. What does injecting INotifier give?", ["Both, as a combined service", "The last one registered", "The first one registered", "An error at resolution"], 1, "Last registration wins."),
    q(D, "How do you get all registered implementations?", ["It isn't possible to get them all", "Inject IEnumerable<INotifier>", "Use a list defined in configuration", "Only through keyed services"], 1, "All of them."),
    q(D, "What are keyed services (.NET 8)?", ["Services encrypted with a key", "Services resolved by a key, e.g. \"sms\"", "Singletons that share a lookup key", "Middleware selected by a route key"], 1, "Named implementations."),
    q(D, "How do you inject a keyed service?", ["[Key(\"sms\")] INotifier notifier", "[FromKeyedServices(\"sms\")] INotifier notifier", "GetRequiredService<INotifier>(\"sms\")", "It isn't possible to inject them"], 1, "Attribute on the parameter."),
    q(D, "What does TryAddScoped do?", ["Always adds, replacing any existing one", "Adds only if the type isn't already registered", "Removes the existing registration", "Throws if the type is registered"], 1, "Library-friendly defaults."),
    q(D, "What's an open generic registration?", ["An error, since generics can't be registered", "AddScoped(typeof(IRepository<>), typeof(Repository<>)) for any T", "A keyed service whose key is the generic type argument", "A factory that builds repositories with reflection"], 1, "Generic repositories."),
    q(D, "How do you register a service with a factory?", ["It isn't possible with the built-in container", "services.AddSingleton<IClock>(sp => new SystemClock())", "An attribute on the class naming the factory", "Middleware that creates the service per request"], 1, "Factory delegate."),
    q(D, "What does Replace do in service registration?", ["Adds another registration alongside it", "Swaps an existing registration (useful in tests)", "Deletes every registration for the type", "Nothing — it's only for documentation"], 1, "Override."),
    q(E, "A controller news up its own dependencies. Problem?", ["None — newing up is the recommended way", "Tight coupling and code that's hard to test", "It's faster, since DI is skipped", "MVC requires controllers to do it"], 1, "Use DI."),
    q(E, "Constructor has 9 injected services. What might that indicate?", ["Good design with clear responsibilities", "The class does too much — consider splitting it", "It's required for testability", "It makes the class run faster"], 1, "Single responsibility."),
    q(E, "A circular dependency A → B → A. Result?", ["It works, using lazy resolution", "The container throws when resolving", "One of the services is injected as null", "The container creates instances forever"], 1, "Redesign."),
    q(E, "A singleton stores the current user's id in a field. Problem?", ["None — singletons are safe for user data", "Data leaks between users via the shared instance", "It's faster, since the id is cached", "It's required to track the current user"], 1, "Use scoped or pass it in."),
    q(E, "Resolving services from the root provider in a request. Risk?", ["None — the root and request scopes are equal", "Scoped services live for the app's life (leaks, shared state)", "It's faster than resolving from the request scope", "It's required for services used in controllers"], 1, "Use the request scope."),
    q(E, "Creating new HttpClient per request instead of IHttpClientFactory. Risk?", ["None — HttpClient is cheap to create", "Socket exhaustion and DNS issues", "It's faster than the factory", "It's required for each request"], 1, "Use the factory."),
    q(E, "Registering a DbContext as singleton. Consequence?", ["It's faster than a scoped context", "Thread-safety bugs and stale tracking", "It's required for EF Core to work", "Nothing — singletons are fine"], 1, "Keep it scoped."),
    q(E, "Why validate DI configuration on build (ValidateOnBuild)?", ["It's only a style preference", "Catch missing registrations at startup", "It makes resolution faster at runtime", "ASP.NET Core requires it in production"], 1, "Fail fast."),
    q(E, "Where's a good place to group registrations for a feature?", ["Inline in Program.cs, always", "An extension like services.AddOrdering()", "In each controller that needs them", "In a static class field"], 1, "Tidy startup."),
    q(E, "What does IOptions<T> get resolved as?", ["Transient", "A singleton", "Scoped", "Keyed"], 1, "IOptionsSnapshot is scoped."),
    q(E, "Disposing a service you received via DI yourself. Problem?", ["Fine — disposing early frees resources", "The container may still use or dispose it — let it manage it", "It's required, since DI never disposes services", "It makes the request finish faster"], 1, "Don't dispose injected services."),
    q(E, "A transient IDisposable resolved from the root scope repeatedly. Concern?", ["None — they're released as soon as they're used", "They're held until shutdown (memory growth)", "It's faster than resolving from a scope", "It's required for every transient service"], 1, "Resolve from a scope."),
    q(E, "What's the benefit of DI for unit tests?", ["None — DI makes testing harder", "You can pass fakes or mocks into constructors", "Faster compilation of test projects", "Tests require a DI container to run"], 1, "Testability."),
    q(E, "Is the built-in container enough for most apps?", ["No — a third-party container is always needed", "Yes — use third-party containers only for advanced needs", "Never for production applications", "Only for Web API projects"], 1, "Microsoft.Extensions.DependencyInjection."),
    q(E, "What does GetRequiredService do differently from GetService?", ["Nothing — they're identical", "Throws if unregistered instead of returning null", "It caches the service for later calls", "It creates a new scope for the service"], 1, "Fail loudly."),
  ],
};
