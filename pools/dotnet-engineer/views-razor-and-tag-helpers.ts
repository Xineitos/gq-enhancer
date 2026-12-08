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
    q(A, "What does @ do in a Razor view?", ["Comments", "Switches from HTML to C#", "Imports CSS", "Escapes HTML"], 1, "Razor transitions."),
    q(A, "What does @model ProductViewModel declare?", ["A namespace", "The view's model type, making it strongly typed", "A route", "A layout"], 1, "Strongly typed view."),
    q(A, "How do you output a model property?", ["{{ Model.Name }}", "@Model.Name", "<%= Name %>", "${Name}"], 1, "Razor expression."),
    q(A, "Does @Model.Description HTML-encode its output?", ["No", "Yes — Razor encodes output by default", "Only strings", "Only in Release"], 1, "XSS protection."),
    q(A, "What does @Html.Raw(value) do?", ["Encodes", "Outputs without encoding — only for trusted HTML", "Escapes JS", "Nothing"], 1, "XSS risk."),
    q(A, "How do you write a C# block in Razor?", ["<% %>", "@{ ... }", "{{ }}", "<script>"], 1, "Code block."),
    q(A, "How do you loop in Razor?", ["for in HTML only", "@foreach (var p in Model) { <li>@p.Name</li> }", "v-for", "{% for %}"], 1, "C# loops."),
    q(A, "Why prefer strongly typed views over ViewBag?", ["Required", "Compile-time checking and IntelliSense", "Faster runtime always", "Smaller HTML"], 1, "Type safety."),
    q(A, "What does @* ... *@ do?", ["Bold text", "A Razor comment that isn't sent to the browser", "C# block", "Encode"], 1, "Server-side comment."),
    q(A, "Where do @using directives shared by all views go?", ["Each view", "_ViewImports.cshtml", "Program.cs", "appsettings.json"], 1, "Shared imports and tag helpers."),
    q(B, "What is a layout page?", ["A CSS file", "A shared template (e.g. _Layout.cshtml) with common HTML around each view", "A partial", "A controller"], 1, "Master page."),
    q(B, "What does @RenderBody() do in a layout?", ["Renders the header", "Inserts the content of the view being rendered", "Renders scripts", "Nothing"], 1, "Placeholder for views."),
    q(B, "What does @RenderSection(\"Scripts\", required: false) do?", ["Always renders", "Renders a named section if the view defines one", "Errors", "Loads CSS"], 1, "Optional sections."),
    q(B, "How does a view provide a section?", ["<section>", "@section Scripts { <script>...</script> }", "@RenderSection", "ViewBag"], 1, "Define the section."),
    q(B, "What does _ViewStart.cshtml usually do?", ["Defines routes", "Sets the default Layout for views", "Configures DI", "Logs"], 1, "Runs before each view."),
    q(B, "How do you render a view without a layout?", ["Not possible", "Set Layout = null in the view", "Delete _Layout", "Use JSON"], 1, "Per-view override."),
    q(B, "What happens if a layout requires a section a view doesn't define?", ["Nothing", "An exception is thrown", "Empty output", "Warning"], 1, "required: true."),
    q(C, "What is a partial view?", ["A controller", "A reusable chunk of Razor markup rendered inside other views", "A layout", "A tag helper"], 1, "Reusable markup."),
    q(C, "How do you render a partial with the tag helper?", ["<partial name=\"_ProductCard\" model=\"p\" />", "@RenderBody()", "<view-component>", "@section"], 0, "Partial tag helper."),
    q(C, "What is a view component?", ["A partial", "A class with its own logic (and DI) plus a view, invoked from views", "A controller action", "A layout"], 1, "Mini-controller for UI."),
    q(C, "When choose a view component over a partial?", ["Never", "When the UI needs its own data loading or logic, e.g. a shopping cart summary", "Always", "Only for CSS"], 1, "Self-contained logic."),
    q(C, "How do you invoke a view component?", ["@Html.Partial", "@await Component.InvokeAsync(\"Cart\") or <vc:cart />", "RenderBody", "Redirect"], 1, "Component invocation."),
    q(C, "Does a partial view run its own data access?", ["Yes, always", "No — it renders the model it's given", "Only async", "Only in layouts"], 1, "Partials are markup only."),
    q(C, "Where do view component views live by convention?", ["wwwroot", "Views/Shared/Components/{Name}/Default.cshtml", "Controllers", "Models"], 1, "Convention."),
    q(D, "What are tag helpers?", ["JavaScript", "Server-side code that enhances HTML elements, e.g. <a asp-action=\"Edit\">", "CSS classes", "Middleware"], 1, "HTML-friendly syntax."),
    q(D, "What does <a asp-controller=\"Orders\" asp-action=\"Details\" asp-route-id=\"5\"> generate?", ["Nothing", "A link with the correct URL from routing, e.g. /Orders/Details/5", "A form", "A button"], 1, "Route-based URLs."),
    q(D, "What does asp-for on an <input> do?", ["Styles it", "Binds it to a model property, setting name, id, value and validation attributes", "Submits", "Hides"], 1, "Model binding friendly."),
    q(D, "What does <form asp-action=\"Create\" method=\"post\"> add automatically?", ["Nothing", "The action URL and an anti-forgery token", "CSS", "JavaScript"], 1, "CSRF protection."),
    q(D, "What does <span asp-validation-for=\"Email\"> show?", ["The email", "The validation message for Email", "Nothing", "A label"], 1, "Field errors."),
    q(D, "How are tag helpers enabled?", ["Automatically everywhere", "@addTagHelper in _ViewImports.cshtml", "In Program.cs", "In CSS"], 1, "Registration."),
    q(D, "What does <environment include=\"Development\"> do?", ["Sets env", "Renders its content only in that environment", "Loads config", "Nothing"], 1, "Environment tag helper."),
    q(D, "What does asp-append-version=\"true\" on a script do?", ["Minifies", "Adds a file hash to the URL for cache busting", "Async loads", "Nothing"], 1, "Cache busting."),
    q(D, "How do you create a custom tag helper?", ["CSS", "A class deriving from TagHelper that overrides Process/ProcessAsync", "A view", "Middleware"], 1, "Custom tag helpers."),
    q(D, "What does <select asp-for=\"CategoryId\" asp-items=\"Model.Categories\"> do?", ["Nothing", "Builds a dropdown bound to CategoryId with the given items", "Validates", "Submits"], 1, "Select tag helper."),
    q(E, "Using @Html.Raw on user-entered text. Risk?", ["None", "Cross-site scripting (XSS)", "Slower", "SEO"], 1, "Only for trusted HTML."),
    q(E, "Hard-coding href=\"/Orders/Details/5\" in views. Downside?", ["None", "Links break if routes change — use tag helpers", "Faster", "Required"], 1, "Route-based links."),
    q(E, "A view uses ViewBag.Total but the controller set ViewBag.total. Result?", ["Works", "It's null — dynamic keys are case-sensitive and unchecked", "Compile error", "Exception always"], 1, "Prefer view models."),
    q(E, "Putting database queries directly in a Razor view. Problem?", ["None", "Mixes concerns and makes views hard to test — load data in the controller or view component", "Faster", "Required"], 1, "Separation of concerns."),
    q(E, "A form posts but the anti-forgery check fails. Common cause?", ["Wrong route", "The form isn't using the form tag helper or token, or the token expired", "Model error", "CSS"], 1, "Include the token."),
    q(E, "Scripts placed directly in a view render before the layout's jQuery include. Fix?", ["Nothing", "Put them in @section Scripts so the layout renders them after its libraries", "Inline them", "Use async"], 1, "Order matters."),
    q(E, "Partial name typo, e.g. <partial name=\"_ProdutCard\" />. Result?", ["Silent", "An exception: partial view not found", "Empty", "Warning"], 1, "Check names."),
    q(E, "Why keep views free of business logic?", ["Style", "Logic in views is hard to test and reuse", "Required", "Speed"], 1, "Thin views."),
    q(E, "What does @inject IOptions<SiteSettings> Settings do in a view?", ["Nothing", "Injects a service into the view through DI", "Imports CSS", "Routes"], 1, "View injection."),
    q(E, "What's a view model?", ["The EF entity", "A class shaped for one view's needs", "A controller", "A layout"], 1, "Decouples views from entities."),
    q(E, "Why not pass EF entities with lazy navigation properties to views?", ["Fine", "Rendering can trigger extra queries or failures after the context is disposed", "Faster", "Required"], 1, "Use view models."),
    q(E, "@await in a view requires what?", ["Nothing", "An async call like Component.InvokeAsync or a Task-returning helper", "A controller", "JavaScript"], 1, "Async rendering."),
    q(E, "What does the <cache> tag helper do?", ["Nothing", "Caches the rendered output of its content on the server", "Clears cache", "Sets headers only"], 1, "Output caching in views."),
    q(E, "What's the file extension for Razor views?", [".razor only", ".cshtml", ".aspx", ".html"], 1, ".razor is for Razor components (Blazor)."),
    q(E, "Where are shared views searched for by default?", ["wwwroot", "Views/Shared", "Controllers", "Pages only"], 1, "View location."),
    q(E, "What does @section Scripts { <partial name=\"_ValidationScriptsPartial\" /> } add?", ["Nothing", "Client-side validation scripts for the page", "A layout", "CSS"], 1, "Enables unobtrusive validation."),
  ],
};
