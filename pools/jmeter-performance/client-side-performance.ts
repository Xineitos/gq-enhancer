import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "jmeter-performance",
  "topicSlug": "client-side-performance",
  "idPrefix": "jm.client",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What share of this user's wait is server time?","options":["7.5%","25%","40%","75%"],"correct":0,"explanation":"300 ÷ 4,000 = 7.5%. The other 3,700 ms is browser work, which is why server time is often under 20% of what users wait for.","code":"Home page, one user, timing breakdown\nServer response (what JMeter sees)   300 ms\nDownload of assets                   900 ms\nParse and JavaScript               1,600 ms\nRender                             1,200 ms\nTotal wait                         4,000 ms"},
    {"section":"Why should you know this?","question":"Why doesn't the JMeter number show this slowdown?","options":["The server got slower, but JMeter's timers are inaccurate","The tag only slows pages for users who aren't logged in","JMeter doesn't run the page's JavaScript, so the tag is invisible","JMeter's p95 hides the slowdown, but its average would show it"],"correct":2,"explanation":"Protocol-level tests don't render pages or run JavaScript, so a tag that adds two seconds in the browser never shows in JMeter. Lighthouse reveals it.","code":"Release 4.2 change: marketing tag (third-party script) on every page\nJMeter p95, GET /home         before 310 ms    after 305 ms\nUser-reported page time       before 2.1 s     after 4.1 s\nServer CPU at peak            before 41%       after 40%\nErrors                        0% in both runs"},
    {"section":"Why should you know this?","question":"You need real page times while the system is under heavy load. Which setup does the lesson suggest?","options":["Hundreds of browser users with no protocol users","A few browser users alongside hundreds of protocol users","Only protocol users, then add 20% for the browser","Lighthouse on its own, with the load test switched off"],"correct":1,"explanation":"Use case 3: run a few browser users alongside hundreds of protocol users to get real page times under load."},
    {"section":"Why should you know this?","question":"Which statement is false?","options":["Server time is often under 20% of what users wait for","The browser downloads, parses, runs JavaScript and renders","Lighthouse can reveal a slow third-party tag","A protocol-level JMeter test measures the page's render time"],"correct":3,"explanation":"JMeter at protocol level does not render pages or run JavaScript, so client-side time is the part it cannot see."},
    {"section":"Why should you know this?","question":"A page takes 5 s for users and the server part is 0.8 s. What share of the wait happens after the response?","options":["16%","52%","84%","94%"],"correct":2,"explanation":"5 − 0.8 = 4.2 s of browser work, and 4.2 ÷ 5 = 84%. The server's share is 0.8 ÷ 5 = 16%, under the 20% the lesson mentions."},
    {"section":"Lighthouse and Core Web Vitals","question":"Which Core Web Vital in this readout misses its good threshold?","options":["LCP","INP","CLS","None of them"],"correct":0,"explanation":"LCP is good under 2.5 s, so 3.1 s misses. INP 150 ms is under 200 ms and CLS 0.05 is under 0.1.","code":"Core Web Vitals readout, home page\nLCP   3.1 s\nINP   150 ms\nCLS   0.05\nScore summary from the same run"},
    {"section":"Lighthouse and Core Web Vitals","question":"Which of these readings are good?","options":["LCP and CLS","LCP and INP","None of them","LCP only"],"correct":3,"explanation":"LCP 2.4 s is under 2.5 s. INP 240 ms is over 200 ms and CLS 0.12 is over 0.1, so both miss.","code":"Core Web Vitals readout, product page\nLCP   2.4 s\nINP   240 ms\nCLS   0.12\nScore summary from the same run"},
    {"section":"Lighthouse and Core Web Vitals","question":"Which of these values would be a good CLS?","options":["80 ms","0.05","0.8","2.5 s"],"correct":1,"explanation":"CLS is good under 0.1. It is a score, not a time, so values in ms or seconds don't apply."},
    {"section":"Lighthouse and Core Web Vitals","question":"Which Core Web Vital in this Lighthouse readout needs work?","options":["Largest Contentful Paint","First Contentful Paint","Cumulative Layout Shift","None, as the score is over 50"],"correct":0,"explanation":"LCP is good under 2.5 s, so 2.9 s needs work. CLS 0.03 is under 0.1, and FCP and TBT are extra metrics to watch rather than Core Web Vitals.","code":"Lighthouse, http://localhost:3000\nPerformance score            71\nFirst Contentful Paint       1.2 s\nLargest Contentful Paint     2.9 s\nTotal Blocking Time          420 ms\nCumulative Layout Shift      0.03"},
    {"section":"Lighthouse and Core Web Vitals","question":"Which pages miss at least one good threshold?","options":["Cart only","Product, Cart and Search","Product and Cart","Home and Cart"],"correct":2,"explanation":"Product's INP (310 ms) is over 200 ms; Cart's LCP (3.4 s) is over 2.5 s and its CLS (0.21) over 0.1. Home and Search are good on all three.","code":"Page      LCP     INP      CLS\nHome      1.9 s   120 ms   0.02\nProduct   2.2 s   310 ms   0.04\nCart      3.4 s   90 ms    0.21\nSearch    2.1 s   160 ms   0.08"},
    {"section":"Lighthouse and Core Web Vitals","question":"Which three metrics are the Core Web Vitals?","options":["LCP, FCP and TTFB","LCP, INP and CLS","TTFB, TBT and CLS","FCP, INP and TBT"],"correct":1,"explanation":"The Core Web Vitals are LCP, INP and CLS. TTFB, FCP and Total Blocking Time are extra metrics to watch."},
    {"section":"Lighthouse and Core Web Vitals","question":"A page's main content appears in 1.8 s, but every button click takes 600 ms to update the screen. Which vital flags it?","options":["LCP","CLS","FCP","INP"],"correct":3,"explanation":"INP (Interaction to Next Paint) measures responsiveness and is good under 200 ms, so 600 ms misses. LCP at 1.8 s is good."},
    {"section":"Common fixes","question":"Which of the lesson's fixes applies to this page head?","options":["Compress and resize the images","Use a CDN for the stylesheet only","Defer the non-critical scripts","Lazy load the stylesheet"],"correct":2,"explanation":"Chat, ad tracking and survey scripts aren't needed to show the main content, so deferring them (and reducing third-party tags) lets the page render first.","code":"<head>\n  <script src=\"/js/chat-widget.js\"></script>\n  <script src=\"/js/ad-tracker.js\"></script>\n  <script src=\"/js/feedback-survey.js\"></script>\n  <link rel=\"stylesheet\" href=\"/css/site.css\">\n</head>"},
    {"section":"Common fixes","question":"Which pair of the lesson's fixes fits this image?","options":["Compress and resize it, and set cache headers","Lazy load it, and split the JavaScript bundles","Use a CDN, and defer the non-critical scripts","Minify it, and reduce third-party tags"],"correct":0,"explanation":"A 4.8 MB image shown at a fifth of its width should be compressed and resized, and no-store means browsers can never reuse it, so set cache headers.","code":"GET /img/hero.jpg\nStatus            200\nCache-Control     no-store\nSize              4.8 MB\nImage size        4000 × 3000, shown at 800 × 600"},
    {"section":"Common fixes","question":"Which fix does this bundle report point to?","options":["Compress and resize the images","Set longer cache headers on main.js","Reduce the number of CDN locations","Minify and split the JavaScript bundle"],"correct":3,"explanation":"One large, unminified bundle is loaded everywhere while each page uses about a fifth of it; minifying and splitting means less code to download and parse.","code":"Bundle report\nmain.js      2.4 MB (not minified)\nLoaded on    every page\nUsed on      home page   21% of the code\nUsed on      cart page   18% of the code"},
    {"section":"Common fixes","question":"Which fix suits this product list page?","options":["Set cache headers on the four visible images","Lazy load the 36 images below the fold","Defer the page's non-critical scripts","Split the JavaScript bundles by page"],"correct":1,"explanation":"36 of the 40 images are below the fold, yet all load up front. Lazy loading them leaves the bandwidth for what the user sees first.","code":"Product list page, first load\nImages requested      40\nVisible on screen     4 (above the fold)\nImage bytes           6.2 MB\nLCP                   3.8 s"},
    {"section":"Common fixes","question":"Which fix does this comparison point to?","options":["Use a CDN to serve the files near users","Add more server threads in Frankfurt","Minify the CSS and JavaScript files","Lazy load every file below the fold"],"correct":0,"explanation":"The server isn't busy; the distance to Sydney is the problem. A CDN serves static files from locations near users.","code":"Static files (images, CSS, JS) for the shop\nOrigin server             Frankfurt\nUsers in Frankfurt        first byte 40 ms\nUsers in Sydney           first byte 900 ms\nServer CPU at peak        35%"},
    {"section":"Common fixes","question":"Which of these is NOT one of the lesson's common client-side fixes?","options":["Lazy load below-the-fold content","Use a CDN","Raise the database connection pool","Defer non-critical scripts"],"correct":2,"explanation":"The common fixes are image compression, lazy loading, cache headers, a CDN, minifying and splitting bundles, deferring scripts and cutting third-party tags. A DB pool is a server-side change."},
    {"section":"WebDriver Sampler","question":"What does this sample's time measure?","options":["Loading the home page and clicking the card","Only finding and clicking the card","Loading the home page only","Nothing, because sampleStart() is not first"],"correct":1,"explanation":"Timing runs from sampleStart() to sampleEnd(). The home page loads before the timer starts, so only finding and clicking the card is measured.","code":"import org.openqa.selenium.By\n\nWDS.browser.get(\"http://localhost:3000\")\nWDS.sampleResult.sampleStart()\ndef card = WDS.browser.findElement(By.cssSelector(\"mat-card\"))\ncard.click()\nWDS.sampleResult.sampleEnd()"},
    {"section":"WebDriver Sampler","question":"Which plugin versions can run this script, and why?","options":["Older versions, because the script is JavaScript","Any version, because the language is never checked","Older versions, because it imports a Selenium class","Newer versions, because the script is Groovy"],"correct":3,"explanation":"def marks the script as Groovy, which newer plugin versions support; older versions use JavaScript.","code":"import org.openqa.selenium.By\n\nWDS.sampleResult.sampleStart()\nWDS.browser.get(\"http://localhost:3000\")\ndef card = WDS.browser.findElement(By.cssSelector(\"mat-card\"))\ncard.click()\nWDS.sampleResult.sampleEnd()"},
    {"section":"WebDriver Sampler","question":"What is wrong with this test plan?","options":["The protocol users should also use the WebDriver Sampler","The browser users need their own separate test plan","Far too many browser users; run only a few","500 protocol users is too many to run alongside"],"correct":2,"explanation":"Real browsers are heavy, so the lesson runs a few browser users alongside hundreds of protocol users to measure real page time under load.","code":"Test Plan: shop peak\nThread Group \"Protocol users\"   500 threads, HTTP Request samplers\nThread Group \"Browser users\"    400 threads, WebDriver Sampler\nDuration                        30 minutes\nGoal                            real page time under load"},
    {"section":"WebDriver Sampler","question":"Which plugin versions run this script's language?","options":["Older versions, because the script is JavaScript","Newer versions, because the script is Groovy","Newer versions, because it uses By.cssSelector","No version, because WDS only works in Python"],"correct":0,"explanation":"The var keyword and full package path mark this as JavaScript, the language older WebDriver Sampler versions use; newer versions support Groovy.","code":"WDS.sampleResult.sampleStart()\nWDS.browser.get('http://localhost:3000')\nvar card = WDS.browser.findElement(org.openqa.selenium.By.cssSelector('mat-card'))\ncard.click()\nWDS.sampleResult.sampleEnd()"},
    {"section":"WebDriver Sampler","question":"Newer WebDriver Sampler plugin versions support which scripting language?","options":["Python","Java only","C#","Groovy"],"correct":3,"explanation":"Newer plugin versions support Groovy; older ones use JavaScript."},
    {"section":"WebDriver Sampler","question":"You want to time a real browser going from the home page to a product page during a load test. Which element fits?","options":["An HTTP Request sampler with a Duration Assertion","The WebDriver Sampler plugin","A JSR223 PostProcessor reading Server-Timing","A Lighthouse run before the test starts"],"correct":1,"explanation":"The WebDriver Sampler drives a real browser (Selenium) inside JMeter, so it can time the journey under load."},
    {"section":"Groovy: record server timing as a metric","question":"What does this JSR223 PostProcessor log?","options":["02_Product db time 87 ms","02_Product db time 4 ms","02_Product db time 140 ms","02_Product db time 231 ms"],"correct":0,"explanation":"The regex looks for db;dur= and captures the digits after it, so group 1 is 87. The cache (4) and app (140) entries don't match.","code":"// Sample label: 02_Product\n// Header: Server-Timing: cache;dur=4, db;dur=87, app;dur=140\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\") }"},
    {"section":"Groovy: record server timing as a metric","question":"What does this log?","options":["03_Search db time 12.5 ms","03_Search db time 125 ms","03_Search db time 12 ms","Nothing, because 12.5 doesn't match"],"correct":2,"explanation":"(\\d+) captures digits only, so it stops at the decimal point and group 1 is 12.","code":"// Sample label: 03_Search\n// Header: Server-Timing: db;dur=12.5\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\") }"},
    {"section":"Groovy: record server timing as a metric","question":"The response has no Server-Timing header. What happens?","options":["It logs 01_Home db time 0 ms as a default","Nothing is logged, because find() is false","It logs 01_Home db time null ms instead","The script marks the sample as failed"],"correct":1,"explanation":"With no match, m.find() returns false, so the if block is skipped and nothing is logged. The script never changes the sample's status.","code":"// Sample label: 01_Home\n// Headers: HTTP/1.1 200 OK, Content-Type: text/html\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\") }"},
    {"section":"Groovy: record server timing as a metric","question":"What does this log?","options":["04_Cart db time 40 ms (case is ignored)","04_Cart DB time 40 ms, as in the header","04_Cart db time null ms, with no digits","Nothing, because DB doesn't match db"],"correct":3,"explanation":"The regex is case-sensitive, so DB;dur=40 doesn't match db;dur= and find() is false.","code":"// Sample label: 04_Cart\n// Header: Server-Timing: DB;dur=40\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\") }"},
    {"section":"Groovy: record server timing as a metric","question":"What does this log?","options":["05_Checkout db time 45 ms","05_Checkout db time 75 ms","05_Checkout db time 30 ms","Two lines: 30 ms, then 45 ms"],"correct":2,"explanation":"A single find() stops at the first match, so only 30 is logged. Nothing adds the two values or loops over the matches.","code":"// Sample label: 05_Checkout\n// Header: Server-Timing: db;dur=30, db;dur=45\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(1)} ms\") }"},
    {"section":"Groovy: record server timing as a metric","question":"The script was changed to use group(0). What does it log?","options":["02_Product db time db;dur=87 ms","02_Product db time 87 ms","02_Product db time cache;dur=4 ms","02_Product db time 0 ms"],"correct":0,"explanation":"group(0) is the whole match, db;dur=87; group(1) is only the captured digits, 87.","code":"// Sample label: 02_Product\n// Header: Server-Timing: cache;dur=4, db;dur=87\ndef h = prev.getResponseHeaders()\ndef m = (h =~ /db;dur=(\\d+)/)\nif (m.find()) { log.info(\"${prev.getSampleLabel()} db time ${m.group(0)} ms\") }"},
    {"section":"Groovy: record server timing as a metric","question":"Which JMeter element runs the lesson's Server-Timing script after each request?","options":["A JSR223 PreProcessor","A Backend Listener","A CSV Data Set Config","A JSR223 PostProcessor"],"correct":3,"explanation":"A JSR223 PostProcessor runs after the request, so it can read the response headers through prev and pull out the database time."},
    {"section":"Hands-on lab: client side under load","question":"What do these lab notes show?","options":["LCP is still good, because it's under 4 s","LCP doubled under load and is no longer good","Total Blocking Time is the metric that failed","Nothing changed, so the load had no effect"],"correct":1,"explanation":"LCP went from 1.8 s to 3.6 s (twice as long) and is over the 2.5 s good threshold, while TBT barely moved.","code":"Lighthouse, home page\n                      No load    100-user step\nLCP                   1.8 s      3.6 s\nTotal Blocking Time   180 ms     190 ms\nServer p95            220 ms     1,450 ms"},
    {"section":"Hands-on lab: client side under load","question":"Compared with the lab, what is missing from this plan?","options":["A Lighthouse run with no load, as the baseline","Running Lighthouse at the 150-user step too","A third browser user in the WebDriver Sampler","A heap dump during the 100-user step"],"correct":0,"explanation":"Lab step 1 runs Lighthouse with no load first and notes LCP and TBT, so the 100-user run has something to compare with.","code":"Client-side lab plan\nStep load from the monitoring lab: 10, 25, 50, 100, 150 users\nLighthouse on the home page during the 100-user step\nWebDriver Sampler: 2 browser users, home to product\nCompare WebDriver time with protocol time"},
    {"section":"Hands-on lab: client side under load","question":"How much of the browser user's journey time is not seen at protocol level?","options":["420 ms","2,860 ms","2,680 ms","2,920 ms"],"correct":2,"explanation":"The protocol requests total 180 + 240 = 420 ms, so 3,100 − 420 = 2,680 ms is browser work JMeter's protocol samplers can't see.","code":"Home to product journey, 100-user step\nProtocol GET /              180 ms\nProtocol GET /product/7     240 ms\nWebDriver home to product   3,100 ms\nBrowser users               2"},
    {"section":"Hands-on lab: client side under load","question":"Why does the lab rerun Lighthouse during the 100-user step?","options":["To make Lighthouse generate part of the load","To see how server load changes the page experience","To check Lighthouse works on a busy machine","To replace the WebDriver Sampler measurements"],"correct":1,"explanation":"Comparing LCP and TBT at no load and under load shows how much of the server's slowdown reaches the user's page."},
    {"section":"Hands-on lab: client side under load","question":"What journey does the lab's WebDriver Sampler time?","options":["Login to checkout","Search to cart","Product to payment","Home to product"],"correct":3,"explanation":"Lab step 3 adds a WebDriver Sampler with 2 browser users timing home to product."},
    {"section":"Interview questions","question":"Which threshold in this candidate's answer is wrong?","options":["The LCP threshold","The INP threshold","The CLS threshold","None, all three are right"],"correct":2,"explanation":"CLS is good under 0.1, not 1.0. LCP under 2.5 s and INP under 200 ms are right.","code":"Candidate: the three Core Web Vitals\nLCP   good under 2.5 s\nINP   good under 200 ms\nCLS   good under 1.0\n(all measured with Lighthouse)"},
    {"section":"Interview questions","question":"Which part of this answer is wrong?","options":["Points 1 and 2 swap the two definitions","Point 3, Lighthouse measures server-side time","Point 4, JMeter renders pages in CLI mode","Nothing, the answer is right"],"correct":0,"explanation":"Server-side is the time to produce the response under load; client-side is what the browser does after (download, parse, JavaScript, render).","code":"Candidate: server-side vs client-side\n1. Server-side is what the browser does after the response.\n2. Client-side is the time to produce the response under load.\n3. Client-side is measured with Lighthouse and Core Web Vitals.\n4. JMeter does not render pages or run JavaScript."},
    {"section":"Interview questions","question":"Which item in this answer is not a Core Web Vital?","options":["LCP","CLS","None, all three are vitals","FCP"],"correct":3,"explanation":"The three Core Web Vitals are LCP, INP and CLS. FCP is an extra metric to watch; INP (good under 200 ms) is missing.","code":"Candidate: the three Core Web Vitals\n1. LCP, good under 2.5 s\n2. FCP, good under 1.8 s\n3. CLS, good under 0.1\n(no others needed)"},
    {"section":"Interview questions","question":"In the model answer, how is client-side performance measured?","options":["With the JMeter HTML report","With Lighthouse and Core Web Vitals","With jstat and vmstat","With the Backend Listener"],"correct":1,"explanation":"Client-side is what the browser does after the response, measured with Lighthouse and Core Web Vitals."},
  ] as SeedQuestion[]).map(retireAt([1,8,9,10,11,12,28,30,32,36,40,41,42,46,49])),
};
