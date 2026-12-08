import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What an Area Is";
const B = "Routing to Areas";
const C = "Linking Between Areas";
const D = "Keeping a Clean Project Structure";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "areas-and-application-organization",
  idPrefix: "net.areas",
  questions: [
    q(A, "What is an Area in ASP.NET Core MVC?", ["A database schema", "A way to group related controllers, views and models into a feature section", "A CSS module", "A deployment slot"], 1, "e.g. Admin, Store."),
    q(A, "Which folder layout does an Area use?", ["/Controllers only", "Areas/{AreaName}/Controllers, Views and Models", "wwwroot/areas", "/Features"], 1, "Convention."),
    q(A, "What attribute marks a controller as belonging to an area?", ["[Route(\"Admin\")]", "[Area(\"Admin\")]", "[Section]", "[Module]"], 1, "Required for area routing."),
    q(A, "When are Areas useful?", ["Tiny apps", "Large apps with distinct sections like Admin, Billing and Customer", "APIs only", "Never"], 1, "Logical separation."),
    q(A, "Can two areas each have a HomeController?", ["No", "Yes — the area keeps them separate", "Only if renamed", "Only one area"], 1, "Separate namespaces."),
    q(A, "Where does an area look for its views first?", ["Views/Shared", "Areas/{Area}/Views/{Controller}/", "wwwroot", "Pages"], 1, "Then Areas/{Area}/Views/Shared, then Views/Shared."),
    q(A, "Can an area use the main site's _Layout?", ["No", "Yes — via _ViewStart in the area or shared views", "Only copies", "Only Razor Pages"], 1, "Shared layout."),
    q(A, "Do Areas create separate deployable apps?", ["Yes", "No — they're folders within the same app", "Only in .NET 8", "Only with Docker"], 1, "Organisation only."),
    q(B, "Which route template supports areas?", ["{controller}/{action}", "{area:exists}/{controller=Home}/{action=Index}/{id?}", "/area/*", "{area}/index"], 1, "area:exists constraint."),
    q(B, "Why register the area route before the default route?", ["Style", "More specific routes should be matched first", "Required by DI", "Speed"], 1, "Route order."),
    q(B, "What does app.MapAreaControllerRoute(\"admin\", \"Admin\", \"Admin/{controller=Dashboard}/{action=Index}/{id?}\") do?", ["Nothing", "Maps a route for a specific area", "Disables areas", "Adds auth"], 1, "Named area route."),
    q(B, "What does {area:exists} check?", ["A folder", "That the area value matches an existing area", "A file", "Auth"], 1, "Constraint."),
    q(B, "With attribute routing, how do you include the area in the URL?", ["Automatic", "Use [Route(\"[area]/[controller]/[action]\")] or a literal prefix", "Not possible", "Query string"], 1, "Area token."),
    q(B, "A controller is in the Admin folder but missing [Area(\"Admin\")]. Result?", ["Works as an area", "It isn't treated as part of the area, so area routes don't reach it", "Compile error", "Duplicated"], 1, "Folders alone don't matter."),
    q(B, "What does /Admin/Users/Edit/5 map to with the area route?", ["UsersController in the main app", "Admin area → UsersController.Edit(5)", "404", "AdminController"], 1, "Area segment first."),
    q(C, "How do you link to an action in another area with a tag helper?", ["Not possible", "<a asp-area=\"Admin\" asp-controller=\"Users\" asp-action=\"Index\">", "href only", "asp-section"], 1, "asp-area."),
    q(C, "How do you link from an area back to the main (non-area) site?", ["Nothing special", "Set asp-area=\"\" (empty)", "asp-area=\"Main\"", "Not possible"], 1, "Empty area."),
    q(C, "What happens to the area value when linking within the same area without asp-area?", ["It's lost", "It's reused from the current request (ambient value)", "Error", "Random"], 1, "Ambient route values."),
    q(C, "How do you redirect to an action in another area from a controller?", ["Not possible", "RedirectToAction(\"Index\", \"Home\", new { area = \"Store\" })", "Redirect(\"Store\")", "View()"], 1, "Route values."),
    q(C, "Why might a link from an area unexpectedly stay inside the area?", ["Bug", "The ambient area value is reused — set asp-area explicitly", "Cache", "CSS"], 1, "Explicit area."),
    q(C, "How does Url.Action include an area?", ["It can't", "Pass new { area = \"Admin\" } in route values", "A header", "A cookie"], 1, "Route values."),
    q(D, "What does 'organise by feature' (vertical slices) mean?", ["One folder for all controllers", "Grouping controller, views, models and services for a feature together", "Database per feature", "Random"], 1, "Feature folders."),
    q(D, "Why keep controllers thin?", ["Style", "Business logic in services is easier to test and reuse", "Required", "Faster"], 1, "Thin controllers."),
    q(D, "Where should data access usually live?", ["Views", "Services/repositories (or EF DbContext used by services), not views", "Middleware", "Program.cs"], 1, "Separation."),
    q(D, "What's a benefit of separate class library projects (e.g. Domain, Infrastructure)?", ["None", "Enforced boundaries and dependencies, easier testing", "Smaller binaries always", "Required"], 1, "Layered architecture."),
    q(D, "Which direction should dependencies point in clean architecture?", ["Domain depends on web", "Outer layers (web, infrastructure) depend on the core domain", "Random", "Both ways"], 1, "Dependency rule."),
    q(D, "Where should configuration of services for an area go?", ["Each view", "Extension methods like services.AddBillingFeature() called from Program.cs", "web.config", "Middleware"], 1, "Tidy registration."),
    q(D, "Why use view models per area/feature?", ["Required", "Each screen gets exactly the data it needs, decoupled from entities", "Faster", "Security only"], 1, "Decoupling."),
    q(D, "What's a sign a controller has grown too big?", ["Under 5 actions", "Many unrelated actions and lots of logic — split it by feature", "It uses DI", "It has attributes"], 1, "Refactor."),
    q(D, "Razor Pages vs Areas — can Razor Pages live in areas too?", ["No", "Yes — Areas/{Area}/Pages", "Only MVC", "Only APIs"], 1, "Both supported."),
    q(E, "Area views aren't found. Common cause?", ["Routing", "Views placed in the wrong folder (e.g. Views/Admin instead of Areas/Admin/Views)", "DI", "CSS"], 1, "Follow the convention."),
    q(E, "Area tag helpers don't work in area views. Likely cause?", ["Bug", "The area lacks a _ViewImports.cshtml with @addTagHelper", "Routing", "CSS"], 1, "Copy _ViewImports."),
    q(E, "The default route is registered before the area route. Effect?", ["Fine", "Area URLs may match the default route first and fail", "Faster", "Required"], 1, "Register specific routes first."),
    q(E, "Two areas define controllers with the same name and namespace. Problem?", ["None", "Compile conflict — give each area its own namespace", "Faster", "Merge"], 1, "Namespaces matter."),
    q(E, "Is an area a security boundary?", ["Yes", "No — secure it with [Authorize] (e.g. on an Admin base controller or a policy)", "Only Admin", "Automatically"], 1, "Explicit authorization."),
    q(E, "How can you require admin access for an entire Admin area?", ["Nothing", "Apply [Authorize(Roles = \"Admin\")] to the area's controllers (or a convention)", "Rename it", "Hide links"], 1, "Protect the area."),
    q(E, "Why avoid deeply nested folders inside an area?", ["Required", "Discoverability suffers; keep a predictable structure", "Speed", "Routing breaks"], 1, "Keep it simple."),
    q(E, "A link generated from an area goes to /Admin/Home instead of /Home. Fix?", ["Hard-code", "Pass asp-area=\"\" to target the main site", "Restart", "Change routes"], 1, "Ambient values."),
    q(E, "When might Areas be the wrong tool?", ["Large apps", "Small apps or APIs where a few feature folders are enough", "Admin sections", "Multi-tenant apps"], 1, "Avoid needless structure."),
    q(E, "What's a shared kernel in a modular app?", ["A Linux kernel", "Common code (types, utilities) shared by features without coupling them", "A database", "A view"], 1, "Shared basics."),
    q(E, "Why use a base controller per area?", ["Required", "Apply the [Area] attribute, authorization and shared behaviour once", "Speed", "Routing only"], 1, "DRY."),
    q(E, "Can an area have its own static files?", ["No", "Static files live in wwwroot, often in subfolders per feature", "Yes, in Areas/x/wwwroot automatically", "Only images"], 1, "wwwroot by default."),
    q(E, "What's the risk of putting all controllers in one folder in a large app?", ["None", "Hard to navigate and changes to one feature touch shared files", "Faster", "Required"], 1, "Organise by feature."),
    q(E, "Which helps enforce boundaries between features at compile time?", ["Comments", "Separate projects with explicit references", "Regions", "Partial classes"], 1, "Project references."),
    q(E, "What's the 'area' route value used for in link generation?", ["Nothing", "Selecting which area's controller the link targets", "Auth", "Caching"], 1, "Area routing."),
    q(E, "Should API controllers usually use Areas?", ["Always", "Not usually — route prefixes and folders are enough", "Required", "Never possible"], 1, "Attribute routes."),
    q(E, "Moving a feature into an Area requires updating what?", ["Nothing", "Namespaces, [Area] attributes, view locations and generated links", "Database", "CSS only"], 1, "Plan the move."),
    q(E, "What does the [Area] attribute affect?", ["Authorization", "Routing and view discovery", "Logging", "Caching"], 1, "Area membership."),
    q(E, "Why give each area its own _ViewStart.cshtml?", ["Required", "To set the area's default layout", "Speed", "Routing"], 1, "Per-area layout."),
    q(E, "A clean structure mainly helps with what?", ["Runtime speed", "Maintainability and onboarding", "Security only", "SEO"], 1, "Long-term health."),
  ],
};
