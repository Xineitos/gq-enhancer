import type { TopicPool, SeedQuestion } from "../types";

const q = (section: string, question: string, options: SeedQuestion["options"], correct: SeedQuestion["correct"], explanation: string, code?: string): SeedQuestion =>
  ({ section, question, options, correct, explanation, ...(code ? { code } : {}) });

const A = "Triggers and Bindings";
const B = "Hosting Plans";
const C = "Durable Functions";
const D = "Orchestrator Rules";
const E = "Common Traps";

export const pool: TopicPool = {
  kind: "topic",
  subject: "data-engineer",
  topicSlug: "serverless-and-functions",
  idPrefix: "de.func",
  questions: [
    q(A, "What is Azure Functions?", ["A database", "A serverless service that runs code in response to events", "A VM", "A storage tier"], 1, "Pay per execution on consumption plans."),
    q(A, "What is a trigger?", ["An output", "The event that starts a function — exactly one per function", "A log", "A setting"], 1, "e.g. HTTP request, blob upload, timer."),
    q(A, "How many triggers can a function have?", ["Zero", "Exactly one", "Two", "Unlimited"], 1, "Bindings can be many."),
    q(A, "What is a binding?", ["A trigger", "A declarative connection to input or output data, like a queue or blob, without SDK code", "A role", "A plan"], 1, "Input and output bindings."),
    q(A, "Which trigger runs a function on a schedule?", ["HTTP", "Timer trigger with a CRON expression", "Blob", "Event Grid"], 1, "e.g. \"0 0 2 * * *\" for 2 AM."),
    q(A, "How many fields does an Azure Functions timer CRON expression have?", ["5", "6 — it includes seconds", "7", "4"], 1, "{second} {minute} {hour} {day} {month} {day-of-week}."),
    q(A, "What does \"0 */5 * * * *\" mean for a timer trigger?", ["Every 5 seconds", "Every 5 minutes", "At 5 AM", "Every 5 hours"], 1, "Second 0 of every 5th minute."),
    q(A, "Which trigger fires when a file lands in a storage container?", ["Timer", "Blob trigger (or Event Grid for lower latency)", "HTTP", "Cosmos DB"], 1, "Event Grid-based blob triggers are faster and more reliable."),
    q(A, "Which trigger processes messages from an Azure Storage queue?", ["Timer", "Queue trigger", "HTTP", "Blob"], 1, "Retries and poison queues are built in."),
    q(A, "What happens to a queue message that keeps failing?", ["Lost", "After the max dequeue count it goes to a poison queue", "Retried forever", "Deleted immediately"], 1, "Monitor poison queues."),

    q(B, "What's characteristic of the Consumption plan?", ["Always-on VMs", "Scale to zero, pay per execution, possible cold starts and time limits", "Fixed monthly price", "No scaling"], 1, "Great for spiky workloads."),
    q(B, "What does the Premium (Elastic Premium) plan add?", ["Nothing", "Pre-warmed instances (no cold start), VNet integration, longer runs", "Lower cost always", "Free tier"], 1, "Higher cost for performance."),
    q(B, "What does running Functions on a Dedicated (App Service) plan mean?", ["Pay per execution", "Functions run on App Service plan VMs you already pay for", "Scale to zero", "No VNet"], 1, "Predictable cost."),
    q(B, "What is a cold start?", ["A crash", "Extra latency when a new instance starts after being idle", "A timer", "A deployment"], 1, "Premium keeps instances warm."),
    q(B, "What's the default timeout on the Consumption plan?", ["Unlimited", "5 minutes (max 10)", "1 hour", "30 seconds"], 1, "Use Durable Functions or Premium for longer work."),
    q(B, "Which plan best suits a function that needs private access to a database in a VNet?", ["Consumption (classic)", "Premium or Flex Consumption with VNet integration", "None", "Free"], 1, "VNet integration support."),
    q(B, "Why can an HTTP-triggered function time out at about 230 seconds regardless of plan?", ["Bug", "The Azure load balancer has a ~230 s idle timeout for HTTP requests", "CRON", "Cold start"], 1, "Use async patterns for long work."),
    q(B, "Which plan is cheapest for a function that runs a few times a day?", ["Premium", "Consumption", "Dedicated", "Isolated"], 1, "Pay only when it runs."),

    q(C, "What is Durable Functions?", ["A backup tool", "An extension for writing stateful workflows (orchestrations) in code", "A database", "A plan"], 1, "Checkpoints state automatically."),
    q(C, "What is an orchestrator function?", ["A trigger", "A function that coordinates other functions (activities) in a workflow", "A binding", "A timer"], 1, "Defines the order of steps."),
    q(C, "What is an activity function?", ["The workflow", "A unit of work called by an orchestrator, such as copying a file", "A client", "A plan"], 1, "Activities can do I/O."),
    q(C, "What is the fan-out/fan-in pattern?", ["Retrying", "Running many activities in parallel, then waiting for all results", "Scheduling", "Chaining"], 1, "e.g. process 100 files at once."),
    q(C, "What is function chaining?", ["Parallel calls", "Calling activities one after another, passing outputs along", "Retries", "Timers"], 1, "Step 1 → step 2 → step 3."),
    q(C, "Which pattern waits for a human approval event with a timeout?", ["Fan-out", "Human interaction (wait for external event)", "Chaining", "Monitor"], 1, "Uses durable timers."),
    q(C, "What is a client (starter) function?", ["An activity", "A function that starts an orchestration, e.g. from an HTTP request", "An orchestrator", "A plan"], 1, "Returns status URLs."),
    q(C, "How does Durable Functions survive restarts?", ["It doesn't", "It stores orchestration history in storage and replays it", "It keeps VMs alive", "It uses RAM only"], 1, "Event sourcing."),
    q(C, "What are durable entities?", ["Activities", "Small stateful objects addressed by an id, like a counter", "Plans", "Bindings"], 1, "Entity functions."),

    q(D, "Why must orchestrator code be deterministic?", ["Speed", "It is replayed from history, so it must make the same decisions each time", "Billing", "Security"], 1, "Replay rebuilds state."),
    q(D, "Which is not allowed directly in an orchestrator?", ["Calling an activity", "Calling DateTime.Now / random numbers / direct HTTP or DB I/O", "Waiting for an event", "Creating a durable timer"], 1, "Use context methods instead."),
    q(D, "How do you get the current time in an orchestrator?", ["DateTime.Now", "context.CurrentUtcDateTime (the replay-safe time)", "A web API", "Thread.Sleep"], 1, "Deterministic across replays."),
    q(D, "How should an orchestrator wait for 1 hour?", ["Thread.Sleep", "A durable timer (context.CreateTimer)", "A while loop", "Task.Delay"], 1, "Doesn't hold a worker."),
    q(D, "Where should database calls happen in a Durable workflow?", ["In the orchestrator", "In activity functions", "In the client", "Nowhere"], 1, "Activities can be non-deterministic."),
    q(D, "Why might log lines in an orchestrator appear multiple times?", ["Bug", "Replays re-run the code — use replay-safe logging", "Duplicated functions", "Retries"], 1, "Check IsReplaying."),
    q(D, "What happens to an orchestration whose code changed while instances were running?", ["Nothing", "Replays may fail with non-determinism errors — version orchestrations carefully", "Automatically migrated", "Deleted"], 1, "Plan versioning."),
    q(D, "How do you retry a flaky activity?", ["Loop forever", "CallActivityWithRetry with a retry policy", "Restart the app", "It's automatic always"], 1, "Configurable backoff."),

    q(E, "A function processing large files keeps timing out on Consumption. Best fix?", ["Increase timeout to unlimited", "Split work with Durable Functions or move to Premium / another service", "Retry forever", "Smaller logs"], 1, "Consumption has limits."),
    q(E, "A blob-triggered function processes the same file twice. Why might that happen?", ["Never", "Triggers guarantee at-least-once processing — make the function idempotent", "Bug in storage", "Two plans"], 1, "Design for duplicates."),
    q(E, "Where should a function store its database connection string?", ["Hard-coded", "App settings / Key Vault references, ideally with a managed identity instead", "In logs", "In the URL"], 1, "Never in code."),
    q(E, "Why reuse HTTP clients and DB connections across invocations?", ["Style", "Creating new ones each time can exhaust sockets/connections", "Required", "Billing"], 1, "Use static or DI-registered clients."),
    q(E, "A timer function with \"0 0 2 * * *\" runs at an unexpected hour. Why?", ["CRON broken", "The default time zone is UTC", "Daylight saving bug only", "Cold start"], 1, "Set WEBSITE_TIME_ZONE where supported or use UTC."),
    q(E, "Is Azure Functions a good fit for a job that runs continuously for 8 hours?", ["Yes always", "Usually not — consider Container Apps jobs, Batch or VMs", "Only Consumption", "Only HTTP"], 1, "Serverless favours short tasks."),
    q(E, "An orchestrator calls an external API directly. What's the problem?", ["None", "Replays will call it again and break determinism — move it to an activity", "It's faster", "It's required"], 1, "I/O belongs in activities."),
    q(E, "What's a good way to handle a sudden spike of 1 million queue messages?", ["One VM", "Let a queue-triggered function scale out automatically", "Ignore", "Delete messages"], 1, "Serverless scaling."),
    q(E, "Why does a function in a VNet fail to reach a private endpoint after deployment?", ["Code bug", "VNet integration or private DNS isn't configured for the function app", "CRON", "Timeout"], 1, "Same DNS rules as VMs."),
    q(E, "Why might function logs be missing in production?", ["They never exist", "Application Insights isn't connected or sampling is dropping them", "Timers", "Plans"], 1, "Connect App Insights."),
    q(E, "A function triggers on its own output container and loops forever. Fix?", ["Add more instances", "Write outputs to a different container (or filter by path)", "Disable logs", "Use a timer"], 1, "Avoid self-triggering."),
    q(E, "What is the maximum number of triggers per function again?", ["Many", "One", "Two", "Zero"], 1, "Use bindings for extra data sources."),
    q(E, "Why use Event Grid instead of polling a blob container?", ["It's older", "Push-based events give lower latency and less polling cost", "It's required", "It stores data"], 1, "Reactive design."),
    q(E, "A Durable orchestration seems stuck. Where do you look?", ["The portal title", "Its status via the status query URL / Durable Functions monitor and activity logs", "DNS", "NSG"], 1, "Check pending activities or events."),
    q(A, "Which trigger exposes a function as a REST endpoint?", ["Timer", "HTTP trigger", "Queue", "Blob"], 1, "With auth levels like function or anonymous."),
  ],
};
