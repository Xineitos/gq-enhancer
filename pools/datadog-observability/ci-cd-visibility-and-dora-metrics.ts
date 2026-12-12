import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "ci-cd-visibility-and-dora-metrics",
  "idPrefix": "dd.dora",
  "questions": ([
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does CI Visibility show?",
      "options": ["Pipelines, jobs and steps with timing and failures", "Only the production traces from each deploy", "Only the billing for CI usage per pipeline", "Only the logs written by each CI job"],
      "correct": 0,
      "explanation": "Pipeline insight."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Which CI providers does CI Visibility support?",
      "options": ["Only Jenkins, through its plugin", "Only GitHub, through a GitHub App", "GitHub Actions, GitLab, Jenkins, etc.", "None — it only reads build logs"],
      "correct": 2,
      "explanation": "Providers."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does CI Visibility help you find?",
      "options": ["Slow and flaky jobs and steps", "Memory leaks in production services", "DNS issues between build agents", "Billing errors in CI usage"],
      "correct": 0,
      "explanation": "Quiz answer."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "What does Test Optimization report?",
      "options": ["CPU usage of each test runner", "Each test's result and flakiness across runs", "Only logs from each test run", "Nothing beyond pass or fail totals"],
      "correct": 1,
      "explanation": "Test insight."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "How does Test Optimization work for Java?",
      "options": ["It doesn't support Java tests", "It only supports Python tests", "Only by emailing test reports", "Via the same Java tracer"],
      "correct": 3,
      "explanation": "Tracer."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "A test fails one run in ten. What flags it?",
      "options": ["Watchdog anomaly detection", "Real User Monitoring sessions", "Synthetics browser tests", "Test Optimization flakiness detection"],
      "correct": 3,
      "explanation": "Flaky test."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Builds take 25 minutes. What finds the slow step?",
      "options": [
        "DBM",
        "Profiler",
        "RUM",
        "CI Visibility"
      ],
      "correct": 3,
      "explanation": "Pipeline breakdown."
    },
    {
      "section": "DORA metrics",
      "question": "Name the four DORA metrics.",
      "options": ["Deploy frequency, lead time, change failure rate, restore time", "CPU, RAM, disk and network usage on build servers", "Logs, metrics, traces and profiles from each service", "Speed, cost, scope and quality of each project"],
      "correct": 0,
      "explanation": "Delivery metrics."
    },
    {
      "section": "DORA metrics",
      "question": "What does deployment frequency measure?",
      "options": ["How long each build takes", "How often you ship to production", "How many tests pass per run", "How long servers stay up"],
      "correct": 1,
      "explanation": "Cadence."
    },
    {
      "section": "DORA metrics",
      "question": "What does lead time for changes measure?",
      "options": [
        "Incident to recovery",
        "Build duration only",
        "Commit to production",
        "Code review count"
      ],
      "correct": 2,
      "explanation": "Speed of delivery."
    },
    {
      "section": "DORA metrics",
      "question": "What does change failure rate measure?",
      "options": ["Deploys that cause an incident", "Builds that fail on the main branch", "Tests that fail in a pipeline run", "Errors returned per request served"],
      "correct": 0,
      "explanation": "Stability."
    },
    {
      "section": "DORA metrics",
      "question": "What does time to restore service measure?",
      "options": [
        "Commit to deploy",
        "Incident to recovery",
        "Build time",
        "Test time"
      ],
      "correct": 1,
      "explanation": "Recovery."
    },
    {
      "section": "DORA metrics",
      "question": "Elite deployment frequency?",
      "options": ["On demand, many per day", "Once a year, after a release review", "Monthly, at the end of each sprint", "Never, with continuous delivery off"],
      "correct": 0,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Elite lead time for changes?",
      "options": [
        "Under one day",
        "Six months",
        "One year",
        "One quarter"
      ],
      "correct": 0,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Elite change failure rate?",
      "options": ["80% of deploys cause incidents", "50% of deploys cause incidents", "Low, roughly 0 to 15%", "100% of deploys need a fix"],
      "correct": 2,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Elite time to restore service?",
      "options": [
        "One month",
        "One week",
        "Under one hour",
        "One year"
      ],
      "correct": 2,
      "explanation": "Elite."
    },
    {
      "section": "DORA metrics",
      "question": "Which two event types does Datadog need for change failure rate?",
      "options": [
        "Logs and metrics",
        "Hosts and tags",
        "Traces and profiles",
        "Deployments and incidents"
      ],
      "correct": 3,
      "explanation": "Quiz answer."
    },
    {
      "section": "DORA metrics",
      "question": "Where do deployment events come from?",
      "options": ["CI or the datadog-ci CLI", "Emails sent to the release manager", "RUM sessions after each release", "DNS changes made by each deploy"],
      "correct": 0,
      "explanation": "Deploy events."
    },
    {
      "section": "DORA metrics",
      "question": "Where do incidents come from?",
      "options": ["Datadog Incident Management or PagerDuty", "The billing page for each team", "The Host Map, from host restarts", "Continuous profiles of each service"],
      "correct": 0,
      "explanation": "Incident sources."
    },
    {
      "section": "DORA metrics",
      "question": "What else does Datadog use to compute DORA?",
      "options": [
        "DNS logs",
        "CPU temperature",
        "Git metadata",
        "CSS"
      ],
      "correct": 2,
      "explanation": "Commits."
    },
    {
      "section": "DORA metrics",
      "question": "Leadership asks if delivery got faster. What answers it?",
      "options": [
        "CPU graphs",
        "Log volume",
        "Host count",
        "DORA metrics"
      ],
      "correct": 3,
      "explanation": "Data."
    },
    {
      "section": "DORA metrics",
      "question": "Which metric improves when you shrink batch size?",
      "options": ["Lead time for changes (and deployment frequency)", "Change failure rate always gets worse", "Nothing — batch size has no effect", "The number of hosts in production"],
      "correct": 0,
      "explanation": "Smaller changes."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Which CI runs in the lab?",
      "options": ["Jenkins only, with a freestyle job", "No CI — builds are run by hand", "GitHub Actions running mvn test and a build", "Manual builds uploaded to S3"],
      "correct": 2,
      "explanation": "Lab CI."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do you connect GitHub in Datadog?",
      "options": ["Logs > Pipelines > Add GitHub source", "APM > Services > Connect repository", "Software Delivery > CI Visibility > Add GitHub", "Host Map > Settings > Add GitHub"],
      "correct": 2,
      "explanation": "Setup path."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "What do you do on purpose in the lab?",
      "options": [
        "Delete the repo",
        "Make one test fail",
        "Disable CI",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "See failures."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Which command marks a deployment?",
      "options": ["datadog-ci dora deployment", "git push --force to main", "mvn deploy without arguments", "kubectl apply -f deploy.yaml"],
      "correct": 0,
      "explanation": "Deploy event."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do DD_API_KEY and service/env come from in the workflow?",
      "options": [
        "Hard-coded",
        "Public README",
        "Commit messages",
        "Repository secrets"
      ],
      "correct": 3,
      "explanation": "Secrets."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Where do you check results after marking deployments?",
      "options": [
        "The DORA page",
        "Host Map",
        "Profiles",
        "Notebooks"
      ],
      "correct": 0,
      "explanation": "DORA view."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Why track flaky tests?",
      "options": ["They're harmless, if a little noisy", "They make the CI pipeline run faster", "They waste time and hide real failures", "They're required for test coverage"],
      "correct": 2,
      "explanation": "Reliability."
    },
    {
      "section": "DORA metrics",
      "question": "Change failure rate high and time to restore long suggests?",
      "options": ["Elite delivery performance overall", "Unstable releases and slow recovery", "Nothing meaningful about delivery", "A near-perfect CI pipeline setup"],
      "correct": 1,
      "explanation": "Interpretation."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Which view shows duration per pipeline step?",
      "options": ["CI Visibility pipeline view", "The Host Map, grouped by job", "RUM session replays", "Database Monitoring samples"],
      "correct": 0,
      "explanation": "Step timings."
    },
    {
      "section": "DORA metrics",
      "question": "Is DORA about code quality or delivery?",
      "options": ["Only code style and linting rules", "Delivery speed and stability", "Only security scans in pipelines", "Only the cost of running CI"],
      "correct": 1,
      "explanation": "Delivery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Test Impact Analysis does what?",
      "options": ["Runs only tests affected by a change", "Runs every test twice per change", "Deletes tests that rarely fail", "Writes new tests for each change"],
      "correct": 0,
      "explanation": "Faster CI."
    },
    {
      "section": "DORA metrics",
      "question": "Deploying once a quarter affects which DORA metric?",
      "options": [
        "Deployment frequency (low)",
        "Time to restore only",
        "None",
        "Host count"
      ],
      "correct": 0,
      "explanation": "Cadence."
    },
    {
      "section": "DORA metrics",
      "question": "Long code review queues hurt which metric?",
      "options": [
        "Change failure rate only",
        "Lead time for changes",
        "Host count",
        "None"
      ],
      "correct": 1,
      "explanation": "Waiting."
    },
    {
      "section": "DORA metrics",
      "question": "Fast rollbacks improve which metric?",
      "options": [
        "Time to restore service",
        "Deployment frequency only",
        "Lead time only",
        "None"
      ],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Why see failure rate per job?",
      "options": ["To charge each team for its CI", "There's no real reason to", "To find unreliable stages to fix first", "To decide which jobs to delete"],
      "correct": 2,
      "explanation": "Prioritization."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "Why run the workflow several times?",
      "options": ["To use up the spare CI minutes", "To build data on durations and failures", "It's required by GitHub Actions", "So old runs can be deleted later"],
      "correct": 1,
      "explanation": "History."
    },
    {
      "section": "DORA metrics",
      "question": "Which data links a deploy to the commit it shipped?",
      "options": [
        "Git metadata",
        "CPU metrics",
        "DNS logs",
        "RUM"
      ],
      "correct": 0,
      "explanation": "Traceability."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Datadog can trace CI tests with which tool for Java?",
      "options": ["Lighthouse, run in the browser", "Eclipse MAT, on heap dumps", "jcmd, attached to the build JVM", "The Java tracer attached during mvn test"],
      "correct": 3,
      "explanation": "Tracer in CI."
    },
    {
      "section": "DORA metrics",
      "question": "Why measure all four DORA metrics together?",
      "options": ["Speed and stability must be balanced", "Only one of them really matters", "They measure the same thing", "To increase monitoring cost"],
      "correct": 0,
      "explanation": "Balance."
    },
    {
      "section": "DORA metrics",
      "question": "Elite teams with many daily deploys usually keep failure rate?",
      "options": [
        "Low",
        "Very high",
        "100%",
        "Unmeasured"
      ],
      "correct": 0,
      "explanation": "Speed with stability."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "A pipeline step suddenly doubles in duration. What spots it?",
      "options": ["Watchdog for RUM sessions", "Database Monitoring samples", "CI Visibility duration trends", "The billing usage page"],
      "correct": 2,
      "explanation": "Regression."
    },
    {
      "section": "Hands-on lab: pipelines and DORA",
      "question": "What are the lab's two Java services pushed to?",
      "options": [
        "A USB stick",
        "Email",
        "Slack",
        "A GitHub repo"
      ],
      "correct": 3,
      "explanation": "Repo."
    },
    {
      "section": "DORA metrics",
      "question": "Incidents without linked deployments make which metric hard to compute?",
      "options": [
        "Change failure rate",
        "Deployment frequency",
        "Lead time",
        "None"
      ],
      "correct": 0,
      "explanation": "Linking."
    },
    {
      "section": "DORA metrics",
      "question": "Which DORA metric reflects how quickly users are unblocked after an outage?",
      "options": [
        "Lead time",
        "Deployment frequency",
        "Change failure rate",
        "Time to restore service"
      ],
      "correct": 3,
      "explanation": "Recovery."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "Why is a flaky test dangerous?",
      "options": ["It speeds up every build", "It improves test coverage", "Teams start ignoring failures", "There's no real danger"],
      "correct": 2,
      "explanation": "Trust erosion."
    },
    {
      "section": "DORA metrics",
      "question": "Which CLI sends deployment events from CI?",
      "options": [
        "kubectl",
        "datadog-ci",
        "jmeter",
        "jcmd"
      ],
      "correct": 1,
      "explanation": "CLI."
    },
    {
      "section": "CI Visibility and Test Optimization",
      "question": "CI Visibility treats pipeline runs like what?",
      "options": ["Logs only, with no structure", "Metrics only, per pipeline", "Traces with steps as spans", "Dashboards, one per pipeline"],
      "correct": 2,
      "explanation": "Trace model."
    },
    {
      "section": "DORA metrics",
      "question": "Why are DORA metrics useful to leadership?",
      "options": ["They show CPU usage for each team", "They replace OKRs entirely for teams", "There's no real reason to show them", "They measure delivery performance objectively"],
      "correct": 3,
      "explanation": "Objective data."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"CI Visibility and Test Optimization","question":"Builds take 25 minutes. Based on this CI Visibility run, what should the team speed up first?","options":["The unit tests step, since tests always run slowly","The integration tests step, about 18 of the 25 minutes","The checkout step, because every job repeats it","The package JAR step, because it runs last in the job"],"correct":1,"explanation":"CI Visibility breaks the run into steps with their durations; integration tests take 18m21s of the 25m04s run, so that is where the time goes.","code":"Pipeline build-and-test (GitHub Actions)   run #212   25m 04s\n  job build\n    step checkout              0m 12s\n    step mvn compile           2m 40s\n    step unit tests            3m 05s\n    step integration tests    18m 21s\n    step package JAR           0m 46s"},
    {"section":"CI Visibility and Test Optimization","question":"The code did not change between these runs. How does Test Optimization classify this test?","options":["A regression introduced by commit a41f9c2","A healthy test, because it passes 90% of runs","Flaky: it fails 1 run in 10 on the same code","Broken: any failure means the test is broken"],"correct":2,"explanation":"A test that passes and fails on the same code is flaky. Test Optimization tracks results across runs so the failure isn't blamed on a commit.","code":"Test: OrderServiceTest.createsOrder   commit a41f9c2 (unchanged)\nrun 101 pass   run 102 pass   run 103 pass\nrun 104 fail   run 105 pass   run 106 pass\nrun 107 pass   run 108 pass   run 109 pass\nrun 110 pass"},
    {"section":"CI Visibility and Test Optimization","question":"Which job has the worst failure rate in this CI Visibility table?","options":["integration-tests, as its 8 failures cost the most time","unit-tests, at about 3% of runs","lint, because it fails before every other job","deploy-staging, at about 23% of runs"],"correct":3,"explanation":"Failure rate is failed / runs: deploy-staging is 46/200 = 23%, far above integration-tests at 8/200 = 4%.","code":"Job                 runs   failed   avg duration\nlint                 200        2        0m 40s\nunit-tests           200        6        3m 10s\nintegration-tests    200        8       17m 50s\ndeploy-staging       200       46        1m 20s"},
    {"section":"CI Visibility and Test Optimization","question":"If these four jobs run one after another, about what share of the run does integration-tests take?","options":["About 78%","About 50%","About 25%","About 95%"],"correct":0,"explanation":"The jobs add up to 23m00s; 17m50s / 23m00s is about 78%, so it is the slow stage to work on.","code":"Job                 runs   failed   avg duration\nlint                 200        2        0m 40s\nunit-tests           200        6        3m 10s\nintegration-tests    200        8       17m 50s\ndeploy-staging       200       46        1m 20s"},
    {"section":"CI Visibility and Test Optimization","question":"How should this test history be read?","options":["Flaky, because the history has both passes and failures","A real failure that started with commit 9f00b4a","Healthy, as the passing runs outweigh the failing runs","Flaky, so it should be retried until it passes"],"correct":1,"explanation":"It passes every time on one commit and fails every time on the next, so the new code broke it. Flaky means mixed results on the same code.","code":"Test Optimization history\nTest: PaymentServiceTest.refundsOrder\ncommit 7c2e1d0   run 301 pass   run 302 pass   run 303 pass\ncommit 9f00b4a   run 304 fail   run 305 fail   run 306 fail\ncommit 9f00b4a   run 307 fail   run 308 fail"},
    {"section":"CI Visibility and Test Optimization","question":"One team uses GitLab, one uses Jenkins and one uses GitHub Actions. What can CI Visibility show?","options":["Only the GitHub Actions pipelines, through the app","Only the Jenkins pipelines, through its plugin","None of them, as it reads only production traces","The pipelines of all three teams"],"correct":3,"explanation":"CI Visibility supports GitHub Actions, GitLab, Jenkins and other providers."},
    {"section":"CI Visibility and Test Optimization","question":"Which statement about CI Visibility and Test Optimization is false?","options":["CI Visibility shows each step's duration and failure rate","Test Optimization tracks each test's flakiness over runs","A flaky test means the most recent commit broke it","Test Optimization uses the same tracer for Java tests"],"correct":2,"explanation":"A flaky test fails intermittently on the same code, so its failures are not evidence that the latest commit broke anything."},
    {"section":"CI Visibility and Test Optimization","question":"A run failed in the test job. Where do you look next to see whether those two tests are flaky?","options":["Test Optimization, at those tests' results across runs","The DORA page, at the change failure rate","The Host Map, at the build agent's CPU","CI Visibility, at the duration of the build job"],"correct":0,"explanation":"Test Optimization reports each test's result and flakiness across runs, which tells you whether a failure is new or intermittent.","code":"pipeline  ci.yml        run #88   failed   12m 30s\n  job  lint             passed\n  job  test             failed\n    step  mvn test      failed   (2 of 140 tests failed)\n  job  build            skipped"},
    {"section":"CI Visibility and Test Optimization","question":"Which test is broken rather than flaky?","options":["CartServiceTest.addsItem","PaymentServiceTest.chargesCard","InventoryTest.reservesStock","OrderServiceTest.createsOrder"],"correct":2,"explanation":"InventoryTest fails every run, which is a consistent failure. Flaky tests, like CartServiceTest, pass on some runs and fail on others.","code":"Test                              runs  passed  failed\nOrderServiceTest.createsOrder       50      50       0\nCartServiceTest.addsItem            50      43       7\nInventoryTest.reservesStock         50       0      50\nPaymentServiceTest.chargesCard      50      49       1"},
    {"section":"CI Visibility and Test Optimization","question":"Which test is the flakiest?","options":["CartServiceTest.addsItem, failing 7 of 50 runs","InventoryTest.reservesStock, failing 50 of 50","PaymentServiceTest.chargesCard, failing 1 of 50","OrderServiceTest.createsOrder, failing 0 of 50"],"correct":0,"explanation":"Flakiness is mixed results across runs. CartServiceTest fails 14% of runs; InventoryTest is not flaky, it is always failing.","code":"Test                              runs  passed  failed\nOrderServiceTest.createsOrder       50      50       0\nCartServiceTest.addsItem            50      43       7\nInventoryTest.reservesStock         50       0      50\nPaymentServiceTest.chargesCard      50      49       1"},
    {"section":"CI Visibility and Test Optimization","question":"Which three levels does CI Visibility break a CI run into?","options":["Service, resource and span","Pipeline, job and step","Host, container and process","Monitor, alert and incident"],"correct":1,"explanation":"CI Visibility shows every pipeline, job and step, with their duration and failure rate."},
    {"section":"CI Visibility and Test Optimization","question":"What does this CI Visibility excerpt show?","options":["The step is flaky and fails one run in three","The step got faster after the new commit","The changes are random noise between runs","The step roughly doubled in time from run 143"],"correct":3,"explanation":"The step held near 6 minutes and then jumped to about 14 from run 143, when the new tests were added. That makes it the slow stage to look at.","code":"step integration-tests  (last 6 runs on main)\nrun 140   6m 10s     run 141   6m 05s\nrun 142   6m 20s     run 143  13m 40s\nrun 144  13m 55s     run 145  14m 02s\nnew commit in run 143: \"add payments contract tests\""},
    {"section":"CI Visibility and Test Optimization","question":"A lead blames the last commit for a test that failed this morning. What settles whether that is fair?","options":["The test's CPU profile in the Continuous Profiler","The build agent's metrics on the Host Map","The test's pass/fail history in Test Optimization","The deployment frequency on the DORA page"],"correct":2,"explanation":"Test Optimization shows each test's results and flakiness across runs, so an intermittent failure can be told apart from one the commit caused."},
    {"section":"DORA metrics","question":"What is this service's deployment frequency for the week?","options":["5 deploys per week","15 deploys per week","7 deploys per week","3 deploys per week"],"correct":1,"explanation":"Deployment frequency counts how often you ship to production: 3+4+2+5+1 = 15 deploys. Five is only the number of days with deploys.","code":"service: orders   env: prod   week 14\nMon  3 deploys    Tue  4 deploys\nWed  2 deploys    Thu  5 deploys\nFri  1 deploy\nSat  0 deploys    Sun  0 deploys"},
    {"section":"DORA metrics","question":"What is the lead time for changes for commit b71e?","options":["3h 30m","4h 00m","6h 30m","3h 25m"],"correct":2,"explanation":"Lead time for changes runs from commit to production: 10:00 to 16:30 is 6h30m. Merge, build and staging times are intermediate points.","code":"commit b71e   committed               10:00\npull request merged                   13:00\nbuild finished                        13:25\ndeployed to staging                   14:00\ndeployed to production                16:30"},
    {"section":"DORA metrics","question":"What is the change failure rate for March?","options":["22.5%","7.5%","6%","15%"],"correct":3,"explanation":"Change failure rate is the share of deploys that cause an incident: 6 / 40 = 15%. Incidents not caused by a deploy don't count.","code":"service: checkout   month: March\ndeployments to production:              40\ndeployments linked to an incident:       6\nincidents with no linked deployment:     3\nincidents opened in March in total:      9"},
    {"section":"DORA metrics","question":"Which incidents miss the elite time to restore service?","options":["Only INC-2","INC-2 and INC-3","Only INC-3","None of them"],"correct":0,"explanation":"Elite restore time is under one hour. INC-2 took 1h30m; INC-3 crossed midnight but took only 40 minutes.","code":"service: checkout   env: prod\nincident   started    recovered\nINC-1      10:05      10:35\nINC-2      14:00      15:30\nINC-3      23:40      00:20 (next day)"},
    {"section":"DORA metrics","question":"Which of this team's metrics is NOT in the elite range?","options":["Deployment frequency","Lead time for changes","Time to restore service","Change failure rate"],"correct":3,"explanation":"Elite change failure rate is roughly 0 to 15%; 28% is well above it. Many deploys a day, under a day of lead time and under an hour to restore are all elite.","code":"DORA summary, service: cart, last 30 days\ndeployment frequency      6 per day\nlead time for changes     5 hours\nchange failure rate       28%\ntime to restore           40 minutes"},
    {"section":"DORA metrics","question":"Why does change failure rate show no data?","options":["Git metadata is missing from the deployments","No incident source, such as PagerDuty, is connected","There are not enough deployments to compute it","Change failure rate only works with GitLab pipelines"],"correct":1,"explanation":"Change failure rate needs both deployments and incidents. Incidents come from Datadog Incident Management or PagerDuty, and none is connected.","code":"DORA page, service: orders, last 30 days\ndeployment frequency      3.2 per day\nlead time for changes     7 hours\nchange failure rate       no data\ntime to restore           no data\nSources: deployments = datadog-ci (CI)   incidents = (none)"},
    {"section":"DORA metrics","question":"What is the time to restore service for INC-88?","options":["39 minutes","1 hour 20 minutes","16 minutes","31 minutes"],"correct":3,"explanation":"Time to restore runs from incident to recovery: 14:10 to 14:41 is 31 minutes. The deploy, rollback start and closing time are other points.","code":"14:02  deploy v2.3 reaches production\n14:10  error-rate monitor fires; incident INC-88 opened\n14:25  rollback started\n14:41  service recovered, error rate back to normal\n15:30  postmortem written, INC-88 closed"},
    {"section":"DORA metrics","question":"What is the change failure rate for these deploys?","options":["25%","33%","50%","0%"],"correct":1,"explanation":"Only d1–d3 were deployed to production and one of them caused an incident: 1 / 3 = 33%. A failed CI build is not a deploy.","code":"deploy   time    outcome\nd1       09:00   reached prod, no incident\nd2       11:00   reached prod, INC-12 opened 11:20, linked to d2\nd3       13:00   reached prod, no incident\nd4       15:00   build failed in CI, never reached prod"},
    {"section":"DORA metrics","question":"Which two inputs does Datadog need to work out lead time for changes?","options":["Git metadata and deployment events","Incidents and deployment events","Incidents and Git metadata","Test results and incidents"],"correct":0,"explanation":"Lead time runs from commit (Git metadata) to production (deployment events). Incidents are needed for change failure rate and restore time."},
    {"section":"DORA metrics","question":"Which statement about DORA data in Datadog is false?","options":["Deployment events can come from CI or the datadog-ci CLI","Incidents can come from Incident Management or PagerDuty","Lead time for changes runs from commit to production","Change failure rate can be worked out from deploys alone"],"correct":3,"explanation":"Change failure rate needs both deployments and incidents; deploys alone can't tell which ones caused an incident."},
    {"section":"DORA metrics","question":"Leadership asks how delivery changed this quarter. What is the fairest summary?","options":["Every metric improved, so Q2 is elite","Every metric got worse in Q2","Shipping got faster but less stable","Shipping got slower but more stable"],"correct":2,"explanation":"Deployment frequency and lead time improved, but change failure rate and restore time got worse. DORA balances speed against stability.","code":"                         Q1             Q2\ndeployment frequency     2 per week     3 per day\nlead time for changes    4 days         10 hours\nchange failure rate      12%            31%\ntime to restore          45 minutes     3 hours"},
    {"section":"DORA metrics","question":"Which team's change failure rate is in the elite range?","options":["Only alpha","Only beta","Alpha and gamma","None of them"],"correct":0,"explanation":"Alpha is 24/300 = 8%, beta 5/20 = 25% and gamma 18/90 = 20%. Only alpha is in the roughly 0–15% elite range, despite having the most incidents.","code":"window: last 30 days\nteam     deploys (30 days)   deploys that caused an incident\nalpha          300                  24\nbeta            20                   5\ngamma           90                  18"},
    {"section":"DORA metrics","question":"Which of these is NOT one of the four DORA metrics?","options":["Lead time for changes","Change failure rate","Average build duration","Time to restore service"],"correct":2,"explanation":"The four are deployment frequency, lead time for changes, change failure rate and time to restore service. Build duration is a CI Visibility figure."},
    {"section":"DORA metrics","question":"Which DORA metric can only be calculated when both deployments and incidents are present?","options":["Deployment frequency","Change failure rate","Lead time for changes","None of the four"],"correct":1,"explanation":"Change failure rate is the share of deployments that cause an incident, so it needs both kinds of data."},
    {"section":"DORA metrics","question":"Deploy d7 reaches production on Wednesday at 12:00. Which commits have an elite lead time?","options":["Only a3","a2 and a3","All three, as they shipped in one deploy","Only a1"],"correct":1,"explanation":"Elite lead time is under one day from commit to production: a2 took 18 hours and a3 3 hours, but a1 took 48 hours.","code":"deploy d7 to prod, Wed 12:00, includes:\n  commit a1   Mon 12:00\n  commit a2   Tue 18:00\n  commit a3   Wed 09:00\noutcome: healthy, no incident linked"},
    {"section":"Hands-on lab: pipelines and DORA","question":"What is wrong with this workflow step?","options":["DD_SERVICE and DD_ENV should be written out in full","The API key is hard-coded instead of a repo secret","datadog-ci needs the command dora incident instead","The step should run before mvn test in the workflow"],"correct":1,"explanation":"The lab sets DD_API_KEY, service and env from repository secrets. A key written into the workflow file is exposed to anyone who reads the repo.","code":"- name: Mark deployment\n  run: datadog-ci dora deployment\n  env:\n    DD_API_KEY: 4f2a9c0e8b7d6a5f1e2d3c4b\n    DD_SERVICE: ${{ secrets.DD_SERVICE }}\n    DD_ENV: ${{ secrets.DD_ENV }}"},
    {"section":"Hands-on lab: pipelines and DORA","question":"What is wrong with the order of these workflow steps?","options":["mvn package should run before mvn test","actions/checkout should be the last step","The deployment is marked before testing and building","Nothing, as the order of steps doesn't matter"],"correct":2,"explanation":"The lab adds the deployment marker as the final step, after mvn test and the JAR build, so only builds that went through count as deploys.","code":"steps:\n  - uses: actions/checkout@v4\n  - name: Mark deployment\n    run: datadog-ci dora deployment\n  - name: Test\n    run: mvn test\n  - name: Build JAR\n    run: mvn package"},
    {"section":"Hands-on lab: pipelines and DORA","question":"Which setting is missing from this step for it to work as the lab describes?","options":["DD_API_KEY from a repository secret","A GitHub token for the CI Visibility app","The PagerDuty service key for incidents","The mvn test command after datadog-ci"],"correct":0,"explanation":"The lab runs datadog-ci dora deployment with DD_API_KEY plus the service and env, all from repository secrets.","code":"- name: Mark deployment\n  run: datadog-ci dora deployment\n  env:\n    DD_SERVICE: ${{ secrets.DD_SERVICE }}\n    DD_ENV: ${{ secrets.DD_ENV }}"},
    {"section":"Hands-on lab: pipelines and DORA","question":"What is the order of the lab's steps?","options":["Connect GitHub, push the repo, add datadog-ci, break a test","Push the repo, connect GitHub, break a test, add datadog-ci","Add datadog-ci, push the repo, break a test, connect GitHub","Break a test, add datadog-ci, connect GitHub, push the repo"],"correct":1,"explanation":"You push the services with a workflow, connect the repo in CI Visibility, run it a few times with one failing test, then add the datadog-ci deployment step."},
    {"section":"Hands-on lab: pipelines and DORA","question":"Which part of the lab is this workflow still missing?","options":["A step that runs mvn test on each push","A step that builds the JAR with Maven","A trigger so that it runs on each push","A final datadog-ci deployment step"],"correct":3,"explanation":"The workflow already tests and builds a JAR on push. Step 4 of the lab adds a final datadog-ci dora deployment step for DORA.","code":"on: push\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: mvn test\n      - run: mvn package"},
    {"section":"Hands-on lab: pipelines and DORA","question":"Deployments are being marked, so why does this DORA view show no data?","options":["The API key is masked, so it was never sent","No incident source is connected for orders","The deploys were marked with env staging, not prod","CI Visibility was never connected to the repo"],"correct":2,"explanation":"The service and env come from the secrets, and DD_ENV is staging. The page is filtered to env:prod, where no deploys were marked.","code":"repository secrets:   DD_API_KEY=****   DD_SERVICE=orders   DD_ENV=staging\nlast workflow step:   datadog-ci dora deployment\nstep result:          exit code 0, event sent\nDORA page filter:     service:orders   env:prod\ndeployment frequency: no data"},
    {"section":"Hands-on lab: pipelines and DORA","question":"In the lab, what does the GitHub Actions workflow do before the deployment step?","options":["Deploys to Kubernetes with kubectl apply","Runs mvn test and builds a JAR","Runs a Synthetic browser test","Takes a heap dump of each service"],"correct":1,"explanation":"The lab's workflow runs mvn test and builds a JAR; the datadog-ci deployment marker is added as the final step."},
    {"section":"Hands-on lab: pipelines and DORA","question":"After making one test fail on purpose, what two things does the lab ask you to find?","options":["The cheapest runner and the longest commit","The failed run and the slowest step","The flakiest host and the oldest image","The incident and its PagerDuty owner"],"correct":1,"explanation":"Step 3 of the lab: run the workflow a few times, break one test, then find the failed run and the slowest step in CI Visibility."},
    {"section":"Hands-on lab: pipelines and DORA","question":"Which step is the slowest in this lab run, and about what share of the run does it take?","options":["mvn package, about a third","mvn test, about two-thirds","setup-java, about a quarter","mvn test, about a half"],"correct":1,"explanation":"mvn test takes 168 of the 252 seconds, which is two-thirds of the run.","code":"run #7   workflow ci.yml   success   4m 12s\n  step checkout            0m 05s\n  step setup-java          0m 31s\n  step mvn test            2m 48s\n  step mvn package         0m 39s\n  step datadog-ci dora     0m 09s"},
    {"section":"Hands-on lab: pipelines and DORA","question":"How many deployments does the DORA page count for this week?","options":["9","2","7","0"],"correct":2,"explanation":"The marker is the final step and runs only when the earlier steps pass, so only the 7 successful runs send a deployment event.","code":"workflow runs this week:         9\n  succeeded:                     7\n  failed at mvn test:            2\nlast step: datadog-ci dora deployment\n(runs only when every earlier step passed)"},
    {"section":"Hands-on lab: pipelines and DORA","question":"Which env line for the datadog-ci step follows the lab?","options":["DD_API_KEY: 4f2a9c0e8b7d6a5f1e2d3c4b","DD_API_KEY: ${{ github.sha }}","DD_API_KEY: ${{ secrets.DD_API_KEY }}","DD_API_KEY: ${{ github.actor }}"],"correct":2,"explanation":"The lab reads DD_API_KEY from a repository secret, so the key never appears in the workflow file."},
    {"section":"Hands-on lab: pipelines and DORA","question":"CI Visibility shows no pipelines for the connected repo. What went wrong?","options":["GitHub Actions is not a supported CI provider","The workflow must run at least ten times first","The workflow runs in a repo that wasn't connected","The repo needs a datadog-ci step to show pipelines"],"correct":2,"explanation":"CI Visibility shows pipelines for the repository you connect. The workflow ran in shop-sandbox, which was never connected; datadog-ci is only for marking deployments.","code":"Software Delivery > CI Visibility > Add provider > GitHub\nconnected repository:   shop-services\nworkflow ci.yml pushed to:   shop-sandbox\nworkflow runs in shop-sandbox:   5\npipelines shown for shop-services:   none"},
  ] as SeedQuestion[]).map(retireAt([7,12,14,16,20,21,22,25,33,34,42,44,47,48,49])),
};
