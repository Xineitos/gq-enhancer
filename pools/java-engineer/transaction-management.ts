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
    q(A, "What does a database transaction guarantee for a group of changes?", ["They run faster", "All of them happen, or none do", "They run in parallel", "They're logged"], 1, "Atomicity: all-or-nothing."),
    q(A, "What does @Transactional on a public service method do?", ["Logs the method", "Starts a transaction before the method and commits it when it returns normally", "Retries the method", "Caches the result"], 1, "Spring wraps the call in a transaction."),
    q(A, "A @Transactional method throws a RuntimeException. What happens to its database changes?", ["Committed", "Rolled back", "Half committed", "Retried"], 1, "Unchecked exceptions trigger rollback."),
    q(A, "What does @Transactional(readOnly = true) do?", ["Blocks all queries", "Hints that no writes happen, allowing optimisations", "Makes reads faster by caching forever", "Disables the transaction"], 1, "Providers can skip dirty checking and flushing."),
    q(A, "What does @Transactional on a class mean?", ["Nothing", "It applies to every public method of the class", "Only the constructor", "Only private methods"], 1, "Method-level annotations can override it."),
    q(A, "Which layer usually carries @Transactional?", ["Controllers", "Services", "Entities", "DTOs"], 1, "A service method is a natural unit of work."),
    q(A, "transfer() debits account A, then crediting account B throws. What happens to A?", ["Stays debited", "The debit is rolled back too", "Debited twice", "Locked forever"], 1, "Both changes are in one transaction."),
    q(A, "What does ACID stand for?", ["Async, Cached, Indexed, Durable", "Atomicity, Consistency, Isolation, Durability", "Access, Control, Integrity, Data", "Atomic, Concurrent, Isolated, Distributed"], 1, "The four transaction guarantees."),
    q(A, "Which @Transactional attribute sets the isolation level?", ["level", "isolation", "lock", "mode"], 1, "e.g. isolation = Isolation.READ_COMMITTED."),
    q(A, "What does @Transactional(timeout = 5) do?", ["Retries 5 times", "Rolls back if the transaction runs longer than 5 seconds", "Waits 5 seconds first", "Caches for 5 seconds"], 1, "Long-running transactions are aborted."),
    q(A, "Does Spring Boot need extra setup to enable @Transactional when using Spring Data JPA?", ["Yes, always XML", "No — transaction management is auto-configured", "Only @EnableTransactions", "It's unsupported"], 1, "Boot configures a transaction manager automatically."),
    q(A, "Why might you prefer Spring's @Transactional (org.springframework.transaction.annotation) over jakarta.transaction.Transactional?", ["They're identical", "Spring's supports attributes like readOnly, propagation and isolation", "Jakarta's is faster", "Spring's is deprecated"], 1, "Spring's annotation has richer options."),

    q(B, "By default, which exceptions cause rollback?", ["All exceptions", "Unchecked exceptions (RuntimeException) and Errors", "Only checked exceptions", "None"], 1, "That's Spring's default rule."),
    q(B, "A @Transactional method throws a checked exception like IOException. What happens by default?", ["Rollback", "The transaction commits", "Retry", "It deadlocks"], 1, "Checked exceptions commit unless configured otherwise."),
    q(B, "How do you roll back on checked exceptions too?", ["You can't", "@Transactional(rollbackFor = Exception.class)", "readOnly = true", "propagation = NEVER"], 1, "rollbackFor adds exception types."),
    q(B, "What does noRollbackFor = SomeRuntimeException.class do?", ["Rolls back on it", "Keeps the transaction committing even when that exception is thrown", "Ignores the exception", "Logs it"], 1, "It's the opposite of rollbackFor."),
    q(B, "A method catches its own exception and doesn't rethrow it. What happens to the transaction?", ["Rolled back", "It commits — Spring never sees an exception", "Retried", "Paused"], 1, "Rollback depends on an exception leaving the method."),
    q(B, "How can code mark the current transaction for rollback without throwing?", ["System.exit", "TransactionAspectSupport.currentTransactionStatus().setRollbackOnly()", "return null", "Thread.interrupt"], 1, "It flags the transaction to roll back at the end."),
    q(B, "importFile() is @Transactional and throws IOException. What happens to rows it inserted?", ["Rolled back", "Committed", "Half rolled back", "Locked"], 1, "IOException is checked, so the default rule commits."),
    q(B, "A @Transactional method throws IllegalStateException. What happens?", ["Commit", "Rollback", "Retry", "Nothing"], 1, "It's a RuntimeException."),
    q(B, "Does an Error like OutOfMemoryError trigger rollback by default?", ["No", "Yes", "Only with rollbackFor", "Only readOnly"], 1, "Errors roll back like unchecked exceptions."),
    q(B, "An inner REQUIRED method throws and marks the shared transaction rollback-only; the outer method catches it and continues. What happens on commit?", ["Commits", "UnexpectedRollbackException — the transaction was already marked rollback-only", "Nothing", "Partial commit"], 1, "You can't commit a transaction that's marked for rollback."),

    q(C, "What is the default propagation?", ["REQUIRES_NEW", "REQUIRED", "SUPPORTS", "NESTED"], 1, "REQUIRED is the default."),
    q(C, "What does REQUIRED do?", ["Always starts a new transaction", "Joins the existing transaction, or starts one if none exists", "Runs without a transaction", "Fails without a transaction"], 1, "Most methods use REQUIRED."),
    q(C, "What does REQUIRES_NEW do?", ["Joins the current transaction", "Suspends the current transaction and runs in a new independent one", "Fails if one exists", "Runs non-transactionally"], 1, "It commits or rolls back on its own."),
    q(C, "AuditService.record() is REQUIRES_NEW. OrderService.place() calls it, then throws. What's saved?", ["Nothing", "The audit entry is saved; the order is rolled back", "Both", "Only the order"], 1, "The audit committed in its own transaction."),
    q(C, "What does MANDATORY do?", ["Starts a new transaction", "Requires an existing transaction and throws if there isn't one", "Runs without one", "Nests"], 1, "Use it when a method must be called within a transaction."),
    q(C, "What does SUPPORTS do?", ["Always starts one", "Joins a transaction if one exists, otherwise runs without one", "Fails without one", "Suspends"], 1, "Transaction-optional behaviour."),
    q(C, "What does NOT_SUPPORTED do?", ["Joins", "Runs without a transaction, suspending any current one", "Fails", "Nests"], 1, "Useful for work that shouldn't hold a transaction."),
    q(C, "What does NEVER do?", ["Starts one", "Throws if a transaction exists", "Suspends", "Joins"], 1, "The method must run non-transactionally."),
    q(C, "What does NESTED do?", ["A fully independent transaction", "A savepoint inside the current transaction", "No transaction", "Retries"], 1, "Rolling back a nested scope returns to the savepoint."),
    q(C, "A REQUIRED method in bean A calls a REQUIRED method in bean B. How many transactions?", ["Two", "One shared transaction", "None", "Three"], 1, "B joins A's transaction."),
    q(C, "Which propagation fits an audit log entry that must be saved even if the main operation fails?", ["REQUIRED", "REQUIRES_NEW", "SUPPORTS", "NEVER"], 1, "It commits independently."),
    q(C, "How does NESTED differ from REQUIRES_NEW?", ["No difference", "NESTED rolls back to a savepoint but commits with the outer transaction; REQUIRES_NEW commits independently", "NESTED is faster", "REQUIRES_NEW uses savepoints"], 1, "Nested work is still part of the outer transaction."),
    q(C, "What resource cost does REQUIRES_NEW add?", ["None", "A second database connection while the outer one is suspended", "More threads", "A new JVM"], 1, "Heavy use can exhaust connection pools."),
    q(C, "Inner REQUIRED method (same transaction) throws a runtime exception that the outer method catches. What's the outcome?", ["Only inner work rolls back", "The whole shared transaction is marked for rollback", "Everything commits", "Nothing happens"], 1, "There's only one transaction, now rollback-only."),

    q(D, "How does Spring apply @Transactional?", ["Bytecode rewriting of every class", "Through a proxy wrapped around the bean", "JVM flags", "Database triggers"], 1, "The proxy starts and ends the transaction."),
    q(D, "runAll() calls this.saveReport() in the same class; saveReport() is @Transactional. What happens?", ["A transaction starts", "No transaction — the self-call bypasses the proxy", "Two transactions", "Compile error"], 1, "Internal calls don't go through the proxy."),
    q(D, "@Transactional on a private method...", ["Works normally", "Is ignored by Spring's proxy-based transactions", "Throws at startup", "Makes it public"], 1, "Proxies can only intercept externally callable methods."),
    q(D, "How do you fix the self-invocation problem?", ["Make the method static", "Move the transactional method into another bean and call it through that bean", "Use readOnly", "Add @Lazy"], 1, "Calls must go through the proxy."),
    q(D, "You create a service with new and call its @Transactional method. Is there a transaction?", ["Yes", "No — it's not a Spring proxy", "Only for reads", "Only in tests"], 1, "Only container beans are proxied."),
    q(D, "Why keep transactions short?", ["They're billed per second", "Long transactions hold locks and connections, hurting concurrency", "Spring limits them", "No reason"], 1, "Do slow work outside the transaction."),
    q(D, "Why avoid calling a slow external HTTP API inside a @Transactional method?", ["It's not allowed", "The database connection and locks are held for the whole call", "HTTP is transactional", "It's faster"], 1, "Do remote calls before or after the transaction."),
    q(D, "Where is @Transactional best placed: interface or implementing class?", ["Interface", "The implementing class (or its methods)", "Either is identical always", "Neither"], 1, "Class-based proxies may not see interface annotations."),
    q(D, "When does lazy loading of an association work?", ["Anywhere", "While the transaction / persistence context is open", "Only in controllers", "Never"], 1, "Outside it you get LazyInitializationException."),
    q(D, "You write data inside a readOnly = true transaction. What's the risk?", ["None", "Changes may not be flushed, or the driver may reject the write", "Faster writes", "Automatic rollback always"], 1, "readOnly is for reads only."),
    q(D, "A @Transactional method starts a new thread that writes to the database. Is that write in the same transaction?", ["Yes", "No — transactions are bound to the thread", "Only with REQUIRED", "Only with NESTED"], 1, "The new thread has no transaction context."),
    q(D, "By default, what happens to data written in a test annotated @Transactional?", ["It's committed", "It's rolled back after each test", "It's kept for the next test", "Tests fail"], 1, "Spring rolls test transactions back to keep tests isolated."),
    q(D, "How do you run code only after a transaction successfully commits, e.g. sending an email?", ["A finally block", "@TransactionalEventListener(phase = AFTER_COMMIT)", "@PostConstruct", "@Async only"], 1, "It avoids emailing about changes that later rolled back."),
    q(D, "Can a controller method be @Transactional?", ["No, never", "Yes, but transactions usually belong in the service layer", "Only GET", "Only with REQUIRES_NEW"], 1, "Keeping them in services keeps controllers thin."),
  ],
};
