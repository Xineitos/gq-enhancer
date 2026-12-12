import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Constraint Annotations";
const B = "Triggering Validation with @Valid";
const C = "Validating Path and Query Parameters";
const D = "Custom Validators";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "validation",
  idPrefix: "je.valid",
  questions: [
    q(A, "Does @NotNull accept an empty string \"\"?", ["No", "Yes — it only rejects null", "Only with @Size", "It rejects whitespace"], 1, "@NotNull only checks for null."),
    q(A, "What does @NotEmpty reject on a String?", ["Only null, nothing else", "null and \"\" (but not \"   \")", "Only whitespace-only strings", "Nothing on a String field"], 1, "@NotEmpty requires at least one character."),
    q(A, "Which constraint rejects null, \"\" and \"   \"?", ["@NotNull", "@NotEmpty", "@NotBlank", "@Size(min = 1)"], 2, "@NotBlank requires at least one non-whitespace character."),
    q(A, "What does @Size(min = 8, max = 64) check on a String?", ["Its numeric value", "Its length", "Its format", "Its encoding"], 1, "@Size checks length for strings."),
    q(A, "What does @Size(min = 1) check on a List?", ["Each element's length", "The number of elements", "The list's memory", "Nothing"], 1, "@Size on collections counts elements."),
    q(A, "Which constraint enforces a minimum numeric value like 18?", ["@Size(min = 18)", "@Min(18)", "@Length(18)", "@Least(18)"], 1, "@Min checks numbers."),
    q(A, "Which constraint checks an email format?", ["@Pattern only", "@Email", "@Mail", "@Valid"], 1, "@Email validates the format."),
    q(A, "What does @Pattern(regexp = \"^[A-Z]{3}$\") check?", ["Only the length of the String", "That the String matches the regex", "That it's uppercase in the database", "Nothing unless @Valid is used"], 1, "@Pattern applies a regex."),
    q(A, "Which constraint requires a number greater than 0?", ["@Min(0)", "@Positive", "@NotZero", "@Size(min = 1)"], 1, "@Positive means > 0; @PositiveOrZero allows 0."),
    q(A, "Which constraint requires a date in the past?", ["@Before", "@Past", "@Old", "@Expired"], 1, "@Past / @PastOrPresent; @Future for future dates."),
    q(A, "What does @Digits(integer = 5, fraction = 2) restrict?", ["The length of a String field", "At most 5 integer digits, 2 decimals", "Exactly 7 digits in total", "Phone numbers with an area code"], 1, "Useful for money amounts."),
    q(A, "Which constraint sets a minimum for a decimal like 0.01?", ["@Min(0.01)", "@DecimalMin(\"0.01\")", "@Size(0.01)", "@Positive(0.01)"], 1, "@Min only supports whole numbers; @DecimalMin takes a string value."),
    q(A, "What does @AssertTrue on a boolean field require?", ["It's present", "Its value is true", "It's false", "It's not null"], 1, "e.g. 'termsAccepted' must be true."),
    q(A, "Which SignUpRequest passes validation?", ["name = \"\"", "name = \"   \"", "name = \"Ana\"", "name = null"], 2, "@NotBlank rejects null, empty and whitespace-only.", `public record SignUpRequest(@NotBlank
        String name) {}`),

    q(B, "Do constraint annotations on a request class validate anything by themselves?", ["Yes — they validate as soon as they're set", "No — something must trigger it, e.g. @Valid", "Only inside test classes", "Only the @NotNull annotations"], 1, "Annotations only describe rules."),
    q(B, "What triggers validation of a JSON request body?", ["@RequestBody on its own", "@Valid (or @Validated) on that parameter", "@Validate on the request class", "Nothing — it's validated automatically"], 1, "@Valid tells Spring to validate before calling the method."),
    q(B, "Validation of a @Valid @RequestBody fails. What exception does Spring throw?", ["ConstraintViolationException", "MethodArgumentNotValidException", "IllegalArgumentException", "ValidationError"], 1, "It's handled as a 400 by default."),
    q(B, "What's the default HTTP status for a failed @Valid @RequestBody?", ["200 OK, with errors in the body", "400 Bad Request", "422 Unprocessable Entity", "500 Internal Server Error"], 1, "Spring returns 400."),
    q(B, "Does the controller method body run when @Valid validation fails?", ["Yes", "No", "Only partially", "Only for GET"], 1, "The method is never called with invalid input."),
    q(B, "How do you validate the fields of a nested object inside the request?", ["It happens automatically", "Put @Valid on the nested field", "Annotate it with @Nested", "You can't validate nested objects"], 1, "@Valid cascades validation."),
    q(B, "What does List<@Valid OrderLine> lines do?", ["Validates the size of the list", "Validates each OrderLine element", "Nothing — it's ignored", "A compile error"], 1, "Container element constraints validate every item."),
    q(B, "A handler declares @Valid Form form, BindingResult result. What changes?", ["Nothing changes about how validation works", "Errors land in result, not thrown; you handle them", "Validation is skipped entirely for that form", "A compile error for the extra parameter"], 1, "BindingResult must come right after the validated parameter."),
    q(B, "What does @Validated add beyond @Valid?", ["Nothing beyond what @Valid already does", "Validation groups and method-level checks", "Faster validation of large object graphs", "Validation rules driven by XML files"], 1, "@Validated is Spring's variant."),
    q(B, "Which dependency provides Bean Validation in Spring Boot?", ["spring-boot-starter-web on its own", "spring-boot-starter-validation", "spring-boot-starter-data-jpa", "None — it's built into the JDK"], 1, "Add it explicitly in modern Spring Boot."),

    q(C, "What do you need to validate @RequestParam and @PathVariable constraints such as @Min?", ["Nothing — they're validated automatically", "@Validated on the controller class", "@Valid on each parameter, and nothing else", "A servlet filter that checks the values"], 1, "Method-level validation applies to simple parameters."),
    q(C, "Which signature limits pageSize to between 1 and 100?", ["@RequestParam int pageSize", "@RequestParam @Min(1) @Max(100) int pageSize", "@RequestParam @Size(1, 100) int pageSize", "@RequestParam @Range int pageSize"], 1, "Constraints go directly on the parameter."),
    q(C, "What exception do simple-parameter constraint violations usually raise?", ["MethodArgumentNotValidException", "ConstraintViolationException", "BindException", "NullPointerException"], 1, "Map it to 400 in your exception handler."),
    q(C, "Can you put @Positive on a @PathVariable Long id?", ["No — constraints only work on fields", "Yes, with method validation enabled", "Only on String path variables", "Only on fields of the request body"], 1, "Any constraint can apply to parameters."),
    q(C, "How can a service method's parameters be validated too?", ["They can't — only controllers validate", "Put @Validated on the class and constrain them", "Only by calling them from controllers", "Annotate the parameters with @RequestBody"], 1, "Method validation works on any Spring bean."),

    q(D, "Which annotation turns a custom annotation into a constraint?", ["@Valid(validatedBy = ...)", "@Constraint(validatedBy = ...)", "@Validator(validatedBy = ...)", "@Rule(validatedBy = ...)"], 1, "It links the annotation to its validator class."),
    q(D, "Which interface does a custom validator implement?", ["Validator<A, T>", "ConstraintValidator<A, T>", "Predicate<A, T>", "ConstraintChecker<A, T>"], 1, "A is the annotation type, T the validated type."),
    q(D, "What does ConstraintValidator.isValid return?", ["void, throwing when invalid", "boolean — true when valid", "A list of error messages", "An exception describing the error"], 1, "Return false to report a violation."),
    q(D, "Which three attributes must a custom constraint annotation declare?", ["name, value, type", "message, groups, payload", "min, max, regex", "id, code, level"], 1, "The Bean Validation spec requires them."),
    q(D, "How do you validate a rule like 'end date must be after start date'?", ["Two separate field-level annotations on the dates", "A class-level constraint seeing the whole object", "@Pattern on both date fields with the same regex", "You can't express cross-field rules in validation"], 1, "Cross-field rules need the whole object."),
    q(D, "By convention, what should a custom validator return for a null value?", ["false, since null isn't a value", "true — let @NotNull decide about null", "Throw an exception for null input", "null, to defer the decision"], 1, "This keeps constraints composable."),
    q(D, "Can a Spring-managed ConstraintValidator use injected beans (e.g. a repository to check uniqueness)?", ["No — validators can never use other beans", "Yes — Spring injects dependencies", "Only static helper methods can be used", "Only inside test configurations"], 1, "Spring's validator factory supports injection."),
    q(D, "How do you set the error text for a custom constraint?", ["Override toString on the annotation", "The message() attribute (default or per use)", "Throw an exception with the text", "Log it from the validator"], 1, "message() becomes the violation message."),

    q(E, "A handler takes @RequestBody SignUpRequest req without @Valid. What happens to invalid data?", ["It's rejected with a 400 response", "It passes straight through, unvalidated", "A compile error for the parameter", "It's logged, but nothing else happens"], 1, "Forgetting @Valid is the classic bug."),
    q(E, "Is null valid for a field annotated only with @Size(min = 8)?", ["No — null fails every constraint", "Yes — most treat null as valid", "Only for fields that are lists", "Only when running in tests"], 1, "Combine with @NotNull or @NotBlank when required."),
    q(E, "Is null valid for a field annotated only with @Email?", ["No", "Yes", "Only for Strings", "It throws"], 1, "Add @NotBlank to make it required."),
    q(E, "Why is @NotNull on a primitive int field pointless?", ["It throws for every value", "A primitive can't be null; use Integer", "It's required for primitive fields", "It validates that the value isn't zero"], 1, "Primitives default to 0."),
    q(E, "What are validation groups for?", ["Making validation run noticeably faster", "Different rules per case, e.g. create vs update", "Grouping the errors together in the response", "Logging validation failures to a separate file"], 1, "@Validated(OnCreate.class) picks a group."),
    q(E, "How do you customise a constraint's message?", ["You can't change the default message", "message = \"...\" on it, or a messages file", "Override equals on the annotation", "Use a separate @Message annotation"], 1, "e.g. @Size(min = 8, message = \"Password too short\")."),
    q(E, "Where can translated validation messages live?", ["Only in application.properties", "ValidationMessages bundles", "Only in a database table", "Only inside the annotations"], 1, "Message keys like {password.size} resolve from bundles."),
    q(E, "Is client-side form validation enough on its own?", ["Yes — the browser enforces it", "No — the server must validate too", "Only for internal APIs", "Only for GET requests"], 1, "Always validate on the server."),
    q(E, "How do you return the list of invalid fields to the client?", ["You can't return them to the client at all", "Handle MethodArgumentNotValidException; map its errors", "Return a 500 error with the full stack trace", "Log them on the server and return 200 OK"], 1, "A @ControllerAdvice handler builds the error body."),
    q(E, "Which is the best constraint set for a required password between 8 and 64 characters?", ["@Size(min = 8, max = 64)", "@NotBlank @Size(min = 8, max = 64)", "@NotNull, and nothing else", "@Pattern, and nothing else"], 1, "@Size alone would allow null."),
    q(A, "Which constraint allows only a date today or in the future?", ["@Future (strictly after now)", "@FutureOrPresent", "@Now (today only)", "@Past (before now)"], 1, "@FutureOrPresent includes today; @Future excludes it."),
    q(A, "What does @Max(100) on an int field enforce?", ["Length up to 100", "The value is at most 100", "Exactly 100", "At least 100"], 1, "@Max sets an upper numeric bound."),
    q(B, "Where must a BindingResult parameter appear in the method signature?", ["First in the parameter list", "Right after the validated parameter", "Last in the list, always", "Anywhere in the list"], 1, "Spring pairs it with the parameter right before it."),
  ],
};
