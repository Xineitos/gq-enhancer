import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "@ExceptionHandler";
const B = "@ControllerAdvice: One Place for Every Controller";
const C = "@ResponseStatus and ResponseStatusException";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "exception-handling",
  idPrefix: "je.exc",
  questions: [
    q(A, "What does an @ExceptionHandler(OrderNotFoundException.class) method do?", ["Throws the exception again for the caller to handle", "Runs when a handler throws it, building the response", "Logs every exception thrown anywhere in the app", "Prevents the exception from ever being thrown"], 1, "It turns an exception into a response."),
    q(A, "An @ExceptionHandler method is declared inside OrderController. Which controllers does it cover?", ["All controllers", "Only OrderController", "Only REST controllers", "None"], 1, "Local handlers only apply to their own controller."),
    q(A, "Does @ExceptionHandler(RuntimeException.class) also handle subclasses like IllegalStateException?", ["No", "Yes", "Only checked ones", "Only in advice"], 1, "Handlers match the exception type and its subclasses."),
    q(A, "How do you handle two exception types with one method?", ["Two separate @ExceptionHandler annotations", "@ExceptionHandler({A.class, B.class})", "It isn't possible with one method", "Use @Order to merge the two types"], 1, "The annotation accepts an array."),
    q(A, "Can an @ExceptionHandler method return a ResponseEntity?", ["No", "Yes", "Only void", "Only String"], 1, "Return whatever response type fits."),
    q(A, "How does an @ExceptionHandler method get the thrown exception?", ["From a static field set by Spring", "Declare it as a method parameter", "From the request attributes only", "It can't access the exception"], 1, "e.g. notFound(OrderNotFoundException ex)."),
    q(A, "What does @ResponseStatus(HttpStatus.NOT_FOUND) on an @ExceptionHandler method do?", ["Nothing unless the body is empty", "Sets the response status to 404", "Logs a 404 for the request", "Redirects to the 404 page"], 1, "The handler's response uses that status."),
    q(A, "Handlers exist for both RuntimeException and OrderNotFoundException (a subclass). OrderNotFoundException is thrown. Which runs?", ["RuntimeException's, as the broader one", "OrderNotFoundException's — the most specific", "Both of them, in order", "Neither — it's ambiguous"], 1, "Spring picks the closest match."),
    q(A, "What does an @ExceptionHandler method returning Map.of(\"error\", msg) produce in a REST controller?", ["A view named after the map's key", "A JSON body like {\"error\": \"...\"}", "Plain text only, with no JSON", "Nothing — maps aren't serialised"], 1, "It's serialized like any return value."),
    q(A, "An exception is thrown inside a servlet filter before reaching a controller. Will @ExceptionHandler catch it?", ["Yes — it catches everything thrown", "No — it only covers handler method exceptions", "Only when it's declared in an advice", "Only for 404 errors from filters"], 1, "Filters run outside Spring MVC's handler invocation."),
    q(A, "What is @ExceptionHandler(Exception.class) typically used for?", ["Nothing — Exception can't be handled", "A last-resort catch-all for unexpected errors", "Validation errors, and nothing else", "Logging only, with no response"], 1, "Specific handlers still win when they match."),

    q(B, "What does @ControllerAdvice provide?", ["A new controller for error pages", "Handler methods applying to all controllers", "Logging for every request", "Security rules for every controller"], 1, "One place for cross-controller handling."),
    q(B, "@RestControllerAdvice equals...", ["@ControllerAdvice + @ResponseBody", "@RestController + @Service", "@ControllerAdvice + @Component", "@ExceptionHandler + @ResponseStatus"], 0, "Handler return values become response bodies."),
    q(B, "Why centralise exception handling in an advice class?", ["Requests are processed faster", "Every endpoint returns consistent errors", "Spring requires one advice class", "It hides errors from the logs"], 1, "Clients get consistent errors."),
    q(B, "How can you limit an advice to certain controllers?", ["You can't limit an advice's scope at all", "basePackages, assignableTypes or annotations", "Use @Order on the advice class to scope it", "Only by adding @Profile to the advice class"], 1, "Advice can be scoped."),
    q(B, "Both a controller-local handler and a global advice handler match. Which wins?", ["The global advice handler", "The controller's own handler", "Both of them run in turn", "Startup fails as ambiguous"], 1, "Local handlers take precedence."),
    q(B, "Which exception should an advice handle to return field-level validation errors?", ["IllegalArgumentException", "MethodArgumentNotValidException", "DataIntegrityViolationException", "HttpRequestMethodNotSupportedException"], 1, "That's what a failed @Valid @RequestBody throws."),
    q(B, "How do you read each invalid field from a MethodArgumentNotValidException?", ["ex.getMessage(), and nothing else", "ex.getBindingResult().getFieldErrors()", "ex.getFields() on the exception", "ex.getCause().getFields()"], 1, "Each FieldError has the field name and message."),
    q(B, "What should a catch-all Exception handler usually do?", ["Return 200 so clients aren't alarmed", "Log it and return a generic 500 message", "Rethrow it as a checked exception", "Return the full stack trace"], 1, "Don't leak internals to clients."),
    q(B, "Several advice classes exist. How do you control which applies first?", ["Alphabetical", "@Order / Ordered", "File size", "You can't"], 1, "Lower order values take priority."),
    q(B, "What does extending ResponseEntityExceptionHandler give an advice class?", ["Nothing beyond what a normal advice does", "Built-in, overridable handling of MVC exceptions", "Security rules applied to every controller", "Validation of every incoming request body"], 1, "It covers framework exceptions consistently."),
    q(B, "What is ProblemDetail in Spring 6?", ["A logger for error responses", "Support for RFC 7807/9457 problem+json errors", "A validation API for request bodies", "A test helper for error handling"], 1, "A standard JSON shape for HTTP errors."),
    q(B, "Which property turns on ProblemDetail responses for Spring MVC's built-in exceptions in Spring Boot?", ["server.error.format=problem-json", "spring.mvc.problemdetails.enabled=true", "spring.web.errors.rfc7807=true", "None — it can't be switched on in Boot"], 1, "Boot can emit problem+json automatically."),

    q(C, "What does @ResponseStatus(HttpStatus.NOT_FOUND) on a custom exception class do?", ["Nothing unless something catches it", "404 when thrown and not otherwise handled", "Makes the exception a checked exception", "Logs the exception at the ERROR level"], 1, "The annotation maps the exception to a status."),
    q(C, "What does throw new ResponseStatusException(HttpStatus.CONFLICT, \"Email taken\") do?", ["Returns 200 with the reason", "Returns 409 with that reason", "Crashes the application", "Returns 500 with the reason"], 1, "It's a quick way to signal a status without a custom class."),
    q(C, "Which status fits 'order 42 does not exist'?", ["400", "404", "409", "500"], 1, "Not Found."),
    q(C, "Which status fits 'this email is already registered'?", ["404 Not Found", "409 Conflict", "401 Unauthorized", "200 OK"], 1, "The request conflicts with current state."),
    q(C, "Which status fits 'you must log in first'?", ["401 Unauthorized", "403 Forbidden", "404", "400"], 0, "401 means not authenticated."),
    q(C, "Which status fits 'logged in, but not allowed to do this'?", ["401 Unauthorized", "403 Forbidden", "404 Not Found", "409 Conflict"], 1, "403 means authenticated but not authorised."),
    q(C, "Which status fits malformed or invalid input?", ["400 Bad Request", "500 Server Error", "302 Found", "201 Created"], 0, "The client sent something wrong."),
    q(C, "Which status signals an unexpected error on the server?", ["400 Bad Request (client error)", "404 Not Found (missing resource)", "500 Internal Server Error", "201 Created (new resource)"], 2, "5xx codes are server-side failures."),
    q(C, "An exception isn't handled anywhere and has no @ResponseStatus. What's the response?", ["200", "500", "404", "400"], 1, "Unhandled exceptions become 500."),
    q(C, "Should custom business exceptions usually extend RuntimeException or Exception?", ["Exception (a checked exception)", "RuntimeException (unchecked)", "Error (a JVM-level problem)", "Throwable (the root class)"], 1, "Unchecked exceptions don't force try/catch through every layer."),

    q(D, "Why is returning 200 with an error message in the body a bad idea?", ["It's slower than returning an error", "Clients and monitoring think it succeeded", "Spring blocks 200s with error bodies", "It's fine for most REST APIs"], 1, "Use the right status code."),
    q(D, "Why shouldn't error responses include stack traces?", ["They're too long for most clients", "They leak internals attackers can use", "JSON can't hold stack traces", "HTTP requires them in error bodies"], 1, "Log details; return a safe message."),
    q(D, "An @ExceptionHandler in OrderController — does it handle exceptions thrown in CustomerController?", ["Yes", "No", "Only 404s", "Only with @Order"], 1, "Move shared handlers to @ControllerAdvice."),
    q(D, "What's wrong with wrapping every controller method in its own try/catch?", ["Nothing — it's the cleanest approach", "Duplicated, inconsistent handling; centralise it", "It's faster than a global advice", "Spring requires try/catch in controllers"], 1, "Global handlers remove repetition."),
    q(D, "A catch block catches an exception and does nothing. What's the problem?", ["None — the error has been handled", "It's swallowed: no log, wrong response", "It's faster than rethrowing the error", "It rethrows the exception later on"], 1, "Silent failures are hard to debug."),
    q(D, "Why can returning a raw SQLException message to clients be dangerous?", ["It's too long for the response", "It can reveal tables, queries or internals", "It's always empty, so it's useless", "It's fine for internal APIs"], 1, "Map database errors to safe messages."),
    q(D, "Where should an unexpected error be logged?", ["Everywhere it passes through", "Once, usually in the global handler", "Never — users report errors", "Only in the client's console"], 1, "Logging once avoids noisy duplicate logs."),
    q(D, "Why include a stable error code (e.g. \"ORDER_NOT_FOUND\") in error bodies?", ["HTTP requires error codes in bodies", "Clients can react without parsing messages", "It makes responses faster", "It helps the API's SEO"], 1, "Messages change; codes stay stable."),
    q(D, "A service throws OrderNotFoundException and the controller doesn't catch it. Can an advice still handle it?", ["No — the controller must catch it", "Yes — it propagates out to the advice", "Only if it's a checked exception", "Only with @Transactional on the service"], 1, "Exceptions bubble up through the handler."),
    q(D, "An @ExceptionHandler method itself throws. What happens?", ["The handler retries the original request", "That exception usually becomes a 500", "It's ignored and the request succeeds", "200 is returned with an empty body"], 1, "Keep handlers simple and safe."),
    q(D, "A request hits a URL with no matching handler in Spring 6. Which exception represents it?", ["OrderNotFoundException (a custom one)", "NoResourceFoundException / NoHandlerFoundException", "NullPointerException from the dispatcher", "IllegalStateException from the router"], 1, "It results in a 404."),
    q(D, "In a global advice, why put specific handlers alongside a catch-all?", ["The catch-all overrides the specific ones", "Specific ones set precise statuses; catch-all the rest", "Spring requires a catch-all with every advice", "Only for logging, not for responses"], 1, "Spring picks the most specific match."),
    q(D, "How can you test exception handlers without starting a server?", ["You can't test them without a server", "MockMvc requests asserting status and body", "Manual curl calls only, against dev", "Unit tests on the exception class only"], 1, "MockMvc exercises the full MVC pipeline in tests."),
    q(D, "What's a good shape for an API error body?", ["Just the stack trace, for debugging", "A stable code, a message and field details", "An empty body, with the status only", "An HTML error page for browsers"], 1, "Consistent structure helps clients."),
    q(D, "What does an advice handler for MethodArgumentNotValidException usually return?", ["500, since validation failed", "400 with the invalid fields and messages", "404, since the fields weren't found", "200, with the errors in the body"], 1, "Validation errors are client errors."),
    q(A, "Can an @ExceptionHandler method take the HttpServletRequest as a parameter?", ["No — only the exception is allowed", "Yes — e.g. to include the request path", "Only when declared in an advice", "Only for GET requests"], 1, "Handlers can accept request objects like controller methods."),
    q(C, "Which status fits 'too many requests, slow down'?", ["400 Bad Request", "429 Too Many Requests", "503 Service Unavailable", "409 Conflict"], 1, "429 signals rate limiting."),
  ],
};
