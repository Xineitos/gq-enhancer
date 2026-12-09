import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "test-plan-elements-and-execution-order",
  "idPrefix": "jm.plan",
  "questions": [
    {
      "section": "How JMeter works",
      "question": "At what level does JMeter send requests?",
      "options": [
        "Browser rendering level",
        "Protocol level",
        "Operating system level",
        "Hardware level"
      ],
      "correct": 1,
      "explanation": "It sends HTTP, JDBC, JMS and more."
    },
    {
      "section": "How JMeter works",
      "question": "Does JMeter run JavaScript or render pages?",
      "options": [
        "Yes, always",
        "Only for HTTPS",
        "No",
        "Only in GUI mode"
      ],
      "correct": 2,
      "explanation": "Browser timing is not measured."
    },
    {
      "section": "How JMeter works",
      "question": "What is each virtual user in JMeter?",
      "options": [
        "A browser tab",
        "A Java thread",
        "A separate server",
        "A Docker container"
      ],
      "correct": 1,
      "explanation": "Threads simulate users."
    },
    {
      "section": "How JMeter works",
      "question": "Which protocols can JMeter send?",
      "options": [
        "HTTP, JDBC, JMS, FTP and more",
        "Only HTTP",
        "Only TCP",
        "Only SMTP"
      ],
      "correct": 0,
      "explanation": "Protocol-level tool."
    },
    {
      "section": "Test plan elements",
      "question": "Which element defines users, ramp-up and loops?",
      "options": [
        "Sampler",
        "Listener",
        "Thread Group",
        "Timer"
      ],
      "correct": 2,
      "explanation": "Controls the virtual users."
    },
    {
      "section": "Test plan elements",
      "question": "Which element sends the actual request?",
      "options": [
        "Listener",
        "Sampler",
        "Config Element",
        "Timer"
      ],
      "correct": 1,
      "explanation": "HTTP Request, JDBC Request, JSR223 Sampler."
    },
    {
      "section": "Test plan elements",
      "question": "HTTP Request Defaults is which type of element?",
      "options": [
        "Sampler",
        "Config Element",
        "Assertion",
        "Listener"
      ],
      "correct": 1,
      "explanation": "Shared settings."
    },
    {
      "section": "Test plan elements",
      "question": "Which element reads values from a response?",
      "options": [
        "Post-Processor",
        "Pre-Processor",
        "Timer",
        "Thread Group"
      ],
      "correct": 0,
      "explanation": "Extractors are post-processors."
    },
    {
      "section": "Test plan elements",
      "question": "Which element passes or fails a response?",
      "options": [
        "Timer",
        "Config Element",
        "Listener",
        "Assertion"
      ],
      "correct": 3,
      "explanation": "Response, Duration, JSON assertions."
    },
    {
      "section": "Test plan elements",
      "question": "Which element adds think time?",
      "options": [
        "Assertion",
        "Timer",
        "Sampler",
        "Listener"
      ],
      "correct": 1,
      "explanation": "Constant, Uniform Random, Constant Throughput."
    },
    {
      "section": "Test plan elements",
      "question": "Which element collects and shows results?",
      "options": [
        "Listener",
        "Timer",
        "Sampler",
        "Pre-Processor"
      ],
      "correct": 0,
      "explanation": "View Results Tree, Summary Report."
    },
    {
      "section": "Test plan elements",
      "question": "Transaction, If, Loop and While are which type?",
      "options": [
        "Logic Controllers",
        "Samplers",
        "Listeners",
        "Timers"
      ],
      "correct": 0,
      "explanation": "They control flow."
    },
    {
      "section": "Test plan elements",
      "question": "CSV Data Set Config is which type of element?",
      "options": [
        "Sampler",
        "Assertion",
        "Timer",
        "Config Element"
      ],
      "correct": 3,
      "explanation": "Shared data source."
    },
    {
      "section": "Test plan elements",
      "question": "Which element runs before a sampler to prepare it?",
      "options": [
        "Pre-Processor",
        "Post-Processor",
        "Listener",
        "Assertion"
      ],
      "correct": 0,
      "explanation": "JSR223 PreProcessor, User Parameters."
    },
    {
      "section": "Test plan elements",
      "question": "Which element keeps session cookies per user?",
      "options": [
        "HTTP Header Manager",
        "View Results Tree",
        "Debug Sampler",
        "HTTP Cookie Manager"
      ],
      "correct": 3,
      "explanation": "Cookies per thread."
    },
    {
      "section": "Test plan elements",
      "question": "Constant Throughput Timer belongs to which group?",
      "options": [
        "Timers",
        "Samplers",
        "Config Elements",
        "Listeners"
      ],
      "correct": 0,
      "explanation": "Controls rate."
    },
    {
      "section": "Execution order and scope",
      "question": "What runs first for a sampler?",
      "options": [
        "Config elements",
        "Assertions",
        "Listeners",
        "Post-Processors"
      ],
      "correct": 0,
      "explanation": "Order starts with config."
    },
    {
      "section": "Execution order and scope",
      "question": "Correct order around a sampler?",
      "options": [
        "Sampler, Timers, Assertions, Pre-Processors",
        "Pre-Processors, Timers, Sampler, Post-Processors, Assertions, Listeners",
        "Listeners, Sampler, Timers",
        "Assertions, Sampler, Pre-Processors"
      ],
      "correct": 1,
      "explanation": "Standard execution order."
    },
    {
      "section": "Execution order and scope",
      "question": "Do timers run before or after the sampler?",
      "options": [
        "Before",
        "After",
        "Only at the end",
        "Never"
      ],
      "correct": 0,
      "explanation": "Delay happens before sending."
    },
    {
      "section": "Execution order and scope",
      "question": "Do assertions run before or after post-processors?",
      "options": [
        "Before",
        "After",
        "At the same time",
        "Only on failure"
      ],
      "correct": 1,
      "explanation": "Extract first, then assert."
    },
    {
      "section": "Execution order and scope",
      "question": "What runs last?",
      "options": [
        "Timers",
        "Listeners",
        "Pre-Processors",
        "Config elements"
      ],
      "correct": 1,
      "explanation": "Collect results."
    },
    {
      "section": "Execution order and scope",
      "question": "An element applies to what?",
      "options": [
        "Only the whole test plan",
        "Its parent and all children of that parent",
        "Only the next sampler",
        "Nothing until enabled"
      ],
      "correct": 1,
      "explanation": "Scope rule."
    },
    {
      "section": "Execution order and scope",
      "question": "A timer placed directly under one sampler affects what?",
      "options": [
        "Every sampler",
        "Only that sampler",
        "No sampler",
        "Only listeners"
      ],
      "correct": 1,
      "explanation": "Child scope."
    },
    {
      "section": "Execution order and scope",
      "question": "A timer under the Thread Group affects what?",
      "options": [
        "Only the first sampler",
        "Every sampler in the group",
        "Only listeners",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Common mistake that halves throughput."
    },
    {
      "section": "Execution order and scope",
      "question": "An assertion under the Thread Group checks what?",
      "options": [
        "Only the last sampler",
        "Every sampler in its scope",
        "No samplers",
        "Only setUp samplers"
      ],
      "correct": 1,
      "explanation": "Scope matters."
    },
    {
      "section": "Thread Group settings",
      "question": "What is the ramp-up period?",
      "options": [
        "Test duration",
        "Seconds taken to start all threads",
        "Think time",
        "Response timeout"
      ],
      "correct": 1,
      "explanation": "Gradual start."
    },
    {
      "section": "Thread Group settings",
      "question": "100 users with a 100 s ramp-up start how many per second?",
      "options": [
        "100",
        "10",
        "0.1",
        "1"
      ],
      "correct": 3,
      "explanation": "100 / 100."
    },
    {
      "section": "Thread Group settings",
      "question": "300 threads with a 150 s ramp-up start how many per second?",
      "options": [
        "3",
        "1",
        "2",
        "150"
      ],
      "correct": 2,
      "explanation": "300 / 150."
    },
    {
      "section": "Thread Group settings",
      "question": "500 threads with a 50 s ramp-up start how many per second?",
      "options": [
        "5",
        "10",
        "50",
        "500"
      ],
      "correct": 1,
      "explanation": "500 / 50."
    },
    {
      "section": "Thread Group settings",
      "question": "What does number of threads represent?",
      "options": [
        "Virtual users",
        "Servers",
        "Requests per second",
        "Loops"
      ],
      "correct": 0,
      "explanation": "Each thread is a user."
    },
    {
      "section": "Thread Group settings",
      "question": "Besides loop count, how else can a Thread Group run?",
      "options": [
        "For a duration",
        "Only once forever",
        "By CPU limit",
        "By memory size"
      ],
      "correct": 0,
      "explanation": "Duration-based runs."
    },
    {
      "section": "Thread Group settings",
      "question": "What is a startup delay?",
      "options": [
        "Time to wait before the Thread Group starts",
        "Delay between requests",
        "Ramp-down time",
        "GC pause"
      ],
      "correct": 0,
      "explanation": "Optional delay."
    },
    {
      "section": "Thread Group settings",
      "question": "Which thread groups run before and after the main test?",
      "options": [
        "setUp and tearDown Thread Groups",
        "Loop and While",
        "Random and Interleave",
        "Debug and Summary"
      ],
      "correct": 0,
      "explanation": "Data prep and cleanup."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "What does a Transaction Controller report?",
      "options": [
        "Combined time of its child samplers as one business step",
        "Only the first request",
        "CPU usage",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Business-level timing."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "A sampler is…",
      "options": [
        "A group of requests",
        "A listener",
        "A user",
        "One request"
      ],
      "correct": 3,
      "explanation": "Single request."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "Why wrap steps in Transaction Controllers?",
      "options": [
        "To make tests slower",
        "To remove errors",
        "Required by HTTP",
        "So reports read like the user journey"
      ],
      "correct": 3,
      "explanation": "Business steps."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "In a JSR223 PostProcessor, what is prev?",
      "options": [
        "The next sampler",
        "The test plan",
        "The SampleResult that just finished",
        "The listener"
      ],
      "correct": 2,
      "explanation": "Previous result object."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "What does prev.setSuccessful(false) do?",
      "options": [
        "Retries the request",
        "Stops JMeter",
        "Deletes the result",
        "Marks the sample as failed"
      ],
      "correct": 3,
      "explanation": "Custom failure."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "What does prev.getTime() return?",
      "options": [
        "The sample's elapsed time in ms",
        "The current date",
        "The thread count",
        "Bytes received"
      ],
      "correct": 0,
      "explanation": "Response time."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "Where does log.info write?",
      "options": [
        "The response body",
        "jmeter.log",
        "A CSV file",
        "The browser console"
      ],
      "correct": 1,
      "explanation": "JMeter's log."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "What does this script fail on?",
      "options": [
        "Responses larger than 500,000 bytes",
        "Slow responses",
        "HTTP 404 only",
        "Empty cookies"
      ],
      "correct": 0,
      "explanation": "Size check.",
      "code": "if (prev.getBytesAsLong() > 500_000) {\n    prev.setSuccessful(false)\n}"
    },
    {
      "section": "Interview questions",
      "question": "Which element keeps cookies per user?",
      "options": [
        "HTTP Request Defaults",
        "Summary Report",
        "HTTP Cookie Manager",
        "Loop Controller"
      ],
      "correct": 2,
      "explanation": "Session handling."
    },
    {
      "section": "Test plan elements",
      "question": "View Results Tree is which element type?",
      "options": [
        "Listener",
        "Sampler",
        "Timer",
        "Assertion"
      ],
      "correct": 0,
      "explanation": "Debug listener."
    },
    {
      "section": "Test plan elements",
      "question": "JSON Extractor is which element type?",
      "options": [
        "Pre-Processor",
        "Assertion",
        "Post-Processor",
        "Config Element"
      ],
      "correct": 2,
      "explanation": "Reads responses."
    },
    {
      "section": "Test plan elements",
      "question": "Duration Assertion fails a sample when…",
      "options": [
        "The body is empty",
        "Cookies are missing",
        "It takes longer than a set time",
        "The user count is high"
      ],
      "correct": 2,
      "explanation": "Time limit."
    },
    {
      "section": "Execution order and scope",
      "question": "Why does placement matter so much in JMeter?",
      "options": [
        "JMeter sorts elements alphabetically",
        "It doesn't matter",
        "Scope decides which samplers an element affects",
        "Only colour changes"
      ],
      "correct": 2,
      "explanation": "Tree structure."
    },
    {
      "section": "Thread Group settings",
      "question": "Very short ramp-up with many users creates what?",
      "options": [
        "A sudden spike at the start",
        "A soak test",
        "No load",
        "A baseline"
      ],
      "correct": 0,
      "explanation": "Gradual ramp avoids accidental spikes."
    },
    {
      "section": "Test plan elements",
      "question": "HTTP Header Manager is used for…",
      "options": [
        "Sending headers such as Content-Type or Authorization",
        "Recording traffic",
        "Reading CSVs",
        "Showing graphs"
      ],
      "correct": 0,
      "explanation": "Config element."
    },
    {
      "section": "How JMeter works",
      "question": "Because JMeter doesn't render pages, what isn't measured?",
      "options": [
        "Server response time",
        "Throughput",
        "Browser rendering and JavaScript time",
        "Error rate"
      ],
      "correct": 2,
      "explanation": "Client-side time needs other tools."
    },
    {
      "section": "Test plan elements",
      "question": "Once Only Controller runs its children how often per thread?",
      "options": [
        "Every loop",
        "Never",
        "Once",
        "Twice"
      ],
      "correct": 2,
      "explanation": "Good for login."
    }
  ]
};
