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
    q(A, "Which configuration sources does the default host load?", ["Only appsettings.json", "appsettings.json, appsettings.{Environment}.json, user secrets (dev), environment variables and command-line args", "Only environment variables", "web.config"], 1, "Layered sources."),
    q(A, "Which source wins when the same key is set in several places?", ["The first loaded", "The last one added (command line > environment variables > appsettings files)", "Random", "appsettings.json always"], 1, "Later overrides earlier."),
    q(A, "How does an environment variable map to a nested key like ConnectionStrings:Default?", ["ConnectionStrings.Default", "ConnectionStrings__Default (double underscore)", "CONNECTIONSTRINGS-DEFAULT", "Not possible"], 1, "__ means :."),
    q(A, "What does appsettings.Development.json do?", ["Nothing", "Overrides settings when ASPNETCORE_ENVIRONMENT is Development", "Required", "Production only"], 1, "Environment-specific."),
    q(A, "Where should development secrets like API keys go?", ["appsettings.json in git", "User Secrets (dotnet user-secrets) locally; a vault or environment variables in production", "Source code", "Views"], 1, "Keep secrets out of git."),
    q(A, "How do you read a single value?", ["config.Read()", "builder.Configuration[\"Smtp:Host\"]", "Environment.Get()", "AppSettings.Host"], 1, "Indexer with : path."),
    q(A, "What does GetConnectionString(\"Default\") read?", ["Any key", "ConnectionStrings:Default", "DefaultConnection only", "web.config"], 1, "Helper."),
    q(A, "Which service provides secrets from Azure in production?", ["appsettings", "Azure Key Vault configuration provider", "User Secrets", "Cookies"], 1, "Vault integration."),
    q(A, "What sets the current environment name?", ["The machine name", "The ASPNETCORE_ENVIRONMENT (or DOTNET_ENVIRONMENT) variable", "appsettings.json", "The project name"], 1, "Defaults to Production."),
    q(A, "Are User Secrets used in production?", ["Yes", "No — they're a development-only convenience", "Only on Azure", "Only for APIs"], 1, "Not for production."),
    q(B, "What is the options pattern?", ["Command-line flags", "Binding a configuration section to a strongly typed class, e.g. SmtpOptions", "A design pattern for UI", "Caching"], 1, "Typed settings."),
    q(B, "How do you bind a section to an options class?", ["Manually always", "builder.Services.Configure<SmtpOptions>(builder.Configuration.GetSection(\"Smtp\"))", "[Bind]", "appsettings only"], 1, "Configure<T>."),
    q(B, "How does a service consume options?", ["Static class", "Inject IOptions<SmtpOptions> and read .Value", "ViewBag", "config[\"...\"] only"], 1, "Strongly typed."),
    q(B, "What's a benefit of the options pattern over reading strings directly?", ["None", "Type safety, defaults, validation and grouping related settings", "Faster", "Required"], 1, "Maintainability."),
    q(B, "What does builder.Services.AddOptions<SmtpOptions>().Bind(section) provide?", ["Nothing more", "A builder for chaining validation like ValidateDataAnnotations()", "Errors", "Caching"], 1, "Fluent setup."),
    q(B, "Must options classes have a public parameterless constructor?", ["No", "Yes — the binder creates the instance and sets properties", "Only records", "Only structs"], 1, "Binder requirement."),
    q(B, "What happens if a config key doesn't match any property?", ["Throws", "It's ignored", "Creates a property", "Crashes"], 1, "Silent by default (ErrorOnUnknownConfiguration can change that)."),
    q(B, "How do you give an options property a default value?", ["Not possible", "Initialise it in the class (e.g. public int Port { get; set; } = 25;)", "In views", "Via DI"], 1, "Class defaults."),
    q(C, "What lifetime is IOptions<T>?", ["Scoped", "Singleton — values are read once and never change", "Transient", "Per thread"], 1, "Static after startup."),
    q(C, "What does IOptionsSnapshot<T> give you?", ["Live values always", "Values recomputed once per request (scoped), picking up config changes", "Singleton values", "Nothing"], 1, "Per-request snapshot."),
    q(C, "What does IOptionsMonitor<T> give you?", ["Per-request values", "The current value at any time plus change notifications (OnChange); usable in singletons", "Startup values only", "Nothing"], 1, "Live updates."),
    q(C, "Which can you inject into a singleton to see config changes?", ["IOptionsSnapshot", "IOptionsMonitor", "IOptions", "None"], 1, "Snapshot is scoped."),
    q(C, "What does reloadOnChange: true on a JSON file do?", ["Nothing", "Reloads configuration when the file changes", "Locks the file", "Encrypts"], 1, "Hot reload of settings."),
    q(C, "What are named options?", ["Keyed services", "Several configurations of the same options type, e.g. Configure<SmtpOptions>(\"Backup\", ...)", "Environment names", "Secrets"], 1, "Get(name) on snapshot/monitor."),
    q(C, "Injecting IOptionsSnapshot into a singleton. Result?", ["Works", "Error — a singleton can't consume a scoped service", "Faster", "Values freeze"], 1, "Captive dependency."),
    q(D, "How do you validate options with data annotations?", ["Not possible", "AddOptions<T>().Bind(...).ValidateDataAnnotations()", "In the view", "Middleware"], 1, "Annotation validation."),
    q(D, "What does ValidateOnStart() add?", ["Nothing", "Runs validation when the app starts, failing fast on bad config", "Validates every request", "Logs"], 1, "Fail fast."),
    q(D, "How do you add a custom validation rule?", ["Not possible", ".Validate(o => o.Port > 0, \"Port must be positive\")", "A filter", "A view"], 1, "Lambda validation."),
    q(D, "What does IValidateOptions<T> allow?", ["Nothing", "A class-based validator with access to DI services", "Binding", "Reloading"], 1, "Complex validation."),
    q(D, "When does options validation run by default without ValidateOnStart?", ["At startup", "The first time the options value is requested", "Never", "On shutdown"], 1, "Lazy validation."),
    q(D, "Why validate configuration at startup?", ["Style", "Catch missing or wrong settings before users hit the broken feature", "Speed", "Required"], 1, "Fail fast."),
    q(D, "What exception signals invalid options?", ["ArgumentException", "OptionsValidationException", "ConfigException", "FormatException"], 1, "Includes failure messages."),
    q(E, "A connection string is committed to appsettings.json in git. Problem?", ["None", "Anyone with repo access sees the secret", "Faster", "Required"], 1, "Use secrets/vault."),
    q(E, "An environment variable for Smtp:Host isn't picked up. Likely cause?", ["Bug", "It was named Smtp:Host or Smtp.Host instead of Smtp__Host", "Caching", "DI"], 1, "Use double underscores."),
    q(E, "Config changes aren't seen by a service using IOptions<T>. Why?", ["Bug", "IOptions values are fixed after first read — use IOptionsSnapshot or IOptionsMonitor", "Cache", "File locked"], 1, "Pick the right interface."),
    q(E, "Reading configuration strings everywhere with config[\"...\"]. Downside?", ["None", "Typos aren't caught, and there's no typing or validation", "Faster", "Required"], 1, "Use options classes."),
    q(E, "Production behaves differently from your machine. A first check?", ["Reinstall", "Which environment is set and which config sources/overrides apply", "CSS", "DNS"], 1, "Environment differences."),
    q(E, "A property named SMTPHost doesn't bind from key SmtpHost. Why?", ["Case", "Names must match ignoring case — SMTPHost vs SmtpHost differ in letters", "Binding is broken", "Order"], 1, "Binding is case-insensitive but spelling must match."),
    q(E, "Using IOptionsMonitor but forgetting reloadOnChange. Effect?", ["Updates anyway", "File edits aren't picked up", "Throws", "Faster"], 1, "Enable reloads."),
    q(E, "Where should feature flags live?", ["Hard-coded", "Configuration (or a feature-management library), so they can change without redeploying code", "Views", "Static fields"], 1, "Microsoft.FeatureManagement."),
    q(E, "Why not inject IConfiguration into every class?", ["Not allowed", "It spreads magic strings — prefer options classes per concern", "Slower", "Required"], 1, "Typed options."),
    q(E, "A required option is missing in production and the app starts anyway. How to prevent?", ["Nothing", "[Required] + ValidateDataAnnotations() + ValidateOnStart()", "Logs", "Restart"], 1, "Fail fast."),
    q(E, "What's printed by config[\"Logging:LogLevel:Default\"] when not set?", ["Throws", "null", "\"\"", "Information"], 1, "Missing keys return null."),
    q(E, "Is appsettings.Production.json required?", ["Yes", "No — it's optional and loaded if present", "Only on Azure", "Only for APIs"], 1, "Optional overrides."),
    q(E, "What does builder.Configuration.AddJsonFile(\"custom.json\", optional: true) do?", ["Required file", "Adds another JSON source that may be missing", "Removes defaults", "Encrypts"], 1, "Custom sources."),
    q(E, "Command-line args override environment variables?", ["No", "Yes — they're added last by default", "Only in dev", "Never"], 1, "Highest default precedence."),
    q(E, "How do you bind a configuration section to an object without DI?", ["Not possible", "builder.Configuration.GetSection(\"Smtp\").Get<SmtpOptions>()", "new SmtpOptions()", "Reflection only"], 1, "Get<T>."),
    q(E, "What's the benefit of ConnectionStrings as a section?", ["None", "Hosting platforms and helpers like GetConnectionString use it by convention", "Speed", "Required"], 1, "Convention."),
    q(E, "Logging levels are usually configured where?", ["Code only", "The Logging section in configuration", "Views", "web.config"], 1, "Configurable."),
    q(E, "Which interface fits a singleton cache that must react to TTL config changes?", ["IOptions", "IOptionsMonitor with OnChange", "IOptionsSnapshot", "IConfiguration only"], 1, "Change notifications."),
  ],
};
