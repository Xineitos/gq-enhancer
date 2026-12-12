import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "workload-modelling-little-s-law-and-nfrs",
  "idPrefix": "jm.workload",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Little's Law","question":"How many virtual users does this test need?","options":["400 users","40 users","360 users","85 users"],"correct":0,"explanation":"N = 80 × (0.5 + 4.5) = 80 × 5 = 400; 40 forgets the think time and 360 forgets the response time.","code":"NFR sheet, search service\n  Target throughput:   80 TPS\n  Response time:       0.5 s\n  Think time:          4.5 s\n  Formula:             N = X × (R + Z)"},
    {"section":"Little's Law","question":"The times in this sheet are in milliseconds. How many virtual users are needed?","options":["120,000 users","30 users","120 users","90 users"],"correct":2,"explanation":"Little's Law needs seconds: 0.75 s + 2.25 s = 3 s, and 40 × 3 = 120; plugging in milliseconds gives the absurd 120,000.","code":"Sizing input from the analytics team\n  Throughput target:   40 TPS\n  Response time:       750 ms\n  Think time:          2,250 ms\n  Users needed:        ?"},
    {"section":"Little's Law","question":"What does this Groovy script print?","options":["Users needed: 70","Users needed: 160","Users needed: 10000","Users needed: 10060"],"correct":3,"explanation":"20 × (500 + 3) = 10,060 because the response time was left in milliseconds; in seconds it is 20 × 3.5 = 70.","code":"def tps = 20\ndef responseTime = 500   // ms, copied from the report\ndef thinkTime = 3        // seconds\nprintln \"Users needed: ${tps * (responseTime + thinkTime)}\"\n// expected roughly 70"},
    {"section":"Little's Law","question":"What does this Groovy script print?","options":["Users needed: 250","Users needed: 54","Users needed: 450","Users needed: 205"],"correct":1,"explanation":"Without brackets the multiplication runs first: 50 × 1 + 4 = 54; the lesson's formula is tps * (responseTime + thinkTime) = 250.","code":"def tps = 50\ndef responseTime = 1    // seconds\ndef thinkTime = 4       // seconds\nprintln \"Users needed: ${tps * responseTime + thinkTime}\"\n// the tester expected 250"},
    {"section":"Little's Law","question":"What does this Groovy script print?","options":["Throughput: 1800 TPS","Throughput: 60 TPS","Throughput: 50 TPS","Throughput: 300 TPS"],"correct":2,"explanation":"Rearranging N = X × (R + Z) gives X = N / (R + Z) = 300 / 6 = 50 TPS.","code":"def users = 300\ndef responseTime = 1     // seconds\ndef thinkTime = 5        // seconds\ndef tps = users / (responseTime + thinkTime)\nprintln \"Throughput: ${tps} TPS\""},
    {"section":"Little's Law","question":"This run had a fixed number of users. What was the average response time?","options":["1 s","10 s","4 s","6 s"],"correct":3,"explanation":"N = X × (R + Z) gives 250 = 25 × (R + 4), so R + 4 = 10 and R = 6 s; the planned 50 TPS was only reached when R was 1 s.","code":"Results, checkout load test\n  Concurrent users (fixed):   250\n  Think time per user:        4 s\n  Measured throughput:        25 TPS\n  Response time:              ?"},
    {"section":"Little's Law","question":"Two runs used the same users and think time. Why did throughput halve?","options":["Slower responses mean each user sends fewer requests","Run B must have had half as many users running","Think time is ignored once response time goes up","Throughput always halves in the second run"],"correct":0,"explanation":"With N fixed, X = N / (R + Z): 300 / 5 = 60 and 300 / 10 = 30, so a slower system produces less throughput.","code":"Run    Users   Think   Response   Throughput\nA      300     4 s     1 s        60 TPS\nB      300     4 s     6 s        30 TPS\nSame script, same data, same mix in both runs\nFormula: N = X × (R + Z)"},
    {"section":"Little's Law","question":"A tester wants 100 TPS and sets think time to zero to use fewer users. Which statement is true?","options":["Little's Law no longer applies without think time","Fewer users, but the load stops looking like real users","More users are needed, because R + Z gets smaller","The number of users stays the same either way"],"correct":1,"explanation":"With Z = 0, N = X × R is smaller, but real users pause between actions, so the workload model's think times are lost."},
    {"section":"Workload model","question":"How many concurrent users does this analytics data give?","options":["480","80","800","28,800"],"correct":0,"explanation":"Sessions × average session minutes / 60 = 4,800 × 6 / 60 = 480 concurrent users; pages per session is not part of this formula.","code":"Peak hour (Saturday 20:00-21:00)\n  Sessions started:          4,800\n  Average session length:    6 minutes\n  Pages per session:         9\nConcurrent users = ?"},
    {"section":"Workload model","question":"What does this Groovy script print?","options":["Concurrent users: 480","Concurrent users: 80","Concurrent users: 28800","Concurrent users: 4800"],"correct":0,"explanation":"4,800 × 6 = 28,800 user-minutes in the hour, divided by 60 minutes = 480 users active at once.","code":"def sessions = 4800        // peak hour, from analytics\ndef sessionMinutes = 6     // average session length\ndef concurrent = sessions * sessionMinutes / 60\nprintln \"Concurrent users: ${concurrent}\"\n// pages per session is not needed here"},
    {"section":"Workload model","question":"What is wrong with this draft workload model?","options":["Checkout must always be the largest flow","The mix adds up to 95%, not 100%","Think times must be the same for every flow","A model may only contain two flows"],"correct":1,"explanation":"55 + 25 + 10 + 5 = 95, so 5% of the load is unassigned; a mix must add up to 100%.","code":"Flow           Mix    Think time\nBrowse         55%    5 s\nSearch         25%    4 s\nAdd to cart    10%    6 s\nCheckout        5%    8 s"},
    {"section":"Workload model","question":"Peak-hour logs show these counts. Which percentage mix should the model use?","options":["25% / 25% / 25% / 25%","36% / 15% / 6% / 3%","50% / 30% / 15% / 5%","60% / 25% / 10% / 5%"],"correct":3,"explanation":"The total is 60,000, so browse is 36,000 / 60,000 = 60%, search 25%, cart 10% and checkout 5%.","code":"Flow          Requests in peak hour\nBrowse        36,000\nSearch        15,000\nAdd to cart    6,000\nCheckout       3,000"},
    {"section":"Workload model","question":"This test passed, but production fell over the next day. What is the most likely cause?","options":["The test's mix did not match what real users do","250 users is always too many for a load test","One hour is too short for any load test","The home page should have been left out entirely"],"correct":0,"explanation":"The test hammered the home page while real users mostly searched and checked out; a workload model mixes flows in their real proportions.","code":"Test plan, release 7\n  Thread group:  250 users, 1 hour\n  Flow:          home page only, 100% of users\nProduction incident, release 7\n  Search and checkout timed out at 18:00"},
    {"section":"Workload model","question":"Which input in this list should NOT be used to size the peak load test?","options":["Item 1","Item 2","Item 3","Item 4"],"correct":1,"explanation":"The model needs the peak-hour volume; the daily average per hour would size the test far below the real peak.","code":"Data gathered for the workload model\n1. Sessions in the peak hour: 3,000\n2. Average sessions per hour across the whole day: 900\n3. Average session length: 5 minutes\n4. Flow mix: 60 / 25 / 10 / 5"},
    {"section":"Workload model","question":"Which item is the workload model still missing?","options":["The CPU limit for each flow","The name of the developer for each flow","Think times for each flow","The JMeter version to use"],"correct":2,"explanation":"A workload model gathers peak volume, the top flows, their mix, think times and data needs; think times are missing.","code":"Workload model v1\n  Peak hour volume:   3,000 sessions (from logs)\n  Top flows:          browse, search, cart, checkout\n  Mix:                60% / 25% / 10% / 5%\n  Data needs:         2,000 user accounts, 500 products"},
    {"section":"Workload model","question":"A shop has 6,000 sessions in its peak hour and an average session of 3 minutes. How many concurrent users?","options":["2,000","100","300","18,000"],"correct":2,"explanation":"6,000 × 3 / 60 = 300 concurrent users."},
    {"section":"Non-functional requirements (NFRs)","question":"Compare the results with this NFR. Which statement is correct?","options":["It fails, because CPU went over its 70% limit","It passes, because the response time target was met","It fails, because 1.7 s is too close to 2 s","It cannot be judged without the average response time"],"correct":0,"explanation":"Every part of the NFR must hold: the response time and error rate pass, but the 78% CPU breaks the resource limit.","code":"NFR-03: Login 95th percentile under 2 s at 250 concurrent users,\n        error rate under 1%, CPU under 70%\nResult, 250 users:\n  Login 95th pct:  1.7 s\n  Error rate:      0.4%\n  App CPU (peak):  78%"},
    {"section":"Non-functional requirements (NFRs)","question":"Which of these NFRs can pass or fail?","options":["A","B","C","D"],"correct":1,"explanation":"Only B has a metric, a threshold and a load level; the others use words like quick, feel and lots that cannot be measured.","code":"A. Search must be quick, even at busy times.\nB. Search 95th pct under 1.5 s at 300 concurrent users, errors under 1%.\nC. Search should feel as fast as our competitor's.\nD. Search must handle lots of users without problems.\nOnly one can be checked with a pass/fail test."},
    {"section":"Non-functional requirements (NFRs)","question":"What is this NFR missing?","options":["A metric","A threshold","A load level","A resource limit"],"correct":2,"explanation":"It has metrics, thresholds and a resource limit, but not the load at which they must hold, such as 250 concurrent users.","code":"NFR-07: Checkout 95th percentile under 3 s,\n        error rate under 1%,\n        database CPU under 70%.\nOwner: Payments team\nReview: rejected, one part missing"},
    {"section":"Non-functional requirements (NFRs)","question":"In this NFR, which part is the resource limit?","options":["95th percentile under 2 s","at 250 concurrent users","error rate under 1%","app server CPU under 70%"],"correct":3,"explanation":"A resource limit caps server use, here CPU; 250 users is the load level and the other two are metric thresholds.","code":"NFR-01: Search 95th percentile under 2 s\n        at 250 concurrent users,\n        error rate under 1%,\n        app server CPU under 70%.\nSource: agreed with business, March"},
    {"section":"Non-functional requirements (NFRs)","question":"The business says 'make sure the site is fast'. What is the best next step?","options":["Turn it into pass/fail numbers everyone agrees on","Run the biggest load JMeter can create","Report the average response time only","Skip NFRs and start scripting right away"],"correct":0,"explanation":"'The site should be fast' cannot be tested; it must become NFRs with a metric, threshold and load level that everyone agrees on."},
    {"section":"Non-functional requirements (NFRs)","question":"Which four parts does the lesson say every NFR needs (the last where it matters)?","options":["Owner, deadline, budget and test tool","Metric, threshold, load level and resource limit","Script, test data, environment and report","Flow, mix, think time and peak-hour volume"],"correct":1,"explanation":"Every NFR needs a metric, a threshold, a load level and, where it matters, a resource limit."},
    {"section":"Performance testing life cycle","question":"Which step in this project plan is in the wrong place?","options":["Requirements in week 1","Scripting before the workload model","Test data in week 4","Execution and monitoring together"],"correct":1,"explanation":"The life cycle runs requirements, workload model, test environment, then scripting; you script the flows the model chose.","code":"Week 1  Requirements and NFRs\nWeek 2  Scripting: record, correlate, parameterize\nWeek 3  Workload model: flows, mix, peak rates\nWeek 4  Test data for every user\nWeek 5  Execution and monitoring"},
    {"section":"Performance testing life cycle","question":"Which life cycle step is missing from this status report?","options":["Monitoring","Workload model","Scripting","Requirements"],"correct":0,"explanation":"Monitoring means watching the servers while the test runs; without it you cannot find bottlenecks during analysis.","code":"Status, week 6\n  NFRs agreed, workload model signed off\n  Scripts done, test data loaded\n  Load test executed at 250 users\n  We have no access to app or DB server metrics"},
    {"section":"Performance testing life cycle","question":"What should happen next, according to the life cycle?","options":["Write the requirements again","Rebuild the workload model","Run a new spike test only","Retest to prove the fix worked"],"correct":3,"explanation":"The last step is retest: after report and tuning you prove the fix worked against the NFR.","code":"Ticket PERF-118\n  Finding:   checkout 95th pct 4.2 s, NFR is 2 s\n  Cause:     missing index on orders.customer_id\n  Fix:       index added in build 7.3.1\n  Status:    closing ticket"},
    {"section":"Performance testing life cycle","question":"In the analysis step, what are the results compared against?","options":["The previous tester's opinion","The number of scripts written","The agreed NFRs","The JMeter default settings"],"correct":2,"explanation":"Analysis compares against NFRs and finds bottlenecks."},
    {"section":"Performance testing life cycle","question":"What does the lesson ask of the test environment?","options":["Production-like, with monitoring access","As small as possible to save costs","The developers' laptops, for speed","Production itself, during business hours"],"correct":0,"explanation":"Step 3 of the life cycle is a production-like test environment with monitoring access."},
    {"section":"Groovy warm-up","question":"What happens when this Groovy script runs?","options":["It prints the four flow lines, then the assert fails","It prints Mix OK after the four flow lines","It fails before printing anything","It prints the four flow lines and then 95%"],"correct":0,"explanation":"each prints all four flows first; the sum is 95, so the assert fails and Mix OK is never printed.","code":"def flows = [browse: 55, search: 25, cart: 10, checkout: 5]\nflows.each { name, pct -> println \"${name} -> ${pct}%\" }\nassert flows.values().sum() == 100\nprintln \"Mix OK\"\n// run in a Groovy console"},
    {"section":"Groovy warm-up","question":"What is the third line this Groovy script prints?","options":["search: 100 users","cart: 10 users","cart: 4 users","cart: 40 users"],"correct":3,"explanation":"The map keeps its order, so cart is third, and 400 × 10 / 100 = 40.","code":"def flows = [browse: 60, search: 25, cart: 10, checkout: 5]\ndef users = 400\nflows.each { name, pct ->\n    println \"${name}: ${users * pct / 100} users\"\n}"},
    {"section":"Groovy warm-up","question":"What is the second line this Groovy script prints?","options":["Search at 25%: 100","Search at 25%: 400","Search at 25%: 25","Search at 25%: 80"],"correct":0,"explanation":"users is 40 × (2 + 8) = 400, and 25% of 400 is 100.","code":"def tps = 40\ndef responseTime = 2     // seconds\ndef thinkTime = 8        // seconds\ndef users = tps * (responseTime + thinkTime)\nprintln \"Users: ${users}\"\nprintln \"Search at 25%: ${users * 25 / 100}\""},
    {"section":"Groovy warm-up","question":"In the lesson's warm-up, what does the line flows.each { name, pct -> println \"${name} -> ${pct}%\" } print for the cart entry?","options":["name -> pct%","cart -> 10%","[cart: 10]","cart -> 10"],"correct":1,"explanation":"Inside double quotes, ${name} and ${pct} are replaced with the entry's key and value, and the % is literal text."},
    {"section":"Groovy warm-up","question":"Where does the lesson say you can run the Groovy warm-up?","options":["Only inside a JMeter HTTP Request sampler","Only after compiling it with javac","In any Groovy console, or a JSR223 Sampler","Only in the Juice Shop container"],"correct":2,"explanation":"The lesson says to run it in any Groovy console now, or in a JSR223 Sampler later."},
    {"section":"Hands-on lab: write a test strategy for a sample shop","question":"A learner submits this week1-strategy.md. Which lab requirement is not met?","options":["The number of flows","The concurrent user calculation","The number of NFRs","The test types chosen"],"correct":3,"explanation":"The lab asks for at least load, stress and soak; this strategy has no stress or soak test.","code":"Week 1 strategy, Juice Shop\nFlows: home, search, product view, login, add to basket\nConcurrent users: 3,000 × 5 / 60 = 250\nNFRs: 4, each with metric, threshold and load level\nTest types: load and spike"},
    {"section":"Hands-on lab: write a test strategy for a sample shop","question":"What does this lab command do?","options":["Installs JMeter inside a Docker container","Starts the Juice Shop practice app in Docker","Starts Grafana to watch the test results","Runs a load test against Juice Shop"],"correct":1,"explanation":"The lab uses Juice Shop in Docker as the practice app; the command starts it, and no load is generated yet.","code":"# Step 1: start the practice app\ndocker run -d -p 3000:3000 bkimminich/juice-shop\n# Step 2: list 5 user flows\n# Step 3: work out concurrent users\n# Step 7: save week1-strategy.md in your repo"},
    {"section":"Hands-on lab: write a test strategy for a sample shop","question":"In the lab, the peak hour has 3,000 sessions. If the average session were 8 minutes instead of 5, how many concurrent users would you plan for?","options":["250","400","375","24,000"],"correct":1,"explanation":"3,000 × 8 / 60 = 400 concurrent users."},
    {"section":"Hands-on lab: write a test strategy for a sample shop","question":"Which five flows does the lab ask you to list for the sample shop?","options":["Register, logout, profile, refund and admin","Browse, spike, soak, stress and volume tests","Login, checkout, payment, invoice and delivery","Home, search, product view, login and add to basket"],"correct":3,"explanation":"The lab lists home, search, product view, login and add to basket."},
    {"section":"Interview questions","question":"A candidate answers this interview question. What is the main flaw?","options":["1,000 users is always too few for a shop","Virtual users should match the number of servers","The number should come from the workload model and Little's Law","The candidate should have asked a developer for a number"],"correct":2,"explanation":"User counts come from peak-hour volume, response time and think time through the workload model and Little's Law, not from guessing.","code":"Q: How do you decide how many virtual users to run?\nA: I usually pick 1,000. It is a round number, and if\n   the system survives 1,000 users it is probably fine.\n   If the servers are big, I double it.\n   No other inputs needed."},
    {"section":"Interview questions","question":"A shop has 20,000 users a day and about 250 active at the peak moment. Which number is the concurrent users figure?","options":["250, because they are active at the same moment","20,000, because they all use the site that day","833, the daily users spread over 24 hours","10,250, the midpoint of the two figures"],"correct":0,"explanation":"Concurrent users are active at the same moment; total users is everyone over the whole period."},
    {"section":"Interview questions","question":"Which item is NOT on the lesson's list of what you need before scripting?","options":["Agreed NFRs","The top business flows with their mix","Monitoring access","The final HTML report from a previous run"],"correct":3,"explanation":"Before scripting you need agreed NFRs, the top flows and their mix, a production-like environment, test data and monitoring access."},
    {"section":"Performance testing life cycle","question":"In which life cycle step do you record, correlate and parameterize?","options":["Workload model","Test data","Execution","Scripting"],"correct":3,"explanation":"Step 4, scripting, is where you record, correlate and parameterize the flows."},
  ] as SeedQuestion[]).map(retireAt([2,3,4,14,22,25,30,31,36,37,39,44,48,49,50])),
};
