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
    q(A, "What is dependency injection?", ["A database feature", "Supplying a class's dependencies from outside instead of creating them inside", "A logging tool", "A routing rule"], 1, "Inversion of control."),
    q(A, "Where are services registered in a modern ASP.NET Core app?", ["web.config", "builder.Services in Program.cs", "Each controller", "appsettings.json"], 1, "Service collection."),
    q(A, "What does builder.Services.AddScoped<IOrderService, OrderService>() register?", ["A singleton", "OrderService as the implementation of IOrderService with a scoped lifetime", "A controller", "A middleware"], 1, "Interface → implementation."),
    q(A, "How does a controller usually receive a service?", ["new OrderService()", "Through its constructor", "A static property", "ViewBag"], 1, "Constructor injection."),
    q(A, "Why depend on interfaces like IOrderService?", ["Required", "Easier testing (mocks) and swapping implementations", "Faster", "Smaller code"], 1, "Loose coupling."),
    q(A, "What happens if a required service isn't registered?", ["null is injected", "An exception when the container tries to create the consumer", "A default is made", "Warning only"], 1, "Unable to resolve service."),
    q(A, "What does the primary constructor syntax public class OrdersController(IOrderService orders) do (C# 12)?", ["Nothing", "Declares a constructor parameter usable throughout the class", "Creates a field automatically always", "Error"], 1, "Concise DI."),
    q(A, "What does [FromServices] on an action parameter do?", ["Binds from the body", "Resolves that parameter from DI for one action", "Reads config", "Nothing"], 1, "Per-action injection."),
    q(A, "What is IServiceProvider?", ["A database", "The container used to resolve services", "A middleware", "A logger"], 1, "Service locator (use sparingly)."),
    q(A, "Why avoid calling serviceProvider.GetService everywhere?", ["It's slow", "It hides dependencies (service locator anti-pattern)", "Not allowed", "No reason"], 1, "Prefer constructor injection."),
    q(B, "What does a transient lifetime mean?", ["One per app", "A new instance every time it's requested", "One per request", "One per thread"], 1, "Short-lived."),
    q(B, "What does a scoped lifetime mean in ASP.NET Core?", ["One per app", "One instance per HTTP request", "New every time", "One per user forever"], 1, "Per-request."),
    q(B, "What does a singleton lifetime mean?", ["Per request", "One instance for the whole application", "New each time", "Per thread"], 1, "App-wide."),
    q(B, "Which lifetime does AddDbContext use by default?", ["Singleton", "Scoped", "Transient", "None"], 1, "One DbContext per request."),
    q(B, "Which lifetime suits an in-memory cache shared by all requests?", ["Transient", "Singleton", "Scoped", "Any"], 1, "Shared state — must be thread-safe."),
    q(B, "Which lifetime suits a lightweight stateless helper?", ["Singleton only", "Transient (or singleton if thread-safe)", "Scoped only", "None"], 1, "Stateless can be either."),
    q(B, "Must singletons be thread-safe?", ["No", "Yes — many requests use the same instance concurrently", "Only in Release", "Only static"], 1, "Concurrency."),
    q(B, "Two classes in the same request ask for a scoped service. How many instances?", ["Two", "One — shared within the request", "Zero", "Random"], 1, "Same scope."),
    q(B, "Two classes in the same request ask for a transient service. How many instances?", ["One", "Two", "Zero", "One per app"], 1, "New each time."),
    q(B, "Who disposes IDisposable services created by the container?", ["You manually", "The container, when the scope (or app) ends", "Nobody", "The GC immediately"], 1, "Container-managed disposal."),
    q(C, "What is a captive dependency?", ["A circular dependency", "A longer-lived service holding a shorter-lived one, e.g. a singleton holding a scoped service", "A missing service", "A static class"], 1, "Lifetime mismatch."),
    q(C, "Why is injecting a DbContext into a singleton a bug?", ["It isn't", "The DbContext is captured for the app's lifetime and shared across requests and threads", "Faster", "Required"], 1, "Not thread-safe."),
    q(C, "How does ASP.NET Core help catch captive dependencies in development?", ["It doesn't", "Scope validation throws when a singleton consumes a scoped service", "Warnings in logs only", "Compile errors"], 1, "ValidateScopes."),
    q(C, "How can a singleton safely use a scoped service?", ["Inject it directly", "Inject IServiceScopeFactory and create a scope when needed", "Make it static", "Use transient"], 1, "Create a scope."),
    q(C, "Is a scoped service injected into a transient service fine within a request?", ["No", "Yes — the transient lives no longer than the request", "Only singleton", "Never"], 1, "Shorter lifetime is OK."),
    q(C, "A BackgroundService needs a DbContext. How?", ["Constructor injection", "Create a scope with IServiceScopeFactory inside ExecuteAsync for each unit of work", "Static field", "Not possible"], 1, "Hosted services are singletons."),
    q(C, "What's the rule of thumb for lifetimes?", ["Anything goes", "A service shouldn't depend on services with a shorter lifetime", "Always singleton", "Always transient"], 1, "Avoid captives."),
    q(D, "Two implementations of INotifier are registered. What does injecting INotifier give?", ["Both", "The last one registered", "The first one", "An error"], 1, "Last registration wins."),
    q(D, "How do you get all registered implementations?", ["Not possible", "Inject IEnumerable<INotifier>", "Use a list in config", "Keyed only"], 1, "All of them."),
    q(D, "What are keyed services (.NET 8)?", ["Encrypted services", "Services registered and resolved by a key, e.g. AddKeyedScoped<INotifier, SmsNotifier>(\"sms\")", "Singletons", "Middleware"], 1, "Named implementations."),
    q(D, "How do you inject a keyed service?", ["[Key]", "[FromKeyedServices(\"sms\")] INotifier notifier", "GetRequiredService", "Not possible"], 1, "Attribute on the parameter."),
    q(D, "What does TryAddScoped do?", ["Always adds", "Adds only if the service type isn't already registered", "Removes", "Throws"], 1, "Library-friendly defaults."),
    q(D, "What's an open generic registration?", ["Error", "services.AddScoped(typeof(IRepository<>), typeof(Repository<>)) — works for any T", "A keyed service", "A factory"], 1, "Generic repositories."),
    q(D, "How do you register a service with a factory?", ["Not possible", "services.AddSingleton<IClock>(sp => new SystemClock())", "Attribute", "Middleware"], 1, "Factory delegate."),
    q(D, "What does Replace do in service registration?", ["Adds", "Swaps an existing registration (useful in tests)", "Deletes all", "Nothing"], 1, "Override."),
    q(E, "A controller news up its own dependencies. Problem?", ["None", "Tight coupling and hard-to-test code", "Faster", "Required"], 1, "Use DI."),
    q(E, "Constructor has 9 injected services. What might that indicate?", ["Good design", "The class does too much — consider splitting it", "Required", "Faster"], 1, "Single responsibility."),
    q(E, "A circular dependency A → B → A. Result?", ["Works", "The container throws when resolving", "One is null", "Infinite instances"], 1, "Redesign."),
    q(E, "A singleton stores the current user's id in a field. Problem?", ["None", "Data leaks between users because the instance is shared", "Faster", "Required"], 1, "Use scoped or pass it in."),
    q(E, "Resolving services from the root provider in a request. Risk?", ["None", "Scoped services live for the app's lifetime (memory leaks, shared state)", "Faster", "Required"], 1, "Use the request scope."),
    q(E, "Creating new HttpClient per request instead of IHttpClientFactory. Risk?", ["None", "Socket exhaustion and DNS issues", "Faster", "Required"], 1, "Use the factory."),
    q(E, "Registering a DbContext as singleton. Consequence?", ["Faster", "Thread-safety bugs and stale tracking across requests", "Required", "Nothing"], 1, "Keep it scoped."),
    q(E, "Why validate DI configuration on build (ValidateOnBuild)?", ["Style", "Catch missing registrations at startup instead of at first use", "Speed", "Required"], 1, "Fail fast."),
    q(E, "Where's a good place to group registrations for a feature?", ["Program.cs inline always", "An extension method like services.AddOrdering()", "Each controller", "A static class field"], 1, "Tidy startup."),
    q(E, "What does IOptions<T> get resolved as?", ["Transient", "A singleton", "Scoped", "Keyed"], 1, "IOptionsSnapshot is scoped."),
    q(E, "Disposing a service you received via DI yourself. Problem?", ["Fine", "The container may still use or dispose it — let the container manage it", "Required", "Faster"], 1, "Don't dispose injected services."),
    q(E, "A transient IDisposable resolved from the root scope repeatedly. Concern?", ["None", "Instances are held until the app shuts down (memory growth)", "Faster", "Required"], 1, "Resolve from a scope."),
    q(E, "What's the benefit of DI for unit tests?", ["None", "You can pass fakes or mocks into constructors", "Faster compilation", "Required"], 1, "Testability."),
    q(E, "Is the built-in container enough for most apps?", ["No", "Yes — use third-party containers only for advanced needs", "Never", "Only APIs"], 1, "Microsoft.Extensions.DependencyInjection."),
    q(E, "What does GetRequiredService do differently from GetService?", ["Nothing", "Throws if the service isn't registered instead of returning null", "Caches", "Creates scopes"], 1, "Fail loudly."),
  ],
};
