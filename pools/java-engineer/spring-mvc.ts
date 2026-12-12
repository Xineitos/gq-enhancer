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
    q(A, "What does @RestController do with a method's return value?", ["Renders it using a view template", "Writes it to the response body as JSON", "Stores it in the user's HTTP session", "Ignores it and returns an empty body"], 1, "@RestController = @Controller + @ResponseBody."),
    q(A, "What does @RequestMapping(\"/api/orders\") on a controller class do?", ["Maps only GET requests to that path", "Sets a base path for every handler in it", "Creates an endpoint on its own", "Nothing without a method mapping"], 1, "Method mappings are appended to it."),
    q(A, "Which URL reaches this method?", ["GET /42", "GET /api/orders/42", "POST /api/orders/42", "GET /orders/api/42"], 1, "Base path + method path.", `@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @GetMapping("/{id}")
    public Order one(@PathVariable
            Long id) { ... }
}`),
    q(A, "Which annotation maps HTTP POST requests?", ["@GetMapping", "@PostMapping", "@SendMapping", "@CreateMapping"], 1, "Each HTTP method has a shortcut annotation."),
    q(A, "How do @PutMapping and @PatchMapping differ by convention?", ["There's no difference between them", "PUT replaces the resource; PATCH updates part of it", "PATCH creates a resource; PUT deletes it", "PUT is read-only; PATCH is the write"], 1, "That's the usual REST meaning."),
    q(A, "Which annotation maps HTTP DELETE?", ["@RemoveMapping", "@DeleteMapping", "@DestroyMapping", "@PostMapping"], 1, "@DeleteMapping handles DELETE requests."),
    q(A, "@GetMapping with no path inside a class mapped to /api/orders handles which URL?", ["/", "/api/orders", "Nothing", "/api"], 1, "It handles the base path itself."),
    q(A, "What converts returned objects into JSON?", ["The DispatcherServlet on its own", "An HttpMessageConverter backed by Jackson", "Hibernate, using the entity mappings", "Tomcat, when it writes the response"], 1, "Jackson is the default JSON converter in Spring Boot."),
    q(A, "@RequestMapping(value = \"/x\", method = RequestMethod.GET) is equivalent to...", ["@PostMapping(\"/x\")", "@GetMapping(\"/x\")", "@RequestBody", "@ResponseBody"], 1, "@GetMapping is the shortcut."),
    q(A, "What does consumes = \"application/json\" on a mapping do?", ["Changes the response's content type", "Only accepts JSON bodies; others get 415", "Makes Spring parse XML bodies too", "Nothing — it's only documentation"], 1, "It restricts accepted Content-Types."),
    q(A, "What does produces = \"application/json\" on a mapping do?", ["Restricts the response content type to JSON", "Restricts the request body to JSON", "Adds caching headers to the response", "Nothing — it's only documentation"], 0, "It declares what the handler returns."),
    q(A, "Two methods map to the same GET path in one app. What happens?", ["The first mapping registered wins", "Startup fails with an ambiguous mapping", "Both handler methods run in order", "One is chosen at random per request"], 1, "Spring detects duplicate mappings."),
    q(A, "What is the DispatcherServlet's role in Spring MVC?", ["Accessing the database for controllers", "A front controller routing requests to handlers", "A security filter for every request", "A template engine that renders views"], 1, "Every request passes through it."),
    q(A, "How should a controller get its OrderService?", ["new OrderService()", "Constructor injection", "Static lookup", "Field reflection"], 1, "Controllers are beans like any other."),

    q(B, "What does @PathVariable bind?", ["A query parameter", "A value from the URL path", "A header", "The body"], 1, "e.g. 42 in /orders/42."),
    q(B, "What does @RequestParam bind?", ["A segment of the URL path", "A query string (or form) parameter", "A cookie sent by the browser", "The request body as JSON"], 1, "e.g. category in ?category=books."),
    q(B, "A required @RequestParam is missing from the request. What's the response?", ["200 with null", "400 Bad Request", "404", "500"], 1, "Required parameters are enforced."),
    q(B, "What does @RequestParam(defaultValue = \"0\") int page do when page is missing?", ["Fails with 400", "Uses 0", "Uses null", "Throws NPE"], 1, "defaultValue also makes the parameter optional."),
    q(B, "@RequestParam(required = false) Integer size — what is size when the parameter is missing?", ["0", "null", "-1", "400 error"], 1, "Optional object parameters are null when absent."),
    q(B, "What does @RequestBody do?", ["Reads a request header into a field", "Converts the request body (e.g. JSON) to an object", "Writes the response body from an object", "Validates the request URL's format"], 1, "Jackson deserializes the body."),
    q(B, "How many @RequestBody parameters can one handler method have?", ["Unlimited", "One", "Two", "None"], 1, "The body can only be read once."),
    q(B, "What does @RequestHeader(\"X-Request-Id\") String id bind?", ["A cookie", "The X-Request-Id header", "A query parameter", "The path"], 1, "Headers bind by name."),
    q(B, "The path is /orders/{id} but the parameter is named orderId. How do you bind it?", ["Rename nothing — it works", "@PathVariable(\"id\") Long orderId", "@RequestParam Long orderId", "You can't"], 1, "Name the placeholder explicitly when names differ."),
    q(B, "GET /orders/abc hits @GetMapping(\"/{id}\") with Long id. What's the response?", ["404 Not Found", "400 Bad Request (type mismatch)", "200 OK with a null id", "500 Internal Server Error"], 1, "abc can't convert to Long."),
    q(B, "Can several query parameters bind onto one object parameter (no @RequestBody)?", ["No — each one needs its own parameter", "Yes — onto the object's properties", "Only when using XML configuration", "Only for request headers, not params"], 1, "Model attribute binding fills fields from parameters."),
    q(B, "What does @RequestParam List<String> tags receive for ?tags=a&tags=b?", ["\"a\"", "[a, b]", "\"a,b\" as one String", "400"], 1, "Repeated parameters bind to collections."),
    q(B, "Which annotation reads a cookie value?", ["@RequestCookie", "@CookieValue", "@Cookie", "@SessionValue"], 1, "@CookieValue binds a named cookie."),
    q(B, "How do you accept an uploaded file?", ["@RequestBody byte[] on its own", "A MultipartFile parameter", "A parameter annotated @FileParam", "A @PathVariable holding the file"], 1, "Multipart uploads bind to MultipartFile."),

    q(C, "A @RestController method returns an Order object. What status code is sent?", ["201", "200 OK", "204", "202"], 1, "Plain return values are 200."),
    q(C, "Why return ResponseEntity<T>?", ["It's faster than returning the object", "To control the status, headers and body", "It's required to return JSON", "To enable response caching"], 1, "It gives full control over the response."),
    q(C, "What does this send?", ["200 OK with the order as the body", "201 Created with a Location header", "204 No Content with no body", "302 redirect to the new order"], 1, "created() sets 201 and Location.", `return ResponseEntity
    .created(URI.create("/api/orders/" + saved.id()))
    .body(saved);`),
    q(C, "What status does @ResponseStatus(HttpStatus.NO_CONTENT) on a delete handler send?", ["200", "204", "404", "202"], 1, "204 No Content — success without a body."),
    q(C, "What does ResponseEntity.notFound().build() send?", ["200 OK with an empty body", "404 with no body", "400 Bad Request", "500 Internal Server Error"], 1, "notFound() builds a 404."),
    q(C, "What does ResponseEntity.ok(order) send?", ["201 Created with the order", "200 with the order as body", "204 No Content, no body", "202 Accepted, processing later"], 1, "ok() is 200 with a body."),
    q(C, "Which status code best signals that a resource was created?", ["200", "201", "202", "204"], 1, "201 Created."),
    q(C, "Which status code fits a successful DELETE with no response body?", ["200", "204", "201", "404"], 1, "204 No Content."),
    q(C, "What does ResponseEntity.badRequest().body(error) send?", ["404 Not Found with the error", "400 with the error body", "500 with the error", "422, every time"], 1, "badRequest() is 400."),
    q(C, "A @RestController method returns void with no @ResponseStatus. What's sent?", ["204 No Content", "200 with an empty body", "500 Internal Server Error", "404 Not Found"], 1, "void handlers still return 200 by default."),
    q(C, "How do you add a custom header with ResponseEntity?", [".status(\"X-Total-Count\")", ".header(\"X-Total-Count\", \"42\")", "An @Header annotation", "You can't add custom headers"], 1, "The builder exposes header()."),
    q(C, "What does ResponseEntity<Void> indicate?", ["An error response", "A response with no body", "A redirect response", "A JSON null body"], 1, "Void means there's no body."),

    q(D, "An API class uses @Controller and returns an Order. What happens?", ["JSON is returned as usual", "Spring treats the return value as a view name", "A compile error for the return type", "XML is returned"], 1, "Use @RestController for APIs."),
    q(D, "A POST handler takes CreateOrderRequest req without @RequestBody. What happens to the JSON body?", ["It's bound normally from the JSON body", "It isn't read; fields come from the query", "A compile error for the parameter", "A 400 response is returned every time"], 1, "Without @RequestBody, Spring binds from parameters, not the body."),
    q(D, "Returning a JPA entity with a bidirectional relationship as JSON often causes...", ["Nothing — Jackson handles cycles itself", "Infinite recursion while serializing", "A 404 response for the entity", "Noticeably faster responses"], 1, "Return DTOs, or configure the relationship's serialization."),
    q(D, "Why return DTOs instead of entities from controllers?", ["Entities can't be serialized to JSON", "To hide internals and decouple from the DB", "Spring requires DTOs in every controller", "It's slower, so it's mainly for safety"], 1, "DTOs shape exactly what the client needs."),
    q(D, "Where should business logic live in a Spring MVC app?", ["In the controllers, near the requests", "In services — controllers stay thin", "In entities, and nowhere else", "In servlet filters"], 1, "Controllers handle HTTP; services hold the rules."),
    q(D, "Why shouldn't a GET endpoint change data?", ["It's slower than using POST", "GET should be safe; crawlers may call it", "Spring blocks GET handlers that write", "It's fine for small changes"], 1, "Use POST, PUT, PATCH or DELETE for changes."),
    q(D, "A client POSTs JSON without a Content-Type: application/json header to a JSON endpoint. What's the usual result?", ["200 OK", "415 Unsupported Media Type", "404 Not Found", "301 Moved Permanently"], 1, "Spring can't pick a converter for the body."),
    q(D, "A client sends Accept: application/xml but the API only produces JSON. What's returned?", ["XML", "406 Not Acceptable", "200 JSON anyway always", "415"], 1, "No converter can satisfy the Accept header."),
    q(D, "What does @CrossOrigin on a controller enable?", ["CSRF protection for the controller", "CORS — calls from other origins", "Response caching for the controller", "Response compression"], 1, "It adds CORS headers for allowed origins."),
    q(B, "Which annotation binds form fields or query parameters onto an object explicitly?", ["@RequestBody", "@ModelAttribute", "@PathVariable", "@RequestHeader"], 1, "@ModelAttribute binds parameters onto an object (it's the default for complex types)."),
  ],
};
