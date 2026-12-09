import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data.
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "datadog-observability",
  "topicSlug": "notebooks-and-scheduled-reports",
  "idPrefix": "dd.nb",
  "questions": [
    {
      "section": "Concepts",
      "question": "Notebooks vs dashboards?",
      "options": [
        "Dashboards are for watching; notebooks are for investigating and explaining",
        "Same thing",
        "Notebooks are for billing",
        "Dashboards are for writing"
      ],
      "correct": 0,
      "explanation": "Purpose."
    },
    {
      "section": "Concepts",
      "question": "What do notebooks mix?",
      "options": [
        "Only images",
        "Only code",
        "Live graphs and text",
        "Only logs"
      ],
      "correct": 2,
      "explanation": "Story with data."
    },
    {
      "section": "Concepts",
      "question": "Good uses for notebooks?",
      "options": [
        "Storing passwords",
        "Billing invoices",
        "Agent configs",
        "Incident timelines, capacity reviews and runbooks"
      ],
      "correct": 3,
      "explanation": "Investigations."
    },
    {
      "section": "Concepts",
      "question": "When would you use a notebook instead of a dashboard?",
      "options": [
        "For live wallboards only",
        "For investigations, postmortems and explanations",
        "Never",
        "For alerts"
      ],
      "correct": 1,
      "explanation": "Quiz answer."
    },
    {
      "section": "Concepts",
      "question": "What is spreadsheet-style analysis in notebooks?",
      "options": [
        "Exporting to Excel only",
        "Editing billing",
        "Pull logs or metrics into a table to filter, group and calculate without queries",
        "Writing SQL always"
      ],
      "correct": 2,
      "explanation": "Analysis cells."
    },
    {
      "section": "Concepts",
      "question": "What are scheduled reports?",
      "options": [
        "Monitors",
        "Log archives",
        "Dashboards emailed as PDFs on a schedule",
        "Synthetic tests"
      ],
      "correct": 2,
      "explanation": "Delivery."
    },
    {
      "section": "Concepts",
      "question": "Who usually receives scheduled reports?",
      "options": [
        "Leaders and stakeholders who won't log in",
        "Only on-call engineers",
        "Customers' passwords",
        "Nobody"
      ],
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
      "options": [
        "Every second",
        "Once a decade",
        "Never",
        "Every Monday at 9:00 to leadership"
      ],
      "correct": 3,
      "explanation": "Weekly."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "What is the lab notebook titled?",
      "options": [
        "Billing",
        "Untitled",
        "Main",
        "Investigation: /cpu slowdown"
      ],
      "correct": 3,
      "explanation": "Lab notebook."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "What does the first cell explain?",
      "options": [
        "The billing plan",
        "Agent config",
        "What happened, in markdown",
        "Nothing"
      ],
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
      "options": [
        "Only thanks",
        "Passwords",
        "Nothing",
        "Root cause, fix and follow-up"
      ],
      "correct": 3,
      "explanation": "Outcome."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Where is the scheduled report set up?",
      "options": [
        "In the Agent",
        "On the Orders dashboard",
        "In AWS",
        "In Kubernetes"
      ],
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
      "options": [
        "Text explains the story alongside the data",
        "They hide data",
        "They're private",
        "They delete graphs"
      ],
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
      "options": [
        "Only raw logs",
        "Passwords",
        "Usage trends plus written conclusions",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Planning."
    },
    {
      "section": "Concepts",
      "question": "Runbooks in notebooks are useful because?",
      "options": [
        "Steps sit next to the graphs they reference",
        "Required by law",
        "They auto-fix issues",
        "No reason"
      ],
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
      "options": [
        "Grouping and calculating without writing queries",
        "Writing code for you",
        "Deleting data",
        "Exporting billing"
      ],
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
      "options": [
        "Blame",
        "Nothing",
        "A new incident",
        "Root cause, fix and follow-up actions"
      ],
      "correct": 3,
      "explanation": "Learning."
    },
    {
      "section": "Concepts",
      "question": "Scheduled report frequency should match?",
      "options": [
        "How often the audience needs the information",
        "Every minute always",
        "Never",
        "Random"
      ],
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
      "options": [
        "Only metrics",
        "Only images",
        "Only text",
        "Metrics, traces and logs"
      ],
      "correct": 3,
      "explanation": "Mixed data."
    },
    {
      "section": "Concepts",
      "question": "Why include a trace list in an investigation?",
      "options": [
        "Decoration",
        "Shows example slow or failing requests as evidence",
        "Required",
        "To bill"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "section": "Concepts",
      "question": "Who might read a capacity review notebook?",
      "options": [
        "Only the Agent",
        "Customers' browsers",
        "Nobody",
        "Engineering leads and planners"
      ],
      "correct": 3,
      "explanation": "Stakeholders."
    },
    {
      "section": "Concepts",
      "question": "Why not use a dashboard for a postmortem?",
      "options": [
        "Dashboards can't show graphs",
        "They're private",
        "Dashboards lack the narrative explaining what happened",
        "They're paid extra"
      ],
      "correct": 2,
      "explanation": "Explanation."
    },
    {
      "section": "Concepts",
      "question": "Scheduled reports reach people who?",
      "options": [
        "Only admins",
        "Don't log in to Datadog",
        "Only bots",
        "Only on-call"
      ],
      "correct": 1,
      "explanation": "Reach."
    },
    {
      "section": "Hands-on lab: write an investigation notebook",
      "question": "Which incident does the lab document?",
      "options": [
        "A DNS outage",
        "A billing error",
        "A login bug",
        "The /cpu slowdown from the profiler lab"
      ],
      "correct": 3,
      "explanation": "Reuse earlier lab."
    },
    {
      "section": "Concepts",
      "question": "Notebooks help knowledge sharing by?",
      "options": [
        "Deleting old data",
        "Hiding results",
        "Replacing docs",
        "Keeping investigations readable for future teammates"
      ],
      "correct": 3,
      "explanation": "Institutional memory."
    },
    {
      "section": "Concepts",
      "question": "What makes a notebook useful months later?",
      "options": [
        "Only graphs with no context",
        "Clear text, evidence and conclusions",
        "Passwords",
        "Nothing"
      ],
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
      "options": [
        "Ticket has live graphs",
        "Same",
        "Neither",
        "Notebook keeps live graphs with the explanation"
      ],
      "correct": 3,
      "explanation": "Data in context."
    },
    {
      "section": "Concepts",
      "question": "A good notebook for leadership avoids?",
      "options": [
        "Unexplained jargon and raw data dumps",
        "Conclusions",
        "Graphs",
        "Summaries"
      ],
      "correct": 0,
      "explanation": "Readability."
    },
    {
      "section": "Concepts",
      "question": "Why schedule reports instead of asking people to log in?",
      "options": [
        "Logins are banned",
        "Information reaches them reliably",
        "It's cheaper",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Push delivery."
    },
    {
      "section": "Concepts",
      "question": "Notebooks can serve as templates for?",
      "options": [
        "Repeatable investigations or reviews",
        "Billing",
        "Agent installs",
        "DNS"
      ],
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
      "options": [
        "Customer passwords",
        "Random memes",
        "Nothing",
        "Steps to diagnose with linked graphs"
      ],
      "correct": 3,
      "explanation": "Operational guide."
    }
  ]
};
