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
    q(A, "What is middleware in ASP.NET Core?", ["A database layer that every request reads from", "Pipeline components that handle or pass on requests", "A controller that handles requests before the others", "A view that renders before the controller's own view"], 1, "Request pipeline."),
    q(A, "In what order does middleware run?", ["In a random order chosen at startup", "In the order added in Program.cs; responses flow back in reverse", "Alphabetically by middleware class name", "Last added runs first, on both the request and response"], 1, "Order matters."),
    q(A, "What does short-circuiting mean?", ["Crashing the request with an exception", "A middleware returns a response without calling next", "Skipping the logging middleware for a request", "Caching the response for later requests"], 1, "e.g. static files."),
    q(A, "Why must UseAuthentication come before UseAuthorization?", ["It's only a convention with no effect", "Authorization needs to know who the user is", "Authentication runs faster when it's first", "There's no reason; either order works"], 1, "Identity first."),
    q(A, "Where should exception-handling middleware go?", ["Last, after every other middleware", "Early, so it catches errors from what follows", "After the endpoints, so it sees results", "Anywhere — order doesn't affect it"], 1, "Wrap the rest."),
    q(A, "What does UseStaticFiles typically do?", ["Compresses every response from the app", "Serves files from wwwroot and short-circuits for them", "Authenticates requests for static content", "Routes requests to the matching controller"], 1, "Static content."),
    q(A, "What does UseRouting do?", ["Runs the matching controller action", "Matches the request to an endpoint", "Serves files from the wwwroot folder", "Authenticates the user from the cookie"], 1, "Endpoint selection."),
    q(A, "What runs the selected endpoint (e.g. a controller action)?", ["UseRouting, which runs the action directly", "The endpoint middleware (MapControllers) at the end", "UseStaticFiles, after checking for files", "UseHttpsRedirection, after the redirect"], 1, "Terminal step."),
    q(A, "What does app.Use differ from app.Run?", ["They're the same method with two names", "Use can call next; Run is terminal and never does", "Run can call next; Use is always terminal", "Use runs once at startup; Run runs per request"], 1, "Terminal vs pass-through."),
    q(A, "What does app.Map(\"/health\", ...) do?", ["Nothing unless a controller exists", "Branches the pipeline for that path prefix", "Logs every request made to that path", "Redirects requests for that path elsewhere"], 1, "Branching."),
    q(B, "Which is inline middleware?", ["app.Use(async (context, next) => { ...; await next(context); ...; })", "services.AddControllersWithViews(o => o.Filters.Add<Timer>())", "[Authorize] on a controller class", "@section Scripts { ... } in a Razor view"], 0, "Lambda middleware."),
    q(B, "What does a middleware class need?", ["Inheritance from the Controller base class", "A RequestDelegate ctor and InvokeAsync(HttpContext)", "An IMiddleware interface, with no constructor", "A matching Razor view for its output"], 1, "Convention-based middleware."),
    q(B, "How do you add a custom middleware class?", ["services.AddMiddleware<TimingMiddleware>()", "app.UseMiddleware<TimingMiddleware>()", "[Middleware(typeof(TimingMiddleware))]", "A <middleware> entry in web.config"], 1, "Register in the pipeline."),
    q(B, "Middleware classes are created once. How should they get scoped services like a DbContext?", ["Through the constructor, like any service", "As parameters of InvokeAsync, resolved per request", "Through static fields set at startup", "It isn't possible for middleware"], 1, "Avoid captive dependencies."),
    q(B, "What does code after await next(context) run on?", ["The request, before later middleware runs", "The response, after later middleware has run", "Nothing — that code never executes", "Application startup, once only"], 1, "Post-processing."),
    q(B, "Why can't you modify response headers after the response has started?", ["A bug in Kestrel's response handling", "The headers have already been sent", "Security rules block late changes", "Caching locks the headers in place"], 1, "Use Response.OnStarting."),
    q(B, "What's a good use for custom middleware?", ["Business logic that's specific to one action", "Cross-cutting concerns: logging, timing, correlation ids", "Rendering views for each controller", "Validating each action's model"], 1, "Pipeline-wide."),
    q(B, "What does IMiddleware add over convention-based middleware?", ["Nothing beyond convention-based middleware", "Middleware resolved from DI per request (factory-based)", "It always runs faster than convention-based middleware", "It controls the order middleware runs in"], 1, "Register it as a service."),
    q(C, "Which MVC filter type runs first?", ["Action filters", "Authorization filters", "Result filters", "Exception filters"], 1, "Order: authorization, resource, action, exception, result."),
    q(C, "What do action filters run around?", ["The whole request pipeline", "The action method's execution", "Static files being served", "Routing to the endpoint"], 1, "Around actions."),
    q(C, "What does a resource filter run around?", ["Only the action result's execution, after the action", "Most of MVC, including binding (good for caching)", "The middleware that runs before MVC starts", "Only the views as they're rendered to HTML"], 1, "Early in MVC."),
    q(C, "At what levels can filters be applied?", ["Only globally, for every action", "Global, controller and action", "Only on individual actions", "Only inside middleware"], 1, "Scope."),
    q(C, "How can an action filter short-circuit?", ["Throw an exception from the filter", "Set context.Result in OnActionExecuting", "Return false from the filter", "Call next twice in the filter"], 1, "Skip the action."),
    q(C, "How do filters get services from DI?", ["Create them with new inside the filter", "[ServiceFilter] or [TypeFilter] attributes", "Read them from static fields", "It isn't possible for filters"], 1, "DI-friendly filters."),
    q(C, "Do filters have access to model-bound action arguments?", ["No — filters run before binding", "Yes — action filters see ActionArguments", "Only exception filters can see them", "Only result filters can see them"], 1, "MVC context."),
    q(C, "What's the async version of an action filter?", ["IAsyncActionFilter with OnActionExecutionAsync", "IActionFilterAsync with OnExecutingAsync", "ITaskFilter with RunAsync", "None — filters are sync only"], 0, "Async filters."),
    q(D, "What does an exception filter handle?", ["Every exception thrown anywhere in the app", "Unhandled exceptions from MVC actions and filters", "Errors that happen during app startup", "Errors from middleware before MVC runs"], 1, "MVC-scoped."),
    q(D, "Does an exception filter catch errors from middleware before MVC?", ["Yes — exception filters catch everything", "No — use exception-handling middleware for that", "Sometimes, depending on the middleware", "Only 404 errors from routing"], 1, "Different scopes."),
    q(D, "What does a result filter run around?", ["The action method's own execution", "The action result's execution, e.g. a view", "Routing to the matching endpoint", "Authentication of the incoming request"], 1, "Result execution."),
    q(D, "How does an exception filter mark an exception as handled?", ["Return true from OnException", "Set context.ExceptionHandled = true", "Rethrow the exception from the filter", "Log the exception, which marks it handled"], 1, "Handled flag."),
    q(D, "What's a common use of a result filter?", ["Authorizing each incoming request", "Adding headers or wrapping responses", "Binding the action's model values", "Routing the request to its action"], 1, "Response shaping."),
    q(D, "Which is preferred for app-wide error handling in ASP.NET Core?", ["Exception filters on every controller", "UseExceptionHandler middleware", "A try/catch block in every action", "Error views rendered by each action"], 1, "Covers everything."),
    q(E, "Middleware or filter: logging every HTTP request including static files?", ["Filter", "Middleware", "Neither", "Both required"], 1, "Pipeline-wide."),
    q(E, "Middleware or filter: validating model state for certain controllers?", ["Middleware", "Action filter", "Neither", "Static files"], 1, "Needs MVC context."),
    q(E, "Why do filters know about action arguments but middleware doesn't?", ["A bug in how middleware is ordered", "Filters run inside MVC after binding; middleware runs before", "Filters are faster, so they get more data", "Middleware is blocked from arguments for security"], 1, "Different layers."),
    q(E, "UseAuthorization is added before UseRouting. Problem?", ["None — the order of the two doesn't matter", "It can't see the endpoint's [Authorize] metadata", "Requests are processed noticeably faster", "Only request logging is affected by it"], 1, "Order matters."),
    q(E, "A middleware forgets to call next. Result?", ["Nothing — next is called automatically", "Requests stop there; later middleware never runs", "Requests run faster with no change", "An error page is shown to the user"], 1, "Unintended short-circuit."),
    q(E, "Injecting a scoped DbContext into a middleware constructor. Problem?", ["None — scoped services work anywhere", "A captive dependency: the context lives as long as the singleton", "It's faster, since one context is reused for every request", "It's required, since middleware can't take parameters"], 1, "Inject in InvokeAsync."),
    q(E, "Exception handler placed after MapControllers. Effect?", ["It works the same as placing it early", "It won't catch exceptions from the endpoints", "Requests are handled faster", "Nothing changes in error handling"], 1, "Place it early."),
    q(E, "Writing to the response then calling next. Risk?", ["None — headers can change at any time", "Later middleware may change headers after they're sent", "Responses get faster because writing starts early", "Responses are cached before next runs"], 1, "Don't write and continue."),
    q(E, "What does UseHttpsRedirection do?", ["Encrypts responses sent over HTTP", "Redirects HTTP requests to HTTPS", "Authenticates requests over HTTP", "Serves static files over HTTPS"], 1, "Transport."),
    q(E, "What does UseCors need to be placed relative to UseRouting and UseAuthorization?", ["Anywhere in the pipeline", "After UseRouting and before UseAuthorization", "First, before every other middleware", "Last, after the endpoints are mapped"], 1, "Documented order."),
    q(E, "Where should response compression middleware go?", ["Last, after the endpoints run", "Early, before anything writes responses", "After the endpoints, as a final step", "Anywhere — order doesn't matter here"], 1, "Wrap writers."),
    q(E, "A global action filter adds audit logs. Where's it registered?", ["services.AddControllers(o => o.Filters.Add<AuditFilter>())", "In web.config, under system.webServer", "In each view, with an @filter directive", "In middleware, with app.UseFilter<AuditFilter>()"], 0, "Global filters."),
    q(E, "What's the lifetime of a filter instance added with Filters.Add(new MyFilter())?", ["A new instance for every request", "A single instance shared by all requests", "A new instance for every action", "One instance per scope (scoped)"], 1, "Avoid per-request state."),
    q(E, "Why not put business logic in middleware?", ["Middleware always runs faster for logic", "It runs for every request and lacks MVC context", "ASP.NET Core requires logic in middleware", "It's only a style preference"], 1, "Separation."),
    q(E, "Which runs for a request to /css/site.css when UseStaticFiles is before routing?", ["The controller that matches the path", "Only middleware up to UseStaticFiles", "Every MVC filter registered globally", "The authorization middleware, always"], 1, "Short-circuited."),
    q(E, "What does Response.OnStarting let you do?", ["Start a new request from the middleware", "Run a callback just before headers are sent", "Cancel the response before anything is written", "Log the response after it has been fully sent"], 1, "Late header changes."),
    q(E, "Which is executed for every request regardless of route: middleware or MVC filters?", ["MVC filters, for every request", "Middleware (unless short-circuited)", "Neither runs for every request", "Both, in every case, with no exceptions"], 1, "Filters only for MVC endpoints."),
    q(E, "What does UseWhen allow?", ["Nothing beyond what app.Use does", "Conditionally adding middleware to the main pipeline", "Routing requests to a different app", "Authorizing requests that match a condition"], 1, "Conditional branch that rejoins."),
  ],
};
