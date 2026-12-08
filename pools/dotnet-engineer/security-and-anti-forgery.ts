import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "What CSRF Is";
const B = "Anti-Forgery Tokens";
const C = "AJAX Requests and SameSite Cookies";
const D = "Authorization: [Authorize], Roles and Policies";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "security-and-anti-forgery",
  idPrefix: "net.csrf",
  questions: [
    q(A, "What is CSRF?", ["SQL injection", "Cross-Site Request Forgery — a malicious site makes the user's browser send an authenticated request to your app", "XSS", "A DDoS"], 1, "Riding the user's session."),
    q(A, "Why does CSRF work against cookie-authenticated apps?", ["It doesn't", "Browsers send cookies automatically with requests to your site, even when triggered by another site", "Cookies are public", "Passwords leak"], 1, "Ambient credentials."),
    q(A, "Which requests are the main CSRF target?", ["GET for images", "State-changing requests like POST transfers or deletes", "OPTIONS", "HEAD"], 1, "Actions with side effects."),
    q(A, "Why should GET requests never change data?", ["Style", "They're easy to trigger cross-site (links, img tags) and get cached or prefetched", "Required by HTTP/2", "Speed"], 1, "Safe methods."),
    q(A, "Are APIs using bearer tokens in an Authorization header vulnerable to CSRF in the same way?", ["Yes", "Generally no — browsers don't attach those headers automatically", "Always", "Only on mobile"], 1, "No ambient credential."),
    q(A, "What's the difference between CSRF and XSS?", ["Same", "CSRF tricks the browser into sending requests; XSS injects script into your pages", "XSS needs cookies", "CSRF injects script"], 1, "Different attacks."),
    q(A, "Can XSS defeat CSRF protection?", ["No", "Yes — injected script can read the token from the page", "Only on GET", "Only in IE"], 1, "Fix XSS too."),
    q(B, "How do anti-forgery tokens stop CSRF?", ["Encrypting cookies", "The form must include a secret token the attacker's site can't read, checked on POST", "Blocking IPs", "CAPTCHA"], 1, "Synchroniser token."),
    q(B, "What does [ValidateAntiForgeryToken] do?", ["Logs", "Rejects the request if the anti-forgery token is missing or invalid", "Encrypts", "Authenticates"], 1, "Per-action check."),
    q(B, "What does AutoValidateAntiforgeryToken apply to?", ["Every request", "Unsafe methods (POST, PUT, DELETE...) but not GET/HEAD/OPTIONS/TRACE", "Only GET", "Nothing"], 1, "Global-friendly filter."),
    q(B, "How do Razor forms get the token?", ["Manually always", "The form tag helper adds a hidden __RequestVerificationToken field", "In the URL", "In a header only"], 1, "Automatic."),
    q(B, "What does @Html.AntiForgeryToken() output?", ["Nothing", "The hidden token input (for forms not using the tag helper)", "A cookie only", "JavaScript"], 1, "Manual token."),
    q(B, "What status does a failed anti-forgery check produce?", ["200", "400 Bad Request", "404", "302"], 1, "Rejected."),
    q(B, "Why is the token paired with a cookie?", ["Speed", "The server checks the form token matches the cookie token for this user", "Caching", "Logging"], 1, "Double check."),
    q(B, "What does [IgnoreAntiforgeryToken] do?", ["Validates twice", "Skips validation for an action (e.g. a webhook endpoint)", "Encrypts", "Nothing"], 1, "Use carefully."),
    q(C, "How does JavaScript send the anti-forgery token with fetch?", ["It can't", "Read the token (e.g. from a hidden input) and send it in a header like RequestVerificationToken", "In the URL", "Not needed"], 1, "Header token."),
    q(C, "What does SameSite=Lax on a cookie do?", ["Nothing", "Browsers don't send it on most cross-site requests, like cross-site POSTs", "Encrypts it", "Shares it widely"], 1, "Strong CSRF mitigation."),
    q(C, "What does SameSite=Strict do?", ["Sends everywhere", "Never sends the cookie on cross-site requests, even top-level links", "Encrypts", "Expires it"], 1, "Strictest."),
    q(C, "What's required for SameSite=None cookies?", ["Nothing", "They must also be Secure (HTTPS only)", "HttpOnly only", "A domain"], 1, "Browser rule."),
    q(C, "Is SameSite alone enough for CSRF protection?", ["Yes", "It's a strong layer, but keep anti-forgery tokens too (older browsers, same-site subdomains)", "Never useful", "Only for APIs"], 1, "Defence in depth."),
    q(C, "What does HttpOnly on a cookie protect against?", ["CSRF", "JavaScript reading the cookie (limits XSS theft)", "Network sniffing", "Expiry"], 1, "Not CSRF."),
    q(C, "What does the Secure cookie flag do?", ["Encrypts content", "Sends the cookie only over HTTPS", "Blocks JS", "Shortens expiry"], 1, "Transport protection."),
    q(D, "What does [Authorize] on a controller do?", ["Logs", "Requires an authenticated user for its actions", "Encrypts", "Validates forms"], 1, "Authentication required."),
    q(D, "What does [AllowAnonymous] do on an action inside an [Authorize] controller?", ["Nothing", "Lets anyone access that action", "Requires admin", "Throws"], 1, "Exception to the rule."),
    q(D, "What does [Authorize(Roles = \"Admin\")] require?", ["Any user", "The user to be in the Admin role", "A policy", "A cookie"], 1, "Role-based."),
    q(D, "What is a policy in ASP.NET Core authorization?", ["A cookie", "A named set of requirements, e.g. 'over 18' or 'has permission X'", "A role", "A route"], 1, "Policy-based authorization."),
    q(D, "How do you register a policy?", ["In the view", "builder.Services.AddAuthorization(o => o.AddPolicy(\"CanEdit\", p => p.RequireClaim(\"perm\", \"edit\")))", "web.config", "In middleware order only"], 1, "AddPolicy."),
    q(D, "How do you apply a policy?", ["[Policy]", "[Authorize(Policy = \"CanEdit\")]", "[Role]", "[Claim]"], 1, "Policy attribute."),
    q(D, "What's resource-based authorization?", ["Role checks", "Checking access to a specific object (e.g. only the author can edit this post) with IAuthorizationService", "IP checks", "CORS"], 1, "Per-resource."),
    q(D, "In what order must authentication and authorization middleware run?", ["Authorization first", "UseAuthentication, then UseAuthorization", "Any order", "Only one is needed"], 1, "Identity before permission."),
    q(D, "What's the difference between 401 and 403?", ["Same", "401: not authenticated. 403: authenticated but not allowed", "Reversed", "Both mean not found"], 1, "Status meanings."),
    q(D, "Why prefer policies over scattering role checks in code?", ["Required", "Rules are defined once and can combine claims, roles and custom requirements", "Faster", "Style only"], 1, "Maintainability."),
    q(D, "What does RequireAuthenticatedUser() as a fallback policy do?", ["Nothing", "Requires login for every endpoint unless marked [AllowAnonymous]", "Allows all", "Logs"], 1, "Secure by default."),
    q(E, "A delete action is reachable via GET. Risk?", ["None", "A link or image tag on another site could trigger it", "Faster", "Required"], 1, "Use POST/DELETE with tokens."),
    q(E, "A custom AJAX form gets 400 after enabling AutoValidateAntiforgeryToken. Likely cause?", ["Routing", "The request doesn't include the anti-forgery token header", "Model error", "CORS"], 1, "Send the token."),
    q(E, "Hiding admin buttons in the view is enough to secure admin actions?", ["Yes", "No — enforce [Authorize] on the server; anyone can call the URL", "Only with HTTPS", "Only for APIs"], 1, "Server-side checks."),
    q(E, "Checking User.IsInRole in the view but not the action. Risk?", ["None", "The action is still callable directly", "Faster", "Required"], 1, "Authorise actions."),
    q(E, "Disabling anti-forgery globally to fix one webhook. Better approach?", ["Fine", "Use [IgnoreAntiforgeryToken] only on that endpoint and verify the webhook signature", "Use GET", "Turn off auth"], 1, "Narrow exceptions."),
    q(E, "Storing a JWT in localStorage. Trade-off?", ["None", "No CSRF from cookies, but XSS can steal it", "More secure always", "Required"], 1, "Different risk profile."),
    q(E, "Why use HTTPS everywhere (UseHttpsRedirection, HSTS)?", ["SEO only", "Protects cookies, tokens and data in transit", "Required by Razor", "Speed"], 1, "Transport security."),
    q(E, "What does [ValidateAntiForgeryToken] protect against on an API used only by mobile apps with bearer tokens?", ["CSRF", "Little — bearer tokens aren't sent automatically; focus on token security", "XSS", "SQL injection"], 1, "Context matters."),
    q(E, "A user changes the id in /orders/edit/42 to 43 and edits someone else's order. Which control was missing?", ["CSRF token", "Resource-based authorization (ownership check)", "SameSite", "HTTPS"], 1, "Insecure direct object reference."),
    q(E, "Why not put secrets in Razor views or JavaScript?", ["Speed", "Anything sent to the browser is visible to users", "Required", "Caching"], 1, "Keep secrets server-side."),
    q(E, "What does CORS control?", ["CSRF fully", "Which other origins may read responses from your API in the browser", "Authentication", "Cookies expiry"], 1, "Not a CSRF fix by itself."),
    q(E, "Is allowing any origin with credentials in CORS safe?", ["Yes", "No — it lets any site make credentialed requests and read responses", "Only in dev", "Only GET"], 1, "Never combine * with credentials."),
    q(E, "Where should authorization logic for 'can this user do X' ideally live?", ["Scattered if statements", "Policies/handlers registered once", "Views", "JavaScript"], 1, "Central rules."),
    q(E, "What happens if UseAuthorization is placed before UseRouting?", ["Works", "Endpoint metadata like [Authorize] isn't available, so authorization doesn't apply correctly", "Faster", "Nothing"], 1, "Order matters."),
    q(E, "Logging anti-forgery failures helps with what?", ["Nothing", "Spotting attacks or broken clients", "Speed", "SEO"], 1, "Visibility."),
    q(E, "Which is the strongest combination against CSRF for a cookie-auth MVC app?", ["HTTPS only", "Anti-forgery tokens + SameSite=Lax/Strict cookies + no state changes on GET", "CORS only", "CAPTCHA only"], 1, "Layers."),
    q(E, "Does [Authorize] prevent CSRF?", ["Yes", "No — CSRF uses the user's valid authentication", "Only on POST", "Only with roles"], 1, "Different concern."),
  ],
};
