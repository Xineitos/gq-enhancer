import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "workload-modelling-little-s-law-and-nfrs",
  "idPrefix": "jm.workload",
  "questions": [
    {
      "section": "Little's Law",
      "question": "What is Little's Law as used in the course?",
      "options": [
        "N = X + R + Z",
        "N = X × (R + Z)",
        "N = X / (R × Z)",
        "N = R − Z"
      ],
      "correct": 1,
      "explanation": "N users, X throughput, R response, Z think time."
    },
    {
      "section": "Little's Law",
      "question": "In N = X × (R + Z), what is N?",
      "options": [
        "Throughput",
        "Concurrent users",
        "Response time",
        "Think time"
      ],
      "correct": 1,
      "explanation": "Virtual users needed."
    },
    {
      "section": "Little's Law",
      "question": "In N = X × (R + Z), what is X?",
      "options": [
        "Number of servers",
        "Think time",
        "Throughput per second",
        "Error rate"
      ],
      "correct": 2,
      "explanation": "Transactions per second."
    },
    {
      "section": "Little's Law",
      "question": "In N = X × (R + Z), what is Z?",
      "options": [
        "Throughput",
        "Users",
        "Errors",
        "Think time in seconds"
      ],
      "correct": 3,
      "explanation": "Pause between actions."
    },
    {
      "section": "Little's Law",
      "question": "50 TPS, 1 s response, 4 s think time. How many users?",
      "options": [
        "50",
        "200",
        "250",
        "54"
      ],
      "correct": 2,
      "explanation": "50 × (1 + 4) = 250."
    },
    {
      "section": "Little's Law",
      "question": "100 TPS, 0.5 s response, 2.5 s think time. How many users?",
      "options": [
        "300",
        "100",
        "250",
        "30"
      ],
      "correct": 0,
      "explanation": "100 × 3 = 300."
    },
    {
      "section": "Little's Law",
      "question": "120 TPS, 0.8 s response, 4.2 s think time. How many users?",
      "options": [
        "120",
        "600",
        "504",
        "500"
      ],
      "correct": 1,
      "explanation": "120 × 5 = 600."
    },
    {
      "section": "Little's Law",
      "question": "20 TPS, 2 s response, 8 s think time. How many users?",
      "options": [
        "20",
        "160",
        "200",
        "100"
      ],
      "correct": 2,
      "explanation": "20 × 10 = 200."
    },
    {
      "section": "Little's Law",
      "question": "250 users, 1 s response, 4 s think. What throughput can they produce?",
      "options": [
        "250 TPS",
        "25 TPS",
        "50 TPS",
        "5 TPS"
      ],
      "correct": 2,
      "explanation": "X = N / (R + Z) = 250 / 5."
    },
    {
      "section": "Little's Law",
      "question": "If response time rises and users stay fixed, what happens to throughput?",
      "options": [
        "It falls",
        "It rises",
        "It stays the same",
        "It doubles"
      ],
      "correct": 0,
      "explanation": "X = N / (R + Z)."
    },
    {
      "section": "Little's Law",
      "question": "Why use Little's Law to size a test?",
      "options": [
        "To pick a programming language",
        "To write NFRs",
        "To calculate virtual users from targets instead of guessing",
        "To install JMeter"
      ],
      "correct": 2,
      "explanation": "Data-driven sizing."
    },
    {
      "section": "Little's Law",
      "question": "Removing think time from a test with fixed users does what to load?",
      "options": [
        "Increases throughput sharply",
        "Reduces throughput",
        "Has no effect",
        "Stops the test"
      ],
      "correct": 0,
      "explanation": "Smaller R + Z means higher X."
    },
    {
      "section": "Workload model",
      "question": "What does a workload model describe?",
      "options": [
        "Business flows in their real proportions with rates and think times",
        "The server hardware list",
        "The code review process",
        "The UI colour scheme"
      ],
      "correct": 0,
      "explanation": "Realistic mix of user behaviour."
    },
    {
      "section": "Workload model",
      "question": "Where does peak hour volume come from?",
      "options": [
        "Guessing",
        "The UI design",
        "The JMeter manual",
        "Analytics or logs"
      ],
      "correct": 3,
      "explanation": "Real data."
    },
    {
      "section": "Workload model",
      "question": "How many top flows should a workload model usually cover?",
      "options": [
        "5 to 10",
        "1",
        "Every single URL",
        "100+"
      ],
      "correct": 0,
      "explanation": "Focus on what matters."
    },
    {
      "section": "Workload model",
      "question": "3,000 sessions in the peak hour, 5-minute average session. Concurrent users?",
      "options": [
        "3,000",
        "600",
        "50",
        "250"
      ],
      "correct": 3,
      "explanation": "3,000 × 5 / 60 = 250."
    },
    {
      "section": "Workload model",
      "question": "6,000 sessions per hour, 2-minute sessions. Concurrent users?",
      "options": [
        "6,000",
        "100",
        "300",
        "200"
      ],
      "correct": 3,
      "explanation": "6,000 × 2 / 60 = 200."
    },
    {
      "section": "Workload model",
      "question": "Example mix in the course?",
      "options": [
        "100% checkout",
        "60% browse, 25% search, 10% cart, 5% checkout",
        "25% each",
        "90% login"
      ],
      "correct": 1,
      "explanation": "Proportions from real traffic."
    },
    {
      "section": "Workload model",
      "question": "A test hammered the home page but production failed at checkout. What was wrong?",
      "options": [
        "The workload mix didn't match real behaviour",
        "JMeter version",
        "Too much think time",
        "The report colour"
      ],
      "correct": 0,
      "explanation": "Model real proportions."
    },
    {
      "section": "Workload model",
      "question": "Which data does a workload model need besides flows?",
      "options": [
        "Developer names",
        "Office locations",
        "Think times and data needs",
        "Logo files"
      ],
      "correct": 2,
      "explanation": "Plus peak rates and mix."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Which NFR is testable?",
      "options": [
        "Login p95 under 2 s at 250 concurrent users, errors under 1%",
        "The site should be fast",
        "Users should be happy",
        "It must feel smooth"
      ],
      "correct": 0,
      "explanation": "Metric, threshold and load."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "What makes an NFR testable?",
      "options": [
        "It can pass or fail against measurable numbers",
        "It uses positive words",
        "It is written by a manager",
        "It is long"
      ],
      "correct": 0,
      "explanation": "Pass/fail format."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Which parts should a good NFR include?",
      "options": [
        "Metric, threshold, load level and resource limit where needed",
        "Only a deadline",
        "Only the tool name",
        "Only a feeling"
      ],
      "correct": 0,
      "explanation": "Example includes CPU under 70%."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Rewrite 'the site should be fast' as an NFR.",
      "options": [
        "The site should be very fast",
        "Fast for everyone",
        "Faster than last year",
        "Home page p95 under 2 s at 250 concurrent users, errors under 1%"
      ],
      "correct": 3,
      "explanation": "Measurable version."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Why include a load level in an NFR?",
      "options": [
        "Response time targets only mean something at a stated load",
        "To make it longer",
        "Because JMeter requires it",
        "It is optional decoration"
      ],
      "correct": 0,
      "explanation": "2 s at 10 users differs from 2 s at 1,000."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "'CPU under 70%' in an NFR is what kind of criterion?",
      "options": [
        "A response time target",
        "An error budget",
        "A workload mix",
        "A resource limit"
      ],
      "correct": 3,
      "explanation": "Server-side health."
    },
    {
      "section": "Performance testing life cycle",
      "question": "What comes first in the performance testing life cycle?",
      "options": [
        "Execution",
        "Scripting",
        "Reporting",
        "Requirements and NFRs"
      ],
      "correct": 3,
      "explanation": "Agree what good looks like."
    },
    {
      "section": "Performance testing life cycle",
      "question": "What comes last in the life cycle?",
      "options": [
        "Requirements",
        "Workload model",
        "Retest",
        "Scripting"
      ],
      "correct": 2,
      "explanation": "Prove the fix worked."
    },
    {
      "section": "Performance testing life cycle",
      "question": "Which step follows execution?",
      "options": [
        "Requirements",
        "Monitoring and analysis",
        "Workload model",
        "Environment setup"
      ],
      "correct": 1,
      "explanation": "Watch and analyze results."
    },
    {
      "section": "Performance testing life cycle",
      "question": "Why is a production-like test environment important?",
      "options": [
        "It is cheaper",
        "JMeter requires it",
        "It removes the need for NFRs",
        "Results on very different environments don't reflect production"
      ],
      "correct": 3,
      "explanation": "Representative results."
    },
    {
      "section": "Performance testing life cycle",
      "question": "What happens after report and tuning?",
      "options": [
        "Delete scripts",
        "Start requirements again only",
        "Retest",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Confirm improvement."
    },
    {
      "section": "Performance testing life cycle",
      "question": "Where does test data fit?",
      "options": [
        "After scripting, before execution",
        "After reporting",
        "Before requirements",
        "It is not needed"
      ],
      "correct": 0,
      "explanation": "Enough realistic data for every user."
    },
    {
      "section": "Groovy warm-up",
      "question": "In Groovy, what does \"${tps * (1 + 4)}\" do inside a double-quoted string?",
      "options": [
        "Prints it literally",
        "Throws an error",
        "Creates a variable",
        "Evaluates the expression into the string"
      ],
      "correct": 3,
      "explanation": "GString interpolation."
    },
    {
      "section": "Groovy warm-up",
      "question": "What does assert flows.values().sum() == 100 check?",
      "options": [
        "That there are 100 flows",
        "That users equal 100",
        "That TPS is 100",
        "That the workload mix adds up to 100%"
      ],
      "correct": 3,
      "explanation": "Sanity check on percentages.",
      "code": "def flows = [browse: 60, search: 25, cart: 10, checkout: 5]\nassert flows.values().sum() == 100"
    },
    {
      "section": "Groovy warm-up",
      "question": "What does flows.each { name, pct -> ... } iterate over?",
      "options": [
        "Only keys",
        "Only the first entry",
        "Each key and value in the map",
        "Characters of a string"
      ],
      "correct": 2,
      "explanation": "Map iteration with two parameters."
    },
    {
      "section": "Groovy warm-up",
      "question": "How is Groovy described in the course?",
      "options": [
        "A database",
        "A CSS framework",
        "A load generator",
        "Java with less typing"
      ],
      "correct": 3,
      "explanation": "Concise JVM language."
    },
    {
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "Which practice app does the lab suggest running in Docker?",
      "options": [
        "Production banking site",
        "Google.com",
        "Your competitor's shop",
        "OWASP Juice Shop"
      ],
      "correct": 3,
      "explanation": "docker run bkimminich/juice-shop."
    },
    {
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "Which test types must the strategy include at least?",
      "options": [
        "Only spike",
        "Only baseline",
        "Load, stress and soak",
        "Only volume"
      ],
      "correct": 2,
      "explanation": "Core set."
    },
    {
      "section": "Hands-on lab: write a test strategy for a sample shop",
      "question": "How many NFRs does the lab ask you to write?",
      "options": [
        "1",
        "20",
        "None",
        "4"
      ],
      "correct": 3,
      "explanation": "In pass/fail format."
    },
    {
      "section": "Interview questions",
      "question": "How do you decide the number of virtual users?",
      "options": [
        "Always use 100",
        "Ask the developer",
        "Use the number of servers",
        "From the workload model and Little's Law, not by guessing"
      ],
      "correct": 3,
      "explanation": "Data-driven."
    },
    {
      "section": "Interview questions",
      "question": "What do you need before scripting?",
      "options": [
        "Only JMeter installed",
        "Only a deadline",
        "Only the UI design",
        "Agreed NFRs, top flows with mix, a production-like environment, test data and monitoring"
      ],
      "correct": 3,
      "explanation": "Preparation checklist."
    },
    {
      "section": "Little's Law",
      "question": "Target 200 TPS, 0.5 s response, 1.5 s think. Users needed?",
      "options": [
        "200",
        "300",
        "100",
        "400"
      ],
      "correct": 3,
      "explanation": "200 × 2 = 400."
    },
    {
      "section": "Little's Law",
      "question": "Users 100, response 0.5 s, think 0. Max throughput?",
      "options": [
        "200 TPS",
        "100 TPS",
        "50 TPS",
        "500 TPS"
      ],
      "correct": 0,
      "explanation": "100 / 0.5 = 200."
    },
    {
      "section": "Workload model",
      "question": "Which flow mix is more realistic for a shop?",
      "options": [
        "Most users browse; few check out",
        "Everyone checks out",
        "Everyone logs out first",
        "Only admins visit"
      ],
      "correct": 0,
      "explanation": "Funnel shape."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Error rate under 1% is which kind of NFR part?",
      "options": [
        "Error threshold",
        "Throughput target",
        "Concurrency level",
        "Think time"
      ],
      "correct": 0,
      "explanation": "Reliability criterion."
    },
    {
      "section": "Workload model",
      "question": "What are think times in a workload model?",
      "options": [
        "Server processing time",
        "Network latency",
        "Pauses real users take between actions",
        "Test duration"
      ],
      "correct": 2,
      "explanation": "User behaviour."
    },
    {
      "section": "Little's Law",
      "question": "Doubling users with the same R and Z does what to throughput (if the system copes)?",
      "options": [
        "Halves it",
        "No change",
        "Doubles it",
        "Triples it"
      ],
      "correct": 2,
      "explanation": "Linear relation."
    },
    {
      "section": "Performance testing life cycle",
      "question": "When should monitoring access be arranged?",
      "options": [
        "After the report",
        "Before execution",
        "Never",
        "Only in production"
      ],
      "correct": 1,
      "explanation": "Needed during the test."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Who should agree NFRs?",
      "options": [
        "The business and technical stakeholders together",
        "Only the tester",
        "Only JMeter",
        "Nobody"
      ],
      "correct": 0,
      "explanation": "Shared targets."
    },
    {
      "section": "Workload model",
      "question": "Peak rate vs average rate: which should a load test model?",
      "options": [
        "Average",
        "Lowest",
        "Random",
        "Peak"
      ],
      "correct": 3,
      "explanation": "Systems fail at peak."
    }
  ]
};
