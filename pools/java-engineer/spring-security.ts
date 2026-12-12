import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Authentication vs Authorization";
const B = "Configuring the Filter Chain";
const C = "Users, Passwords and Roles";
const D = "Method-Level Security";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "spring-security",
  idPrefix: "je.sec",
  questions: [
    q(A, "What does authentication answer?", ["What you can do", "Who you are", "Where you are", "What you requested"], 1, "Authentication verifies identity."),
    q(A, "What does authorization answer?", ["Who you are, from your credentials", "What you're allowed to do", "Your password, hashed or not", "Your session's identifier"], 1, "Authorization checks permissions."),
    q(A, "A request has no valid credentials for a protected endpoint. Which status fits?", ["403 Forbidden", "401 Unauthorized", "404 Not Found", "500 Server Error"], 1, "401 = not authenticated."),
    q(A, "A logged-in user calls an admin-only endpoint. Which status fits?", ["401 Unauthorized", "403 Forbidden", "404 Not Found", "200 OK"], 1, "403 = authenticated but not permitted."),
    q(A, "How does Spring Security process each request?", ["Inside each controller method", "Through servlet filters before the controller", "In the database, via stored procedures", "After the response has been written"], 1, "The security filter chain runs first."),
    q(A, "Where is the authenticated user stored during a request?", ["A cookie that's set on the client", "The SecurityContext (SecurityContextHolder)", "A static field on the controller class", "application.properties, at startup"], 1, "Code can read the current Authentication from it."),
    q(A, "How can a controller method receive the current user?", ["Create a new User() in the method", "A Principal or @AuthenticationPrincipal parameter", "Look it up in the database by guessing", "It can't receive the user at all"], 1, "Spring injects the authenticated principal."),
    q(A, "You add spring-boot-starter-security and configure nothing. What happens?", ["Everything stays open by default", "Every endpoint needs login (generated password)", "The app refuses to start without config", "Only POST requests are secured"], 1, "Secure by default."),

    q(B, "How is HTTP security configured in modern Spring Security?", ["Extending WebSecurityConfigurerAdapter", "Declaring a SecurityFilterChain bean", "XML only", "@Secure on the main class"], 1, "The adapter class was removed in Spring Security 6."),
    q(B, "What is authorizeHttpRequests used for?", ["Configuring the login page's look", "Declaring which requests need which access", "Encrypting passwords before storage", "Logging each request that arrives"], 1, "It defines URL access rules."),
    q(B, "How are authorizeHttpRequests rules evaluated?", ["All rules together, most specific wins", "In order; the first matching rule wins", "In a random order chosen at startup", "The last matching rule wins"], 1, "Order matters."),
    q(B, "What does .requestMatchers(\"/api/public/**\").permitAll() do?", ["Requires the ADMIN role on those paths", "Allows those paths without authentication", "Blocks those paths for everyone", "Logs requests to those paths"], 1, "permitAll skips the authentication requirement."),
    q(B, "What does .anyRequest().authenticated() mean?", ["Everything else is public by default", "Anything not matched earlier needs authentication", "Only admins can reach the other requests", "Only GET requests are allowed through"], 1, "A catch-all rule."),
    q(B, "What does this rule enforce?", ["Anyone can send DELETE requests", "Only ADMIN role users can DELETE under /api", "DELETE requests are blocked completely", "Only GET requests are allowed"], 1, "Method + path + role.", `.requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")`),
    q(B, "Why do stateless JWT-based REST APIs often disable CSRF protection?", ["CSRF attacks no longer exist", "No cookie auth, so CSRF risk is different", "It makes requests noticeably faster", "Spring requires it for REST APIs"], 1, "CSRF exploits cookie-based sessions."),
    q(B, "What does SessionCreationPolicy.STATELESS do?", ["Stores sessions in Redis instead of memory", "Tells Spring Security not to create or use sessions", "Disables security for the whole app", "Logs every user out after each request"], 1, "Each request must carry its own credentials, e.g. a token."),
    q(B, "What does oauth2ResourceServer(o -> o.jwt(...)) configure?", ["A login page for browser users", "Validation of incoming JWT bearer tokens", "Password hashing for stored users", "CORS rules for other origins"], 1, "The API trusts tokens issued by an authorization server."),
    q(B, "How is a bearer token usually sent?", ["As a token query parameter", "Authorization: Bearer <token> header", "Inside the JSON request body", "As a cookie named jwt"], 1, "That's the standard header."),
    q(B, "What happened to WebSecurityConfigurerAdapter?", ["It's still the main approach", "Removed — replaced by SecurityFilterChain beans", "Renamed to SecurityAdapter in Spring 6", "Moved into Spring Boot's auto-configuration"], 1, "Component-based configuration replaced it."),
    q(B, "What does httpBasic() enable?", ["OAuth 2 login through a provider", "HTTP Basic auth via the Authorization header", "A browser form login with sessions", "JWT validation for bearer tokens"], 1, "Simple but sends credentials on every request — use HTTPS."),
    q(B, "What does formLogin() enable?", ["A browser login form with sessions", "JWT validation for each request", "API key checks in a request header", "CSRF protection for HTML forms"], 0, "Classic web app login."),
    q(B, "How do you let a browser front end on another origin call your secured API?", ["Disable security for those origins", "Configure CORS with the allowed origins", "Use GET requests only from the browser", "Remove HTTPS from the API"], 1, "CORS must be configured in the security chain too."),

    q(C, "What does a UserDetailsService do?", ["Hashes passwords before they're stored", "Loads a user and their authorities by username", "Issues JWTs after a successful login", "Configures which URLs are secured"], 1, "Spring calls it during authentication."),
    q(C, "What does a PasswordEncoder do?", ["Stores passwords as plain text", "Hashes and verifies passwords", "Encrypts JWTs before they're sent", "Generates usernames for new accounts"], 1, "It's used when saving and verifying passwords."),
    q(C, "Which password encoder is commonly recommended?", ["NoOpPasswordEncoder", "BCryptPasswordEncoder", "MD5", "Base64"], 1, "BCrypt is slow and salted on purpose."),
    q(C, "Should passwords ever be stored in plain text?", ["Yes, for convenience in support", "No — always store a strong hash", "Only in development environments", "Only for administrator accounts"], 1, "A leak would expose every password."),
    q(C, "What does encoder.matches(\"s3cret\", storedHash) return for the right password?", ["The hash", "true", "false", "The password"], 1, "matches compares a raw password with a hash."),
    q(C, "The same password is BCrypt-encoded twice. Are the two hashes equal?", ["Yes — same input, same hash", "No — each hash includes a random salt", "Only when hashed on the same day", "Only for short passwords"], 1, "matches() still verifies both."),
    q(C, "hasRole(\"ADMIN\") checks for which authority?", ["ADMIN", "ROLE_ADMIN", "admin", "ROLE"], 1, "hasRole adds the ROLE_ prefix."),
    q(C, "hasAuthority(\"ROLE_ADMIN\") — what does it require?", ["The role ADMIN, without the prefix", "The exact authority ROLE_ADMIN", "Any role at all, as long as one exists", "Nothing — it's always true"], 1, "hasAuthority uses the full name."),
    q(C, "Why is hasRole(\"ROLE_ADMIN\") a mistake?", ["It's correct as written", "hasRole adds ROLE_ itself, asking for ROLE_ROLE_ADMIN", "Roles must always be written in lowercase", "It's slower than hasAuthority"], 1, "Pass the bare role name to hasRole."),
    q(C, "Which method allows either of several roles?", ["hasRole(\"ADMIN\", \"MANAGER\")", "hasAnyRole(\"ADMIN\", \"MANAGER\")", "anyRole(\"ADMIN\", \"MANAGER\")", "hasRoles(\"ADMIN\", \"MANAGER\")"], 1, "hasAnyRole accepts several names."),
    q(C, "When is InMemoryUserDetailsManager appropriate?", ["Production with many users", "Demos and tests", "Never", "Only with LDAP"], 1, "Real apps load users from a store."),
    q(C, "What does a JWT typically carry?", ["The user's password, encrypted", "Signed claims: user id, roles, expiry", "The database connection URL", "The session cookies for the app"], 1, "The signature proves it wasn't tampered with."),

    q(D, "Which annotation enables @PreAuthorize on beans?", ["@EnableWebSecurity", "@EnableMethodSecurity", "@Secured", "@EnableAuth"], 1, "It turns on method-level security."),
    q(D, "When is @PreAuthorize(\"hasRole('ADMIN')\") checked?", ["After the method", "Before the method runs", "Only on errors", "At startup"], 1, "The call is blocked if the expression is false."),
    q(D, "What does @PreAuthorize(\"#username == authentication.name\") enforce?", ["Only admins can call the method", "Users can only call it for their own username", "Nothing — the expression is ignored", "Only that the user is logged in"], 1, "SpEL can compare arguments with the current user."),
    q(D, "What can @PostAuthorize do that @PreAuthorize can't?", ["Run before the method is invoked", "Check the return value after it runs", "Skip the method body entirely", "Nothing beyond @PreAuthorize"], 1, "e.g. ensure the returned record belongs to the user."),
    q(D, "What is @Secured(\"ROLE_ADMIN\")?", ["A new SpEL-based security annotation", "An older, simpler role-based annotation", "A servlet filter that checks roles", "A password encoder that checks roles"], 1, "@PreAuthorize is more flexible."),
    q(D, "A method-security check fails. What happens?", ["The method runs anyway, with a warning", "AccessDeniedException, usually returned as 403", "A 500 Internal Server Error", "The user is logged out"], 1, "Spring converts it into a 403."),
    q(D, "A bean's public method calls its own @PreAuthorize method. Is the check applied?", ["Yes — every call is checked by Spring", "No — self-invocation skips the proxy", "Only when the caller is an admin user", "Only once for each incoming request"], 1, "Method security is proxy-based too."),
    q(D, "Why add method security when URL rules exist?", ["Spring requires both layers", "Defence in depth, whoever calls the service", "Method security is faster than URL rules", "URL rules don't work for REST APIs"], 1, "Business methods stay protected."),

    q(E, "Why must anyRequest() be the last rule in authorizeHttpRequests?", ["It's only a style preference for teams", "Rules match in order; later rules never apply", "It makes the filter chain run faster", "It must come first, not last"], 1, "Specific rules first, catch-all last."),
    q(E, "A browser app using session cookies disables CSRF protection. What's the risk?", ["None — sessions are safe without it", "CSRF — other sites can act as the user", "Logins become noticeably slower", "JWT validation stops working"], 1, "Keep CSRF on for cookie-based sessions."),
    q(E, "The admin button is hidden in the UI, but the endpoint has no security rule. Is that safe?", ["Yes — hidden buttons can't be clicked", "No — anyone can call the endpoint directly", "Only when served over HTTPS", "Only for GET endpoints"], 1, "Always enforce on the server."),
    q(E, "An unauthenticated client gets 403 instead of 401. Why does that matter?", ["It doesn't matter to the client at all", "Clients can't tell login from lack of rights", "403 responses are faster for the server", "HTTP requires a 403 in this case"], 1, "Use the correct status for the situation."),
    q(E, "Where should a JWT signing secret be stored?", ["Hard-coded in the source code", "A secret manager or env variable", "Inside the JWT payload itself", "In the application's logs"], 1, "Leaked secrets let attackers forge tokens."),
    q(E, "Why give JWTs a short expiry?", ["It makes the tokens smaller to send", "A stolen token is only useful briefly", "It makes parsing the token faster", "HTTP requires a short token expiry"], 1, "Use refresh tokens for long sessions."),
    q(E, "Is it acceptable to log raw passwords for debugging?", ["Yes, temporarily, while debugging", "No — never log credentials", "Only in development environments", "Only once they're hashed"], 1, "Logs are often widely accessible."),
    q(E, "Why must the API be served over HTTPS when using Basic auth or bearer tokens?", ["It makes every request faster", "Credentials would travel in clear text", "Spring refuses to start without it", "It isn't actually needed"], 1, "TLS protects credentials in transit."),
  ],
};
