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
    q(A, "What does the default route template {controller=Home}/{action=Index}/{id?} do?", ["Nothing until each controller adds its own route", "Maps /Products/Details/5 to ProductsController.Details(5)", "Maps API controllers only, never MVC controllers", "Disables attribute routing across the whole app"], 1, "Conventional routing."),
    q(A, "What does /Products map to with the default route?", ["Nothing", "ProductsController.Index", "HomeController.Products", "An error"], 1, "Default action."),
    q(A, "What does the ? in {id?} mean?", ["The segment is required in every URL", "The segment is optional", "The segment can be of any type", "The value comes from the query string"], 1, "Optional parameter."),
    q(A, "Where is conventional routing configured in a minimal-hosting app?", ["In web.config, under routing", "app.MapControllerRoute(...) in Program.cs", "In each controller, with attributes", "In appsettings.json, under Routes"], 1, "Endpoint routing."),
    q(A, "What does app.MapDefaultControllerRoute() set up?", ["A route for API controllers only", "The standard {controller=Home}/{action=Index}/{id?} route", "A route that serves static files from wwwroot", "A route for Razor Pages in the Pages folder"], 1, "Shortcut."),
    q(A, "Which suffix does MVC drop from controller class names in URLs?", ["Api", "Controller", "Mvc", "Page"], 1, "ProductsController → /Products."),
    q(A, "How are multiple conventional routes matched?", ["Randomly, chosen per request", "In registration order, most specific first", "Alphabetically by route name", "The last registered route always wins"], 1, "Order matters."),
    q(A, "What does a catch-all parameter {*slug} match?", ["Exactly one path segment", "The rest of the path, including slashes", "Nothing unless a constraint is set", "The query string only"], 1, "Catch-all."),
    q(B, "What does [Route(\"api/orders\")] on a controller do?", ["Nothing unless actions add attributes", "Sets the route prefix for its actions", "Disables conventional routes for the app", "Adds authorization to its actions"], 1, "Attribute routing."),
    q(B, "What does [HttpGet(\"{id:int}\")] do?", ["Accepts an id of any type at all", "Matches GET requests where id is an integer", "Matches POST requests with an integer id", "Sets a default value for id"], 1, "Route constraint."),
    q(B, "What happens to /orders/abc for a route {id:int}?", ["id is bound as 0 and the action runs", "It doesn't match the route (often 404)", "An exception is thrown during binding", "id is bound as the string \"abc\""], 1, "Constraint fails."),
    q(B, "What does the [controller] token in [Route(\"api/[controller]\")] become?", ["The literal word \"controller\", unchanged", "The controller's name, minus \"Controller\"", "The current action's name, in lower case", "Nothing — the token is removed from the URL"], 1, "Token replacement."),
    q(B, "Which constraint restricts a segment to a GUID?", ["{id:int}", "{id:guid}", "{id:alpha}", "{id:bool}"], 1, "Type constraint."),
    q(B, "What does {page:min(1)} enforce?", ["page can be at most 1", "page must be at least 1", "page becomes optional", "page must be a string"], 1, "Range constraint."),
    q(B, "Are route constraints meant for input validation?", ["Yes — they replace model validation", "No — they pick routes; validate elsewhere", "Always, for every input in the app", "Only for API controllers"], 1, "Use validation for rules."),
    q(B, "Why is attribute routing standard for APIs?", ["ASP.NET Core requires it for APIs", "Each URL is explicit and sits next to the code", "It's faster than conventional routing", "It adds security checks to each endpoint"], 1, "Clarity."),
    q(B, "What does [HttpPost] without a template add to the controller route?", ["A \"post\" segment added to the route", "Nothing — it's POST on the controller route", "An /{id} segment added to the route", "A query string parameter for the action"], 1, "Verb only."),
    q(B, "Can you combine attribute routes on the same action?", ["No — only one route per action is allowed", "Yes — several [Route]/[HttpGet] templates", "Only two templates per action at most", "Only in classic ASP.NET MVC 5 projects"], 1, "Aliases."),
    q(C, "Where does [FromRoute] read a value from?", ["The request body", "The URL path segments", "The request headers", "The query string"], 1, "Route values."),
    q(C, "Where does [FromQuery] read a value from?", ["The URL path segments", "The query string (?page=2)", "The request body", "The request cookies"], 1, "Query."),
    q(C, "Where does [FromBody] read from?", ["The query string values in the URL", "The body, deserialised (e.g. JSON)", "The request headers sent by the client", "The route values matched from the URL"], 1, "Body."),
    q(C, "How many [FromBody] parameters can an action have?", ["Unlimited", "One", "Two", "None"], 1, "The body is read once."),
    q(C, "What does [FromHeader(Name = \"X-Tenant\")] bind?", ["A cookie named X-Tenant", "That request header", "A field in the request body", "A segment of the route"], 1, "Headers."),
    q(C, "What does [FromForm] bind?", ["A JSON body sent by fetch", "Form fields from a posted HTML form", "Request headers set by the browser", "Values from the query string"], 1, "Form data."),
    q(C, "In an [ApiController], where are complex type parameters bound from by default?", ["Query", "The body", "Route", "Headers"], 1, "Binding source inference."),
    q(C, "What does [FromServices] do on an action parameter?", ["Binds the parameter from the request body", "Resolves the parameter from dependency injection", "Reads the parameter from configuration", "Nothing — it's ignored by MVC"], 1, "Per-action DI."),
    q(C, "Where can you check whether binding or validation failed?", ["Request.Body", "ModelState.IsValid", "HttpContext.Items", "Response"], 1, "ModelState."),
    q(C, "How does model binding handle ?ids=1&ids=2 for int[] ids?", ["It takes the first value only", "It binds both into the array", "It throws a binding error", "It takes the last value only"], 1, "Collections bind."),
    q(D, "What is over-posting (mass assignment)?", ["Too many requests from one client", "A client sets fields it shouldn't, e.g. IsAdmin", "Request bodies that are larger than allowed", "The same form being posted twice in a row"], 1, "Security issue."),
    q(D, "What's the best defence against over-posting?", ["Bigger servers to handle the extra data", "Bind to a view model/DTO with only allowed fields", "Use GET instead of POST for forms", "Turn off model validation for the action"], 1, "Separate input models."),
    q(D, "What does [Bind(\"Name,Email\")] do?", ["Renames the properties as they bind", "Limits which properties binding sets", "Validates the named properties first", "Encrypts the named properties' values"], 1, "Allow-list (DTOs are preferred)."),
    q(D, "Why not bind directly to EF entity classes from forms?", ["It's slower than binding to DTOs", "Clients could set fields like Id, Role or navigation properties", "ASP.NET Core doesn't allow binding to entities at all", "There's no real reason to avoid it"], 1, "Over-posting risk."),
    q(D, "What does a custom IModelBinder let you do?", ["Route requests to the right action", "Control how a parameter is built from request data", "Authorise access to the parameter's value", "Log each parameter as it's bound"], 1, "Custom binding."),
    q(D, "What's a lighter alternative to a custom binder for simple types?", ["None — a custom binder is required", "A TryParse method (or a TypeConverter)", "Write middleware that parses the value", "Add a filter that converts the value"], 1, "Supported for route/query values."),
    q(D, "Which attribute marks a property not to be bound?", ["[Required]", "[BindNever]", "[FromBody]", "[Key]"], 1, "Exclude from binding."),
    q(D, "Where should mapping from DTO to entity happen?", ["In the view, just before the page renders", "In the controller or service, after validation", "In the route template, as default values", "In middleware that runs before MVC starts"], 1, "Explicit mapping."),
    q(E, "A route has {id:int} but the client sends /orders/5.0. Result?", ["It matches and binds 5", "No match — 5.0 isn't an int", "It rounds to 5 and matches", "An exception is thrown"], 1, "Constraint mismatch."),
    q(E, "Two actions match the same route and verb. Result?", ["The first registered action wins", "AmbiguousMatchException at runtime", "Both actions run in order", "A 404 is returned"], 1, "Make routes unique."),
    q(E, "Posting JSON to an action with a complex parameter but no [FromBody] in plain MVC. Result?", ["It binds from the JSON body anyway", "Properties are empty; MVC reads form/query", "An exception is thrown for the JSON body", "A 500 error is returned to the client"], 1, "Add [FromBody] or [ApiController]."),
    q(E, "Why is ModelState.IsValid false with no visible error?", ["A bug in the validation pipeline", "A binding failure, e.g. text into an int", "The ModelState is cached from before", "A routing error for the action"], 1, "Inspect ModelState."),
    q(E, "A parameter named orderId but the route segment is {id}. Result?", ["It binds from the route anyway", "orderId isn't bound; it gets its default", "An exception is thrown at startup", "The request returns 404"], 1, "Names must match (or use [FromRoute(Name = \"id\")])."),
    q(E, "Using [FromBody] on a GET request. Concern?", ["It's fine — GET bodies are standard", "GET bodies are often dropped; use the query", "It's faster than the query string", "HTTP requires bodies on GET"], 1, "Avoid GET bodies."),
    q(E, "Routes are case-sensitive in ASP.NET Core?", ["Yes — routes are strictly case-sensitive", "No — matching is case-insensitive", "Only for API controllers, not MVC ones", "Only when hosted on Linux servers"], 1, "Case-insensitive."),
    q(E, "A required route value is missing. Typical result?", ["The parameter gets its default value", "404 — the route doesn't match", "500 — the action throws", "A redirect to the default route"], 1, "No match."),
    q(E, "Why keep route templates and links generated with Url.Action / tag helpers?", ["It's only a style preference", "Changing a route updates every generated link", "ASP.NET Core requires generated links", "Generated links are faster to render"], 1, "Avoid hard-coded URLs."),
    q(E, "What does [ApiController] add for invalid models?", ["Nothing — you must check ModelState", "Automatic 400s with validation details", "Redirects to an error page", "Logs the errors and continues"], 1, "Automatic validation response."),
    q(E, "What does LinkGenerator help with?", ["Routing incoming requests to actions", "Generating URLs outside controllers", "Validating route values", "Authorising route access"], 1, "Outbound URLs."),
    q(E, "Where does endpoint routing decide which endpoint will run?", ["After the action has already finished running", "UseRouting, before authorization runs", "In the view, while the page is rendering", "In Program.Main only, once at startup"], 1, "Pipeline order."),
    q(E, "What does a route like api/orders/{orderId}/items/{itemId} express?", ["Nothing beyond two separate ids", "A nested item belonging to an order", "Two separate APIs on one controller", "A query string with two parameters"], 1, "Hierarchical URLs."),
    q(E, "Binding a DateTime from the query string uses which culture?", ["The user's culture from the browser", "Invariant culture — use ISO dates", "The server's locale, always", "A random culture per request"], 1, "Avoid ambiguous formats."),
  ],
};
