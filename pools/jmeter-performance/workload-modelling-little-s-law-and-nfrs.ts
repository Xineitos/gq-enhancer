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
      "options": ["Throughput per second", "Number of users", "Response time", "Think time (s)"],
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
      "options": ["To choose the right scripting language", "To write the NFR document for you", "To derive user counts from targets", "To size the JMeter install itself"],
      "correct": 2,
      "explanation": "Data-driven sizing."
    },
    {
      "section": "Little's Law",
      "question": "Removing think time from a test with fixed users does what to load?",
      "options": ["Raises throughput sharply", "Lowers throughput a lot", "Has no effect on load", "Stops the test early"],
      "correct": 0,
      "explanation": "Smaller R + Z means higher X."
    },
    {
      "section": "Workload model",
      "question": "What does a workload model describe?",
      "options": ["Real flows, mix, rates and think times", "The server hardware inventory", "The team's code review process", "The UI layout and colour scheme"],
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
      "options": ["100% checkout for worst case", "60 browse, 25 search, 10 cart, 5 buy", "25% for each of four flows", "90% login, 10% everything else"],
      "correct": 1,
      "explanation": "Proportions from real traffic."
    },
    {
      "section": "Workload model",
      "question": "A test hammered the home page but production failed at checkout. What was wrong?",
      "options": ["The mix didn't match real usage", "The JMeter version was old", "Think time was set too high", "The report used wrong colours"],
      "correct": 0,
      "explanation": "Model real proportions."
    },
    {
      "section": "Workload model",
      "question": "Which data does a workload model need besides flows?",
      "options": ["Developer names per flow", "Office locations of users", "Think times and data needs", "The app's logo files"],
      "correct": 2,
      "explanation": "Plus peak rates and mix."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Which NFR is testable?",
      "options": ["Login p95 < 2 s at 250 users, < 1% errors", "Login should be fast for every user", "Users should be happy with login speed", "Login must feel smooth under load"],
      "correct": 0,
      "explanation": "Metric, threshold and load."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "What makes an NFR testable?",
      "options": ["It passes or fails against numbers", "It uses positive, clear wording", "A manager has written it", "It's long and detailed"],
      "correct": 0,
      "explanation": "Pass/fail format."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Which parts should a good NFR include?",
      "options": ["Metric, threshold, load and limits", "Only the delivery deadline", "Only the tool to be used", "Only how it should feel"],
      "correct": 0,
      "explanation": "Example includes CPU under 70%."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Rewrite 'the site should be fast' as an NFR.",
      "options": ["The site should be very fast for all", "Fast for everyone at every hour", "Faster than the release last year", "Home p95 < 2 s at 250 users, < 1% errors"],
      "correct": 3,
      "explanation": "Measurable version."
    },
    {
      "section": "Non-functional requirements (NFRs)",
      "question": "Why include a load level in an NFR?",
      "options": ["Targets only mean something at a load", "To make the requirement longer", "Because JMeter requires a load", "It's optional decoration"],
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
      "options": ["Test execution", "Scripting", "Reporting", "Requirements and NFRs"],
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
      "options": ["It's cheaper to run tests there", "JMeter requires matching hardware", "It removes the need for NFRs", "Unlike envs give unlike results"],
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
      "options": ["After scripting, before execution", "After the final report is written", "Before the requirements are agreed", "Only once the soak test has started"],
      "correct": 0,
      "explanation": "Enough realistic data for every user."
    },
    {
      "section": "Groovy warm-up",
      "question": "In Groovy, what does \"${tps * (1 + 4)}\" do inside a double-quoted string?",
      "options": ["Prints the text literally", "Throws a syntax error", "Creates a new variable", "Evaluates it into the string"],
      "correct": 3,
      "explanation": "GString interpolation."
    },
    {
      "section": "Groovy warm-up",
      "question": "What does assert flows.values().sum() == 100 check?",
      "options": ["That there are 100 flows", "That users total 100", "That TPS equals 100", "That the mix sums to 100%"],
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
      "options": ["Always use 100 users as a default", "Ask the developer for a number", "Match the number of servers", "Workload model plus Little's Law"],
      "correct": 3,
      "explanation": "Data-driven."
    },
    {
      "section": "Interview questions",
      "question": "What do you need before scripting?",
      "options": ["Only JMeter installed and working", "Only a delivery deadline", "Only the final UI design", "NFRs, mix, env, data and monitoring"],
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
      "options": ["Most browse; few check out", "Everyone checks out", "Everyone logs out first", "Only admins visit"],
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
      "options": ["Server processing time", "Network latency", "User pauses between actions", "The test duration"],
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
      "options": ["Business and tech stakeholders together", "Only the performance tester, alone", "Only the development lead, alone", "Only the product owner, alone"],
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
