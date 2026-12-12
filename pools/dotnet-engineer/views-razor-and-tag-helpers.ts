import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Razor Syntax and Strongly Typed Views";
const B = "Layouts and Sections";
const C = "Partial Views vs View Components";
const D = "Tag Helpers";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "views-razor-and-tag-helpers",
  idPrefix: "net.razor",
  questions: [
    q(A, "What does @ do in a Razor view?", ["Starts a comment that isn't rendered", "Switches from HTML to C#", "Imports a CSS file into the view", "Escapes the HTML that follows it"], 1, "Razor transitions."),
    q(A, "What does @model ProductViewModel declare?", ["The namespace the view's code compiles into", "The view's model type, making it strongly typed", "The route that renders this particular view", "The layout page that wraps this view's content"], 1, "Strongly typed view."),
    q(A, "How do you output a model property?", ["{{ Model.Name }}", "@Model.Name", "<%= Name %>", "${Name}"], 1, "Razor expression."),
    q(A, "Does @Model.Description HTML-encode its output?", ["No — output is written exactly as stored", "Yes — Razor encodes output by default", "Only when the value is a string type", "Only in Release builds, not in Debug"], 1, "XSS protection."),
    q(A, "What does @Html.Raw(value) do?", ["Encodes the value twice for extra safety", "Outputs without encoding — trusted HTML only", "Escapes the value for use inside JavaScript", "Nothing — it's the same as plain @value"], 1, "XSS risk."),
    q(A, "How do you write a C# block in Razor?", ["<% %>", "@{ ... }", "{{ }}", "<script>"], 1, "Code block."),
    q(A, "How do you loop in Razor?", ["A plain HTML for loop with no C# at all", "@foreach (var p in Model) { <li>@p.Name</li> }", "<li v-for=\"p in Model\">{{ p.Name }}</li>", "{% for p in Model %}<li>{{ p.Name }}</li>{% endfor %}"], 1, "C# loops."),
    q(A, "Why prefer strongly typed views over ViewBag?", ["MVC requires strongly typed views everywhere", "Compile-time checking and IntelliSense", "They always render noticeably faster", "They produce smaller HTML output"], 1, "Type safety."),
    q(A, "What does @* ... *@ do?", ["Makes the enclosed text bold in the page", "A Razor comment that isn't sent to the browser", "Opens a C# code block inside the view", "Encodes the enclosed text as HTML entities"], 1, "Server-side comment."),
    q(A, "Where do @using directives shared by all views go?", ["Each view", "_ViewImports.cshtml", "Program.cs", "appsettings.json"], 1, "Shared imports and tag helpers."),
    q(B, "What is a layout page?", ["A CSS file that styles every page", "A shared template wrapping each view, e.g. _Layout", "A partial view used inside other views", "A controller that renders the shared parts"], 1, "Master page."),
    q(B, "What does @RenderBody() do in a layout?", ["Renders the shared header of the site", "Inserts the content of the view being rendered", "Renders the scripts registered by views", "Nothing unless a section is defined"], 1, "Placeholder for views."),
    q(B, "What does @RenderSection(\"Scripts\", required: false) do?", ["Always renders, even if the view has none", "Renders a named section if the view defines one", "Throws if the view doesn't define the section", "Loads the CSS file named Scripts.css"], 1, "Optional sections."),
    q(B, "How does a view provide a section?", ["<section name=\"Scripts\">...</section>", "@section Scripts { <script>...</script> }", "@RenderSection(\"Scripts\") { ... }", "ViewBag.Scripts = \"<script>...</script>\""], 1, "Define the section."),
    q(B, "What does _ViewStart.cshtml usually do?", ["Defines the routes used by every view", "Sets the default Layout for views", "Configures DI for the views folder", "Logs each view as it starts rendering"], 1, "Runs before each view."),
    q(B, "How do you render a view without a layout?", ["It isn't possible for a single view", "Set Layout = null in the view", "Delete the _Layout file from Shared", "Return JSON instead of the view"], 1, "Per-view override."),
    q(B, "What happens if a layout requires a section a view doesn't define?", ["Nothing — the section is just skipped", "An exception is thrown", "The page renders empty", "A warning appears in the logs"], 1, "required: true."),
    q(C, "What is a partial view?", ["A controller dedicated to one widget", "Reusable markup rendered inside other views", "A layout used by only part of the site", "A tag helper defined in Razor syntax"], 1, "Reusable markup."),
    q(C, "How do you render a partial with the tag helper?", ["<partial name=\"_ProductCard\" model=\"p\" />", "@RenderBody(\"_ProductCard\", p)", "<view-component name=\"_ProductCard\" />", "@section _ProductCard { p }"], 0, "Partial tag helper."),
    q(C, "What is a view component?", ["A partial view with a different name", "A class with logic and DI, plus its own view", "A controller action that's rendered inline", "A layout page for one section of a site"], 1, "Mini-controller for UI."),
    q(C, "When choose a view component over a partial?", ["Never — partials can do everything", "When the UI needs its own data, e.g. a cart", "Always, since partials are deprecated", "Only when the component is just CSS"], 1, "Self-contained logic."),
    q(C, "How do you invoke a view component?", ["@Html.PartialAsync(\"Cart\", Model.Cart)", "@await Component.InvokeAsync(\"Cart\") or <vc:cart />", "@await RenderBodyAsync(\"Cart\", Model)", "return Redirect(\"/Components/Cart/Default\")"], 1, "Component invocation."),
    q(C, "Does a partial view run its own data access?", ["Yes, always, through its own DbContext", "No — it renders the model it's given", "Only when it's rendered asynchronously", "Only when it's used inside a layout"], 1, "Partials are markup only."),
    q(C, "Where do view component views live by convention?", ["wwwroot/components/{Name}.cshtml", "Views/Shared/Components/{Name}/Default.cshtml", "Controllers/Components/{Name}.cshtml", "Models/Components/{Name}/View.cshtml"], 1, "Convention."),
    q(D, "What are tag helpers?", ["JavaScript that runs on HTML elements", "Server code that enhances HTML, e.g. asp-action", "CSS classes that change element styling", "Middleware that rewrites HTML responses"], 1, "HTML-friendly syntax."),
    q(D, "What does <a asp-controller=\"Orders\" asp-action=\"Details\" asp-route-id=\"5\"> generate?", ["Nothing until the route is registered", "A link with the URL from routing, e.g. /Orders/Details/5", "A form that posts to the Details action", "A button that calls the action via JavaScript"], 1, "Route-based URLs."),
    q(D, "What does asp-for on an <input> do?", ["Styles it to match the model's type", "Binds it to a property (name, value, rules)", "Submits the form when the value changes", "Hides it if the property is null"], 1, "Model binding friendly."),
    q(D, "What does <form asp-action=\"Create\" method=\"post\"> add automatically?", ["Nothing beyond the HTML you wrote", "The action URL and an anti-forgery token", "CSS classes for the form's fields", "JavaScript that submits the form"], 1, "CSRF protection."),
    q(D, "What does <span asp-validation-for=\"Email\"> show?", ["The email address the user entered", "The validation message for Email", "Nothing unless JavaScript is enabled", "A label for the Email field"], 1, "Field errors."),
    q(D, "How are tag helpers enabled?", ["They're on automatically in every view", "@addTagHelper in _ViewImports.cshtml", "A setting in Program.cs for each view", "A CSS class on each element"], 1, "Registration."),
    q(D, "What does <environment include=\"Development\"> do?", ["Sets the environment to Development", "Renders its content only in that environment", "Loads the configuration for that environment", "Nothing — it's only a comment marker"], 1, "Environment tag helper."),
    q(D, "What does asp-append-version=\"true\" on a script do?", ["Minifies the script before serving it", "Adds a file hash to the URL for cache busting", "Loads the script asynchronously", "Nothing unless caching is enabled"], 1, "Cache busting."),
    q(D, "How do you create a custom tag helper?", ["A CSS class applied to the element", "A class deriving from TagHelper, overriding Process", "A Razor view stored in a helpers folder", "A middleware that rewrites the HTML output"], 1, "Custom tag helpers."),
    q(D, "What does <select asp-for=\"CategoryId\" asp-items=\"Model.Categories\"> do?", ["Nothing until JavaScript is added", "Builds a dropdown bound to CategoryId with those items", "Validates the selected category on the client", "Submits the form when a category is chosen"], 1, "Select tag helper."),
    q(E, "Using @Html.Raw on user-entered text. Risk?", ["None — Razor encodes it anyway", "Cross-site scripting (XSS)", "Slower page rendering", "Lower SEO rankings"], 1, "Only for trusted HTML."),
    q(E, "Hard-coding href=\"/Orders/Details/5\" in views. Downside?", ["None — hard-coded links are fastest", "Links break if routes change", "It's faster than generating URLs", "MVC requires hard-coded links"], 1, "Route-based links."),
    q(E, "A view uses ViewBag.Total but the controller set ViewBag.total. Result?", ["It works, since keys ignore case", "It's null — keys are case-sensitive, unchecked", "A compile error is raised for the key", "An exception is thrown every time"], 1, "Prefer view models."),
    q(E, "Putting database queries directly in a Razor view. Problem?", ["None — it's the simplest approach", "It mixes concerns and is hard to test", "It's faster, since the view queries directly", "MVC requires views to query their own data"], 1, "Separation of concerns."),
    q(E, "A form posts but the anti-forgery check fails. Common cause?", ["The form posts to the wrong route", "No form tag helper or token, or the token expired", "A model binding error on the posted fields", "A CSS rule hiding the token field"], 1, "Include the token."),
    q(E, "Scripts placed directly in a view render before the layout's jQuery include. Fix?", ["Nothing — scripts always load in order", "Put them in @section Scripts, after libraries", "Inline the whole jQuery library in the view", "Add async to every script tag in the view"], 1, "Order matters."),
    q(E, "Partial name typo, e.g. <partial name=\"_ProdutCard\" />. Result?", ["It fails silently and renders nothing", "An exception: partial view not found", "It renders an empty placeholder", "A warning appears in the logs"], 1, "Check names."),
    q(E, "Why keep views free of business logic?", ["It's only a style preference for teams", "Logic in views is hard to test and reuse", "MVC requires views without any logic", "Views run faster without any logic"], 1, "Thin views."),
    q(E, "What does @inject IOptions<SiteSettings> Settings do in a view?", ["Nothing — views can't use DI", "Injects a service into the view through DI", "Imports the site's CSS settings", "Adds a route for the settings page"], 1, "View injection."),
    q(E, "What's a view model?", ["The EF entity loaded from the database", "A class shaped for one view's needs", "A controller that prepares the data", "A layout that renders the data"], 1, "Decouples views from entities."),
    q(E, "Why not pass EF entities with lazy navigation properties to views?", ["It's fine — entities render like any model", "It can run extra queries or fail after disposal", "It's faster, since no mapping is needed", "MVC requires entities in views"], 1, "Use view models."),
    q(E, "@await in a view requires what?", ["Nothing — await works on any value", "An async call like Component.InvokeAsync", "A controller that awaits it first", "JavaScript that handles the promise"], 1, "Async rendering."),
    q(E, "What does the <cache> tag helper do?", ["Nothing unless a cache key is set", "Caches its rendered content on the server", "Clears the browser cache for the page", "Sets cache headers on the response only"], 1, "Output caching in views."),
    q(E, "What's the file extension for Razor views?", [".razor only", ".cshtml", ".aspx", ".html"], 1, ".razor is for Razor components (Blazor)."),
    q(E, "Where are shared views searched for by default?", ["wwwroot", "Views/Shared", "Controllers", "Pages only"], 1, "View location."),
    q(E, "What does @section Scripts { <partial name=\"_ValidationScriptsPartial\" /> } add?", ["Nothing unless jQuery is in the layout", "Client-side validation scripts for the page", "A layout for pages that have forms", "CSS for the validation messages"], 1, "Enables unobtrusive validation."),
  ],
};
