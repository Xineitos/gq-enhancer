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
    q(A, "What is an Area in ASP.NET Core MVC?", ["A separate database schema for one part of the app", "A way to group a feature's controllers, views and models", "A CSS module that styles one section of the site", "A deployment slot used for one part of the app"], 1, "e.g. Admin, Store."),
    q(A, "Which folder layout does an Area use?", ["A single /Controllers folder for everything", "Areas/{AreaName}/Controllers, Views and Models", "wwwroot/areas/{AreaName} for all files", "/Features/{AreaName}, with no subfolders"], 1, "Convention."),
    q(A, "What attribute marks a controller as belonging to an area?", ["[Route(\"Admin\")]", "[Area(\"Admin\")]", "[Section]", "[Module]"], 1, "Required for area routing."),
    q(A, "When are Areas useful?", ["Tiny apps with only a couple of pages", "Large apps with sections like Admin and Billing", "APIs only, never MVC applications", "Never — feature folders always win"], 1, "Logical separation."),
    q(A, "Can two areas each have a HomeController?", ["No — controller names must be unique", "Yes — the area keeps them separate", "Only if one of them is renamed", "Only if one lives outside an area"], 1, "Separate namespaces."),
    q(A, "Where does an area look for its views first?", ["Views/Shared, before anything else", "Areas/{Area}/Views/{Controller}/", "wwwroot/areas, beside static files", "Pages/{Area}, like Razor Pages"], 1, "Then Areas/{Area}/Views/Shared, then Views/Shared."),
    q(A, "Can an area use the main site's _Layout?", ["No — areas must have their own layout", "Yes — via the area's _ViewStart or shared views", "Only by copying the layout into the area", "Only when using Razor Pages in areas"], 1, "Shared layout."),
    q(A, "Do Areas create separate deployable apps?", ["Yes — each area builds its own DLL", "No — they're folders within the same app", "Only from .NET 8 onwards", "Only when deployed with Docker"], 1, "Organisation only."),
    q(B, "Which route template supports areas?", ["{controller}/{action}/{id?} with an area query", "{area:exists}/{controller=Home}/{action=Index}/{id?}", "/area/{*path} mapped to every area", "{area}/index/{controller}/{action}"], 1, "area:exists constraint."),
    q(B, "Why register the area route before the default route?", ["It's a style convention with no effect", "More specific routes should be matched first", "DI requires areas to be registered first", "Area routes are faster when they're first"], 1, "Route order."),
    q(B, "What does app.MapAreaControllerRoute(\"admin\", \"Admin\", \"Admin/{controller=Dashboard}/{action=Index}/{id?}\") do?", ["Nothing until an [Area] attribute exists", "Maps a route for a specific area", "Disables areas other than Admin", "Adds authorization to the Admin area"], 1, "Named area route."),
    q(B, "What does {area:exists} check?", ["That a folder named after the area exists", "That the area value matches an existing area", "That a view file for the area exists", "That the user is allowed into the area"], 1, "Constraint."),
    q(B, "With attribute routing, how do you include the area in the URL?", ["It's added automatically with no attribute", "[Route(\"[area]/[controller]/[action]\")] or a prefix", "It isn't possible with attribute routing", "Pass the area as a query string value"], 1, "Area token."),
    q(B, "A controller is in the Admin folder but missing [Area(\"Admin\")]. Result?", ["It works as part of the area anyway", "It isn't part of the area, so area routes miss it", "A compile error is raised for the controller", "The controller is registered twice"], 1, "Folders alone don't matter."),
    q(B, "What does /Admin/Users/Edit/5 map to with the area route?", ["UsersController in the main app", "Admin area → UsersController.Edit(5)", "404", "AdminController"], 1, "Area segment first."),
    q(C, "How do you link to an action in another area with a tag helper?", ["<a asp-section=\"Admin\" asp-page=\"Users/Index\">", "<a asp-area=\"Admin\" asp-controller=\"Users\">", "<a href=\"~/Users\"> with the area guessed", "<a asp-route=\"Admin\" asp-action=\"Index\">"], 1, "asp-area."),
    q(C, "How do you link from an area back to the main (non-area) site?", ["Nothing special", "Set asp-area=\"\" (empty)", "asp-area=\"Main\"", "Not possible"], 1, "Empty area."),
    q(C, "What happens to the area value when linking within the same area without asp-area?", ["It's lost, so the link leaves the area", "It's reused from the current request (ambient)", "An error is thrown without asp-area", "A random area is chosen for the link"], 1, "Ambient route values."),
    q(C, "How do you redirect to an action in another area from a controller?", ["Redirect(\"~/Store/Home/Index\") with no area value", "RedirectToAction(\"Index\", \"Home\", new { area = \"Store\" })", "RedirectToArea(\"Store\", \"Home\", \"Index\", null)", "return View(\"~/Areas/Store/Views/Home/Index\")"], 1, "Route values."),
    q(C, "Why might a link from an area unexpectedly stay inside the area?", ["A routing bug in ASP.NET Core", "The ambient area value is reused; set asp-area", "The browser caches the area's links", "A CSS rule changes the link's target"], 1, "Explicit area."),
    q(C, "How does Url.Action include an area?", ["It can't include an area value at all", "Pass new { area = \"Admin\" } in route values", "Through an X-Area request header", "Through an area value stored in a cookie"], 1, "Route values."),
    q(D, "What does 'organise by feature' (vertical slices) mean?", ["One folder holding all of the controllers", "Grouping a feature's controller, views and models", "A separate database created for each feature", "A random layout chosen by each developer"], 1, "Feature folders."),
    q(D, "Why keep controllers thin?", ["It's only a style preference", "Logic in services is easier to test and reuse", "ASP.NET Core requires thin controllers", "Thin controllers run noticeably faster"], 1, "Thin controllers."),
    q(D, "Where should data access usually live?", ["In views, close to the data shown", "In services/repositories, not views", "In middleware, before controllers run", "In Program.cs, at startup"], 1, "Separation."),
    q(D, "What's a benefit of separate class library projects (e.g. Domain, Infrastructure)?", ["None — they only add complexity", "Enforced boundaries and easier testing", "Smaller binaries in every case", ".NET requires separate projects"], 1, "Layered architecture."),
    q(D, "Which direction should dependencies point in clean architecture?", ["The domain depends on the web layer", "Outer layers depend on the core domain", "Random, as long as it compiles", "Both ways, so layers can share code"], 1, "Dependency rule."),
    q(D, "Where should configuration of services for an area go?", ["In each view that uses the services", "Extensions like services.AddBillingFeature()", "In web.config under the area's name", "In middleware registered per area"], 1, "Tidy registration."),
    q(D, "Why use view models per area/feature?", ["MVC requires a view model per area", "Each screen gets exactly the data it needs", "View models make rendering faster", "Only for security, nothing else"], 1, "Decoupling."),
    q(D, "What's a sign a controller has grown too big?", ["It has fewer than five actions", "Many unrelated actions and lots of logic", "It uses dependency injection", "It has attributes on its actions"], 1, "Refactor."),
    q(D, "Razor Pages vs Areas — can Razor Pages live in areas too?", ["No — Razor Pages can't use areas", "Yes — Areas/{Area}/Pages", "Only MVC controllers can use areas", "Only API controllers can use areas"], 1, "Both supported."),
    q(E, "Area views aren't found. Common cause?", ["A routing table that's out of date", "Views in the wrong folder (Views/Admin)", "DI can't find the view engine for areas", "A CSS file overriding the area layout"], 1, "Follow the convention."),
    q(E, "Area tag helpers don't work in area views. Likely cause?", ["A bug in tag helpers inside areas", "No _ViewImports.cshtml with @addTagHelper", "A routing conflict between areas", "A CSS file blocking tag helpers"], 1, "Copy _ViewImports."),
    q(E, "The default route is registered before the area route. Effect?", ["It's fine — routes are matched by area", "Area URLs may match the default route first", "Requests are routed noticeably faster", "ASP.NET Core requires the default first"], 1, "Register specific routes first."),
    q(E, "Two areas define controllers with the same name and namespace. Problem?", ["None — areas keep them apart", "A compile conflict; use separate namespaces", "It's faster, since the code is shared", "The two controllers are merged"], 1, "Namespaces matter."),
    q(E, "Is an area a security boundary?", ["Yes — areas are protected automatically", "No — secure it with [Authorize] or a policy", "Only the Admin area is a security boundary", "Automatically, once [Area] is applied"], 1, "Explicit authorization."),
    q(E, "How can you require admin access for an entire Admin area?", ["Nothing — areas are private by default", "[Authorize(Roles = \"Admin\")] on its controllers", "Rename the area so it's hard to guess", "Hide the links to the area in the menu"], 1, "Protect the area."),
    q(E, "Why avoid deeply nested folders inside an area?", ["ASP.NET Core requires flat areas", "It hurts discoverability", "Nested folders slow down the app", "Routing breaks beyond two levels"], 1, "Keep it simple."),
    q(E, "A link generated from an area goes to /Admin/Home instead of /Home. Fix?", ["Hard-code the full URL in the link", "Pass asp-area=\"\" to target the main site", "Restart the app to clear ambient values", "Change the default route's template"], 1, "Ambient values."),
    q(E, "When might Areas be the wrong tool?", ["Large apps with many sections", "Small apps or APIs with few features", "Apps with an admin section", "Multi-tenant apps with many customers"], 1, "Avoid needless structure."),
    q(E, "What's a shared kernel in a modular app?", ["A Linux kernel that the app runs on", "Common code shared without coupling", "A shared database used by every feature", "A shared view used by every feature"], 1, "Shared basics."),
    q(E, "Why use a base controller per area?", ["ASP.NET Core requires a base per area", "Apply [Area] and auth rules once", "Base controllers make actions faster", "They're only for routing, nothing else"], 1, "DRY."),
    q(E, "Can an area have its own static files?", ["No — areas can't serve static files", "Static files live in wwwroot, often in per-feature subfolders", "Yes, from Areas/x/wwwroot, served automatically", "Only images can be served from areas"], 1, "wwwroot by default."),
    q(E, "What's the risk of putting all controllers in one folder in a large app?", ["None — one folder is easiest", "Hard to navigate; features touch shared files", "It's faster, since there's one namespace", "It's required for routing to work"], 1, "Organise by feature."),
    q(E, "Which helps enforce boundaries between features at compile time?", ["Comments describing each feature", "Separate projects with explicit references", "Regions around each feature's code", "Partial classes split per feature"], 1, "Project references."),
    q(E, "What's the 'area' route value used for in link generation?", ["Nothing — it's ignored when linking", "Selecting which area's controller is targeted", "Authorizing access to the area", "Caching responses per area"], 1, "Area routing."),
    q(E, "Should API controllers usually use Areas?", ["Always, for every API controller", "Not usually — route prefixes are enough", "Yes, ASP.NET Core requires it", "It's never possible for APIs"], 1, "Attribute routes."),
    q(E, "Moving a feature into an Area requires updating what?", ["Nothing — moves are automatic", "Namespaces, [Area], view paths and links", "The database schema for the feature", "Only the CSS for the feature"], 1, "Plan the move."),
    q(E, "What does the [Area] attribute affect?", ["Authorization for the controller", "Routing and view discovery", "Logging for the controller", "Caching of the responses"], 1, "Area membership."),
    q(E, "Why give each area its own _ViewStart.cshtml?", ["ASP.NET Core requires one per area", "To set the area's default layout", "It makes area views render faster", "It's needed for routing to work"], 1, "Per-area layout."),
    q(E, "A clean structure mainly helps with what?", ["Runtime speed of requests", "Maintainability and onboarding", "Security, and nothing else", "SEO for public pages"], 1, "Long-term health."),
  ],
};
