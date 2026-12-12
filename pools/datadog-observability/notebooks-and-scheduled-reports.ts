import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "notebooks-and-scheduled-reports",
  "idPrefix": "dd.nb",
  "questions": ([
    {
      "section": "Concepts",
      "question": "Notebooks vs dashboards?",
      "options": ["Dashboards are for watching; notebooks for investigating", "They're the same thing with two names", "Notebooks are for billing; dashboards are for ops", "Dashboards are for writing; notebooks for wallboards"],
      "correct": 0,
      "explanation": "Purpose."
    },
    {
      "section": "Concepts",
      "question": "What do notebooks mix?",
      "options": ["Only images pasted from screenshots", "Only code cells that run queries", "Live graphs and text", "Only log lines copied from the explorer"],
      "correct": 2,
      "explanation": "Story with data."
    },
    {
      "section": "Concepts",
      "question": "Good uses for notebooks?",
      "options": ["Storing passwords for the whole team", "Billing invoices sent to each team", "Agent configuration files for each host", "Incident timelines, capacity reviews, runbooks"],
      "correct": 3,
      "explanation": "Investigations."
    },
    {
      "section": "Concepts",
      "question": "When would you use a notebook instead of a dashboard?",
      "options": ["For live wallboards in the office only", "For investigations, postmortems and explanations", "Never — dashboards do everything", "For alerts sent to on-call"],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Concepts",
      "question": "What is spreadsheet-style analysis in notebooks?",
      "options": ["Exporting the data to Excel and nothing else", "Editing billing data for each team", "Tables to filter, group and calculate without queries", "Writing SQL for every calculation"],
      "correct": 2,
      "explanation": "Analysis cells."
    },
    {
      "section": "Concepts",
      "question": "What are scheduled reports?",
      "options": ["Monitors that email when data changes", "Log archives stored as PDF files", "Dashboards emailed as PDFs on a schedule", "Synthetic tests emailed as results"],
      "correct": 2,
      "explanation": "Delivery."
    },
    {
      "section": "Concepts",
      "question": "Who usually receives scheduled reports?",
      "options": ["Leaders and stakeholders who won't log in", "Only on-call engineers during incidents", "Customers, with their account passwords", "Nobody — reports are only archived"],
      "correct": 0,
      "explanation": "Audience."
    },
    {
      "section": "Concepts",
      "question": "Why PDF for scheduled reports?",
      "options": [
        "Easy to read and forward",
        "Smaller than text",
        "Required by Datadog",
        "Editable"
      ],
      "correct": 0,
      "explanation": "Shareable."
    },
    {
      "section": "Concepts",
      "question": "Example schedule from the course?",
      "options": ["Every second, to every user", "Once a decade, to the board", "Never — reports are on demand", "Every Monday at 9:00 to leadership"],
      "correct": 3,
      "explanation": "Weekly."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "What is the lab notebook titled?",
      "options": ["Billing Overview: Lab", "Untitled Notebook 1", "Main Lab Notebook", "Investigation: /cpu slowdown"],
      "correct": 3,
      "explanation": "Lab notebook."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "What does the first cell explain?",
      "options": ["The billing plan for the lab", "The Agent's configuration", "What happened, in markdown", "Nothing — it's left blank"],
      "correct": 2,
      "explanation": "Context."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Which graph is added first?",
      "options": [
        "A pie chart of teams",
        "A map",
        "None",
        "A timeseries of CPU"
      ],
      "correct": 3,
      "explanation": "Symptom."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Which list is filtered to /cpu?",
      "options": [
        "A user list",
        "A billing list",
        "A trace list",
        "A DNS list"
      ],
      "correct": 2,
      "explanation": "Evidence."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "What stream is added from the same window?",
      "options": [
        "A video",
        "A podcast",
        "A log stream",
        "A billing feed"
      ],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "What goes in the conclusion cell?",
      "options": ["Only a thank-you to the team", "Passwords used during the fix", "Nothing — conclusions are optional", "Root cause, fix and follow-up"],
      "correct": 3,
      "explanation": "Outcome."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Where is the scheduled report set up?",
      "options": ["In the Agent's configuration file", "On the Orders dashboard", "In the AWS console's reports", "In a Kubernetes CronJob"],
      "correct": 1,
      "explanation": "Dashboard sharing."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Who receives the lab's weekly report?",
      "options": [
        "All customers",
        "Your own email",
        "Public mailing list",
        "Nobody"
      ],
      "correct": 1,
      "explanation": "Self test."
    },
    {
      "section": "Why should you know this?",
      "question": "After an incident, what's ideal for a postmortem with live graphs?",
      "options": [
        "A wallboard",
        "A notebook",
        "A monitor",
        "A log pipeline"
      ],
      "correct": 1,
      "explanation": "Narrative."
    },
    {
      "section": "Why should you know this?",
      "question": "Leadership wants a weekly health summary in their inbox. Use?",
      "options": [
        "A live notebook only",
        "A scheduled dashboard report",
        "A monitor",
        "A synthetic test"
      ],
      "correct": 1,
      "explanation": "Email PDF."
    },
    {
      "section": "Concepts",
      "question": "Why do notebooks help others follow an investigation?",
      "options": ["Text explains the story alongside the data", "They hide data from other teams", "They're private to the author", "They delete graphs that aren't needed"],
      "correct": 0,
      "explanation": "Storytelling."
    },
    {
      "section": "Concepts",
      "question": "Can notebook graphs stay live?",
      "options": [
        "No, only images",
        "Yes, they query real data",
        "Only for 1 minute",
        "Only metrics"
      ],
      "correct": 1,
      "explanation": "Live data."
    },
    {
      "section": "Concepts",
      "question": "Capacity review notebook would include?",
      "options": ["Only raw log lines from the period", "Passwords for the capacity tools", "Usage trends plus written conclusions", "Nothing — reviews use dashboards"],
      "correct": 2,
      "explanation": "Planning."
    },
    {
      "section": "Concepts",
      "question": "Runbooks in notebooks are useful because?",
      "options": ["Steps sit next to the graphs they use", "Notebooks are required for runbooks", "They fix the issue automatically", "There's no real reason to use them"],
      "correct": 0,
      "explanation": "Actionable docs."
    },
    {
      "section": "Concepts",
      "question": "Which is better for an incident timeline?",
      "options": [
        "Dashboard",
        "Monitor",
        "Archive",
        "Notebook"
      ],
      "correct": 3,
      "explanation": "Narrative."
    },
    {
      "section": "Concepts",
      "question": "Which is better for a team wallboard?",
      "options": [
        "Notebook",
        "Archive",
        "Dashboard",
        "Postmortem"
      ],
      "correct": 2,
      "explanation": "Watching."
    },
    {
      "section": "Concepts",
      "question": "Analysis cells save time by?",
      "options": ["Grouping and calculating with no queries", "Writing the analysis code for you", "Deleting data that isn't needed", "Exporting the data to billing"],
      "correct": 0,
      "explanation": "Quick analysis."
    },
    {
      "section": "Concepts",
      "question": "Which time range should notebook evidence share?",
      "options": [
        "Random ranges",
        "The same incident window",
        "The last year always",
        "None"
      ],
      "correct": 1,
      "explanation": "Consistency."
    },
    {
      "section": "Concepts",
      "question": "A postmortem should end with?",
      "options": ["Blame for whoever caused it", "Nothing — it simply stops", "A new incident for follow-up", "Root cause, fix and follow-ups"],
      "correct": 3,
      "explanation": "Learning."
    },
    {
      "section": "Concepts",
      "question": "Scheduled report frequency should match?",
      "options": ["How often the audience needs it", "Every minute, in every case", "Never — reports are optional", "On a random schedule"],
      "correct": 0,
      "explanation": "Relevance."
    },
    {
      "section": "Concepts",
      "question": "Notebook text cells use what format?",
      "options": [
        "Binary",
        "Markdown",
        "Assembly",
        "PDF only"
      ],
      "correct": 1,
      "explanation": "Formatting."
    },
    {
      "section": "Concepts",
      "question": "Notebooks can include which data types?",
      "options": ["Only metrics, not logs or traces", "Only images pasted in", "Only text and headings", "Metrics, traces and logs"],
      "correct": 3,
      "explanation": "Mixed data."
    },
    {
      "section": "Concepts",
      "question": "Why include a trace list in an investigation?",
      "options": ["Decoration to fill the notebook", "Example slow or failing requests as evidence", "Datadog requires trace lists in notebooks", "To bill the team for each trace shown"],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "section": "Concepts",
      "question": "Who might read a capacity review notebook?",
      "options": ["Only the Datadog Agent", "Customers' browsers", "Nobody at all", "Engineering leads and planners"],
      "correct": 3,
      "explanation": "Stakeholders."
    },
    {
      "section": "Concepts",
      "question": "Why not use a dashboard for a postmortem?",
      "options": ["Dashboards can't show any graphs", "Dashboards are always private", "They lack a narrative of what happened", "Dashboards cost extra for postmortems"],
      "correct": 2,
      "explanation": "Explanation."
    },
    {
      "section": "Concepts",
      "question": "Scheduled reports reach people who?",
      "options": ["Only admins of the account", "Don't log in to Datadog", "Only bots and integrations", "Only the on-call engineers"],
      "correct": 1,
      "explanation": "Reach."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Which incident does the lab document?",
      "options": ["A DNS outage in the lab VPC", "A billing error on the account", "A login bug in the shop frontend", "The /cpu slowdown from the profiler lab"],
      "correct": 3,
      "explanation": "Reuse earlier lab."
    },
    {
      "section": "Concepts",
      "question": "Notebooks help knowledge sharing by?",
      "options": ["Deleting old data after each review", "Hiding results from other teams", "Replacing all written documentation", "Keeping investigations readable later"],
      "correct": 3,
      "explanation": "Institutional memory."
    },
    {
      "section": "Concepts",
      "question": "What makes a notebook useful months later?",
      "options": ["Only graphs, with no context", "Clear text, evidence and conclusions", "Passwords for the systems", "Nothing at all"],
      "correct": 1,
      "explanation": "Durable record."
    },
    {
      "section": "Concepts",
      "question": "Report PDFs are generated from what?",
      "options": [
        "A notebook only",
        "A log",
        "A trace",
        "A dashboard"
      ],
      "correct": 3,
      "explanation": "Dashboard snapshot."
    },
    {
      "section": "Concepts",
      "question": "Can multiple people collaborate on a notebook?",
      "options": [
        "No",
        "Only admins",
        "Yes",
        "Only on mobile"
      ],
      "correct": 2,
      "explanation": "Shared."
    },
    {
      "section": "Concepts",
      "question": "Watching a live service is best done with?",
      "options": [
        "A dashboard",
        "A notebook",
        "A PDF",
        "An archive"
      ],
      "correct": 0,
      "explanation": "Real-time."
    },
    {
      "section": "Concepts",
      "question": "Explaining a slowdown to stakeholders is best done with?",
      "options": [
        "A raw log stream",
        "A host map",
        "A monitor",
        "A notebook"
      ],
      "correct": 3,
      "explanation": "Explanation."
    },
    {
      "section": "Concepts",
      "question": "Should a scheduled report include secrets?",
      "options": [
        "Yes",
        "Only API keys",
        "No",
        "Only passwords"
      ],
      "correct": 2,
      "explanation": "Safety."
    },
    {
      "section": "Concepts",
      "question": "What should an investigation notebook start with?",
      "options": [
        "What happened and when",
        "The fix",
        "The billing plan",
        "Random graphs"
      ],
      "correct": 0,
      "explanation": "Context first."
    },
    {
      "section": "Concepts",
      "question": "Notebook vs ticket comment for an incident?",
      "options": ["The ticket can show live graphs too", "They're exactly the same thing", "Neither one can keep live graphs", "The notebook keeps live graphs with notes"],
      "correct": 3,
      "explanation": "Data in context."
    },
    {
      "section": "Concepts",
      "question": "A good notebook for leadership avoids?",
      "options": ["Unexplained jargon and raw dumps", "Conclusions and short summaries", "Graphs of the key metrics", "A summary paragraph at the top"],
      "correct": 0,
      "explanation": "Readability."
    },
    {
      "section": "Concepts",
      "question": "Why schedule reports instead of asking people to log in?",
      "options": ["Logins are banned for leaders", "Information reaches them reliably", "It's cheaper than logins", "There's no real reason"],
      "correct": 1,
      "explanation": "Push delivery."
    },
    {
      "section": "Concepts",
      "question": "Notebooks can serve as templates for?",
      "options": ["Repeatable investigations or reviews", "Billing reports for each team", "Agent installs on new hosts", "DNS changes for the services"],
      "correct": 0,
      "explanation": "Reuse."
    },
    {
      "section": "Concepts",
      "question": "What does a follow-up item in a postmortem do?",
      "options": [
        "Assigns blame",
        "Prevents recurrence",
        "Deletes data",
        "Ends monitoring"
      ],
      "correct": 1,
      "explanation": "Improvement."
    },
    {
      "section": "Concepts",
      "question": "Which belongs in a runbook notebook?",
      "options": ["Customer passwords for testing", "Random memes for morale", "Nothing — runbooks are separate", "Steps to diagnose with linked graphs"],
      "correct": 3,
      "explanation": "Operational guide."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which mapping of these requests to Datadog tools matches the lesson?","options":["1 notebook, 2 dashboard, 3 scheduled report, 4 notebook","1 dashboard, 2 notebook, 3 scheduled report, 4 dashboard","1 notebook, 2 dashboard, 3 notebook, 4 scheduled report","1 scheduled report, 2 dashboard, 3 notebook, 4 notebook"],"correct":0,"explanation":"Explaining (postmortem, capacity review) is notebook work, watching is dashboard work, and people who never log in get a scheduled report.","code":"Requests to the observability team this week:\n1. \"Write up Friday's checkout outage with graphs from 14:00-14:40\"\n2. \"Put the live request rate on the office TV all day\"\n3. \"Send the CFO a weekly health summary; she never logs in\"\n4. \"Review DB capacity for next quarter, with written conclusions\""},
    {"section":"Why should you know this?","question":"What is wrong with this postmortem notebook?","options":["The trace list must come before the markdown context","A postmortem notebook should not have a conclusion cell","The log stream is not from the incident's time window","A notebook cannot hold a timeseries and a trace list"],"correct":2,"explanation":"The lesson's postmortem uses logs from the exact time window of the incident; a log stream from 09:00 shows the wrong moment.","code":"Postmortem: checkout errors, 3 Dec (incident 14:00-14:40)\nCell 1 (markdown): what happened and when\nCell 2: timeseries of error rate, 14:00-14:40\nCell 3: trace list of failing /checkout requests, 14:00-14:40\nCell 4: log stream, 09:00-09:40\nCell 5 (markdown): root cause, fix and follow-up"},
    {"section":"Why should you know this?","question":"What does the lesson recommend for this request?","options":["Share a notebook with her so she can read it after logging in","Email her a scheduled PDF report of the Orders dashboard","Create a monitor that emails her when Orders traffic changes","Give her a read-only Datadog account for the Orders dashboard"],"correct":1,"explanation":"Scheduled reports deliver dashboards as PDFs to people who never log in, and they are easy to read and forward.","code":"From: VP Operations\nSubject: weekly numbers\nI don't have a Datadog login and don't want one.\nEvery Monday I'd like to see how Orders did last week,\nin something I can forward to the board."},
    {"section":"Why should you know this?","question":"According to the lesson, what job do scheduled reports do?","options":["Turn notebooks into live wallboards for the on-call team","Email monitor alerts to whoever is on call that week","Archive raw logs as PDFs so they can be rehydrated later","Deliver dashboards to people who never log in to Datadog"],"correct":3,"explanation":"The lesson: scheduled reports deliver dashboards to people who never log in."},
    {"section":"Why should you know this?","question":"Why does the lesson say a notebook lets an investigation \"tell a story\"?","options":["It replays the incident minute by minute like a video","It writes the root cause for you from the traces it finds","It mixes live graphs with written text in one document","It sends each new graph to leadership as it is added"],"correct":2,"explanation":"Notebooks mix live graphs and text, so the evidence and the explanation sit together."},
    {"section":"Why should you know this?","question":"Which of these is NOT one of the lesson's three use cases?","options":["d) the live wallboard of request rates for on-call","a) the postmortem with live graphs, traces and logs","b) the capacity review with written conclusions","c) the weekly health summary sent to leadership"],"correct":0,"explanation":"A live wallboard is watching, which is a dashboard's job; a), b) and c) are the lesson's three use cases.","code":"Use cases discussed for notebooks and reports:\na) A postmortem with live graphs, a trace list and logs\nb) A capacity review mixing metrics with written conclusions\nc) A weekly health summary in leadership's inbox\nd) A live wallboard of request rates for the on-call team"},
    {"section":"Why should you know this?","question":"An engineer pastes screenshots of graphs into a wiki page for each postmortem. What do they lose compared with a notebook?","options":["Nothing, a screenshot and a notebook graph are the same","The ability to email the page to leadership as a PDF","The written explanation, which notebooks generate on their own","Live graphs that query the real data for the incident window"],"correct":3,"explanation":"Notebooks keep live graphs, traces and logs next to the text; screenshots are frozen images."},
    {"section":"Why should you know this?","question":"Which write-up fits what the lead is asking for?","options":["A link to the Checkout dashboard set to the last hour","A notebook with text plus live graphs, traces and logs","A scheduled report of the Checkout dashboard every day","A new monitor on the checkout error rate with a runbook"],"correct":1,"explanation":"A postmortem explains what happened with live graphs, traces and logs from the incident window, which is what notebooks are for.","code":"#incident-212 (resolved)\n14:41 sre:  checkout is back, errors at 0\n14:45 lead: product, support and the db team will all want\n            to know what happened, why, and what we'll do\n            so it doesn't happen again. Graphs please.\n14:46 lead: what should we write this up in?"},
    {"section":"Why should you know this?","question":"Which item belongs in this capacity review to match the lesson's use case?","options":["Written conclusions that others can follow","A live wallboard link for the office TV","A scheduled downtime for the database hosts","A second copy of the same graphs as images"],"correct":0,"explanation":"A capacity review mixes metrics with written conclusions others can follow; graphs alone are not a review.","code":"Notebook: Capacity review, Q1\n[timeseries] db.cpu, last 90 days\n[timeseries] orders per day, last 90 days\n[timeseries] disk used on db-01, last 90 days\n[missing] ?"},
    {"section":"Concepts","question":"What does this notebook cell show?","options":["A scheduled report that will be emailed as a PDF","A dashboard widget that pages someone above 400 errors","Spreadsheet-style analysis: logs pulled into a grouped table","A Grok parser that turned the log lines into attributes"],"correct":2,"explanation":"Notebook cells can pull logs or metrics into a table where you filter, group and calculate without writing queries.","code":"Analysis cell: logs  service:order-service status:error  last 24h\nGroup by: http.url_path   Calculate: count\n| http.url_path | count |\n| /checkout     | 412   |\n| /order        | 37    |\n| /cart         | 9     |"},
    {"section":"Concepts","question":"The analyst adds a calculated column errors / requests * 100. Which service has the highest error rate?","options":["order-service, at 5%","payment-service, at 15%","user-service, at 2%","order-service, because it has the most errors"],"correct":1,"explanation":"30/200 = 15% beats 50/1000 = 5%; the most errors is not the highest rate.","code":"Analysis cell: metrics, last 7 days, grouped by service\n| service         | errors | requests |\n| order-service   | 50     | 1000     |\n| payment-service | 30     | 200      |\n| cart-service    | 10     | 1000     |\n| user-service    | 2      | 100      |"},
    {"section":"Concepts","question":"What will the recipients of this report receive?","options":["A link that opens the Orders notebook after they log in","An email every time an Orders monitor goes into alert","A weekly CSV export of the raw order-service logs","A PDF of the Orders dashboard every Monday at 9:00"],"correct":3,"explanation":"Dashboards can be emailed as a PDF on a schedule, for example every Monday at 9:00 to leadership.","code":"Scheduled report\nDashboard:   Orders\nFormat:      PDF\nFrequency:   Weekly, Monday 09:00\nRecipients:  leadership@shop.example"},
    {"section":"Concepts","question":"Which change fits the lesson for this postmortem?","options":["Add more widgets to the Orders dashboard and resend the link","Schedule the Orders dashboard as a daily PDF to the readers","Rebuild it as a notebook with context, evidence and conclusion","Replace the link with a monitor that alerts on the same graphs"],"correct":2,"explanation":"Dashboards are for watching; a postmortem is explaining, which is what notebooks (text plus live graphs) are for.","code":"Postmortem for INC-212: a link to the Orders dashboard\n- graphs show the last 1 hour by default\n- no text explaining what happened\n- no root cause or follow-up written down\nReaders keep asking: \"What am I looking at?\""},
    {"section":"Concepts","question":"Which line in this plan contradicts the lesson?","options":["Line D","Line A","Line C","Line E"],"correct":0,"explanation":"Leaders and stakeholders who will not log in should get a scheduled report, not something that needs a login.","code":"Plan for observability outputs\nA. On-call engineers  -> Orders dashboard on the team screen\nB. Incident reviewers -> notebook with timeline and evidence\nC. Leadership         -> weekly scheduled PDF of the dashboard\nD. Leadership         -> a notebook they must log in to read weekly\nE. Planning team      -> capacity review notebook with conclusions"},
    {"section":"Concepts","question":"Which statement is false?","options":["Notebooks are for investigating and explaining, dashboards for watching","Dashboards can be emailed as a PDF on a schedule","Scheduled reports suit stakeholders who will not log in","Notebook analysis cells need a query written for every calculation"],"correct":3,"explanation":"The lesson says notebook cells let you filter, group and calculate without writing queries."},
    {"section":"Concepts","question":"A product manager wants slow requests per endpoint for yesterday but knows no query syntax. What does the lesson offer?","options":["Wait for the weekly scheduled report and read the PDF","A notebook cell that pulls the data into a table to group and count","Ask for a new dashboard for each question they have","Export the raw logs and count them by hand in a text editor"],"correct":1,"explanation":"Spreadsheet-style analysis in notebooks lets you filter, group and calculate without writing queries."},
    {"section":"Concepts","question":"Which of these is listed in the lesson as a notebook use rather than a dashboard use?","options":["A runbook","Watching live request rates during a product launch","A wall screen of queue depth for the on-call team","Keeping an eye on CPU across the fleet in real time"],"correct":0,"explanation":"The lesson lists incident timelines, capacity reviews and runbooks as notebook uses; the others are watching."},
    {"section":"Concepts","question":"The analyst groups this table by region and sums orders. Which region comes out on top?","options":["us, with 260 orders","us, with 200 orders","eu, with 270 orders","eu, with 150 orders"],"correct":2,"explanation":"eu = 120 + 150 = 270 and us = 200 + 60 = 260; web-02 is the busiest host but not the busiest region.","code":"Analysis cell: metrics shop.orders.placed, last week\n| region | host   | orders |\n| eu     | web-01 | 120    |\n| us     | web-02 | 200    |\n| eu     | web-03 | 150    |\n| us     | web-04 | 60     |"},
    {"section":"Concepts","question":"Why does the lesson suggest scheduled reports for leaders and stakeholders?","options":["They can edit the dashboard from inside the PDF","They get something easy to read and forward without logging in","The report pages them when an SLO is burning too fast","PDFs keep the graphs live for 15 months"],"correct":1,"explanation":"Leaders and stakeholders who will not log in get something easy to read and forward."},
    {"section":"Concepts","question":"What is the problem with this request?","options":["Notebooks cannot hold written conclusions, only graphs","Scheduled reports can only be sent to engineers","A report must be sent every minute to stay current","She wants a weekly health summary: a dashboard report"],"correct":3,"explanation":"A weekly health summary for someone who never logs in is the lesson's scheduled dashboard report; an incident notebook explains one investigation.","code":"Ticket OPS-88\n\"Please schedule the 'Investigation: /cpu slowdown' write-up\n so the CFO gets the conclusion every Monday.\n She won't log in. She wants last week's health numbers\n for the whole shop, not one incident.\""},
    {"section":"Concepts","question":"Which pairing of artifact and purpose is correct?","options":["Notebook: watching / Dashboard: explaining / Report: investigating","Notebook: delivering / Dashboard: investigating / Report: watching","Notebook: explaining / Dashboard: watching / Report: delivering","Notebook: watching / Dashboard: delivering / Report: explaining"],"correct":2,"explanation":"Dashboards watch, notebooks investigate and explain, scheduled reports deliver dashboards by email."},
    {"section":"Concepts","question":"What does this analysis cell need changed to answer the question in its title?","options":["Group by the endpoint (URL path) instead of by host","Change the time range from 24 hours to 15 months","Remove the status:error filter from the cell","Replace the cell with a scheduled report"],"correct":0,"explanation":"Grouping by host answers \"which host\"; to answer \"which endpoint\" the cell must group by the URL path.","code":"Title: Which endpoint had the most errors yesterday?\nAnalysis cell: logs  service:order-service status:error  last 24h\nGroup by: host\nCalculate: count\n| host   | count |\n| web-01 | 301   |"},
    {"section":"Concepts","question":"An engineer says \"We have a dashboard, so we don't need notebooks.\" Which reply fits the lesson?","options":["Correct, notebooks are just dashboards with a different layout","Notebooks are only needed for billing and cost reports","Dashboards cannot show graphs from a past time window","Dashboards show what is happening; notebooks explain what happened and why"],"correct":3,"explanation":"Dashboards are for watching; notebooks are for investigating and explaining, with text next to the evidence."},
    {"section":"Concepts","question":"Which part of this report setup would leadership struggle with?","options":["The weekly frequency on Mondays","The link that needs a Datadog login to view","The Orders dashboard as the source","The leadership mailing list as recipients"],"correct":1,"explanation":"The point of a scheduled report is a PDF people can read and forward without logging in.","code":"Scheduled report: Orders dashboard\nFrequency:  Weekly, Monday 09:00\nRecipients: leadership@shop.example\nDelivery:   email containing only a link to the live dashboard\n            (Datadog login required to view)"},
    {"section":"Hands-on lab: write an investigation notebook","question":"Per the lab, which cell is still missing from this notebook?","options":["A conclusion with root cause, fix and follow-up","A pie chart of CPU by team","A second markdown cell repeating what happened","A monitor that alerts on the /cpu endpoint"],"correct":0,"explanation":"Lab step 2 adds a conclusion cell with the root cause, the fix and the follow-up.","code":"Notebook: Investigation: /cpu slowdown\n1. Markdown: what happened\n2. Timeseries: CPU\n3. Trace list: filtered to /cpu\n4. Log stream: same window"},
    {"section":"Hands-on lab: write an investigation notebook","question":"What is wrong with this cell compared with the lab?","options":["The log stream should use a different time window","A trace list cannot be added to a notebook","The trace list should be filtered to /cpu, not /checkout","The log stream must come before the trace list"],"correct":2,"explanation":"The lab's trace list is filtered to /cpu, the endpoint being investigated.","code":"Notebook: Investigation: /cpu slowdown\nCell 3: trace list\n  filter: resource /checkout\n  time:   10:05-10:35\nCell 4: log stream, 10:05-10:35"},
    {"section":"Hands-on lab: write an investigation notebook","question":"Which setting differs from the lab's scheduled report step?","options":["The dashboard, which should be the CPU dashboard","The frequency, which the lab sets to weekly","The recipient, which should be all leadership","The format, which should be a notebook"],"correct":1,"explanation":"Lab step 3 sets up a weekly scheduled report on the Orders dashboard to your own email.","code":"New scheduled report\nDashboard:  Orders\nFrequency:  Daily, 09:00\nRecipients: me@lab.example\nFormat:     PDF"},
    {"section":"Hands-on lab: write an investigation notebook","question":"Which setting differs from the lab's scheduled report step?","options":["The dashboard, which should be the Host Map","The frequency, which the lab sets to daily","The format, which the lab sets to CSV","The recipients, which the lab sets to your own email"],"correct":3,"explanation":"In the lab the weekly Orders report goes to your own email.","code":"New scheduled report\nDashboard:  Orders\nFrequency:  Weekly, Monday 09:00\nRecipients: all-staff@company.example\nFormat:     PDF"},
    {"section":"Hands-on lab: write an investigation notebook","question":"In the lab, in which order are the evidence cells added after the markdown cell?","options":["Trace list for /cpu, log stream, CPU timeseries","Log stream, CPU timeseries, trace list for /cpu","CPU timeseries, trace list for /cpu, log stream","CPU timeseries, log stream, trace list for /cpu"],"correct":2,"explanation":"Lab step 1: markdown, then a timeseries of CPU, a trace list filtered to /cpu, and a log stream from the same window."},
    {"section":"Hands-on lab: write an investigation notebook","question":"Why does the lab take the log stream from the same window as the CPU graph and trace list?","options":["So graph, traces and logs show the same moment","Log streams can only show the last 15 minutes","Datadog rejects notebooks with mixed time ranges","So the scheduled report can attach the log lines"],"correct":0,"explanation":"Evidence from the same window lets the reader connect the CPU spike, the slow /cpu traces and the logs."},
    {"section":"Hands-on lab: write an investigation notebook","question":"Which conclusion cell meets the lab's requirement?","options":["Option 1","Option 3","Option 4","Option 2"],"correct":3,"explanation":"The lab's conclusion cell states the root cause, the fix and the follow-up; only option 2 has all three.","code":"Option 1: \"CPU was high. Fixed.\"\nOption 2: \"Root cause: a loop in /cpu. Fix: cached the result.\n           Follow-up: add a latency monitor on /cpu.\"\nOption 3: \"See the graphs above.\"\nOption 4: \"Follow-up: none needed.\""},
    {"section":"Hands-on lab: write an investigation notebook","question":"What does this draft get wrong about the lab's first cell?","options":["Cell 1 should be the conclusion cell instead","It needs a markdown cell on what happened first","The trace list must always be the first cell","The log stream should be removed from the notebook"],"correct":1,"explanation":"Lab step 1 starts with a markdown cell explaining what happened, then adds the graphs.","code":"Notebook: Investigation: /cpu slowdown\nCell 1: timeseries of CPU (no text above it)\nCell 2: trace list filtered to /cpu\nCell 3: log stream, same window\nCell 4: markdown conclusion"},
    {"section":"Hands-on lab: write an investigation notebook","question":"Opened today, these cells show no slowdown at all. Why?","options":["The cells use \"past 1 hour\", not yesterday's 10:05-10:35 window","Notebook graphs are images, so they never update","Trace lists in notebooks only keep the last 10 traces","The markdown cell must be removed before graphs render"],"correct":0,"explanation":"The evidence must come from the incident's own time window; a relative \"past 1 hour\" range moves away from it.","code":"Notebook: Investigation: /cpu slowdown\n(the slowdown was yesterday, 10:05-10:35)\n[markdown]   what happened\n[timeseries] CPU, time: past 1 hour\n[trace list] /cpu, time: past 1 hour\n[log stream] time: past 1 hour"},
    {"section":"Hands-on lab: write an investigation notebook","question":"A student's notebook shows a CPU spike at 10:12, slow /cpu traces at 10:12 and nothing else. Which lab cell would add \"what exactly happened\" in the service's own words?","options":["A second CPU timeseries","A scheduled report of the notebook","A log stream from the same window","A pie chart of hosts"],"correct":2,"explanation":"The lab adds a log stream from the same window; logs say what exactly happened."},
    {"section":"Hands-on lab: write an investigation notebook","question":"How many of these lab requirements does this notebook meet?","options":["All of them, the notebook is complete","All but one: the conclusion lacks a follow-up","All but two: no trace list and no follow-up","None: the cells are in the wrong order"],"correct":1,"explanation":"The lab's conclusion cell has the root cause, the fix and the follow-up; only the follow-up is missing.","code":"Notebook: Investigation: /cpu slowdown\n[markdown] what happened\n[timeseries] CPU\n[trace list] /cpu\n[log stream] same window\n[markdown] root cause and fix (no follow-up)"},
    {"section":"Hands-on lab: write an investigation notebook","question":"Who should the lab's weekly report be sent to while you are testing it?","options":["The leadership mailing list","Every user in the Datadog org","The on-call Slack channel","Your own email address"],"correct":3,"explanation":"The lab sets up the weekly scheduled report to your own email."},
    {"section":"Hands-on lab: write an investigation notebook","question":"What is the job of the markdown cell at the top of the lab notebook?","options":["To hold the query for the CPU graph","To list the hosts the Agent runs on","To explain what happened before showing evidence","To store the scheduled report settings"],"correct":2,"explanation":"The lab's first cell is markdown explaining what happened; graphs and lists follow."},
    {"section":"Hands-on lab: write an investigation notebook","question":"Which two lab artifacts serve different audiences?","options":["1 explains an investigation; 2 reaches people who never log in","1 suits people who never log in; 2 suits engineers investigating","Both suit only the on-call engineer during an incident","Both are only for the student and are deleted after the lab"],"correct":0,"explanation":"Notebooks explain investigations; scheduled reports deliver dashboards to people who do not log in.","code":"Artifact 1: \"Investigation: /cpu slowdown\" notebook\n  markdown, CPU timeseries, /cpu traces, logs, conclusion\nArtifact 2: weekly scheduled report of the Orders dashboard\n  PDF by email\n(Which reader does each one suit?)"},
    {"section":"Hands-on lab: write an investigation notebook","question":"Which step in this checklist is out of the lab's order?","options":["Step 5 belongs before step 1","Step 3 belongs after step 4","Step 1 belongs after step 5","Step 2 belongs after step 4"],"correct":3,"explanation":"The lab starts with the markdown context and evidence; the conclusion cell is step 2 of the lab, after the evidence.","code":"My lab checklist\n1. Create notebook \"Investigation: /cpu slowdown\"\n2. Add the conclusion cell: root cause, fix, follow-up\n3. Add markdown: what happened\n4. Add CPU timeseries, /cpu trace list, log stream\n5. Schedule a weekly report of Orders to my email"},
    {"section":"Why should you know this?","question":"Which request calls for a scheduled report rather than a notebook?","options":["A","C","B","D"],"correct":1,"explanation":"A weekly health summary for someone who does not log in is a scheduled dashboard report; the rest are explaining, which is notebook work.","code":"A. Explain why /cpu was slow last Tuesday, with traces and logs\nB. Decide whether the DB needs more capacity, with conclusions\nC. Give the board's chair a weekly service-health PDF by email\nD. Write a runbook with graphs next to each diagnostic step\nE. Document the 3 Dec outage timeline for the postmortem"},
  ] as SeedQuestion[]).map(retireAt([12,13,14,17,21,24,25,30,40,41,43,44,46,48,49])),
};
