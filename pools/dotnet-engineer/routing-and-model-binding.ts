import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Conventional Routing";
const B = "Attribute Routing and Constraints";
const C = "Model Binding Sources";
const D = "Over-Posting and Custom Model Binders";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "routing-and-model-binding",
  idPrefix: "net.route",
  questions: [
    q(A, "What does the default route template {controller=Home}/{action=Index}/{id?} do?", ["Nothing", "Maps URLs like /Products/Details/5 to ProductsController.Details(5)", "Only maps APIs", "Disables routing"], 1, "Conventional routing."),
    q(A, "What does /Products map to with the default route?", ["Nothing", "ProductsController.Index", "HomeController.Products", "An error"], 1, "Default action."),
    q(A, "What does the ? in {id?} mean?", ["Required", "The segment is optional", "Any type", "A query string"], 1, "Optional parameter."),
    q(A, "Where is conventional routing configured in a minimal-hosting app?", ["web.config", "app.MapControllerRoute(...) in Program.cs", "The controller", "appsettings.json"], 1, "Endpoint routing."),
    q(A, "What does app.MapDefaultControllerRoute() set up?", ["APIs only", "The standard {controller=Home}/{action=Index}/{id?} route", "Static files", "Razor Pages"], 1, "Shortcut."),
    q(A, "Which suffix does MVC drop from controller class names in URLs?", ["Api", "Controller", "Mvc", "Page"], 1, "ProductsController → /Products."),
    q(A, "How are multiple conventional routes matched?", ["Randomly", "In the order they're registered, most specific first", "Alphabetically", "Last wins"], 1, "Order matters."),
    q(A, "What does a catch-all parameter {*slug} match?", ["One segment", "The rest of the path, including slashes", "Nothing", "Query strings"], 1, "Catch-all."),
    q(B, "What does [Route(\"api/orders\")] on a controller do?", ["Nothing", "Sets the route prefix for its actions", "Disables actions", "Adds auth"], 1, "Attribute routing."),
    q(B, "What does [HttpGet(\"{id:int}\")] do?", ["Accepts any id", "Matches GET requests where id is an integer", "Matches POST", "Sets a default"], 1, "Route constraint."),
    q(B, "What happens to /orders/abc for a route {id:int}?", ["id = 0", "It doesn't match that route (often 404)", "Throws", "id = \"abc\""], 1, "Constraint fails."),
    q(B, "What does the [controller] token in [Route(\"api/[controller]\")] become?", ["\"controller\"", "The controller name without the suffix", "The action", "Nothing"], 1, "Token replacement."),
    q(B, "Which constraint restricts a segment to a GUID?", ["{id:int}", "{id:guid}", "{id:alpha}", "{id:bool}"], 1, "Type constraint."),
    q(B, "What does {page:min(1)} enforce?", ["Max 1", "page must be at least 1", "Optional", "String"], 1, "Range constraint."),
    q(B, "Are route constraints meant for input validation?", ["Yes", "No — they disambiguate routes; validate input in the action/model", "Always", "Only for APIs"], 1, "Use validation for rules."),
    q(B, "Why is attribute routing standard for APIs?", ["Required", "Each endpoint's URL is explicit and next to the code", "Faster", "Security"], 1, "Clarity."),
    q(B, "What does [HttpPost] without a template add to the controller route?", ["A segment", "Nothing — it matches POST on the controller's route", "/post", "An id"], 1, "Verb only."),
    q(B, "Can you combine attribute routes on the same action?", ["No", "Yes — multiple [Route] or [HttpGet] templates", "Only two", "Only in MVC 5"], 1, "Aliases."),
    q(C, "Where does [FromRoute] read a value from?", ["The body", "The URL path segments", "Headers", "Query string"], 1, "Route values."),
    q(C, "Where does [FromQuery] read a value from?", ["The path", "The query string (?page=2)", "The body", "Cookies"], 1, "Query."),
    q(C, "Where does [FromBody] read from?", ["Query", "The request body, deserialised (e.g. JSON)", "Headers", "Route"], 1, "Body."),
    q(C, "How many [FromBody] parameters can an action have?", ["Unlimited", "One", "Two", "None"], 1, "The body is read once."),
    q(C, "What does [FromHeader(Name = \"X-Tenant\")] bind?", ["A cookie", "That request header", "The body", "The route"], 1, "Headers."),
    q(C, "What does [FromForm] bind?", ["JSON", "Form fields from a posted HTML form", "Headers", "Query"], 1, "Form data."),
    q(C, "In an [ApiController], where are complex type parameters bound from by default?", ["Query", "The body", "Route", "Headers"], 1, "Binding source inference."),
    q(C, "What does [FromServices] do on an action parameter?", ["Binds from the body", "Resolves the parameter from dependency injection", "Reads config", "Nothing"], 1, "Per-action DI."),
    q(C, "Where can you check whether binding or validation failed?", ["Request.Body", "ModelState.IsValid", "HttpContext.Items", "Response"], 1, "ModelState."),
    q(C, "How does model binding handle ?ids=1&ids=2 for int[] ids?", ["Takes the first", "Binds both into the array", "Error", "Takes the last"], 1, "Collections bind."),
    q(D, "What is over-posting (mass assignment)?", ["Too many requests", "A client sets properties it shouldn't (e.g. IsAdmin) because the bound model exposes them", "Large bodies", "Duplicate posts"], 1, "Security issue."),
    q(D, "What's the best defence against over-posting?", ["Bigger servers", "Bind to a view model/DTO containing only allowed fields", "Use GET", "Turn off validation"], 1, "Separate input models."),
    q(D, "What does [Bind(\"Name,Email\")] do?", ["Renames", "Limits which properties model binding will set", "Validates", "Encrypts"], 1, "Allow-list (DTOs are preferred)."),
    q(D, "Why not bind directly to EF entity classes from forms?", ["Speed", "Clients could set fields like Id, Role or navigation properties", "Not allowed", "No reason"], 1, "Over-posting risk."),
    q(D, "What does a custom IModelBinder let you do?", ["Route", "Control how a parameter is created from request data, e.g. parsing a custom format", "Authorise", "Log"], 1, "Custom binding."),
    q(D, "What's a lighter alternative to a custom binder for simple types?", ["None", "Implement TryParse on the type (or a TypeConverter)", "Middleware", "Filters"], 1, "Supported for route/query values."),
    q(D, "Which attribute marks a property not to be bound?", ["[Required]", "[BindNever]", "[FromBody]", "[Key]"], 1, "Exclude from binding."),
    q(D, "Where should mapping from DTO to entity happen?", ["In the view", "In the controller or service after validation", "In the route", "In middleware"], 1, "Explicit mapping."),
    q(E, "A route has {id:int} but the client sends /orders/5.0. Result?", ["Matches", "No match — 5.0 isn't an int", "Rounds", "Throws"], 1, "Constraint mismatch."),
    q(E, "Two actions match the same route and verb. Result?", ["First wins", "AmbiguousMatchException at runtime", "Both run", "404"], 1, "Make routes unique."),
    q(E, "Posting JSON to an action with a complex parameter but no [FromBody] in plain MVC. Result?", ["Binds", "Properties come back empty — MVC looks at form/query by default", "Throws", "500"], 1, "Add [FromBody] or [ApiController]."),
    q(E, "Why is ModelState.IsValid false with no visible error?", ["Bug", "A binding failure (e.g. text into an int) adds a model error", "Cache", "Routing"], 1, "Inspect ModelState."),
    q(E, "A parameter named orderId but the route segment is {id}. Result?", ["Binds", "orderId isn't bound from the route (gets its default)", "Throws", "404"], 1, "Names must match (or use [FromRoute(Name = \"id\")])."),
    q(E, "Using [FromBody] on a GET request. Concern?", ["Fine", "GET bodies are unusual and often dropped by clients/proxies — use the query string", "Faster", "Required"], 1, "Avoid GET bodies."),
    q(E, "Routes are case-sensitive in ASP.NET Core?", ["Yes", "No — matching is case-insensitive by default", "Only APIs", "Only Linux"], 1, "Case-insensitive."),
    q(E, "A required route value is missing. Typical result?", ["Default value", "404 — the route doesn't match", "500", "Redirect"], 1, "No match."),
    q(E, "Why keep route templates and links generated with Url.Action / tag helpers?", ["Style", "Changing a route updates every generated link", "Required", "Faster"], 1, "Avoid hard-coded URLs."),
    q(E, "What does [ApiController] add for invalid models?", ["Nothing", "Automatic 400 responses with validation details", "Redirects", "Logging"], 1, "Automatic validation response."),
    q(E, "What does LinkGenerator help with?", ["Routing incoming requests", "Generating URLs outside controllers (e.g. in services)", "Validation", "Auth"], 1, "Outbound URLs."),
    q(E, "Where does endpoint routing decide which endpoint will run?", ["After the action", "UseRouting middleware, before authorization", "In the view", "In Program.Main only"], 1, "Pipeline order."),
    q(E, "What does a route like api/orders/{orderId}/items/{itemId} express?", ["Nothing", "A nested resource: an item belonging to an order", "Two separate APIs", "A query"], 1, "Hierarchical URLs."),
    q(E, "Binding a DateTime from the query string uses which culture?", ["The user's", "Invariant culture — use ISO formats like 2026-12-08", "Server locale always", "Random"], 1, "Avoid ambiguous formats."),
  ],
};
