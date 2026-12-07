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
    q(A, "What does an @ExceptionHandler(OrderNotFoundException.class) method do?", ["Throws the exception", "Runs when a handler method throws that exception, producing the response", "Logs all exceptions", "Prevents exceptions"], 1, "It turns an exception into a response."),
    q(A, "An @ExceptionHandler method is declared inside OrderController. Which controllers does it cover?", ["All controllers", "Only OrderController", "Only REST controllers", "None"], 1, "Local handlers only apply to their own controller."),
    q(A, "Does @ExceptionHandler(RuntimeException.class) also handle subclasses like IllegalStateException?", ["No", "Yes", "Only checked ones", "Only in advice"], 1, "Handlers match the exception type and its subclasses."),
    q(A, "How do you handle two exception types with one method?", ["Two annotations", "@ExceptionHandler({A.class, B.class})", "It's not possible", "Use @Order"], 1, "The annotation accepts an array."),
    q(A, "Can an @ExceptionHandler method return a ResponseEntity?", ["No", "Yes", "Only void", "Only String"], 1, "Return whatever response type fits."),
    q(A, "How does an @ExceptionHandler method get the thrown exception?", ["A static field", "Declare it as a method parameter", "Request attributes only", "It can't"], 1, "e.g. notFound(OrderNotFoundException ex)."),
    q(A, "What does @ResponseStatus(HttpStatus.NOT_FOUND) on an @ExceptionHandler method do?", ["Nothing", "Sets the response status to 404", "Logs a 404", "Redirects"], 1, "The handler's response uses that status."),
    q(A, "Handlers exist for both RuntimeException and OrderNotFoundException (a subclass). OrderNotFoundException is thrown. Which runs?", ["RuntimeException's", "OrderNotFoundException's — the most specific match", "Both", "Neither"], 1, "Spring picks the closest match."),
    q(A, "What does an @ExceptionHandler method returning Map.of(\"error\", msg) produce in a REST controller?", ["A view", "A JSON body like {\"error\": \"...\"}", "Plain text only", "Nothing"], 1, "It's serialized like any return value."),
    q(A, "An exception is thrown inside a servlet filter before reaching a controller. Will @ExceptionHandler catch it?", ["Yes", "No — it only covers exceptions from handler methods", "Only in advice", "Only for 404"], 1, "Filters run outside Spring MVC's handler invocation."),
    q(A, "What is @ExceptionHandler(Exception.class) typically used for?", ["Nothing", "A last-resort catch-all for unexpected errors", "Validation only", "Logging only"], 1, "Specific handlers still win when they match."),

    q(B, "What does @ControllerAdvice provide?", ["A new controller", "@ExceptionHandler (and similar) methods that apply to all controllers", "Request logging", "Security"], 1, "One place for cross-controller handling."),
    q(B, "@RestControllerAdvice equals...", ["@ControllerAdvice + @ResponseBody", "@RestController + @Service", "@ControllerAdvice + @Component", "@ExceptionHandler + @ResponseStatus"], 0, "Handler return values become response bodies."),
    q(B, "Why centralise exception handling in an advice class?", ["Faster requests", "Every endpoint returns the same error format and status rules", "It's required", "It hides errors"], 1, "Clients get consistent errors."),
    q(B, "How can you limit an advice to certain controllers?", ["You can't", "basePackages, assignableTypes or annotations attributes on @ControllerAdvice", "@Order", "@Profile only"], 1, "Advice can be scoped."),
    q(B, "Both a controller-local handler and a global advice handler match. Which wins?", ["The advice", "The controller's own handler", "Both run", "Startup fails"], 1, "Local handlers take precedence."),
    q(B, "Which exception should an advice handle to return field-level validation errors?", ["NullPointerException", "MethodArgumentNotValidException", "IOException", "SQLException"], 1, "That's what a failed @Valid @RequestBody throws."),
    q(B, "How do you read each invalid field from a MethodArgumentNotValidException?", ["ex.getMessage() only", "ex.getBindingResult().getFieldErrors()", "ex.getFields()", "ex.getCause()"], 1, "Each FieldError has the field name and message."),
    q(B, "What should a catch-all Exception handler usually do?", ["Return 200", "Log the error and return a generic 500 message", "Rethrow as checked", "Return the stack trace"], 1, "Don't leak internals to clients."),
    q(B, "Several advice classes exist. How do you control which applies first?", ["Alphabetical", "@Order / Ordered", "File size", "You can't"], 1, "Lower order values take priority."),
    q(B, "What does extending ResponseEntityExceptionHandler give an advice class?", ["Nothing", "Built-in handling for standard Spring MVC exceptions that you can override", "Security", "Validation"], 1, "It covers framework exceptions consistently."),
    q(B, "What is ProblemDetail in Spring 6?", ["A logger", "Support for RFC 7807/9457 problem+json error responses", "A validation API", "A test helper"], 1, "A standard JSON shape for HTTP errors."),
    q(B, "Which property turns on ProblemDetail responses for Spring MVC's built-in exceptions in Spring Boot?", ["server.errors=json", "spring.mvc.problemdetails.enabled=true", "spring.errors.rfc=true", "None"], 1, "Boot can emit problem+json automatically."),

    q(C, "What does @ResponseStatus(HttpStatus.NOT_FOUND) on a custom exception class do?", ["Nothing", "Sends 404 when the exception is thrown and not otherwise handled", "Makes it checked", "Logs it"], 1, "The annotation maps the exception to a status."),
    q(C, "What does throw new ResponseStatusException(HttpStatus.CONFLICT, \"Email taken\") do?", ["Returns 200", "Returns 409 with that reason", "Crashes the app", "Returns 500"], 1, "It's a quick way to signal a status without a custom class."),
    q(C, "Which status fits 'order 42 does not exist'?", ["400", "404", "409", "500"], 1, "Not Found."),
    q(C, "Which status fits 'this email is already registered'?", ["404", "409 Conflict", "401", "200"], 1, "The request conflicts with current state."),
    q(C, "Which status fits 'you must log in first'?", ["401 Unauthorized", "403 Forbidden", "404", "400"], 0, "401 means not authenticated."),
    q(C, "Which status fits 'logged in, but not allowed to do this'?", ["401", "403 Forbidden", "404", "409"], 1, "403 means authenticated but not authorised."),
    q(C, "Which status fits malformed or invalid input?", ["400 Bad Request", "500", "302", "201"], 0, "The client sent something wrong."),
    q(C, "Which status signals an unexpected error on the server?", ["400", "404", "500 Internal Server Error", "201"], 2, "5xx codes are server-side failures."),
    q(C, "An exception isn't handled anywhere and has no @ResponseStatus. What's the response?", ["200", "500", "404", "400"], 1, "Unhandled exceptions become 500."),
    q(C, "Should custom business exceptions usually extend RuntimeException or Exception?", ["Exception (checked)", "RuntimeException (unchecked)", "Error", "Throwable"], 1, "Unchecked exceptions don't force try/catch through every layer."),

    q(D, "Why is returning 200 with an error message in the body a bad idea?", ["It's slower", "Clients and monitoring think the request succeeded", "Spring blocks it", "It's fine"], 1, "Use the right status code."),
    q(D, "Why shouldn't error responses include stack traces?", ["They're too long", "They leak implementation details attackers can use", "JSON can't hold them", "They're required"], 1, "Log details; return a safe message."),
    q(D, "An @ExceptionHandler in OrderController — does it handle exceptions thrown in CustomerController?", ["Yes", "No", "Only 404s", "Only with @Order"], 1, "Move shared handlers to @ControllerAdvice."),
    q(D, "What's wrong with wrapping every controller method in its own try/catch?", ["Nothing", "Duplicated, inconsistent handling — centralise it in advice", "It's faster", "It's required"], 1, "Global handlers remove repetition."),
    q(D, "A catch block catches an exception and does nothing. What's the problem?", ["None", "The error is swallowed — no log, no correct response", "It's faster", "It rethrows"], 1, "Silent failures are hard to debug."),
    q(D, "Why can returning a raw SQLException message to clients be dangerous?", ["It's too long", "It can reveal table names, queries or other internals", "It's always empty", "It's fine"], 1, "Map database errors to safe messages."),
    q(D, "Where should an unexpected error be logged?", ["Everywhere it passes", "Once, typically in the global handler", "Never", "Only in the client"], 1, "Logging once avoids noisy duplicate logs."),
    q(D, "Why include a stable error code (e.g. \"ORDER_NOT_FOUND\") in error bodies?", ["Required by HTTP", "Clients can react programmatically without parsing messages", "It's faster", "For SEO"], 1, "Messages change; codes stay stable."),
    q(D, "A service throws OrderNotFoundException and the controller doesn't catch it. Can an advice still handle it?", ["No", "Yes — it propagates out of the controller to the advice", "Only if checked", "Only with @Transactional"], 1, "Exceptions bubble up through the handler."),
    q(D, "An @ExceptionHandler method itself throws. What happens?", ["It retries", "That exception isn't handled by the same handler and usually becomes a 500", "It's ignored", "200 is returned"], 1, "Keep handlers simple and safe."),
    q(D, "A request hits a URL with no matching handler in Spring 6. Which exception represents it?", ["OrderNotFoundException", "NoResourceFoundException / NoHandlerFoundException", "NullPointerException", "IllegalStateException"], 1, "It results in a 404."),
    q(D, "In a global advice, why put specific handlers alongside a catch-all?", ["The catch-all overrides them", "Specific handlers produce precise statuses; the catch-all covers the rest", "It's required", "For logging only"], 1, "Spring picks the most specific match."),
    q(D, "How can you test exception handlers without starting a server?", ["You can't", "MockMvc requests asserting status and body", "Manual curl only", "Unit test the exception class"], 1, "MockMvc exercises the full MVC pipeline in tests."),
    q(D, "What's a good shape for an API error body?", ["Just the stack trace", "A stable code, a human-readable message and optionally field details", "Empty", "HTML"], 1, "Consistent structure helps clients."),
    q(D, "What does an advice handler for MethodArgumentNotValidException usually return?", ["500", "400 with the invalid fields and messages", "404", "200"], 1, "Validation errors are client errors."),
    q(A, "Can an @ExceptionHandler method take the HttpServletRequest as a parameter?", ["No", "Yes — e.g. to include the request path in the error", "Only in advice", "Only for GET"], 1, "Handlers can accept request objects like controller methods."),
    q(C, "Which status fits 'too many requests, slow down'?", ["400", "429 Too Many Requests", "503", "409"], 1, "429 signals rate limiting."),
  ],
};
