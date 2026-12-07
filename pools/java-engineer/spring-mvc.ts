import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Controllers and Request Mapping";
const B = "Binding Request Data";
const C = "ResponseEntity and Status Codes";
const D = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "spring-mvc",
  idPrefix: "je.mvc",
  questions: [
    q(A, "What does @RestController do with a method's return value?", ["Renders a view", "Writes it to the response body (usually as JSON)", "Stores it in the session", "Ignores it"], 1, "@RestController = @Controller + @ResponseBody."),
    q(A, "What does @RequestMapping(\"/api/orders\") on a controller class do?", ["Maps only GET", "Sets a base path for every handler in the class", "Creates an endpoint by itself", "Nothing"], 1, "Method mappings are appended to it."),
    q(A, "Which URL reaches this method?", ["GET /42", "GET /api/orders/42", "POST /api/orders/42", "GET /orders/api/42"], 1, "Base path + method path.", `@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @GetMapping("/{id}")
    public Order one(@PathVariable Long id) { ... }
}`),
    q(A, "Which annotation maps HTTP POST requests?", ["@GetMapping", "@PostMapping", "@SendMapping", "@CreateMapping"], 1, "Each HTTP method has a shortcut annotation."),
    q(A, "How do @PutMapping and @PatchMapping differ by convention?", ["No difference", "PUT replaces the whole resource; PATCH applies a partial update", "PATCH creates; PUT deletes", "PUT is read-only"], 1, "That's the usual REST meaning."),
    q(A, "Which annotation maps HTTP DELETE?", ["@RemoveMapping", "@DeleteMapping", "@DestroyMapping", "@PostMapping"], 1, "@DeleteMapping handles DELETE requests."),
    q(A, "@GetMapping with no path inside a class mapped to /api/orders handles which URL?", ["/", "/api/orders", "Nothing", "/api"], 1, "It handles the base path itself."),
    q(A, "What converts returned objects into JSON?", ["The DispatcherServlet itself", "An HttpMessageConverter backed by Jackson", "Hibernate", "Tomcat"], 1, "Jackson is the default JSON converter in Spring Boot."),
    q(A, "@RequestMapping(value = \"/x\", method = RequestMethod.GET) is equivalent to...", ["@PostMapping(\"/x\")", "@GetMapping(\"/x\")", "@RequestBody", "@ResponseBody"], 1, "@GetMapping is the shortcut."),
    q(A, "What does consumes = \"application/json\" on a mapping do?", ["Changes the response type", "Only accepts requests with a JSON body; others get 415", "Parses XML", "Nothing"], 1, "It restricts accepted Content-Types."),
    q(A, "What does produces = \"application/json\" on a mapping do?", ["Restricts the response content type to JSON", "Restricts the request body", "Adds caching", "Nothing"], 0, "It declares what the handler returns."),
    q(A, "Two methods map to the same GET path in one app. What happens?", ["The first wins", "Startup fails with an ambiguous mapping error", "Both run", "Random choice"], 1, "Spring detects duplicate mappings."),
    q(A, "What is the DispatcherServlet's role in Spring MVC?", ["Database access", "Front controller that routes each request to the right handler", "Security filter", "Template engine"], 1, "Every request passes through it."),
    q(A, "How should a controller get its OrderService?", ["new OrderService()", "Constructor injection", "Static lookup", "Field reflection"], 1, "Controllers are beans like any other."),

    q(B, "What does @PathVariable bind?", ["A query parameter", "A value from the URL path", "A header", "The body"], 1, "e.g. 42 in /orders/42."),
    q(B, "What does @RequestParam bind?", ["A path segment", "A query string (or form) parameter", "A cookie", "The body"], 1, "e.g. category in ?category=books."),
    q(B, "A required @RequestParam is missing from the request. What's the response?", ["200 with null", "400 Bad Request", "404", "500"], 1, "Required parameters are enforced."),
    q(B, "What does @RequestParam(defaultValue = \"0\") int page do when page is missing?", ["Fails with 400", "Uses 0", "Uses null", "Throws NPE"], 1, "defaultValue also makes the parameter optional."),
    q(B, "@RequestParam(required = false) Integer size — what is size when the parameter is missing?", ["0", "null", "-1", "400 error"], 1, "Optional object parameters are null when absent."),
    q(B, "What does @RequestBody do?", ["Reads a header", "Converts the request body (e.g. JSON) into a Java object", "Writes the response", "Validates the URL"], 1, "Jackson deserializes the body."),
    q(B, "How many @RequestBody parameters can one handler method have?", ["Unlimited", "One", "Two", "None"], 1, "The body can only be read once."),
    q(B, "What does @RequestHeader(\"X-Request-Id\") String id bind?", ["A cookie", "The X-Request-Id header", "A query parameter", "The path"], 1, "Headers bind by name."),
    q(B, "The path is /orders/{id} but the parameter is named orderId. How do you bind it?", ["Rename nothing — it works", "@PathVariable(\"id\") Long orderId", "@RequestParam Long orderId", "You can't"], 1, "Name the placeholder explicitly when names differ."),
    q(B, "GET /orders/abc hits @GetMapping(\"/{id}\") with Long id. What's the response?", ["404", "400 Bad Request — type mismatch", "200 with null", "500"], 1, "abc can't convert to Long."),
    q(B, "Can several query parameters bind onto one object parameter (no @RequestBody)?", ["No", "Yes — Spring binds them onto the object's properties", "Only with XML", "Only headers"], 1, "Model attribute binding fills fields from parameters."),
    q(B, "What does @RequestParam List<String> tags receive for ?tags=a&tags=b?", ["\"a\"", "[a, b]", "\"a,b\" as one String", "400"], 1, "Repeated parameters bind to collections."),
    q(B, "Which annotation reads a cookie value?", ["@RequestCookie", "@CookieValue", "@Cookie", "@SessionValue"], 1, "@CookieValue binds a named cookie."),
    q(B, "How do you accept an uploaded file?", ["@RequestBody byte[] only", "A MultipartFile parameter (e.g. with @RequestParam)", "@FileParam", "@PathVariable"], 1, "Multipart uploads bind to MultipartFile."),

    q(C, "A @RestController method returns an Order object. What status code is sent?", ["201", "200 OK", "204", "202"], 1, "Plain return values are 200."),
    q(C, "Why return ResponseEntity<T>?", ["It's faster", "To control the status code, headers and body", "It's required for JSON", "To enable caching"], 1, "It gives full control over the response."),
    q(C, "What does this send?", ["200 with body", "201 Created with a Location header and the body", "204", "302 redirect"], 1, "created() sets 201 and Location.", `return ResponseEntity
    .created(URI.create("/api/orders/" + saved.id()))
    .body(saved);`),
    q(C, "What status does @ResponseStatus(HttpStatus.NO_CONTENT) on a delete handler send?", ["200", "204", "404", "202"], 1, "204 No Content — success without a body."),
    q(C, "What does ResponseEntity.notFound().build() send?", ["200", "404 with no body", "400", "500"], 1, "notFound() builds a 404."),
    q(C, "What does ResponseEntity.ok(order) send?", ["201", "200 with order as the body", "204", "202"], 1, "ok() is 200 with a body."),
    q(C, "Which status code best signals that a resource was created?", ["200", "201", "202", "204"], 1, "201 Created."),
    q(C, "Which status code fits a successful DELETE with no response body?", ["200", "204", "201", "404"], 1, "204 No Content."),
    q(C, "What does ResponseEntity.badRequest().body(error) send?", ["404", "400 with the error body", "500", "422 always"], 1, "badRequest() is 400."),
    q(C, "A @RestController method returns void with no @ResponseStatus. What's sent?", ["204", "200 with an empty body", "500", "404"], 1, "void handlers still return 200 by default."),
    q(C, "How do you add a custom header with ResponseEntity?", [".status(\"X\")", ".header(\"X-Total-Count\", \"42\")", "@Header", "You can't"], 1, "The builder exposes header()."),
    q(C, "What does ResponseEntity<Void> indicate?", ["An error", "A response with no body", "A redirect", "JSON null"], 1, "Void means there's no body."),

    q(D, "An API class uses @Controller and returns an Order. What happens?", ["JSON is returned", "Spring treats the return value as a view name", "Compile error", "XML is returned"], 1, "Use @RestController for APIs."),
    q(D, "A POST handler takes CreateOrderRequest req without @RequestBody. What happens to the JSON body?", ["It's bound normally", "It's not read — fields come from query parameters, so they're empty", "Compile error", "400 always"], 1, "Without @RequestBody, Spring binds from parameters, not the body."),
    q(D, "Returning a JPA entity with a bidirectional relationship as JSON often causes...", ["Nothing", "Infinite recursion during serialization", "A 404", "Faster responses"], 1, "Return DTOs, or configure the relationship's serialization."),
    q(D, "Why return DTOs instead of entities from controllers?", ["Entities can't be JSON", "To avoid exposing internal fields and coupling the API to the database model", "DTOs are required by Spring", "It's slower"], 1, "DTOs shape exactly what the client needs."),
    q(D, "Where should business logic live in a Spring MVC app?", ["In controllers", "In services — controllers stay thin", "In entities only", "In filters"], 1, "Controllers handle HTTP; services hold the rules."),
    q(D, "Why shouldn't a GET endpoint change data?", ["It's slower", "GET should be safe and idempotent — crawlers, prefetching and retries may call it", "Spring blocks it", "It's fine"], 1, "Use POST, PUT, PATCH or DELETE for changes."),
    q(D, "A client POSTs JSON without a Content-Type: application/json header to a JSON endpoint. What's the usual result?", ["200", "415 Unsupported Media Type", "404", "301"], 1, "Spring can't pick a converter for the body."),
    q(D, "A client sends Accept: application/xml but the API only produces JSON. What's returned?", ["XML", "406 Not Acceptable", "200 JSON anyway always", "415"], 1, "No converter can satisfy the Accept header."),
    q(D, "What does @CrossOrigin on a controller enable?", ["CSRF protection", "CORS — calls from other origins (e.g. a front end on another domain)", "Caching", "Compression"], 1, "It adds CORS headers for allowed origins."),
    q(B, "Which annotation binds form fields or query parameters onto an object explicitly?", ["@RequestBody", "@ModelAttribute", "@PathVariable", "@RequestHeader"], 1, "@ModelAttribute binds parameters onto an object (it's the default for complex types)."),
  ],
};
