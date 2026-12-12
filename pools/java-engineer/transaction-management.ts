import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "@Transactional";
const B = "Rollback Rules";
const C = "Propagation";
const D = "Common Traps: Proxies and Self-Invocation";

export const pool: TopicPool = {
  kind: "topic",
  subject: "java-engineer",
  topicSlug: "transaction-management",
  idPrefix: "je.tx",
  questions: [
    q(A, "What does a database transaction guarantee for a group of changes?", ["They run faster than separate statements", "All of them happen, or none of them do", "They run in parallel on separate threads", "They're logged for auditing purposes"], 1, "Atomicity: all-or-nothing."),
    q(A, "What does @Transactional on a public service method do?", ["Logs every call made to the method", "Starts a transaction, committing when it returns normally", "Retries the method if a database error occurs", "Caches the result for later calls"], 1, "Spring wraps the call in a transaction."),
    q(A, "A @Transactional method throws a RuntimeException. What happens to its database changes?", ["Committed", "Rolled back", "Half committed", "Retried"], 1, "Unchecked exceptions trigger rollback."),
    q(A, "What does @Transactional(readOnly = true) do?", ["Blocks all queries inside the method", "Hints that no writes happen, enabling optimisations", "Caches every read result forever", "Disables the transaction for that method"], 1, "Providers can skip dirty checking and flushing."),
    q(A, "What does @Transactional on a class mean?", ["Nothing unless methods are annotated too", "It applies to every public method in the class", "It applies only to the class's constructor", "It applies only to the private methods"], 1, "Method-level annotations can override it."),
    q(A, "Which layer usually carries @Transactional?", ["Controllers", "Services", "Entities", "DTOs"], 1, "A service method is a natural unit of work."),
    q(A, "transfer() debits account A, then crediting account B throws. What happens to A?", ["It stays debited, since that step succeeded", "The debit is rolled back as well", "It's debited a second time on retry", "It's locked forever until an admin acts"], 1, "Both changes are in one transaction."),
    q(A, "What does ACID stand for?", ["Async, Cached, Indexed, Durable", "Atomicity, Consistency, Isolation, Durability", "Access, Control, Integrity, Data", "Atomic, Concurrent, Isolated, Distributed"], 1, "The four transaction guarantees."),
    q(A, "Which @Transactional attribute sets the isolation level?", ["level", "isolation", "lock", "mode"], 1, "e.g. isolation = Isolation.READ_COMMITTED."),
    q(A, "What does @Transactional(timeout = 5) do?", ["Retries the transaction up to 5 times", "Rolls back if it runs longer than 5 seconds", "Waits 5 seconds before it starts", "Caches the result for 5 seconds"], 1, "Long-running transactions are aborted."),
    q(A, "Does Spring Boot need extra setup to enable @Transactional when using Spring Data JPA?", ["Yes — XML configuration is always needed", "No — it's auto-configured", "Only @EnableTransactions on a class", "It isn't supported with JPA"], 1, "Boot configures a transaction manager automatically."),
    q(A, "Why might you prefer Spring's @Transactional (org.springframework.transaction.annotation) over jakarta.transaction.Transactional?", ["They're identical in every respect", "Spring's adds readOnly, propagation, isolation", "Jakarta's version runs noticeably faster", "Spring's version has been deprecated"], 1, "Spring's annotation has richer options."),

    q(B, "By default, which exceptions cause rollback?", ["Every exception, checked or not", "Unchecked exceptions (RuntimeException) and Errors", "Only checked exceptions like IOException", "None — rollback is always manual"], 1, "That's Spring's default rule."),
    q(B, "A @Transactional method throws a checked exception like IOException. What happens by default?", ["It rolls back like any other exception", "The transaction commits", "The method is retried automatically", "The transaction deadlocks"], 1, "Checked exceptions commit unless configured otherwise."),
    q(B, "How do you roll back on checked exceptions too?", ["You can't — checked ones always commit", "@Transactional(rollbackFor = Exception.class)", "@Transactional(readOnly = true)", "@Transactional(propagation = NEVER)"], 1, "rollbackFor adds exception types."),
    q(B, "What does noRollbackFor = SomeRuntimeException.class do?", ["Rolls back whenever that exception is thrown", "Keeps committing even when that exception is thrown", "Ignores the exception so the method continues", "Logs the exception and then rolls back"], 1, "It's the opposite of rollbackFor."),
    q(B, "A method catches its own exception and doesn't rethrow it. What happens to the transaction?", ["It's rolled back automatically by Spring", "It commits; Spring never sees the exception", "It's retried from the very start", "It's paused until the next method call"], 1, "Rollback depends on an exception leaving the method."),
    q(B, "How can code mark the current transaction for rollback without throwing?", ["Call System.exit() inside the method", "currentTransactionStatus().setRollbackOnly()", "return null from the method", "Thread.currentThread().interrupt()"], 1, "It flags the transaction to roll back at the end."),
    q(B, "importFile() is @Transactional and throws IOException. What happens to rows it inserted?", ["Rolled back", "Committed", "Half rolled back", "Locked"], 1, "IOException is checked, so the default rule commits."),
    q(B, "A @Transactional method throws IllegalStateException. What happens?", ["Commit", "Rollback", "Retry", "Nothing"], 1, "It's a RuntimeException."),
    q(B, "Does an Error like OutOfMemoryError trigger rollback by default?", ["No", "Yes", "Only with rollbackFor", "Only readOnly"], 1, "Errors roll back like unchecked exceptions."),
    q(B, "An inner REQUIRED method throws and marks the shared transaction rollback-only; the outer method catches it and continues. What happens on commit?", ["It commits normally, ignoring the inner failure", "UnexpectedRollbackException — it's already rollback-only", "Nothing — the inner failure is forgotten", "A partial commit of the outer work only"], 1, "You can't commit a transaction that's marked for rollback."),

    q(C, "What is the default propagation?", ["REQUIRES_NEW", "REQUIRED", "SUPPORTS", "NESTED"], 1, "REQUIRED is the default."),
    q(C, "What does REQUIRED do?", ["Always starts a new transaction", "Joins the current one, or starts one", "Runs without any transaction", "Fails if no transaction exists"], 1, "Most methods use REQUIRED."),
    q(C, "What does REQUIRES_NEW do?", ["Joins the current transaction", "Suspends the current one and runs in a new one", "Fails if a transaction already exists", "Runs non-transactionally"], 1, "It commits or rolls back on its own."),
    q(C, "AuditService.record() is REQUIRES_NEW. OrderService.place() calls it, then throws. What's saved?", ["Nothing — both are rolled back together", "The audit entry is saved; the order rolls back", "Both the audit and the order are saved", "Only the order is saved"], 1, "The audit committed in its own transaction."),
    q(C, "What does MANDATORY do?", ["Starts a new transaction every time", "Requires an existing transaction, else throws", "Runs without a transaction", "Creates a nested savepoint"], 1, "Use it when a method must be called within a transaction."),
    q(C, "What does SUPPORTS do?", ["Always starts a new transaction", "Joins one if present, else runs without", "Fails if no transaction exists", "Suspends the current transaction"], 1, "Transaction-optional behaviour."),
    q(C, "What does NOT_SUPPORTED do?", ["Joins whatever transaction is current", "Runs without one, suspending any current", "Fails if a transaction already exists", "Creates a nested savepoint in the current"], 1, "Useful for work that shouldn't hold a transaction."),
    q(C, "What does NEVER do?", ["Starts a new transaction", "Throws if a transaction exists", "Suspends the current one", "Joins the current one"], 1, "The method must run non-transactionally."),
    q(C, "What does NESTED do?", ["A fully independent transaction", "A savepoint inside the current transaction", "No transaction at all", "A retry of the current transaction"], 1, "Rolling back a nested scope returns to the savepoint."),
    q(C, "A REQUIRED method in bean A calls a REQUIRED method in bean B. How many transactions?", ["Two separate transactions", "One shared transaction", "None at all", "Three transactions"], 1, "B joins A's transaction."),
    q(C, "Which propagation fits an audit log entry that must be saved even if the main operation fails?", ["REQUIRED", "REQUIRES_NEW", "SUPPORTS", "NEVER"], 1, "It commits independently."),
    q(C, "How does NESTED differ from REQUIRES_NEW?", ["There's no difference between them", "NESTED uses a savepoint and commits with the outer; REQUIRES_NEW commits alone", "NESTED is faster, but otherwise behaves the same as REQUIRES_NEW", "REQUIRES_NEW uses a savepoint; NESTED opens a separate connection"], 1, "Nested work is still part of the outer transaction."),
    q(C, "What resource cost does REQUIRES_NEW add?", ["None — it reuses the same connection", "A second connection while the outer waits", "More threads for the new transaction", "A new JVM for the new transaction"], 1, "Heavy use can exhaust connection pools."),
    q(C, "Inner REQUIRED method (same transaction) throws a runtime exception that the outer method catches. What's the outcome?", ["Only the inner work is rolled back", "The shared transaction is marked rollback-only", "Everything commits, since it was caught", "Nothing happens to the transaction"], 1, "There's only one transaction, now rollback-only."),

    q(D, "How does Spring apply @Transactional?", ["Bytecode rewriting of every class", "Through a proxy wrapped around the bean", "JVM flags", "Database triggers"], 1, "The proxy starts and ends the transaction."),
    q(D, "runAll() calls this.saveReport() in the same class; saveReport() is @Transactional. What happens?", ["A new transaction starts for saveReport()", "No transaction — the self-call bypasses the proxy", "Two transactions run, one inside the other", "A compile error for the self-call"], 1, "Internal calls don't go through the proxy."),
    q(D, "@Transactional on a private method...", ["It works exactly as on public methods", "It's ignored by proxy-based transactions", "It throws an exception at startup", "It makes the method public"], 1, "Proxies can only intercept externally callable methods."),
    q(D, "How do you fix the self-invocation problem?", ["Make the transactional method static", "Move it to another bean and call it there", "Add readOnly = true to the method", "Add @Lazy to the calling method"], 1, "Calls must go through the proxy."),
    q(D, "You create a service with new and call its @Transactional method. Is there a transaction?", ["Yes — the annotation works anywhere", "No — it isn't a Spring proxy", "Only for read-only methods", "Only when running tests"], 1, "Only container beans are proxied."),
    q(D, "Why keep transactions short?", ["Transactions are billed per second", "Long ones hold locks and connections", "Spring limits transaction length", "There's no real reason to"], 1, "Do slow work outside the transaction."),
    q(D, "Why avoid calling a slow external HTTP API inside a @Transactional method?", ["It isn't allowed inside transactions by Spring", "Connections and locks are held throughout", "HTTP calls are transactional too in Spring", "It makes the external call run faster"], 1, "Do remote calls before or after the transaction."),
    q(D, "Where is @Transactional best placed: interface or implementing class?", ["On the interface methods", "On the implementing class or its methods", "Either — they're always identical", "Neither — use XML instead"], 1, "Class-based proxies may not see interface annotations."),
    q(D, "When does lazy loading of an association work?", ["Anywhere in the application", "While the persistence context is open", "Only inside controller methods", "Never — it always fails"], 1, "Outside it you get LazyInitializationException."),
    q(D, "You write data inside a readOnly = true transaction. What's the risk?", ["None — writes are allowed as normal", "Changes may not flush, or the write fails", "Writes become noticeably faster", "It always rolls back automatically"], 1, "readOnly is for reads only."),
    q(D, "A @Transactional method starts a new thread that writes to the database. Is that write in the same transaction?", ["Yes — the transaction follows the thread", "No — transactions are bound to one thread", "Only with REQUIRED propagation", "Only with NESTED propagation"], 1, "The new thread has no transaction context."),
    q(D, "By default, what happens to data written in a test annotated @Transactional?", ["It's committed", "It's rolled back after each test", "It's kept for the next test", "Tests fail"], 1, "Spring rolls test transactions back to keep tests isolated."),
    q(D, "How do you run code only after a transaction successfully commits, e.g. sending an email?", ["A finally block at the end of the method", "An AFTER_COMMIT @TransactionalEventListener", "A @PostConstruct method on the service bean", "An @Async email method, and nothing else"], 1, "It avoids emailing about changes that later rolled back."),
    q(D, "Can a controller method be @Transactional?", ["No, never — Spring forbids it", "Yes, but they belong in the service layer", "Only on GET request handlers", "Only with REQUIRES_NEW propagation"], 1, "Keeping them in services keeps controllers thin."),
  ],
};
