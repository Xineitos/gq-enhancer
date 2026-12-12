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
      "options": ["HTTP, JDBC, JMS, FTP and more", "Only HTTP and HTTPS requests", "Only raw TCP socket traffic", "HTTP plus WebSocket, nothing else"],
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
      "options": ["Sampler, Timers, Assertions, Pre-Processors, Listeners", "Pre, Timers, Sampler, Post, Assertions, Listeners", "Timers, Pre, Sampler, Assertions, Post, Listeners", "Pre, Sampler, Timers, Post, Listeners, Assertions"],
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
      "options": ["Only the whole test plan", "Its parent and that parent's children", "Only the next sampler below it", "Nothing until it's enabled"],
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
      "options": ["Total test duration", "Time to start all threads", "Think time per step", "Response timeout"],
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
      "options": ["Wait before the group starts", "Delay between requests", "The ramp-down time", "A GC pause"],
      "correct": 0,
      "explanation": "Optional delay."
    },
    {
      "section": "Thread Group settings",
      "question": "Which thread groups run before and after the main test?",
      "options": ["setUp and tearDown Thread Groups", "Loop and While Controllers", "Random and Interleave Controllers", "Debug Sampler and Summary Report"],
      "correct": 0,
      "explanation": "Data prep and cleanup."
    },
    {
      "section": "Transaction Controller vs sampler",
      "question": "What does a Transaction Controller report?",
      "options": ["Its children's total time as one step", "Only the first request's time", "CPU usage during the step", "Nothing — it's for grouping only"],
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
      "options": ["To make the tests run slower", "To remove errors from results", "HTTP requires grouping", "Reports read like the journey"],
      "correct": 3,
      "explanation": "Business steps."
    },
    {
      "section": "Groovy: inspect each result",
      "question": "In a JSR223 PostProcessor, what is prev?",
      "options": ["The next sampler to run", "The whole test plan", "The just-finished SampleResult", "The current listener"],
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
      "options": ["Elapsed time in ms", "The current date", "The thread count", "Bytes received"],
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
      "options": ["Responses over 500,000 bytes", "Responses slower than 500 ms", "HTTP 404 responses only", "Responses with empty cookies"],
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
      "options": ["The body is empty", "Cookies are missing", "It's slower than a set time", "The user count is high"],
      "correct": 2,
      "explanation": "Time limit."
    },
    {
      "section": "Execution order and scope",
      "question": "Why does placement matter so much in JMeter?",
      "options": ["JMeter sorts elements by name", "It doesn't matter at all", "Scope decides what it affects", "It only changes the colours"],
      "correct": 2,
      "explanation": "Tree structure."
    },
    {
      "section": "Thread Group settings",
      "question": "Very short ramp-up with many users creates what?",
      "options": ["A sudden spike at the start", "A long soak at steady load", "Almost no load at all", "A clean baseline run"],
      "correct": 0,
      "explanation": "Gradual ramp avoids accidental spikes."
    },
    {
      "section": "Test plan elements",
      "question": "HTTP Header Manager is used for…",
      "options": ["Sending headers like Authorization", "Recording browser traffic via proxy", "Reading CSV data into variables", "Showing response time graphs"],
      "correct": 0,
      "explanation": "Config element."
    },
    {
      "section": "How JMeter works",
      "question": "Because JMeter doesn't render pages, what isn't measured?",
      "options": ["Server response time", "Throughput", "Browser render and JS time", "Error rate"],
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
