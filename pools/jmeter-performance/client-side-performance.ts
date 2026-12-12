import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "client-side-performance",
  "idPrefix": "jm.client",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Roughly how much of the user's wait is often server time?",
      "options": [
        "Over 90%",
        "Under 20%",
        "Exactly 50%",
        "Always 100%"
      ],
      "correct": 1,
      "explanation": "The rest is the browser."
    },
    {
      "section": "Why should you know this?",
      "question": "What happens in the browser after the response arrives?",
      "options": ["Nothing — the page is ready to show", "Download, parse, JavaScript, render", "Only a DNS lookup for the assets", "Server-side garbage collection"],
      "correct": 1,
      "explanation": "Client-side work."
    },
    {
      "section": "Why should you know this?",
      "question": "JMeter shows 300 ms responses but users say pages take 4 s. Why?",
      "options": ["JMeter's timers are inaccurate", "JMeter doesn't render or run JS", "The server reports false timings", "Users exaggerate how slow it is"],
      "correct": 1,
      "explanation": "Protocol vs browser time."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "What is Google Lighthouse?",
      "options": ["A load generator for web apps", "Scores pages, reports Core Web Vitals", "A heap dump analyser for Java", "A CI server for front-end builds"],
      "correct": 1,
      "explanation": "Client-side audit."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "How can you run Lighthouse from the command line?",
      "options": [
        "jmeter -l",
        "jcmd lighthouse",
        "npx lighthouse <url>",
        "docker run lighthouse-jmeter"
      ],
      "correct": 2,
      "explanation": "Node CLI."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Where else can Lighthouse be run?",
      "options": ["From the JMeter GUI's Tools menu", "From Eclipse MAT's reports view", "Chrome DevTools > Lighthouse", "Only inside a Grafana dashboard"],
      "correct": 2,
      "explanation": "Built into Chrome."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "What does LCP stand for?",
      "options": [
        "Lowest Click Path",
        "Largest Contentful Paint",
        "Large Cache Percentage",
        "Last Content Parsed"
      ],
      "correct": 1,
      "explanation": "Main content loaded."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good LCP threshold?",
      "options": [
        "Under 10 s",
        "Under 2.5 s",
        "Under 25 s",
        "Over 5 s"
      ],
      "correct": 1,
      "explanation": "Core Web Vital."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "What does INP stand for?",
      "options": [
        "Input Network Protocol",
        "Interaction to Next Paint",
        "Initial Node Paint",
        "Index Page"
      ],
      "correct": 1,
      "explanation": "Responsiveness."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good INP threshold?",
      "options": [
        "Under 2 s",
        "Under 200 ms",
        "Under 20 s",
        "Over 1 s"
      ],
      "correct": 1,
      "explanation": "Interactions feel instant."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "What does CLS stand for?",
      "options": [
        "Client Load Speed",
        "Cache Layer Size",
        "Core Load Score",
        "Cumulative Layout Shift"
      ],
      "correct": 3,
      "explanation": "Visual stability."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Good CLS threshold?",
      "options": [
        "Under 0.1",
        "Under 10",
        "Under 2.5",
        "Over 1"
      ],
      "correct": 0,
      "explanation": "Little layout movement."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which metrics besides Core Web Vitals should you watch?",
      "options": ["TTFB, FCP, Total Blocking Time", "GC pause time, and nothing else", "Heap size on the server only", "Thread count of the app only"],
      "correct": 0,
      "explanation": "Supporting metrics."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which Core Web Vital measures visual stability?",
      "options": [
        "LCP",
        "INP",
        "CLS",
        "TTFB"
      ],
      "correct": 2,
      "explanation": "Layout shift."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which Core Web Vital measures main content load time?",
      "options": [
        "CLS",
        "LCP",
        "INP",
        "TBT"
      ],
      "correct": 1,
      "explanation": "Largest element."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Which Core Web Vital measures responsiveness to clicks?",
      "options": [
        "INP",
        "LCP",
        "CLS",
        "FCP"
      ],
      "correct": 0,
      "explanation": "Interaction delay."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "TTFB measures what?",
      "options": ["Time to the first response byte", "Time until the page fully renders", "Total layout shift during load", "Time until JavaScript is parsed"],
      "correct": 0,
      "explanation": "Server + network."
    },
    {
      "section": "Common fixes",
      "question": "Which is a common client-side fix?",
      "options": [
        "Add more database indexes only",
        "Compress and resize images",
        "Increase JMeter threads",
        "Disable HTTPS"
      ],
      "correct": 1,
      "explanation": "Smaller downloads."
    },
    {
      "section": "Common fixes",
      "question": "What does lazy loading do?",
      "options": ["Loads everything up front", "Disables images on mobile", "Loads offscreen content on demand", "Caches pages on the server"],
      "correct": 2,
      "explanation": "Defer offscreen content."
    },
    {
      "section": "Common fixes",
      "question": "Why set cache headers?",
      "options": ["To increase server load", "So browsers reuse static files", "To force fresh downloads", "It's only for SEO"],
      "correct": 1,
      "explanation": "Caching."
    },
    {
      "section": "Common fixes",
      "question": "How does a CDN help?",
      "options": ["It replaces the database", "It records test scripts", "Serves files from near users", "It runs the JMeter load"],
      "correct": 2,
      "explanation": "Edge delivery."
    },
    {
      "section": "Common fixes",
      "question": "Why minify and split JavaScript bundles?",
      "options": ["To add new features faster", "To slow down the first paint", "Less code to download and parse", "HTTP requires split bundles"],
      "correct": 2,
      "explanation": "Smaller bundles."
    },
    {
      "section": "Common fixes",
      "question": "Why defer non-critical scripts?",
      "options": ["So main content renders first", "To block analytics scripts", "To increase blocking time", "To skip browser caching"],
      "correct": 0,
      "explanation": "Prioritize rendering."
    },
    {
      "section": "Common fixes",
      "question": "A marketing tag adds 2 s to every page. What fix applies?",
      "options": ["Add more server threads", "Increase the JVM heap", "Disable the CDN for pages", "Cut or defer third-party tags"],
      "correct": 3,
      "explanation": "Third-party cost."
    },
    {
      "section": "WebDriver Sampler",
      "question": "What does the WebDriver Sampler do?",
      "options": ["Drives a real browser in JMeter", "Sends raw TCP packets to the server", "Analyses heap dumps from the app", "Builds the HTML dashboard report"],
      "correct": 0,
      "explanation": "Real browser timing."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Why run only a few browser users alongside protocol users?",
      "options": ["Browsers are heavy; a few measure real page time", "Browser users don't cost any resources", "JMeter limits browsers to one per test", "Protocol users can't run on their own"],
      "correct": 0,
      "explanation": "Hybrid test."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Which object starts timing in a WebDriver script?",
      "options": ["prev.getSampleResult().start()", "vars.put(\"start\", System.nanoTime())", "SampleResult.setStartTime(now)", "WDS.sampleResult.sampleStart()"],
      "correct": 3,
      "explanation": "WebDriver Sampler API."
    },
    {
      "section": "WebDriver Sampler",
      "question": "What does WDS.browser.get(url) do?",
      "options": ["Downloads a file", "Opens the URL", "Starts JMeter", "Sends a query"],
      "correct": 1,
      "explanation": "Navigate."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Which language do older WebDriver Sampler versions use?",
      "options": [
        "JavaScript",
        "Groovy",
        "Python",
        "C#"
      ],
      "correct": 0,
      "explanation": "Newer versions support Groovy."
    },
    {
      "section": "WebDriver Sampler",
      "question": "What does WDS.sampleResult.sampleEnd() do?",
      "options": ["Stops the sample timer", "Closes JMeter", "Clears the cookies", "Logs the user out"],
      "correct": 0,
      "explanation": "End timing."
    },
    {
      "section": "Groovy: record server timing as a metric",
      "question": "Which header does the snippet read?",
      "options": [
        "Server-Timing",
        "Content-Type",
        "Set-Cookie",
        "Accept"
      ],
      "correct": 0,
      "explanation": "db;dur value."
    },
    {
      "section": "Groovy: record server timing as a metric",
      "question": "What does db;dur=123 represent?",
      "options": ["123 database users", "HTTP status 123", "123 ms of DB time", "123 bytes of data"],
      "correct": 2,
      "explanation": "Server-Timing entry."
    },
    {
      "section": "Groovy: record server timing as a metric",
      "question": "prev.getResponseHeaders() returns?",
      "options": ["The headers as text", "The response body", "The request URL", "Only the cookies"],
      "correct": 0,
      "explanation": "Headers."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "When is Lighthouse run in the lab?",
      "options": ["Only after the test ends", "At no load, then at 100 users", "Never during the lab", "Only at 1,000 users"],
      "correct": 1,
      "explanation": "Compare under load."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "Which metrics does the lab compare?",
      "options": ["LCP and Total Blocking Time", "Heap size and GC pauses", "TPS and error rate", "Threads and loop counts"],
      "correct": 0,
      "explanation": "Client metrics."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "How many browser users does the WebDriver Sampler use in the lab?",
      "options": [
        "200",
        "2",
        "0",
        "1,000"
      ],
      "correct": 1,
      "explanation": "Few browsers."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "What does the WebDriver comparison show?",
      "options": ["CPU vs memory use", "Browser vs protocol time", "Heap vs GC time", "Two servers compared"],
      "correct": 1,
      "explanation": "Gap between them."
    },
    {
      "section": "Interview questions",
      "question": "Server-side vs client-side performance?",
      "options": ["They're the same thing, measured twice", "Client-side is the database's share of time", "Server builds it; browser renders after", "Server-side is the browser's rendering time"],
      "correct": 2,
      "explanation": "Interview answer."
    },
    {
      "section": "Interview questions",
      "question": "Why can a JMeter result look fast while users complain?",
      "options": [
        "JMeter doesn't render or run JavaScript",
        "JMeter caches everything",
        "Users have slow computers only",
        "JMeter adds delay"
      ],
      "correct": 0,
      "explanation": "Missing client time."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Total Blocking Time relates to what?",
      "options": ["Disk writes", "Network packets", "Server threads", "Long main-thread tasks"],
      "correct": 3,
      "explanation": "JS blocking."
    },
    {
      "section": "Common fixes",
      "question": "Which fix reduces CLS?",
      "options": ["Add more threads", "Increase the heap", "Remove cache headers", "Reserve image space"],
      "correct": 3,
      "explanation": "Stable layout."
    },
    {
      "section": "Common fixes",
      "question": "Which fix improves LCP?",
      "options": ["Add more listeners", "Disable compression", "Load all JS first", "Preload the main image"],
      "correct": 3,
      "explanation": "Faster main content."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "FCP stands for?",
      "options": [
        "Final Cache Pass",
        "First Contentful Paint",
        "Full Content Parse",
        "First Click Path"
      ],
      "correct": 1,
      "explanation": "First content shown."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Which plugin provides the WebDriver Sampler?",
      "options": ["Core JMeter, by default", "Eclipse MAT's extensions", "JMeter Plugins (Plugins Manager)", "Lighthouse CLI's plugins"],
      "correct": 2,
      "explanation": "Plugin."
    },
    {
      "section": "Why should you know this?",
      "question": "Why measure client-side performance under load?",
      "options": ["Page time can degrade beyond protocol numbers", "It never changes as load increases", "To load test the database directly", "To reduce the number of users needed"],
      "correct": 0,
      "explanation": "Combined view."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "Who defines Core Web Vitals?",
      "options": [
        "Apache",
        "Google",
        "Oracle",
        "Microsoft"
      ],
      "correct": 1,
      "explanation": "web.dev."
    },
    {
      "section": "Common fixes",
      "question": "Image compression mainly helps which phase?",
      "options": [
        "Server GC",
        "Download",
        "Database queries",
        "Thread scheduling"
      ],
      "correct": 1,
      "explanation": "Smaller bytes."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "Lighthouse during load shows LCP rising. What does it mean?",
      "options": ["Lighthouse is broken under load", "The CDN got faster during the run", "Nothing — LCP varies randomly", "Server slowness is reaching users' pages"],
      "correct": 3,
      "explanation": "Combined effect."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Selenium is used for what?",
      "options": [
        "Parsing heap dumps",
        "Streaming metrics",
        "Building JTLs",
        "Automating a real browser"
      ],
      "correct": 3,
      "explanation": "Browser automation."
    },
    {
      "section": "Common fixes",
      "question": "Splitting JS bundles helps because…",
      "options": ["It adds more code to each page", "It disables browser caching", "It speeds up the database", "Pages load only what they need"],
      "correct": 3,
      "explanation": "Code splitting."
    }
  ]
};
