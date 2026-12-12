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
    q(A, "Why return IActionResult from an action?", ["MVC requires it for every action", "So the action can return a view, redirect or 404 by outcome", "It makes the action run faster than typed results", "It adds security checks to the action's response"], 1, "Flexible responses."),
    q(A, "What does return View(model); do?", ["Redirects to the view's matching URL", "Renders the matching Razor view with the model", "Returns the model serialised as JSON", "Returns 404 if the model is null"], 1, "ViewResult."),
    q(A, "What does return NotFound(); return?", ["200 OK with an empty body", "404 Not Found", "500 Internal Server Error", "302 Found, redirecting home"], 1, "NotFoundResult."),
    q(A, "What does return Ok(order); return in an API?", ["A view that displays the order", "200 with the order serialised (e.g. as JSON)", "201 Created with a Location header", "204 No Content with no body"], 1, "OkObjectResult."),
    q(A, "What does return CreatedAtAction(nameof(Get), new { id }, order); return?", ["200 OK with the order", "201 Created with a Location header", "204 No Content with no body", "302 Found, redirecting to Get"], 1, "For POST that creates."),
    q(A, "What does return NoContent(); return?", ["200 with empty JSON", "204 No Content", "404", "500"], 1, "Common for PUT/DELETE."),
    q(A, "What does return BadRequest(ModelState); return?", ["500 with the validation errors", "400 with the validation errors", "404, since the model wasn't found", "200, with the errors in the body"], 1, "Client error."),
    q(A, "What does return RedirectToAction(\"Index\"); return?", ["The Index view rendered directly", "A 302 redirect to the Index action", "404 if Index isn't in this controller", "JSON describing the Index action"], 1, "RedirectToActionResult."),
    q(A, "What does ActionResult<Order> allow?", ["Only an Order, never another result", "An Order (200) or a result like NotFound()", "Only views that display an Order", "Nothing beyond IActionResult"], 1, "Typed results for APIs."),
    q(A, "What does return Json(data); do in MVC?", ["Renders a view that displays the data", "Returns data serialised as JSON", "Redirects to a JSON endpoint", "Downloads the data as a file"], 1, "JsonResult."),
    q(A, "What does return File(bytes, \"application/pdf\", \"report.pdf\"); do?", ["Renders the PDF as HTML in the page", "Sends a file download", "Redirects to the PDF's URL", "Returns the bytes as JSON"], 1, "FileResult."),
    q(A, "What does return Unauthorized(); return?", ["403", "401", "404", "500"], 1, "Not authenticated."),
    q(A, "What does return Forbid(); typically result in?", ["401 Unauthorized, prompting a login", "403, or a redirect to access denied", "404 Not Found, hiding the resource", "200 OK with an error message"], 1, "Authenticated but not allowed."),
    q(B, "What is the Post/Redirect/Get pattern?", ["A security rule for form posts", "After a POST succeeds, redirect to a GET", "A routing rule for POST actions", "A caching rule for GET pages"], 1, "Prevents duplicate submissions."),
    q(B, "What problem does PRG prevent?", ["Slow pages after a form post", "Refreshing re-submitting the form", "Cross-site scripting through forms", "CSRF attacks on the form"], 1, "No re-POST on refresh."),
    q(B, "In PRG, what should the POST action return on success?", ["return View(model); // render again", "return RedirectToAction(...);", "return Json(model); // send data", "return Ok(model); // 200 response"], 1, "Redirect."),
    q(B, "In PRG, what should the POST action return when validation fails?", ["A redirect back to the form's GET page", "The same view with the model, showing errors", "A 404, since the input wasn't valid", "Ok() with the errors in the body"], 1, "Re-display the form."),
    q(B, "How can a success message survive the redirect?", ["ViewBag", "TempData", "A static field", "Session only"], 1, "TempData lasts one more request."),
    q(B, "What does TempData[\"Message\"] = \"Saved\"; followed by a redirect allow?", ["Nothing — TempData is cleared on redirect", "The next request can read and show the message", "Caching the message for every user", "Logging the message to the server log"], 1, "Flash messages."),
    q(B, "Which status code does RedirectToAction use by default?", ["301", "302", "307", "200"], 1, "Found."),
    q(C, "What does [Required] on a property do?", ["Makes the property non-nullable in C#", "Adds an error when the value is missing", "Encrypts the property's value", "Renames the property in forms"], 1, "Data annotation."),
    q(C, "Which attribute limits string length?", ["[Range(0, 100)]", "[StringLength(100)] or [MaxLength]", "[Required(MaxLength = 100)]", "[Key(Length = 100)]"], 1, "Length validation."),
    q(C, "Which attribute enforces a numeric range?", ["[Length]", "[Range(1, 100)]", "[Min]", "[Between]"], 1, "Range."),
    q(C, "Which attribute validates an email format?", ["[Mail]", "[EmailAddress]", "[Format]", "[Regex]"], 1, "Email."),
    q(C, "Which attribute checks a value against a pattern?", ["[Pattern(\"^[A-Z]+$\")]", "[RegularExpression(\"...\")]", "[Match(Regex = \"...\")]", "[Format(\"^[A-Z]+$\")]"], 1, "Regex validation."),
    q(C, "What does [Compare(\"Password\")] on ConfirmPassword do?", ["Hashes it the same way as Password", "Requires it to equal the Password property", "Encrypts it with the Password value", "Nothing — it's only for display"], 1, "Matching fields."),
    q(C, "When is server-side validation run in MVC?", ["Never — validation only runs on the client", "During model binding, before the action runs", "After the response has already been sent", "Only in JavaScript running in the browser"], 1, "Results in ModelState."),
    q(C, "Is client-side validation enough on its own?", ["Yes — browsers always enforce the rules", "No — always validate on the server too", "Only for API endpoints, not MVC forms", "Only for simple forms with few fields"], 1, "Defence in depth."),
    q(C, "What displays validation messages in a Razor form?", ["@Html.Raw(ViewBag.Errors) in the form", "The asp-validation-for / -summary helpers", "A loop over ViewBag.Errors in the view", "TempData[\"Errors\"] rendered at the top"], 1, "Tag helpers."),
    q(C, "How do you set a custom error message on [Required]?", ["It isn't possible to change it", "[Required(ErrorMessage = \"Name is required\")]", "In appsettings.json under Validation", "In the view only, with a span"], 1, "ErrorMessage property."),
    q(D, "How do you write a reusable custom validation attribute?", ["Implement an interface with no base class", "Derive from ValidationAttribute and override IsValid", "Write middleware that checks the property", "Write a filter that checks the property"], 1, "Custom attribute."),
    q(D, "What does IValidatableObject.Validate let a model do?", ["Bind its own properties from the request", "Cross-property rules, e.g. EndDate > StartDate", "Route the request to a different action", "Log validation results to a file"], 1, "Model-level rules."),
    q(D, "How do you add an error manually in an action?", ["throw new ValidationException(\"Already registered\")", "ModelState.AddModelError(\"Email\", \"Already registered\")", "ViewBag.Errors.Add(\"Email: Already registered\")", "TempData[\"Email\"] = \"Error: Already registered\""], 1, "Business rule errors."),
    q(D, "Which library is a popular alternative to data annotations for complex rules?", ["Moq.AutoMock", "FluentValidation", "Dapper.Contrib", "Serilog.Sinks"], 1, "Fluent rules."),
    q(D, "What does [Remote] validation do?", ["Validates on the server only, after posting", "Calls a server action from the browser to check a field", "Validates uploaded files before they're saved", "Nothing unless jQuery Validation is missing"], 1, "AJAX validation."),
    q(D, "Why keep business rules like 'email must be unique' on the server?", ["Server checks are faster than client ones", "They need server data, and clients can't be trusted", "ASP.NET Core requires them on the server", "It's only a style preference for teams"], 1, "Authoritative checks."),
    q(D, "Where should custom validation attributes avoid doing heavy work?", ["Nowhere — attributes can do anything", "Database calls inside attributes; use services instead", "Always, since attributes run on the client", "In views, where attributes are rendered"], 1, "Keep attributes simple."),
    q(E, "An action ignores ModelState.IsValid and saves. Risk?", ["None — the database will reject it", "Invalid data gets saved", "It's faster, with no downside", "It's required for performance"], 1, "Always check (unless [ApiController] handles it)."),
    q(E, "Returning View() after a successful POST. Problem?", ["None — it's the standard approach", "Refreshing re-posts the form — use PRG", "A 404 is returned on refresh", "The page renders more slowly"], 1, "Duplicate submissions."),
    q(E, "An API returns 200 with { error: \"not found\" }. Better?", ["Fine — the body explains the error", "Return the proper status code (404)", "Return 500 so clients retry later", "Return 302 to an error page"], 1, "Meaningful status codes."),
    q(E, "A non-nullable int property marked [Required] never fails when missing. Why?", ["A bug in how [Required] handles ints", "Missing ints bind as 0 — use int? with [Required]", "[Required] doesn't work on value types", "The value is cached from a previous request"], 1, "Value-type defaults."),
    q(E, "Returning NotFound() for an unauthorised user. Why might that be intentional?", ["It's always wrong — use 403 instead", "To avoid revealing that a resource exists", "HTTP requires 404 for unauthorised users", "It's faster than returning 403"], 1, "Security choice."),
    q(E, "What does [ApiController] do automatically for invalid models?", ["Nothing — you must check ModelState", "Returns 400 ValidationProblemDetails first", "Redirects to an error page automatically", "Logs the errors, then runs the action"], 1, "Automatic 400."),
    q(E, "Client-side validation doesn't run. Common cause?", ["A server bug in the validation attributes", "The validation scripts aren't included on the page", "A model binding error on the server", "A routing error for the form"], 1, "Include _ValidationScriptsPartial."),
    q(E, "Why return CreatedAtAction instead of Ok for a POST that creates?", ["It's only a style preference", "201 plus Location says where it lives", "HTTP requires 201 for every POST", "It's faster than returning 200"], 1, "REST convention."),
    q(E, "What does ProblemDetails provide for API errors?", ["An HTML error page for browsers", "A standard JSON error shape", "A Razor view for API errors", "A log entry for each error"], 1, "RFC 7807/9457."),
    q(E, "Where should exceptions be turned into error responses in ASP.NET Core?", ["In every action, with try/catch", "Centrally, in middleware or filters", "In views, with error checks", "Nowhere — let them crash"], 1, "Consistency."),
    q(E, "What's the difference between ViewBag and TempData?", ["None — they're the same thing", "ViewBag lasts one request; TempData survives one redirect", "TempData lasts for the app; ViewBag for one request", "ViewBag survives redirects; TempData doesn't"], 1, "Lifetime."),
    q(E, "Returning RedirectToAction with route values — how are they passed?", ["In the request body as form data", "As route segments or query string values", "In TempData for the next request", "In custom request headers"], 1, "URL values."),
    q(E, "What status should DELETE return when the item is already gone?", ["500 Internal Server Error", "404, or 204 if idempotent", "200 OK, in every single case", "302 Found, back to the list page"], 1, "Design choice; be consistent."),
  ],
};
