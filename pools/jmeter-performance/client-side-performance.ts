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
      "options": [
        "Nothing",
        "Downloading, parsing, JavaScript and rendering",
        "Only DNS lookup",
        "Server GC"
      ],
      "correct": 1,
      "explanation": "Client-side work."
    },
    {
      "section": "Why should you know this?",
      "question": "JMeter shows 300 ms responses but users say pages take 4 s. Why?",
      "options": [
        "JMeter is broken",
        "JMeter doesn't render pages or run JavaScript",
        "The server is lying",
        "Users exaggerate"
      ],
      "correct": 1,
      "explanation": "Protocol vs browser time."
    },
    {
      "section": "Lighthouse and Core Web Vitals",
      "question": "What is Google Lighthouse?",
      "options": [
        "A load generator",
        "A tool that scores pages and reports Core Web Vitals",
        "A heap analyzer",
        "A CI server"
      ],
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
      "options": [
        "JMeter GUI",
        "Eclipse MAT",
        "Chrome DevTools > Lighthouse",
        "Grafana only"
      ],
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
      "options": [
        "TTFB, FCP and Total Blocking Time",
        "GC pause only",
        "Heap size only",
        "Thread count only"
      ],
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
      "options": [
        "Time to first byte of the response",
        "Time to full render",
        "Layout shift",
        "JavaScript size"
      ],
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
      "options": [
        "Loads everything up front",
        "Disables images",
        "Loads below-the-fold content only when needed",
        "Caches the server"
      ],
      "correct": 2,
      "explanation": "Defer offscreen content."
    },
    {
      "section": "Common fixes",
      "question": "Why set cache headers?",
      "options": [
        "To increase load",
        "So browsers reuse static files instead of downloading again",
        "To break the page",
        "For SEO only"
      ],
      "correct": 1,
      "explanation": "Caching."
    },
    {
      "section": "Common fixes",
      "question": "How does a CDN help?",
      "options": [
        "It replaces the database",
        "It records scripts",
        "Serves static files from locations near users",
        "It runs JMeter"
      ],
      "correct": 2,
      "explanation": "Edge delivery."
    },
    {
      "section": "Common fixes",
      "question": "Why minify and split JavaScript bundles?",
      "options": [
        "To add features",
        "To slow the page",
        "Less code to download and parse up front",
        "Required by HTTP"
      ],
      "correct": 2,
      "explanation": "Smaller bundles."
    },
    {
      "section": "Common fixes",
      "question": "Why defer non-critical scripts?",
      "options": [
        "So the main content renders first",
        "To break analytics",
        "To increase TBT",
        "To skip caching"
      ],
      "correct": 0,
      "explanation": "Prioritize rendering."
    },
    {
      "section": "Common fixes",
      "question": "A marketing tag adds 2 s to every page. What fix applies?",
      "options": [
        "Add threads",
        "Increase heap",
        "Disable the CDN",
        "Reduce or defer third-party tags"
      ],
      "correct": 3,
      "explanation": "Third-party cost."
    },
    {
      "section": "WebDriver Sampler",
      "question": "What does the WebDriver Sampler do?",
      "options": [
        "Drives a real browser (Selenium) inside JMeter",
        "Sends raw TCP",
        "Analyzes heap dumps",
        "Builds reports"
      ],
      "correct": 0,
      "explanation": "Real browser timing."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Why run only a few browser users alongside protocol users?",
      "options": [
        "Browsers are heavy; a few measure real page time while protocol users create load",
        "Browsers are free",
        "JMeter limits browsers to 1",
        "Protocol users can't run alone"
      ],
      "correct": 0,
      "explanation": "Hybrid test."
    },
    {
      "section": "WebDriver Sampler",
      "question": "Which object starts timing in a WebDriver script?",
      "options": [
        "prev.start()",
        "vars.timer()",
        "log.start()",
        "WDS.sampleResult.sampleStart()"
      ],
      "correct": 3,
      "explanation": "WebDriver Sampler API."
    },
    {
      "section": "WebDriver Sampler",
      "question": "What does WDS.browser.get(url) do?",
      "options": [
        "Downloads a file",
        "Opens the URL in the browser",
        "Starts JMeter",
        "Sends a JDBC query"
      ],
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
      "options": [
        "Stops the timer for the sample",
        "Closes JMeter",
        "Clears cookies",
        "Logs out"
      ],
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
      "options": [
        "123 database users",
        "HTTP status 123",
        "Database time of 123 ms reported by the app",
        "123 bytes"
      ],
      "correct": 2,
      "explanation": "Server-Timing entry."
    },
    {
      "section": "Groovy: record server timing as a metric",
      "question": "prev.getResponseHeaders() returns?",
      "options": [
        "The response headers as text",
        "The body",
        "The URL",
        "Cookies only"
      ],
      "correct": 0,
      "explanation": "Headers."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "When is Lighthouse run in the lab?",
      "options": [
        "Only after the test",
        "With no load and again during the 100-user step",
        "Never",
        "Only at 1,000 users"
      ],
      "correct": 1,
      "explanation": "Compare under load."
    },
    {
      "section": "Hands-on lab: client side under load",
      "question": "Which metrics does the lab compare?",
      "options": [
        "LCP and Total Blocking Time",
        "Heap and GC",
        "TPS and errors",
        "Threads and loops"
      ],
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
      "options": [
        "CPU vs memory",
        "Real browser time vs protocol-level time",
        "Heap vs GC",
        "Two servers"
      ],
      "correct": 1,
      "explanation": "Gap between them."
    },
    {
      "section": "Interview questions",
      "question": "Server-side vs client-side performance?",
      "options": [
        "They're the same",
        "Client-side is DB time",
        "Server-side is producing the response; client-side is what the browser does after",
        "Server-side is rendering"
      ],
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
      "options": [
        "Disk writes",
        "Network packets",
        "Server threads",
        "Main-thread blocking by long tasks"
      ],
      "correct": 3,
      "explanation": "JS blocking."
    },
    {
      "section": "Common fixes",
      "question": "Which fix reduces CLS?",
      "options": [
        "Add more threads",
        "Increase heap",
        "Remove cache headers",
        "Reserve space for images and ads"
      ],
      "correct": 3,
      "explanation": "Stable layout."
    },
    {
      "section": "Common fixes",
      "question": "Which fix improves LCP?",
      "options": [
        "Add more listeners",
        "Disable compression",
        "Load all JS first",
        "Optimize and preload the main image"
      ],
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
      "options": [
        "It's in core JMeter by default",
        "Eclipse MAT",
        "JMeter Plugins (installed via Plugins Manager)",
        "Lighthouse"
      ],
      "correct": 2,
      "explanation": "Plugin."
    },
    {
      "section": "Why should you know this?",
      "question": "Why measure client-side performance under load?",
      "options": [
        "Real page time can degrade under load beyond protocol timings",
        "It never changes",
        "To test the database",
        "To reduce users"
      ],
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
      "options": [
        "Lighthouse is broken",
        "The CDN is faster",
        "Nothing",
        "Server slowness under load is reaching the user's page experience"
      ],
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
      "options": [
        "It adds more code",
        "It disables caching",
        "It speeds the database",
        "Pages load only the code they need"
      ],
      "correct": 3,
      "explanation": "Code splitting."
    }
  ]
};
