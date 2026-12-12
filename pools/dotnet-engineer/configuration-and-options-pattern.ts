import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Configuration Sources and Precedence";
const B = "The Options Pattern";
const C = "IOptions vs IOptionsSnapshot vs IOptionsMonitor";
const D = "Validating Options";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "configuration-and-options-pattern",
  idPrefix: "net.config",
  questions: [
    q(A, "Which configuration sources does the default host load?", ["Only appsettings.json from the content root", "appsettings, env-specific JSON, user secrets, env vars and args", "Only environment variables, set on the host machine", "web.config transforms, as in classic ASP.NET"], 1, "Layered sources."),
    q(A, "Which source wins when the same key is set in several places?", ["The first source that was loaded", "The last one added (args > env vars > JSON)", "A random source each time the app starts", "appsettings.json, which always wins"], 1, "Later overrides earlier."),
    q(A, "How does an environment variable map to a nested key like ConnectionStrings:Default?", ["ConnectionStrings.Default", "ConnectionStrings__Default", "CONNECTIONSTRINGS-DEFAULT", "It isn't possible for nested keys"], 1, "__ means :."),
    q(A, "What does appsettings.Development.json do?", ["Nothing unless it's referenced in code", "Overrides settings in the Development environment", "It's required for the app to start", "It's only loaded in production"], 1, "Environment-specific."),
    q(A, "Where should development secrets like API keys go?", ["appsettings.json, committed to git", "User Secrets locally; a vault in production", "Constants in the source code", "Razor views that read them"], 1, "Keep secrets out of git."),
    q(A, "How do you read a single value?", ["config.Read(\"Smtp:Host\")", "builder.Configuration[\"Smtp:Host\"]", "Environment.Get(\"Smtp:Host\")", "AppSettings.Smtp.Host"], 1, "Indexer with : path."),
    q(A, "What does GetConnectionString(\"Default\") read?", ["Any key", "ConnectionStrings:Default", "DefaultConnection only", "web.config"], 1, "Helper."),
    q(A, "Which service provides secrets from Azure in production?", ["appsettings.Production.json on the server", "Azure Key Vault configuration provider", "User Secrets stored on the web server", "Cookies that Azure sets on the app"], 1, "Vault integration."),
    q(A, "What sets the current environment name?", ["The machine's host name, read at startup", "ASPNETCORE_ENVIRONMENT (or DOTNET_ENVIRONMENT)", "An \"Environment\" key in appsettings.json", "The project's assembly name at build time"], 1, "Defaults to Production."),
    q(A, "Are User Secrets used in production?", ["Yes — they're encrypted for production", "No — they're a development-only convenience", "Only when running on Azure", "Only for Web API projects"], 1, "Not for production."),
    q(B, "What is the options pattern?", ["Command-line flags passed at startup", "Binding a config section to a typed class", "A design pattern for UI settings screens", "A caching layer for configuration values"], 1, "Typed settings."),
    q(B, "How do you bind a section to an options class?", ["Read each value manually, always", "Configure<SmtpOptions>(config.GetSection(\"Smtp\"))", "Put [Bind(\"Smtp\")] on the options class", "Name the class after a key in appsettings"], 1, "Configure<T>."),
    q(B, "How does a service consume options?", ["Through a static class set at startup", "Inject IOptions<SmtpOptions> and read .Value", "Through ViewBag in each controller", "With config[\"...\"] calls only"], 1, "Strongly typed."),
    q(B, "What's a benefit of the options pattern over reading strings directly?", ["None — strings are just as good", "Type safety, defaults, validation and grouping", "It's faster to read than strings", "ASP.NET Core requires options classes"], 1, "Maintainability."),
    q(B, "What does builder.Services.AddOptions<SmtpOptions>().Bind(section) provide?", ["Nothing beyond Configure<T>", "A builder for chaining validation", "Errors when the section is missing", "Caching of the bound values"], 1, "Fluent setup."),
    q(B, "Must options classes have a public parameterless constructor?", ["No — the binder uses any constructor", "Yes — the binder creates and fills it", "Only records need one", "Only structs need one"], 1, "Binder requirement."),
    q(B, "What happens if a config key doesn't match any property?", ["Throws", "It's ignored", "Creates a property", "Crashes"], 1, "Silent by default (ErrorOnUnknownConfiguration can change that)."),
    q(B, "How do you give an options property a default value?", ["It isn't possible for options", "Initialise it in the class, e.g. = 25", "Set it in the view that uses it", "Set it through DI registration"], 1, "Class defaults."),
    q(C, "What lifetime is IOptions<T>?", ["Scoped, once per request", "Singleton — read once, never changes", "Transient, new on each injection", "Per thread, cached on each one"], 1, "Static after startup."),
    q(C, "What does IOptionsSnapshot<T> give you?", ["Live values, at every access", "Values recomputed once per request (scoped)", "Singleton values that never change", "Nothing beyond IOptions<T>"], 1, "Per-request snapshot."),
    q(C, "What does IOptionsMonitor<T> give you?", ["Values recomputed once per request", "The current value, plus change notifications", "Startup values only, fixed forever", "Nothing beyond IOptions<T>"], 1, "Live updates."),
    q(C, "Which can you inject into a singleton to see config changes?", ["IOptionsSnapshot", "IOptionsMonitor", "IOptions", "None"], 1, "Snapshot is scoped."),
    q(C, "What does reloadOnChange: true on a JSON file do?", ["Nothing unless IOptions is used", "It reloads config when the file changes", "Locks the file so it can't change", "Encrypts the file on disk"], 1, "Hot reload of settings."),
    q(C, "What are named options?", ["Keyed DI services registered by name", "Several configs of one options type", "Environment names like Development", "Secrets stored under a name"], 1, "Get(name) on snapshot/monitor."),
    q(C, "Injecting IOptionsSnapshot into a singleton. Result?", ["It works and refreshes each request", "Error: a singleton can't use a scoped service", "It's faster than IOptions<T>", "It works, but values freeze"], 1, "Captive dependency."),
    q(D, "How do you validate options with data annotations?", ["It isn't possible for options", ".Bind(...).ValidateDataAnnotations()", "In the view that uses the options", "Through middleware that checks config"], 1, "Annotation validation."),
    q(D, "What does ValidateOnStart() add?", ["Nothing beyond normal validation", "Runs validation at startup, failing fast", "Validates on every request", "Logs the options at startup"], 1, "Fail fast."),
    q(D, "How do you add a custom validation rule?", ["It isn't possible with options", ".Validate(o => o.Port > 0, \"message\")", "Add a filter that checks the port", "Check it in the view that uses it"], 1, "Lambda validation."),
    q(D, "What does IValidateOptions<T> allow?", ["Nothing beyond data annotations", "A class-based validator using DI", "Binding sections to classes", "Reloading options when files change"], 1, "Complex validation."),
    q(D, "When does options validation run by default without ValidateOnStart?", ["At startup, always", "The first time the value is requested", "Never, unless called manually", "On shutdown, when disposed"], 1, "Lazy validation."),
    q(D, "Why validate configuration at startup?", ["It's only a style preference", "Catch bad settings before users hit them", "Validation makes startup faster", "ASP.NET Core requires it"], 1, "Fail fast."),
    q(D, "What exception signals invalid options?", ["ArgumentException", "OptionsValidationException", "ConfigurationException", "FormatException"], 1, "Includes failure messages."),
    q(E, "A connection string is committed to appsettings.json in git. Problem?", ["None — git repos are private", "Anyone with repo access sees it", "It makes deployments faster", "It's required for EF Core"], 1, "Use secrets/vault."),
    q(E, "An environment variable for Smtp:Host isn't picked up. Likely cause?", ["A bug in the env var provider", "It used ':' or '.' instead of '__'", "The value is cached from a previous run", "DI didn't register the variable"], 1, "Use double underscores."),
    q(E, "Config changes aren't seen by a service using IOptions<T>. Why?", ["A bug in the options binder", "IOptions is fixed; use Snapshot or Monitor", "The value is cached by the browser", "The file is locked by the process"], 1, "Pick the right interface."),
    q(E, "Reading configuration strings everywhere with config[\"...\"]. Downside?", ["None — it's the recommended way", "Typos aren't caught; no typing or validation", "It's faster, so there's no real downside", "ASP.NET Core requires it for strings"], 1, "Use options classes."),
    q(E, "Production behaves differently from your machine. A first check?", ["Reinstall the app from scratch on the server", "The environment, and which sources override", "The CSS files served by the production site", "The DNS records configured for the domain"], 1, "Environment differences."),
    q(E, "A property named SMTPHost doesn't bind from key SmtpHost. Why?", ["Binding is strictly case-sensitive for keys", "Names must match, ignoring case; the letters differ", "Binding is broken for names with acronyms", "The section order in the file matters"], 1, "Binding is case-insensitive but spelling must match."),
    q(E, "Using IOptionsMonitor but forgetting reloadOnChange. Effect?", ["Updates are picked up anyway", "File edits aren't picked up", "It throws at startup", "It runs faster"], 1, "Enable reloads."),
    q(E, "Where should feature flags live?", ["Hard-coded constants in the code", "Configuration, or a feature-flag library", "Razor views that check them", "Static fields set at startup"], 1, "Microsoft.FeatureManagement."),
    q(E, "Why not inject IConfiguration into every class?", ["DI doesn't allow IConfiguration", "It spreads magic strings everywhere", "It's slower than options classes", "ASP.NET Core requires it everywhere"], 1, "Typed options."),
    q(E, "A required option is missing in production and the app starts anyway. How to prevent?", ["Nothing — it can't be prevented", "[Required], annotations and ValidateOnStart()", "Log a warning when the value is missing", "Restart the app until it's set"], 1, "Fail fast."),
    q(E, "What's printed by config[\"Logging:LogLevel:Default\"] when not set?", ["Throws", "null", "\"\"", "Information"], 1, "Missing keys return null."),
    q(E, "Is appsettings.Production.json required?", ["Yes — production fails without it", "No — it's optional and loaded if present", "Only when running on Azure", "Only for Web API projects"], 1, "Optional overrides."),
    q(E, "What does builder.Configuration.AddJsonFile(\"custom.json\", optional: true) do?", ["Adds a JSON file that must exist at startup", "Adds a JSON source that may be missing", "Removes the default configuration sources", "Encrypts the custom file on the disk"], 1, "Custom sources."),
    q(E, "Command-line args override environment variables?", ["No — environment variables win", "Yes — they're added last by default", "Only in Development", "Never, in any setup"], 1, "Highest default precedence."),
    q(E, "How do you bind a configuration section to an object without DI?", ["It isn't possible without DI", "Configuration.GetSection(\"Smtp\").Get<SmtpOptions>()", "new SmtpOptions() reads it automatically", "Only through reflection by hand"], 1, "Get<T>."),
    q(E, "What's the benefit of ConnectionStrings as a section?", ["None — any section name works the same", "GetConnectionString relies on it by convention", "It makes connections faster", "It's required by every database"], 1, "Convention."),
    q(E, "Logging levels are usually configured where?", ["In code only, at application startup", "The Logging section in configuration", "In each view, per page that logs", "In web.config only, like classic ASP"], 1, "Configurable."),
    q(E, "Which interface fits a singleton cache that must react to TTL config changes?", ["IOptions<T> injected once", "IOptionsMonitor with OnChange", "IOptionsSnapshot<T> per request", "IConfiguration read once at start"], 1, "Change notifications."),
  ],
};
