import type { Lesson } from "../types";

// .NET Engineer — ASP.NET Core MVC and .NET Architecture & Configuration
export const dotnetAspNetLessons: Lesson[] = [
  // ── ASP.NET Core MVC ────────────────────────────────────────────────────
  {
    slug: "routing-and-model-binding",
    title: "Routing & Model Binding",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Routing decides which controller action handles each URL, and model binding turns the raw request — route values, query string, form fields, JSON — into typed C# parameters. Use case 1: /products/42 reaching ProductsController.Details(42) through a route template. Use case 2: A search page at /products?category=books&page=2 binding straight into a SearchFilter object. Use case 3: A create form whose posted fields bind into a CreateProductModel with validation. The GQ tests conventional vs attribute routing, route constraints and binding sources.",
      },
      {
        heading: "Conventional Routing",
        content:
          "Conventional routing defines URL patterns centrally in Program.cs. The default template {controller=Home}/{action=Index}/{id?} maps /Products/Details/5 to ProductsController.Details(5); = sets defaults and ? marks an optional segment. Routes are matched in the order they're added, so put specific ones before general ones.",
        code: `var app = builder.Build();

app.MapControllerRoute(
    name: "blog",
    pattern: "blog/{year:int}/{slug}",
    defaults: new { controller = "Blog", action = "Post" });

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

// /                    → HomeController.Index()
// /Products            → ProductsController.Index()
// /Products/Details/5  → ProductsController.Details(5)`,
      },
      {
        heading: "Attribute Routing and Constraints",
        content:
          "Attribute routing puts the route on the controller and actions with [Route], [HttpGet(\"...\")], [HttpPost] and so on — standard for APIs and handy for SEO-friendly MVC URLs. Route constraints such as {id:int}, {slug:alpha}, {id:guid} or {page:min(1)} restrict what a segment matches; a request that fails a constraint falls through to other routes or returns 404. Tokens like [controller] and [action] are replaced with the names.",
        code: `[Route("products")]
public class ProductsController : Controller
{
    [HttpGet("")]                       // GET /products
    public IActionResult Index() => View();

    [HttpGet("{id:int}")]               // GET /products/42   (not /products/abc)
    public IActionResult Details(int id) => View(_repo.Find(id));

    [HttpGet("category/{name}")]        // GET /products/category/books
    public IActionResult ByCategory(string name) => View(_repo.ByCategory(name));
}`,
      },
      {
        heading: "Model Binding Sources",
        content:
          "Model binding looks for values by parameter name in the route data, the query string and form fields (for MVC controllers). You can be explicit with attributes: [FromRoute], [FromQuery], [FromForm], [FromBody] (JSON body — only one per action), [FromHeader] and [FromServices] (injects a service). Complex types bind property by property, which lets one object collect several query parameters.",
        code: `public class SearchFilter
{
    public string? Category { get; set; }
    public decimal? MaxPrice { get; set; }
    public int Page { get; set; } = 1;
}

[HttpGet("search")]
public IActionResult Search([FromQuery] SearchFilter filter) { ... }
// GET /products/search?category=books&maxPrice=20&page=2

[HttpPost("{id:int}/reviews")]
public IActionResult AddReview(int id, [FromForm] ReviewModel review,
                               [FromHeader(Name = "X-Request-Id")] string requestId) { ... }`,
      },
      {
        heading: "Over-Posting and Custom Model Binders",
        content:
          "Binding straight into an entity is dangerous: a user can post extra fields (IsAdmin=true) and they'll be bound and saved — making themselves an admin. Bind into a view model or DTO that only has the fields the form should change. When the built-in binders can't parse a format (say a comma-separated list of IDs), write a custom IModelBinder and apply it with [ModelBinder].",
        code: `public class CommaSeparatedIdsBinder : IModelBinder
{
    public Task BindModelAsync(ModelBindingContext ctx)
    {
        var raw = ctx.ValueProvider.GetValue(ctx.ModelName).FirstValue;
        var ids = (raw ?? "").Split(',', StringSplitOptions.RemoveEmptyEntries)
                             .Select(int.Parse).ToList();
        ctx.Result = ModelBindingResult.Success(ids);
        return Task.CompletedTask;
    }
}

public IActionResult Compare([ModelBinder(typeof(CommaSeparatedIdsBinder))] List<int> ids) { ... }
// /products/compare?ids=4,8,15`,
      },
      {
        heading: "Common Traps",
        content:
          "Ambiguous routes (two actions matching the same URL) throw AmbiguousMatchException at runtime. Parameter names must match route placeholders ({id} won't bind to orderId unless you rename it). A missing value silently binds to the default (0 or null); an unparsable one (abc for an int) also gets the default, and the failure is only recorded in ModelState — so check ModelState.IsValid instead of trusting the value. Only one [FromBody] parameter is allowed. Binding directly into EF entities invites over-posting, letting users change fields the form never showed.",
      },
    ],
  },
  {
    slug: "action-results-and-validation",
    title: "Action Results & Validation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Each controller action has to choose the right response — a page, a redirect, JSON, a file or an error status — and reject bad input before it reaches the database. Use case 1: After a successful form post, redirecting to a confirmation page so refreshing doesn't resubmit (Post/Redirect/Get). Use case 2: Returning 404 when a product doesn't exist instead of a broken page. Use case 3: Showing \"Price must be greater than 0\" next to the field when a form is invalid. The GQ tests IActionResult types, ModelState and validation attributes.",
      },
      {
        heading: "IActionResult and Common Results",
        content:
          "Actions usually return IActionResult (or ActionResult<T>), letting one method return different kinds of response. Controller helper methods create them: View() renders a Razor view, PartialView(), RedirectToAction() and Redirect() send a 302, Json() returns JSON, File() streams a file, Content() returns text, and NotFound(), BadRequest(), Unauthorized(), Forbid(), NoContent() and Ok() return status codes.",
        code: `public IActionResult Details(int id)
{
    var product = _repo.Find(id);
    if (product is null) return NotFound();             // 404
    return View(product);                                // 200 + HTML
}

public IActionResult Download(int id)
    => File(_reports.GetPdf(id), "application/pdf", "report.pdf");

public IActionResult Legacy() => RedirectToActionPermanent("Index");   // 301`,
      },
      {
        heading: "Post/Redirect/Get",
        content:
          "After a successful POST, redirect to a GET page instead of returning a view. Otherwise refreshing the page re-submits the form (duplicate orders). TempData keeps a value until the next request reads it, so it survives exactly one redirect, which makes it ideal for a \"Saved successfully\" message.",
        code: `[HttpPost]
[ValidateAntiForgeryToken]
public IActionResult Create(CreateProductModel model)
{
    if (!ModelState.IsValid)
        return View(model);                          // redisplay with errors

    var id = _service.Create(model);
    TempData["Message"] = "Product created";
    return RedirectToAction(nameof(Details), new { id });   // PRG
}`,
      },
      {
        heading: "Validation with Data Annotations",
        content:
          "Attributes on a model's properties declare rules: [Required], [StringLength], [Range], [EmailAddress], [RegularExpression], [Compare] (two fields must match) and [Display] for the label. Model binding runs validation automatically and records failures in ModelState; the action must check ModelState.IsValid. In views, asp-validation-for shows field errors and jQuery unobtrusive validation adds client-side checks — but server-side validation is what actually protects you, because anyone can switch off JavaScript or send the request directly with a tool like curl, skipping the browser's checks.",
        code: `public class CreateProductModel
{
    [Required, StringLength(100)]
    public string Name { get; set; } = "";

    [Range(0.01, 10_000, ErrorMessage = "Price must be between 0.01 and 10,000")]
    public decimal Price { get; set; }

    [Required, EmailAddress]
    [Display(Name = "Supplier email")]
    public string SupplierEmail { get; set; } = "";
}

<!-- Create.cshtml -->
<input asp-for="Price" />
<span asp-validation-for="Price" class="text-danger"></span>`,
      },
      {
        heading: "Custom Validators",
        content:
          "For rules attributes can't express, write a custom ValidationAttribute or implement IValidatableObject on the model for cross-field rules. You can also add errors manually with ModelState.AddModelError — for example after checking the database for a duplicate.",
        code: `public class FutureDateAttribute : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext ctx)
        => value is DateTime d && d > DateTime.UtcNow
            ? ValidationResult.Success
            : new ValidationResult("Date must be in the future");
}

public class BookingModel : IValidatableObject
{
    public DateTime Start { get; set; }
    public DateTime End { get; set; }
    public IEnumerable<ValidationResult> Validate(ValidationContext ctx)
    {
        if (End <= Start)
            yield return new ValidationResult("End must be after start", new[] { nameof(End) });
    }
}

if (_repo.NameExists(model.Name))
    ModelState.AddModelError(nameof(model.Name), "That name is already taken");`,
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting to check ModelState.IsValid — MVC controllers don't reject invalid input automatically (only [ApiController] does). Relying on client-side validation alone, which requests sent outside the browser skip. Returning View() after a successful POST instead of redirecting. [Required] on a non-nullable int never fails when the field is left out, because the default 0 counts as a value — use int? when \"missing\" matters. Returning 200 with an error message instead of a proper status code, so API clients and monitoring treat the failure as a success.",
      },
    ],
  },
  {
    slug: "views-razor-and-tag-helpers",
    title: "Views, Razor & Tag Helpers",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Razor views turn your models into HTML. Layouts, partials, view components and tag helpers keep that markup consistent and reusable across hundreds of pages. Use case 1: One _Layout.cshtml providing the header, navigation and footer for every page. Use case 2: A _ProductCard partial reused on the home page, search results and category pages. Use case 3: A shopping-cart summary view component that loads its own data and appears in the header everywhere. The GQ tests Razor syntax, strongly typed views, partials vs view components and tag helpers.",
      },
      {
        heading: "Razor Syntax and Strongly Typed Views",
        content:
          "Razor mixes C# into HTML with @. @model declares the view's model type, giving IntelliSense and compile-time checks (@Model is the instance). @expression writes an HTML-encoded value; @{ } holds code blocks; @if, @foreach and @switch control the markup. Output is HTML-encoded by default, which protects against XSS.",
        code: `@model ProductListViewModel

<h1>@Model.Title</h1>

@if (!Model.Products.Any())
{
    <p>No products found.</p>
}
else
{
    <ul>
        @foreach (var p in Model.Products)
        {
            <li>@p.Name — @p.Price.ToString("C")</li>
        }
    </ul>
}`,
      },
      {
        heading: "Layouts and Sections",
        content:
          "A layout (_Layout.cshtml) holds the shared page shell; @RenderBody() marks where each view's content goes. _ViewStart.cshtml sets the default layout for all views, and _ViewImports.cshtml holds shared @using directives and tag helper registrations. Views can supply extra content to named sections, such as page-specific scripts, with @section.",
        code: `<!-- _Layout.cshtml -->
<body>
    <partial name="_Header" />
    <main>@RenderBody()</main>
    @await RenderSectionAsync("Scripts", required: false)
</body>

<!-- Details.cshtml -->
@section Scripts {
    <script src="~/js/gallery.js"></script>
}`,
      },
      {
        heading: "Partial Views vs View Components",
        content:
          "A partial view is a reusable chunk of markup rendered with data you pass in — good for presentation-only pieces like a product card. A view component is like a mini controller: a class with an InvokeAsync method that can use dependency injection and load its own data, plus its own view. Use one for self-contained widgets that need data the page's model doesn't have (a cart summary, a recent-posts list).",
        code: `<!-- Partial: markup only, data passed in -->
@foreach (var p in Model.Products)
{
    <partial name="_ProductCard" model="p" />
}

// View component: has its own logic and dependencies
public class CartSummaryViewComponent : ViewComponent
{
    private readonly ICartService _cart;
    public CartSummaryViewComponent(ICartService cart) => _cart = cart;

    public async Task<IViewComponentResult> InvokeAsync()
        => View(await _cart.GetSummaryAsync(HttpContext.User));
}

<!-- In the layout -->
<vc:cart-summary></vc:cart-summary>`,
      },
      {
        heading: "Tag Helpers",
        content:
          "Tag helpers let server-side code take part in rendering HTML elements with attributes that look like normal HTML. asp-for binds a form field to a model property (name, id, value, type and validation attributes). asp-controller, asp-action and asp-route-* generate correct URLs from your routes. <form asp-action> also adds the anti-forgery token automatically. You can write custom tag helpers by deriving from TagHelper.",
        code: `<form asp-action="Create" method="post">
    <label asp-for="Name"></label>
    <input asp-for="Name" />
    <span asp-validation-for="Name"></span>
    <button type="submit">Save</button>
</form>

<a asp-controller="Products" asp-action="Details" asp-route-id="@p.Id">@p.Name</a>
<!-- default route {controller}/{action}/{id?} renders: <a href="/Products/Details/42">Headphones</a> -->
<!-- (with [HttpGet("products/{id:int}")] on Details it would render /products/42) -->

[HtmlTargetElement("email")]
public class EmailTagHelper : TagHelper
{
    public string Address { get; set; } = "";
    public override void Process(TagHelperContext context, TagHelperOutput output)
    {
        output.TagName = "a";
        output.Attributes.SetAttribute("href", $"mailto:{Address}");
        output.Content.SetContent(Address);
    }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "@Html.Raw() outputs unencoded HTML — never use it with user input (XSS). Putting business logic or database calls in views instead of the controller or a view component — they can't be unit-tested there, and slow queries hide in markup. Using ViewBag/ViewData for main page data loses type safety, so a mistyped name renders nothing instead of failing the build — use a view model. Hard-coding URLs instead of asp-action/asp-route, which break when routes change. Forgetting to register custom tag helpers in _ViewImports.cshtml — they're then silently ignored and the raw custom tag is sent to the browser.",
      },
    ],
  },
  {
    slug: "security-and-anti-forgery",
    title: "Security & Anti-forgery",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Web apps that use cookies for login are exposed to cross-site request forgery: another site tricks a logged-in user's browser into submitting a request to yours. Anti-forgery tokens and authorization policies are ASP.NET Core's built-in defences. Use case 1: Preventing a malicious page from silently submitting a \"change email\" form on behalf of a logged-in user. Use case 2: Allowing only managers to approve refunds with an authorization policy. Use case 3: Letting anonymous users view products while requiring login for checkout. The GQ tests CSRF, anti-forgery tokens and [Authorize] policies.",
      },
      {
        heading: "What CSRF Is",
        content:
          "Browsers send cookies automatically with every request to a site, including requests triggered by other sites. If a user is logged in to your app and visits a malicious page, that page can submit a hidden form to your app and the browser attaches the user's auth cookie — your server sees a valid, authenticated request. CSRF attacks state-changing requests (POST, PUT, DELETE), which is one reason GET requests must never change data.",
        code: `<!-- On evil.example.com -->
<form action="https://shop.example.com/account/change-email" method="post" id="f">
    <input type="hidden" name="email" value="attacker@evil.example" />
</form>
<script>document.getElementById("f").submit();</script>
<!-- Without anti-forgery protection, the victim's cookie makes this succeed -->`,
      },
      {
        heading: "Anti-Forgery Tokens",
        content:
          "ASP.NET Core issues a secret token in a cookie and a matching token in each form. On POST, the server checks that both are present and match; an attacker's site can't read your page to get the form token, so its forged request fails with 400. The form tag helper (<form method=\"post\">) adds the hidden token automatically. Validate it with [ValidateAntiForgeryToken] on an action, or globally with AutoValidateAntiforgeryTokenAttribute (which skips safe methods like GET).",
        code: `// Program.cs — validate on every unsafe request
builder.Services.AddControllersWithViews(options =>
    options.Filters.Add(new AutoValidateAntiforgeryTokenAttribute()));

[HttpPost]
[ValidateAntiForgeryToken]            // or rely on the global filter
public IActionResult ChangeEmail(ChangeEmailModel model) { ... }

<!-- The form tag helper emits: -->
<input name="__RequestVerificationToken" type="hidden" value="CfDJ8..." />`,
      },
      {
        heading: "AJAX Requests and SameSite Cookies",
        content:
          "For JavaScript requests, read the token from the page and send it in a header (by default RequestVerificationToken). SameSite cookie settings (Lax by default for auth cookies) add another layer by stopping cookies being sent on most cross-site requests. APIs authenticated with bearer tokens in headers (not cookies) aren't vulnerable to CSRF in the same way, because browsers don't attach those automatically.",
        code: `@inject Microsoft.AspNetCore.Antiforgery.IAntiforgery Antiforgery
<script>
  const token = "@Antiforgery.GetAndStoreTokens(Context).RequestToken";
  fetch("/cart/add", {
    method: "POST",
    headers: { "RequestVerificationToken": token, "Content-Type": "application/json" },
    body: JSON.stringify({ productId: 42 })
  });
</script>`,
      },
      {
        heading: "Authorization: [Authorize], Roles and Policies",
        content:
          "[Authorize] requires an authenticated user (otherwise a challenge — usually a redirect to login, or 401). [AllowAnonymous] opens a specific action inside an authorized controller. Roles: [Authorize(Roles = \"Manager\")]. Policies are more flexible: define requirements once (roles, claims or custom logic) and apply them by name. A logged-in user who fails authorization gets 403 Forbidden.",
        code: `builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("CanApproveRefunds", p => p.RequireRole("Manager", "Admin"));
    options.AddPolicy("EmployeesOnly", p => p.RequireClaim("employee_id"));
});

[Authorize]                                   // whole controller needs login
public class OrdersController : Controller
{
    [AllowAnonymous]
    public IActionResult Track(string code) { ... }

    [Authorize(Policy = "CanApproveRefunds")]
    [HttpPost, ValidateAntiForgeryToken]
    public IActionResult ApproveRefund(int id) { ... }
}`,
      },
      {
        heading: "Common Traps",
        content:
          "Changing data in a GET action, which bypasses anti-forgery validation (it only applies to unsafe methods). Disabling anti-forgery checks to \"fix\" a 400 error on an AJAX call instead of sending the header, which reopens the CSRF hole. Hiding a button in the view but not protecting the action with [Authorize] — anyone can still send the request directly. Forgetting app.UseAuthentication() before app.UseAuthorization() in the pipeline: authorization then runs before the user is identified, so logged-in users are treated as anonymous. Mixing up 401 (not logged in) and 403 (logged in but not allowed): a 401 tells the client to log in, which can't help a user who simply lacks permission.",
      },
    ],
  },
  {
    slug: "filters-middleware-and-pipeline",
    title: "Filters, Middleware & Pipeline",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Cross-cutting concerns — logging, error handling, timing, authentication, auditing — shouldn't be copied into every action. ASP.NET Core gives you two places to put them: middleware for the whole HTTP pipeline and filters for the MVC action pipeline. Use case 1: Middleware that adds a correlation ID to every request and response for tracing. Use case 2: An action filter that logs how long each action takes. Use case 3: An exception filter that turns domain exceptions into friendly error pages. The GQ tests middleware order, the filter types and when to use each.",
      },
      {
        heading: "The Middleware Pipeline",
        content:
          "Every request passes through a chain of middleware components configured in Program.cs. Each one can do work, call next() to pass the request on, and do more work as the response comes back — or short-circuit by not calling next. Order matters: middleware runs in the order it's added on the way in and in reverse on the way out. A typical order: exception handling, HTTPS redirection, static files, routing, CORS, authentication, authorization, then endpoints.",
        code: `var app = builder.Build();

app.UseExceptionHandler("/Home/Error");   // first: catches errors from everything after it
app.UseHttpsRedirection();
app.UseStaticFiles();                      // serves /wwwroot files and short-circuits
app.UseRouting();
app.UseAuthentication();                   // who are you?
app.UseAuthorization();                    // are you allowed? (must come after authentication)
app.MapControllerRoute("default", "{controller=Home}/{action=Index}/{id?}");
app.Run();`,
      },
      {
        heading: "Writing Middleware",
        content:
          "Inline middleware uses app.Use with a delegate. Reusable middleware is a class with a constructor taking RequestDelegate next and an InvokeAsync(HttpContext) method, registered with app.UseMiddleware<T>(). Code before await next(context) runs on the way in; code after it runs on the way out.",
        code: `public class CorrelationIdMiddleware
{
    private readonly RequestDelegate _next;
    public CorrelationIdMiddleware(RequestDelegate next) => _next = next;

    public async Task InvokeAsync(HttpContext context)
    {
        var id = context.Request.Headers["X-Correlation-Id"].FirstOrDefault()
                 ?? Guid.NewGuid().ToString();
        context.Response.Headers["X-Correlation-Id"] = id;   // on the way in
        await _next(context);                                 // rest of the pipeline
        // code here runs on the way out
    }
}

app.UseMiddleware<CorrelationIdMiddleware>();`,
      },
      {
        heading: "MVC Filters and Their Order",
        content:
          "Filters run inside the MVC part of the pipeline, around action execution, and have access to MVC context such as action arguments and results. In execution order: authorization filters (first; can short-circuit), resource filters (around model binding — good for caching), action filters (before and after the action runs, with access to arguments), exception filters (handle unhandled exceptions from actions) and result filters (before and after the result executes, such as rendering a view). Apply them as attributes on actions or controllers, or globally.",
        code: `public class TimingFilter : IActionFilter
{
    private readonly ILogger<TimingFilter> _log;
    private Stopwatch? _sw;
    public TimingFilter(ILogger<TimingFilter> log) => _log = log;

    public void OnActionExecuting(ActionExecutingContext ctx) => _sw = Stopwatch.StartNew();
    public void OnActionExecuted(ActionExecutedContext ctx)
        => _log.LogInformation("{Action} took {Ms} ms",
               ctx.ActionDescriptor.DisplayName, _sw!.ElapsedMilliseconds);
}

builder.Services.AddControllersWithViews(o => o.Filters.Add<TimingFilter>());   // global
builder.Services.AddScoped<TimingFilter>();   // [ServiceFilter] resolves it from DI, so register it

[ServiceFilter(typeof(TimingFilter))]   // per controller/action, resolved from DI
public class ReportsController : Controller { }`,
      },
      {
        heading: "Exception and Result Filters",
        content:
          "An exception filter handles exceptions thrown by actions (not by middleware or result execution) and can set a result such as an error view. A result filter can modify the response just before it's written, for example adding a header. Setting context.Result in an earlier filter short-circuits the rest.",
        code: `public class DomainExceptionFilter : IExceptionFilter
{
    public void OnException(ExceptionContext context)
    {
        if (context.Exception is OrderNotFoundException)
        {
            context.Result = new NotFoundResult();
            context.ExceptionHandled = true;
        }
    }
}`,
      },
      {
        heading: "Middleware or Filter? Common Traps",
        content:
          "Use middleware for concerns that apply to every request regardless of MVC (correlation IDs, request logging, compression, static files, global exception handling). Use filters when you need MVC context such as the action, its arguments or model state. Traps: adding UseAuthorization before UseAuthentication; putting UseExceptionHandler late so it can't catch earlier errors; writing to the response after next() when the response has already started (status and headers are already sent, so changing them throws); and expecting an exception filter to catch errors from middleware.",
      },
    ],
  },
  {
    slug: "areas-and-application-organization",
    title: "Areas & Application Organization",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "As an MVC app grows to dozens of controllers, one flat Controllers folder becomes hard to navigate and different features start colliding. Areas split the app into self-contained sections. Use case 1: An Admin area with its own controllers, views and layout, separate from the public store. Use case 2: Two controllers both named DashboardController — one for customers, one for admins — living happily in different areas. Use case 3: Organising a large codebase by feature so each team owns its own folder. The GQ tests how areas are structured, routed and linked to.",
      },
      {
        heading: "What an Area Is",
        content:
          "An area is a feature-level grouping with its own Controllers, Views (and optionally Models) folders under Areas/{AreaName}. Controllers in an area are marked with [Area(\"Name\")]. Each area can have its own _ViewStart and _ViewImports, and therefore its own layout.",
        code: `/Areas
  /Admin
    /Controllers
      DashboardController.cs
      ProductsController.cs
    /Views
      /Dashboard/Index.cshtml
      /Shared/_AdminLayout.cshtml
      _ViewStart.cshtml          ← Layout = "_AdminLayout"
/Controllers
  HomeController.cs
/Views
  /Home/Index.cshtml

[Area("Admin")]
[Authorize(Roles = "Admin")]
public class DashboardController : Controller
{
    public IActionResult Index() => View();   // looks in /Areas/Admin/Views/Dashboard/
}`,
      },
      {
        heading: "Routing to Areas",
        content:
          "Add an area route with the {area:exists} constraint before the default route, so URLs like /Admin/Products/Edit/5 reach the Admin area's ProductsController. With attribute routing you can include the area in the route template directly.",
        code: `app.MapControllerRoute(
    name: "areas",
    pattern: "{area:exists}/{controller=Dashboard}/{action=Index}/{id?}");

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

// /Admin                → Admin/DashboardController.Index
// /Admin/Products/Edit/5 → Admin/ProductsController.Edit(5)`,
      },
      {
        heading: "Linking Between Areas",
        content:
          "Tag helpers and URL helpers keep the current area by default. Pass asp-area to link into a different area, and asp-area=\"\" to link back to the main (non-area) part of the site.",
        code: `<a asp-area="Admin" asp-controller="Products" asp-action="Index">Manage products</a>
<a asp-area="" asp-controller="Home" asp-action="Index">Back to store</a>

return RedirectToAction("Index", "Dashboard", new { area = "Admin" });`,
      },
      {
        heading: "Keeping a Clean Project Structure",
        content:
          "Beyond areas: keep controllers thin and move business logic into services, so it can be tested and reused without HTTP; use view models instead of passing entities to views, so each view gets only what it displays; group shared partials in Views/Shared; and in larger systems separate layers or projects (Web, Application/Services, Domain, Infrastructure/Data) so the web project depends on abstractions rather than data access details. Some teams prefer vertical \"feature folders\" — the principle is the same: related code lives together.",
      },
      {
        heading: "Common Traps",
        content:
          "Forgetting the [Area] attribute, so the controller isn't found under the area's routes or its views aren't located. Adding the area route after the default route: Microsoft recommends registering the more specific area route first. Endpoint routing only matches controllers and actions that exist, so a stray /Admin/Products usually still reaches the area, but the order matters for link generation, where URLs built without the area pattern can point at the wrong place. Links that drop or wrongly keep the area point at the wrong controller and 404 — always set asp-area explicitly when crossing areas. Assuming an area is secured just because it's called Admin — apply [Authorize] to its controllers.",
      },
    ],
  },

  // ── .NET Architecture & Configuration ───────────────────────────────────
  {
    slug: "dependency-injection-and-service-lifetimes",
    title: "Dependency Injection & Service Lifetimes",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "ASP.NET Core is built around dependency injection: controllers, middleware and services receive what they need from the built-in container instead of creating it. Choosing the right lifetime for each service avoids subtle bugs like a DbContext shared across requests. Use case 1: Injecting an IEmailSender so tests can use a fake and production uses SendGrid. Use case 2: Registering DbContext as scoped so each request gets its own unit of work. Use case 3: Spotting a captive dependency where a singleton cache holds onto a scoped service. The GQ tests transient, scoped and singleton lifetimes and DI pitfalls.",
      },
      {
        heading: "Registering and Injecting Services",
        content:
          "Register services on builder.Services in Program.cs, usually mapping an interface to an implementation. The container then injects them through constructors (the standard approach). You can also inject into a single action with [FromServices], and into Razor views with @inject.",
        code: `builder.Services.AddScoped<IOrderService, OrderService>();
builder.Services.AddTransient<IEmailSender, SmtpEmailSender>();
builder.Services.AddSingleton<IClock, SystemClock>();

public class OrdersController : Controller
{
    private readonly IOrderService _orders;
    public OrdersController(IOrderService orders) => _orders = orders;   // constructor injection
}`,
      },
      {
        heading: "The Three Lifetimes",
        content:
          "Transient: a new instance every time it's requested — for lightweight, stateless services. Scoped: one instance per scope, which in ASP.NET Core means one per HTTP request — the right choice for DbContext and units of work. Singleton: one instance for the whole application lifetime — for stateless or thread-safe shared services such as caches, configuration wrappers and IHttpClientFactory itself (the typed clients you register with AddHttpClient are transient). Singletons must be thread-safe because every request uses them at once.",
        code: `// Within one request:
//   transient → two injections = two different instances
//   scoped    → two injections = the same instance
//   singleton → the same instance in every request, forever

builder.Services.AddDbContext<ShopDbContext>(o => o.UseSqlServer(conn));   // scoped by default
builder.Services.AddMemoryCache();                                            // singleton
builder.Services.AddHttpClient<IPaymentClient, PaymentClient>();             // typed client`,
      },
      {
        heading: "Captive Dependencies",
        content:
          "A captive dependency happens when a longer-lived service holds a shorter-lived one: a singleton that injects a scoped DbContext keeps that one DbContext forever, sharing it across requests and threads (and never seeing a fresh unit of work). DbContext isn't thread-safe, so concurrent requests fail with errors such as \"A second operation was started on this context\", and its tracked objects grow stale. ASP.NET Core's scope validation throws \"Cannot consume scoped service from singleton\" in Development. Rule: a service may only depend on services with the same or a longer lifetime. If a singleton needs scoped work, create a scope with IServiceScopeFactory.",
        code: `// ✗ Captive dependency
builder.Services.AddSingleton<ReportCache>();     // ReportCache(ShopDbContext db) — scoped!

// ✓ Create a scope when needed
public class ReportCache
{
    private readonly IServiceScopeFactory _scopes;
    public ReportCache(IServiceScopeFactory scopes) => _scopes = scopes;

    public async Task RefreshAsync()
    {
        using var scope = _scopes.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<ShopDbContext>();
        // ...use db, disposed with the scope...
    }
}`,
      },
      {
        heading: "Multiple Implementations and Keyed Services",
        content:
          "Registering several implementations of the same interface means a single injection gets the last one registered, while injecting IEnumerable<T> gets all of them (useful for plugin-style pipelines). In .NET 8+, keyed services let you choose by key with [FromKeyedServices]. TryAdd methods only register if nothing is registered yet, so a library's default doesn't overwrite the app's own registration.",
        code: `builder.Services.AddScoped<INotifier, EmailNotifier>();
builder.Services.AddScoped<INotifier, SmsNotifier>();
// INotifier            → SmsNotifier (last registration wins)
// IEnumerable<INotifier> → both

builder.Services.AddKeyedScoped<IPaymentGateway, StripeGateway>("stripe");
public CheckoutService([FromKeyedServices("stripe")] IPaymentGateway gateway) { ... }`,
      },
      {
        heading: "Common Traps",
        content:
          "Captive dependencies (scoped inside singleton). Storing request-specific data in a singleton's fields, where one user's data leaks into another user's request. Resolving services manually with the service locator pattern (IServiceProvider everywhere) instead of constructor injection, which hides what a class depends on and makes it harder to test. Registering a disposable as transient and resolving it from the root provider, so it's never disposed until shutdown. Creating new HttpClient instances manually instead of using IHttpClientFactory, which risks exhausting sockets under load.",
      },
    ],
  },
  {
    slug: "configuration-and-options-pattern",
    title: "Configuration & Options Pattern",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "The same app runs locally, in staging and in production with different connection strings, API keys and feature settings. ASP.NET Core's configuration system merges settings from many sources, and the options pattern turns them into typed, validated classes. Use case 1: A connection string in appsettings.Development.json locally and in Azure Key Vault in production, with no code change. Use case 2: Binding a \"Payments\" section into a PaymentOptions class instead of reading raw strings everywhere. Use case 3: Failing fast at startup when a required API key is missing. The GQ tests configuration sources and precedence, binding and IOptions variants.",
      },
      {
        heading: "Configuration Sources and Precedence",
        content:
          "WebApplication.CreateBuilder loads configuration from several providers in order, and later sources override earlier ones: appsettings.json, then appsettings.{Environment}.json (e.g. Production), then user secrets (in Development), then environment variables, then command-line arguments. Hierarchical keys use : in code and __ (double underscore) in environment variables. You can add more providers such as Azure Key Vault.",
        code: `// appsettings.json
{
  "Payments": { "ApiUrl": "https://sandbox.pay.example", "TimeoutSeconds": 10 },
  "ConnectionStrings": { "Shop": "Server=localhost;Database=Shop" }
}

// Environment variable overrides it in production:
//   Payments__ApiUrl=https://api.pay.example

string url = builder.Configuration["Payments:ApiUrl"]!;
string conn = builder.Configuration.GetConnectionString("Shop")!;`,
      },
      {
        heading: "The Options Pattern",
        content:
          "Instead of reading strings from IConfiguration across the codebase, bind a configuration section to a plain class and inject it. Register with Configure<T>(section) or AddOptions<T>().Bind(section), then inject IOptions<T> and read .Value. This keeps settings typed, grouped and easy to fake in tests.",
        code: `public class PaymentOptions
{
    public const string Section = "Payments";
    public string ApiUrl { get; set; } = "";
    public int TimeoutSeconds { get; set; } = 30;
}

builder.Services.Configure<PaymentOptions>(builder.Configuration.GetSection(PaymentOptions.Section));

public class PaymentClient
{
    private readonly PaymentOptions _options;
    public PaymentClient(IOptions<PaymentOptions> options) => _options = options.Value;
}`,
      },
      {
        heading: "IOptions vs IOptionsSnapshot vs IOptionsMonitor",
        content:
          "IOptions<T> is a singleton read once — changes to configuration files after startup aren't seen. IOptionsSnapshot<T> is scoped and re-reads configuration once per request, so it can't be injected into singletons. IOptionsMonitor<T> is a singleton that always returns the current value via CurrentValue and can notify you with OnChange — use it in singletons that need live updates.",
        code: `public class FeatureService     // singleton that needs live config
{
    private readonly IOptionsMonitor<FeatureOptions> _monitor;
    public FeatureService(IOptionsMonitor<FeatureOptions> monitor)
    {
        _monitor = monitor;
        _monitor.OnChange(o => Console.WriteLine("Features changed"));
    }
    public bool IsEnabled(string name) => _monitor.CurrentValue.Enabled.Contains(name);
}`,
      },
      {
        heading: "Validating Options",
        content:
          "Add data annotations to the options class and call ValidateDataAnnotations(), or add custom rules with Validate(). ValidateOnStart() runs validation when the app starts, so a missing or invalid setting fails immediately instead of on the first request that happens to use it.",
        code: `public class PaymentOptions
{
    [Required, Url] public string ApiUrl { get; set; } = "";
    [Range(1, 120)] public int TimeoutSeconds { get; set; } = 30;
}

builder.Services.AddOptions<PaymentOptions>()
    .Bind(builder.Configuration.GetSection("Payments"))
    .ValidateDataAnnotations()
    .Validate(o => !o.ApiUrl.Contains("sandbox") || builder.Environment.IsDevelopment(),
              "Sandbox URL is not allowed outside Development")
    .ValidateOnStart();`,
      },
      {
        heading: "Common Traps",
        content:
          "Committing secrets to appsettings.json, where anyone with access to the repository (or its history) can read them — use user secrets locally and Key Vault or environment variables in production. Using a single underscore in environment variables (Payments_ApiUrl doesn't map; it must be Payments__ApiUrl). Injecting IOptionsSnapshot into a singleton — a captive dependency, rejected by scope validation. Expecting IOptions<T> to reflect file changes at runtime. Property names in the class not matching the JSON keys, so values silently stay at their defaults — validation catches this.",
      },
    ],
  },
];
