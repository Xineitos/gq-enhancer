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
    q(A, "What does authorization answer?", ["Who you are", "What you're allowed to do", "Your password", "Your session id"], 1, "Authorization checks permissions."),
    q(A, "A request has no valid credentials for a protected endpoint. Which status fits?", ["403", "401 Unauthorized", "404", "500"], 1, "401 = not authenticated."),
    q(A, "A logged-in user calls an admin-only endpoint. Which status fits?", ["401", "403 Forbidden", "404", "200"], 1, "403 = authenticated but not permitted."),
    q(A, "How does Spring Security process each request?", ["In the controller", "Through a chain of servlet filters before the controller", "In the database", "After the response"], 1, "The security filter chain runs first."),
    q(A, "Where is the authenticated user stored during a request?", ["A cookie", "The SecurityContext (via SecurityContextHolder)", "A static field", "application.properties"], 1, "Code can read the current Authentication from it."),
    q(A, "How can a controller method receive the current user?", ["new User()", "A Principal or @AuthenticationPrincipal parameter", "From the DB by guessing", "It can't"], 1, "Spring injects the authenticated principal."),
    q(A, "You add spring-boot-starter-security and configure nothing. What happens?", ["Everything stays open", "All endpoints require login, using a generated password", "The app won't start", "Only POST is secured"], 1, "Secure by default."),

    q(B, "How is HTTP security configured in modern Spring Security?", ["Extending WebSecurityConfigurerAdapter", "Declaring a SecurityFilterChain bean", "XML only", "@Secure on the main class"], 1, "The adapter class was removed in Spring Security 6."),
    q(B, "What is authorizeHttpRequests used for?", ["Login pages", "Declaring which requests need which access", "Encrypting passwords", "Logging"], 1, "It defines URL access rules."),
    q(B, "How are authorizeHttpRequests rules evaluated?", ["All together", "In order — the first matching rule wins, so specific rules go first", "Randomly", "Last match wins"], 1, "Order matters."),
    q(B, "What does .requestMatchers(\"/api/public/**\").permitAll() do?", ["Requires admin", "Allows those paths without authentication", "Blocks them", "Logs them"], 1, "permitAll skips the authentication requirement."),
    q(B, "What does .anyRequest().authenticated() mean?", ["Everything is public", "Every request not matched earlier must be authenticated", "Only admins", "Only GET"], 1, "A catch-all rule."),
    q(B, "What does this rule enforce?", ["Anyone can delete", "Only users with role ADMIN can send DELETE requests under /api", "DELETE is blocked", "Only GET is allowed"], 1, "Method + path + role.", `.requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")`),
    q(B, "Why do stateless JWT-based REST APIs often disable CSRF protection?", ["CSRF is obsolete", "They don't rely on browser cookies for auth, so CSRF doesn't apply the same way", "It's faster", "Spring requires it"], 1, "CSRF exploits cookie-based sessions."),
    q(B, "What does SessionCreationPolicy.STATELESS do?", ["Stores sessions in Redis", "Tells Spring Security not to create or use an HTTP session", "Disables security", "Logs users out"], 1, "Each request must carry its own credentials, e.g. a token."),
    q(B, "What does oauth2ResourceServer(o -> o.jwt(...)) configure?", ["A login page", "Validation of JWT bearer tokens on incoming requests", "Password hashing", "CORS"], 1, "The API trusts tokens issued by an authorization server."),
    q(B, "How is a bearer token usually sent?", ["As a query parameter", "Authorization: Bearer <token> header", "In the body", "As a cookie named jwt"], 1, "That's the standard header."),
    q(B, "What happened to WebSecurityConfigurerAdapter?", ["Still the main approach", "Deprecated and removed — replaced by SecurityFilterChain beans", "Renamed to SecurityAdapter", "Moved to Boot"], 1, "Component-based configuration replaced it."),
    q(B, "What does httpBasic() enable?", ["OAuth login", "HTTP Basic authentication (credentials in the Authorization header)", "Form login", "JWT"], 1, "Simple but sends credentials on every request — use HTTPS."),
    q(B, "What does formLogin() enable?", ["A browser login form with session-based authentication", "JWT validation", "API keys", "CSRF"], 0, "Classic web app login."),
    q(B, "How do you let a browser front end on another origin call your secured API?", ["Disable security", "Configure CORS (http.cors(...)) with the allowed origins", "Use GET only", "Remove HTTPS"], 1, "CORS must be configured in the security chain too."),

    q(C, "What does a UserDetailsService do?", ["Hashes passwords", "Loads a user (credentials and authorities) by username", "Issues JWTs", "Configures URLs"], 1, "Spring calls it during authentication."),
    q(C, "What does a PasswordEncoder do?", ["Stores passwords in plain text", "Hashes passwords and checks raw passwords against hashes", "Encrypts tokens", "Generates usernames"], 1, "It's used when saving and verifying passwords."),
    q(C, "Which password encoder is commonly recommended?", ["NoOpPasswordEncoder", "BCryptPasswordEncoder", "MD5", "Base64"], 1, "BCrypt is slow and salted on purpose."),
    q(C, "Should passwords ever be stored in plain text?", ["Yes, for convenience", "No — always store a strong hash", "Only in dev", "Only for admins"], 1, "A leak would expose every password."),
    q(C, "What does encoder.matches(\"s3cret\", storedHash) return for the right password?", ["The hash", "true", "false", "The password"], 1, "matches compares a raw password with a hash."),
    q(C, "The same password is BCrypt-encoded twice. Are the two hashes equal?", ["Yes", "No — each hash includes a random salt", "Only on the same day", "Only for short passwords"], 1, "matches() still verifies both."),
    q(C, "hasRole(\"ADMIN\") checks for which authority?", ["ADMIN", "ROLE_ADMIN", "admin", "ROLE"], 1, "hasRole adds the ROLE_ prefix."),
    q(C, "hasAuthority(\"ROLE_ADMIN\") — what does it require?", ["ADMIN", "The exact authority ROLE_ADMIN", "Any role", "Nothing"], 1, "hasAuthority uses the full name."),
    q(C, "Why is hasRole(\"ROLE_ADMIN\") a mistake?", ["It's correct", "hasRole adds ROLE_ itself, so you'd be asking for ROLE_ROLE_ADMIN (newer versions reject it)", "Roles must be lowercase", "It's slower"], 1, "Pass the bare role name to hasRole."),
    q(C, "Which method allows either of several roles?", ["hasRole(\"A\", \"B\")", "hasAnyRole(\"ADMIN\", \"MANAGER\")", "anyRole()", "hasRoles()"], 1, "hasAnyRole accepts several names."),
    q(C, "When is InMemoryUserDetailsManager appropriate?", ["Production with many users", "Demos and tests", "Never", "Only with LDAP"], 1, "Real apps load users from a store."),
    q(C, "What does a JWT typically carry?", ["The user's password", "Signed claims such as the user id, roles and expiry", "The database URL", "Session cookies"], 1, "The signature proves it wasn't tampered with."),

    q(D, "Which annotation enables @PreAuthorize on beans?", ["@EnableWebSecurity", "@EnableMethodSecurity", "@Secured", "@EnableAuth"], 1, "It turns on method-level security."),
    q(D, "When is @PreAuthorize(\"hasRole('ADMIN')\") checked?", ["After the method", "Before the method runs", "Only on errors", "At startup"], 1, "The call is blocked if the expression is false."),
    q(D, "What does @PreAuthorize(\"#username == authentication.name\") enforce?", ["Admins only", "Users can only call the method for their own username", "Nothing", "Login required only"], 1, "SpEL can compare arguments with the current user."),
    q(D, "What can @PostAuthorize do that @PreAuthorize can't?", ["Run earlier", "Check the method's return value (returnObject) after it runs", "Skip the method", "Nothing"], 1, "e.g. ensure the returned record belongs to the user."),
    q(D, "What is @Secured(\"ROLE_ADMIN\")?", ["A new SpEL annotation", "An older, simpler role-based method security annotation", "A filter", "A password encoder"], 1, "@PreAuthorize is more flexible."),
    q(D, "A method-security check fails. What happens?", ["The method runs anyway", "AccessDeniedException, typically returned as 403", "500", "The user is logged out"], 1, "Spring converts it into a 403."),
    q(D, "A bean's public method calls its own @PreAuthorize method. Is the check applied?", ["Yes", "No — self-invocation skips the proxy", "Only for admins", "Only once"], 1, "Method security is proxy-based too."),
    q(D, "Why add method security when URL rules exist?", ["It's required", "Defence in depth — services are protected no matter which endpoint calls them", "It's faster", "URL rules don't work"], 1, "Business methods stay protected."),

    q(E, "Why must anyRequest() be the last rule in authorizeHttpRequests?", ["Style only", "Rules match in order; anything after it would never apply (Spring rejects that configuration)", "It's faster", "It must be first"], 1, "Specific rules first, catch-all last."),
    q(E, "A browser app using session cookies disables CSRF protection. What's the risk?", ["None", "Cross-site request forgery — other sites can trigger actions as the user", "Slower logins", "JWTs break"], 1, "Keep CSRF on for cookie-based sessions."),
    q(E, "The admin button is hidden in the UI, but the endpoint has no security rule. Is that safe?", ["Yes", "No — anyone can call the endpoint directly", "Only on HTTPS", "Only for GET"], 1, "Always enforce on the server."),
    q(E, "An unauthenticated client gets 403 instead of 401. Why does that matter?", ["It doesn't", "Clients can't tell they need to log in rather than lacking permission", "403 is faster", "It's required"], 1, "Use the correct status for the situation."),
    q(E, "Where should a JWT signing secret be stored?", ["Hard-coded in source", "In a secret manager or environment variable", "In the token", "In logs"], 1, "Leaked secrets let attackers forge tokens."),
    q(E, "Why give JWTs a short expiry?", ["Smaller tokens", "A stolen token is only useful for a short time", "Faster parsing", "It's required by HTTP"], 1, "Use refresh tokens for long sessions."),
    q(E, "Is it acceptable to log raw passwords for debugging?", ["Yes, temporarily", "No — never log credentials", "Only in dev", "Only hashed"], 1, "Logs are often widely accessible."),
    q(E, "Why must the API be served over HTTPS when using Basic auth or bearer tokens?", ["It's faster", "Credentials and tokens would otherwise travel in clear text", "Spring requires it", "It isn't needed"], 1, "TLS protects credentials in transit."),
  ],
};
