import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "IActionResult and Common Results";
const B = "Post/Redirect/Get";
const C = "Validation with Data Annotations";
const D = "Custom Validators";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "dotnet-engineer",
  topicSlug: "action-results-and-validation",
  idPrefix: "net.result",
  questions: [
    q(A, "Why return IActionResult from an action?", ["Required", "So the action can return different results (view, redirect, 404) depending on the outcome", "Faster", "Security"], 1, "Flexible responses."),
    q(A, "What does return View(model); do?", ["Redirects", "Renders the matching Razor view with the model", "Returns JSON", "Returns 404"], 1, "ViewResult."),
    q(A, "What does return NotFound(); return?", ["200", "404 Not Found", "500", "302"], 1, "NotFoundResult."),
    q(A, "What does return Ok(order); return in an API?", ["A view", "200 with order serialised (e.g. as JSON)", "201", "204"], 1, "OkObjectResult."),
    q(A, "What does return CreatedAtAction(nameof(Get), new { id }, order); return?", ["200", "201 Created with a Location header", "204", "302"], 1, "For POST that creates."),
    q(A, "What does return NoContent(); return?", ["200 with empty JSON", "204 No Content", "404", "500"], 1, "Common for PUT/DELETE."),
    q(A, "What does return BadRequest(ModelState); return?", ["500", "400 with the validation errors", "404", "200"], 1, "Client error."),
    q(A, "What does return RedirectToAction(\"Index\"); return?", ["A view", "A 302 redirect to the Index action", "404", "JSON"], 1, "RedirectToActionResult."),
    q(A, "What does ActionResult<Order> allow?", ["Only Order", "Returning either an Order (200) or another result like NotFound()", "Only views", "Nothing"], 1, "Typed results for APIs."),
    q(A, "What does return Json(data); do in MVC?", ["Renders a view", "Returns data serialised as JSON", "Redirects", "Downloads a file"], 1, "JsonResult."),
    q(A, "What does return File(bytes, \"application/pdf\", \"report.pdf\"); do?", ["Renders HTML", "Sends a file download", "Redirects", "Returns JSON"], 1, "FileResult."),
    q(A, "What does return Unauthorized(); return?", ["403", "401", "404", "500"], 1, "Not authenticated."),
    q(A, "What does return Forbid(); typically result in?", ["401", "403 (or a redirect to an access-denied page with cookies)", "404", "200"], 1, "Authenticated but not allowed."),
    q(B, "What is the Post/Redirect/Get pattern?", ["A security rule", "After a successful POST, redirect to a GET page instead of rendering a view", "A routing rule", "Caching"], 1, "Prevents duplicate submissions."),
    q(B, "What problem does PRG prevent?", ["Slow pages", "Refreshing the page re-submitting the form", "XSS", "CSRF"], 1, "No re-POST on refresh."),
    q(B, "In PRG, what should the POST action return on success?", ["View()", "RedirectToAction(...)", "Json()", "Ok()"], 1, "Redirect."),
    q(B, "In PRG, what should the POST action return when validation fails?", ["A redirect", "The same view with the model, so errors and input are shown", "404", "Ok()"], 1, "Re-display the form."),
    q(B, "How can a success message survive the redirect?", ["ViewBag", "TempData", "A static field", "Session only"], 1, "TempData lasts one more request."),
    q(B, "What does TempData[\"Message\"] = \"Saved\"; followed by a redirect allow?", ["Nothing", "The next request can read and show the message", "Caching", "Logging"], 1, "Flash messages."),
    q(B, "Which status code does RedirectToAction use by default?", ["301", "302", "307", "200"], 1, "Found."),
    q(C, "What does [Required] on a property do?", ["Makes it non-nullable", "Adds a validation error when the value is missing", "Encrypts", "Renames"], 1, "Data annotation."),
    q(C, "Which attribute limits string length?", ["[Range]", "[StringLength(100)] or [MaxLength]", "[Required]", "[Key]"], 1, "Length validation."),
    q(C, "Which attribute enforces a numeric range?", ["[Length]", "[Range(1, 100)]", "[Min]", "[Between]"], 1, "Range."),
    q(C, "Which attribute validates an email format?", ["[Mail]", "[EmailAddress]", "[Format]", "[Regex]"], 1, "Email."),
    q(C, "Which attribute checks a value against a pattern?", ["[Pattern]", "[RegularExpression(\"...\")]", "[Match]", "[Format]"], 1, "Regex validation."),
    q(C, "What does [Compare(\"Password\")] on ConfirmPassword do?", ["Hashes", "Requires it to equal the Password property", "Encrypts", "Nothing"], 1, "Matching fields."),
    q(C, "When is server-side validation run in MVC?", ["Never", "During model binding, before the action executes", "After the response", "Only in JavaScript"], 1, "Results in ModelState."),
    q(C, "Is client-side validation enough on its own?", ["Yes", "No — always validate on the server; clients can bypass JavaScript", "Only for APIs", "Only for forms"], 1, "Defence in depth."),
    q(C, "What displays validation messages in a Razor form?", ["@Html.Raw", "asp-validation-for / asp-validation-summary tag helpers", "ViewBag", "TempData"], 1, "Tag helpers."),
    q(C, "How do you set a custom error message on [Required]?", ["Not possible", "[Required(ErrorMessage = \"Name is required\")]", "In appsettings", "In the view only"], 1, "ErrorMessage property."),
    q(D, "How do you write a reusable custom validation attribute?", ["Interface only", "Derive from ValidationAttribute and override IsValid", "Middleware", "A filter"], 1, "Custom attribute."),
    q(D, "What does IValidatableObject.Validate let a model do?", ["Bind", "Run cross-property rules, e.g. EndDate after StartDate", "Route", "Log"], 1, "Model-level rules."),
    q(D, "How do you add an error manually in an action?", ["throw", "ModelState.AddModelError(\"Email\", \"Already registered\")", "ViewBag.Error", "TempData"], 1, "Business rule errors."),
    q(D, "Which library is a popular alternative to data annotations for complex rules?", ["Moq", "FluentValidation", "Dapper", "Serilog"], 1, "Fluent rules."),
    q(D, "What does [Remote] validation do?", ["Server-only", "Calls a server action from the browser to validate a field (e.g. username available)", "Validates files", "Nothing"], 1, "AJAX validation."),
    q(D, "Why keep business rules like 'email must be unique' on the server?", ["Speed", "They need data only the server has, and clients can't be trusted", "Required", "Style"], 1, "Authoritative checks."),
    q(D, "Where should custom validation attributes avoid doing heavy work?", ["Nowhere", "Database calls inside attributes — prefer services or FluentValidation", "Always", "In views"], 1, "Keep attributes simple."),
    q(E, "An action ignores ModelState.IsValid and saves. Risk?", ["None", "Invalid data gets saved", "Faster", "Required"], 1, "Always check (unless [ApiController] handles it)."),
    q(E, "Returning View() after a successful POST. Problem?", ["None", "Refreshing re-posts the form — use PRG", "404", "Slower"], 1, "Duplicate submissions."),
    q(E, "An API returns 200 with { error: \"not found\" }. Better?", ["Fine", "Return the proper status code (404) so clients can react", "Return 500", "Return 302"], 1, "Meaningful status codes."),
    q(E, "A non-nullable int property marked [Required] never fails when missing. Why?", ["Bug", "Missing ints bind as 0, which is a value — use int? with [Required]", "Required is broken", "Caching"], 1, "Value-type defaults."),
    q(E, "Returning NotFound() for an unauthorised user. Why might that be intentional?", ["It's always wrong", "To avoid revealing that a resource exists", "Required", "Faster"], 1, "Security choice."),
    q(E, "What does [ApiController] do automatically for invalid models?", ["Nothing", "Returns 400 ValidationProblemDetails before the action runs", "Redirects", "Logs only"], 1, "Automatic 400."),
    q(E, "Client-side validation doesn't run. Common cause?", ["Server bug", "The validation scripts (jQuery Validation, unobtrusive) aren't included", "Model error", "Routing"], 1, "Include _ValidationScriptsPartial."),
    q(E, "Why return CreatedAtAction instead of Ok for a POST that creates?", ["Style", "201 plus a Location header tells clients where the new resource is", "Required", "Faster"], 1, "REST convention."),
    q(E, "What does ProblemDetails provide for API errors?", ["HTML", "A standard JSON error shape (type, title, status, detail)", "A view", "Logging"], 1, "RFC 7807/9457."),
    q(E, "Where should exceptions be turned into error responses in ASP.NET Core?", ["Every action", "Centrally — exception handler middleware or filters", "Views", "Nowhere"], 1, "Consistency."),
    q(E, "What's the difference between ViewBag and TempData?", ["None", "ViewBag lasts for the current request; TempData survives one redirect", "TempData is per app", "ViewBag survives redirects"], 1, "Lifetime."),
    q(E, "Returning RedirectToAction with route values — how are they passed?", ["In the body", "As route segments or query string values", "In TempData", "In headers"], 1, "URL values."),
    q(E, "What status should DELETE return when the item is already gone?", ["500", "404 (or 204 if you treat it as idempotent success)", "200 always", "302"], 1, "Design choice; be consistent."),
  ],
};
