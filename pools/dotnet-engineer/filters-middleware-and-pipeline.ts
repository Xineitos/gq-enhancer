import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "The Middleware Pipeline";
const B = "Writing Middleware";
const C = "MVC Filters and Their Order";
const D = "Exception and Result Filters";
const E = "Middleware or Filter? Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "filters-middleware-and-pipeline",
  idPrefix: "net.mw",
  questions: [
    q(A, "What is middleware in ASP.NET Core?", ["A database", "Components that form a pipeline; each can handle the request, call the next, and act on the response", "A controller", "A view"], 1, "Request pipeline."),
    q(A, "In what order does middleware run?", ["Random", "In the order it's added in Program.cs; the response flows back in reverse", "Alphabetical", "Last added first"], 1, "Order matters."),
    q(A, "What does short-circuiting mean?", ["Crashing", "A middleware returns a response without calling next", "Skipping logging", "Caching"], 1, "e.g. static files."),
    q(A, "Why must UseAuthentication come before UseAuthorization?", ["Style", "Authorization needs to know who the user is", "Speed", "No reason"], 1, "Identity first."),
    q(A, "Where should exception-handling middleware go?", ["Last", "Early in the pipeline so it catches errors from everything after it", "After endpoints", "Anywhere"], 1, "Wrap the rest."),
    q(A, "What does UseStaticFiles typically do?", ["Compresses", "Serves files from wwwroot and short-circuits the pipeline for them", "Auth", "Routing"], 1, "Static content."),
    q(A, "What does UseRouting do?", ["Runs controllers", "Matches the request to an endpoint so later middleware can see it", "Serves files", "Auth"], 1, "Endpoint selection."),
    q(A, "What runs the selected endpoint (e.g. a controller action)?", ["UseRouting", "The endpoint middleware (MapControllers / app.Run at the end)", "UseStaticFiles", "UseHttpsRedirection"], 1, "Terminal step."),
    q(A, "What does app.Use differ from app.Run?", ["Same", "Use can call next; Run is terminal and never calls next", "Run calls next", "Use is terminal"], 1, "Terminal vs pass-through."),
    q(A, "What does app.Map(\"/health\", ...) do?", ["Nothing", "Branches the pipeline for requests starting with that path", "Logs", "Redirects"], 1, "Branching."),
    q(B, "Which is inline middleware?", ["app.Use(async (context, next) => { ...; await next(context); ...; })", "services.AddMvc()", "[Authorize]", "@section"], 0, "Lambda middleware."),
    q(B, "What does a middleware class need?", ["Inheritance from Controller", "A constructor taking RequestDelegate next and an InvokeAsync(HttpContext) method", "An interface only", "A view"], 1, "Convention-based middleware."),
    q(B, "How do you add a custom middleware class?", ["services.Add", "app.UseMiddleware<TimingMiddleware>()", "[Middleware]", "web.config"], 1, "Register in the pipeline."),
    q(B, "Middleware classes are created once. How should they get scoped services like a DbContext?", ["Constructor", "As parameters of InvokeAsync, resolved per request", "Static fields", "Not possible"], 1, "Avoid captive dependencies."),
    q(B, "What does code after await next(context) run on?", ["Before the request", "The response, after later middleware has run", "Never", "Startup"], 1, "Post-processing."),
    q(B, "Why can't you modify response headers after the response has started?", ["Bug", "Headers are already sent to the client", "Security", "Caching"], 1, "Use Response.OnStarting."),
    q(B, "What's a good use for custom middleware?", ["Business logic per action", "Cross-cutting concerns for every request: logging, timing, correlation ids", "Rendering views", "Model validation"], 1, "Pipeline-wide."),
    q(B, "What does IMiddleware add over convention-based middleware?", ["Nothing", "Middleware resolved from DI per request (factory-based)", "Speed", "Ordering"], 1, "Register it as a service."),
    q(C, "Which MVC filter type runs first?", ["Action", "Authorization filters", "Result", "Exception"], 1, "Order: authorization, resource, action, exception, result."),
    q(C, "What do action filters run around?", ["The whole pipeline", "The action method execution (OnActionExecuting / OnActionExecuted)", "Static files", "Routing"], 1, "Around actions."),
    q(C, "What does a resource filter run around?", ["Only the result", "Most of the MVC pipeline, including model binding — useful for caching", "Middleware", "Views"], 1, "Early in MVC."),
    q(C, "At what levels can filters be applied?", ["Only global", "Global, controller and action", "Only action", "Only middleware"], 1, "Scope."),
    q(C, "How can an action filter short-circuit?", ["Throw", "Set context.Result in OnActionExecuting", "Return false", "Call next twice"], 1, "Skip the action."),
    q(C, "How do filters get services from DI?", ["new", "[ServiceFilter(typeof(AuditFilter))] or [TypeFilter]", "Static", "Not possible"], 1, "DI-friendly filters."),
    q(C, "Do filters have access to model-bound action arguments?", ["No", "Yes — action filters see ActionArguments", "Only exceptions", "Only results"], 1, "MVC context."),
    q(C, "What's the async version of an action filter?", ["IAsyncActionFilter with OnActionExecutionAsync", "IActionFilterAsync", "Task filter", "None"], 0, "Async filters."),
    q(D, "What does an exception filter handle?", ["All app exceptions", "Unhandled exceptions thrown in MVC actions and filters", "Startup errors", "Middleware errors"], 1, "MVC-scoped."),
    q(D, "Does an exception filter catch errors from middleware before MVC?", ["Yes", "No — use exception-handling middleware for that", "Sometimes", "Only 404s"], 1, "Different scopes."),
    q(D, "What does a result filter run around?", ["The action", "The execution of the action result (e.g. rendering a view)", "Routing", "Auth"], 1, "Result execution."),
    q(D, "How does an exception filter mark an exception as handled?", ["Return true", "Set context.ExceptionHandled = true (and usually context.Result)", "Rethrow", "Log"], 1, "Handled flag."),
    q(D, "What's a common use of a result filter?", ["Auth", "Adding headers or wrapping responses consistently", "Model binding", "Routing"], 1, "Response shaping."),
    q(D, "Which is preferred for app-wide error handling in ASP.NET Core?", ["Exception filters only", "Exception handler middleware (UseExceptionHandler) / IExceptionHandler", "try/catch in every action", "Views"], 1, "Covers everything."),
    q(E, "Middleware or filter: logging every HTTP request including static files?", ["Filter", "Middleware", "Neither", "Both required"], 1, "Pipeline-wide."),
    q(E, "Middleware or filter: validating model state for certain controllers?", ["Middleware", "Action filter", "Neither", "Static files"], 1, "Needs MVC context."),
    q(E, "Why do filters know about action arguments but middleware doesn't?", ["Bug", "Filters run inside MVC after model binding; middleware runs before MVC", "Speed", "Security"], 1, "Different layers."),
    q(E, "UseAuthorization is added before UseRouting. Problem?", ["None", "Authorization can't see the endpoint's [Authorize] metadata", "Faster", "Logs only"], 1, "Order matters."),
    q(E, "A middleware forgets to call next. Result?", ["Nothing", "Requests stop there and later middleware/endpoints never run", "Faster", "Error page"], 1, "Unintended short-circuit."),
    q(E, "Injecting a scoped DbContext into a middleware constructor. Problem?", ["None", "Captive dependency — the middleware is a singleton, so the context lives forever", "Faster", "Required"], 1, "Inject in InvokeAsync."),
    q(E, "Exception handler placed after MapControllers. Effect?", ["Works", "It won't catch exceptions from the endpoints", "Faster", "Nothing"], 1, "Place it early."),
    q(E, "Writing to the response then calling next. Risk?", ["None", "Later middleware may try to change headers after the response started", "Faster", "Caching"], 1, "Don't write and continue."),
    q(E, "What does UseHttpsRedirection do?", ["Encrypts", "Redirects HTTP requests to HTTPS", "Auth", "Static files"], 1, "Transport."),
    q(E, "What does UseCors need to be placed relative to UseRouting and UseAuthorization?", ["Anywhere", "After UseRouting and before UseAuthorization (for endpoint routing)", "First always", "Last"], 1, "Documented order."),
    q(E, "Where should response compression middleware go?", ["Last", "Early, before middleware that writes responses", "After endpoints", "Anywhere"], 1, "Wrap writers."),
    q(E, "A global action filter adds audit logs. Where's it registered?", ["Program.cs: services.AddControllers(o => o.Filters.Add<AuditFilter>())", "web.config", "Each view", "Middleware"], 0, "Global filters."),
    q(E, "What's the lifetime of a filter instance added with Filters.Add(new MyFilter())?", ["Per request", "A single instance shared by all requests", "Per action", "Scoped"], 1, "Avoid per-request state."),
    q(E, "Why not put business logic in middleware?", ["Faster", "It runs for every request and lacks MVC context — keep it in services", "Required", "Style"], 1, "Separation."),
    q(E, "Which runs for a request to /css/site.css when UseStaticFiles is before routing?", ["Controllers", "Only the middleware before and including UseStaticFiles", "All filters", "Authorization"], 1, "Short-circuited."),
    q(E, "What does Response.OnStarting let you do?", ["Start the request", "Run a callback just before headers are sent, e.g. add a header", "Cancel", "Log"], 1, "Late header changes."),
    q(E, "Which is executed for every request regardless of route: middleware or MVC filters?", ["Filters", "Middleware (unless short-circuited)", "Neither", "Both"], 1, "Filters only for MVC endpoints."),
    q(E, "What does UseWhen allow?", ["Nothing", "Conditionally adding middleware to the main pipeline for matching requests", "Routing", "Auth"], 1, "Conditional branch that rejoins."),
  ],
};
