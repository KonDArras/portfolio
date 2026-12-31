// All the words on the site. Work history and skills follow the CV in public/.
export const site = {
  name: "Christos Karagiannis",
  role: "Cloud Engineer",
  place: "Artemida, Greece",
  email: "christos.s.karagiannis@gmail.com",
  linkedin: "https://www.linkedin.com/in/chris-karagiannis/",
  cv: "christos-karagiannis-cv.pdf",
  intro:
    "I look after AWS systems for a bank and build serverless ones for EU-funded projects. I started in cyber security, and it still shapes how I design.",
};

// `from` and `to` are [year, month]. Leave `to` out for a job that is still going.
export const work = [
  {
    company: "NN (Nationale-Nederlanden)", link: "https://www.linkedin.com/company/nationale-nederlanden",
    role: "Site Reliability Engineer", place: "Netherlands, remote", from: [2025, 10],
    did: [
      "Migrate applications and the systems they connect to between AWS environments, mapping dependencies first",
      "Help monitor the bank's systems in CloudWatch, and handle incidents in ServiceNow",
      "Track compliance with the bank's policies through AWS Config, Security Hub, Inspector, SCPs and Azure Policy",
      "Maintain and upgrade the CI/CD pipelines in Azure DevOps",
      "Keep the supported services up to date with the bank's security standards as they change",
    ],
  },
  {
    company: "VASS", link: "https://www.linkedin.com/company/vass",
    role: "DevOps and Cloud Engineer", place: "EU-funded projects", from: [2023, 5],
    did: [
      "Work on serverless AWS architectures with AI components, delivered on schedule",
      "Write and maintain the infrastructure in Terraform, for serverless and server-based workloads",
      "Build pipelines in GitLab CI and Jenkins for automated testing and deployment",
      "Write Bash tools that automate deployments and take manual steps out of routine operations",
      "Harden infrastructure and pipelines, and fixed critical bugs before they became security issues",
    ],
  },
  {
    company: "Encode (Obrela Security Industries)", link: "https://gr.linkedin.com/company/encode-sa",
    role: "Cyber Security Analyst", from: [2022, 9], to: [2023, 5],
    did: [
      "Investigated security events from firewalls, IDS/IPS and the SIEM, and took part in incident response",
      "Analysed phishing, malware and social engineering cases with the help of threat intelligence",
      "Ran vulnerability assessments and penetration tests on Windows, Linux and macOS, with Python and Bash scripting",
    ],
  },
  {
    company: "Alphaomegazed Ltd.", link: "https://www.linkedin.com/company/alphaomegazed",
    role: "IT and Security Engineer", from: [2022, 3], to: [2022, 8],
    did: [
      "Ran vulnerability assessments and incident response for clients, and advised them on ISO 27001 and 27701",
      "Deployed an Open XDR platform for a client, connected their sensors to it and trained their staff",
    ],
  },
  {
    company: "Hellenic Army, Computer Science Department",
    role: "IT Manager, Lieutenant", from: [2020, 11], to: [2022, 1],
    did: [
      "Ran the department's IT operations and wrote its policies, procedures and manuals",
      "Set up the VoIP network across several army camps and helped design the wider network",
      "Trained and mentored staff, and ran their performance reviews",
    ],
  },
];
export const before = "Before that, 2017 to 2020: e-commerce operations, online sales and technical support.";

// [name, level]. Leave the level out where there is none to state.
export const skills = [
  { name: "Cloud", items: [["AWS", "advanced"], ["Terraform", "advanced"], ["Serverless", "advanced"], ["AWS CDK", "intermediate"], ["CloudFormation", "intermediate"], ["Azure", "intermediate"], ["CloudWatch"]] },
  { name: "Delivery", items: [["CI/CD", "expert"], ["Azure DevOps", "expert"], ["Docker", "expert"], ["Jenkins", "advanced"], ["GitLab CI", "intermediate"], ["ServiceNow"], ["Jira Service Management"]] },
  { name: "Systems", items: [["Networking", "expert"], ["System administration", "expert"], ["Linux", "advanced"], ["Active Directory", "advanced"], ["Bash"], ["Python"], ["Windows"], ["VoIP"]] },
  { name: "Security", items: [["QRadar SIEM", "advanced"], ["Security Hub"], ["AWS Config"], ["Inspector"], ["Azure Policy"], ["Incident response"], ["Threat intelligence"], ["Vulnerability assessment"], ["Penetration testing"], ["ISO 27001"]] },
];
export const certificates = ["AWS Certified Cloud Practitioner", "Stellar Cyber Certified Associate"];
export const studying = "AWS Certified CloudOps Engineer, Associate";
export const education = "Computer Engineering, University of Patras";
export const hobbies = [
  { name: "Hiking", icon: "Mountain", text: "Up, preferably where there are trees to hug." },
  { name: "Triathlon", icon: "Stopwatch", text: "Swim, bike, run, in that order." },
  { name: "Dungeons & Dragons", icon: "Dice", text: "I'm the Dungeon Master." },
  { name: "Beer making", icon: "Mug", text: "The other kind of pipeline." },
  { name: "Freediving", icon: "Wave", text: "One breath at a time." },
  { name: "Homesteading", icon: "Sprout", text: "Still aspiring." },
];

export const languages = "Greek (native), English (fluent), Spanish (basic)";
export const books = "The Art of War, Algorithms to Live By, Hacking Humans, To Have or to Be?";

export const release = [
  ["Agree the state", "Terraform state lives in a remote backend with a lock, one per environment. Everyone looks at the same plan."],
  ["Fail fast", "Lint and unit tests run before anything touches real infrastructure."],
  ["Build once", "One artifact is built, and that same artifact moves through every environment."],
  ["Read the diff", "The pipeline runs the plan, and a person reads it. The diff is the code review."],
  ["Apply", "The change goes in. This is the shortest part, because everything before it made it boring."],
  ["Verify", "Health checks, alarms and compliance rules are watched while traffic returns."],
  ["Released", "A release only counts once it's healthy."],
];
export const rollback = ["If something is wrong, roll back", "Rollback is a stage in the pipeline, tested like the others. Nobody opens an SSH session at 2am."];

// `from` is the id of the project a guide comes from.
export const guides = [
  {
    title: "A server that can't read the chat",
    from: "karachat",
    points: [
      "Encrypt on the device, with an open standard (MLS) and not your own invention. The server only passes on text it can't read.",
      "Put an expiry date on everything you store. Messages and files disappear within 30 days, with no cleanup job to forget.",
      "Say what it doesn't protect. Whoever delivers the app could change its code, so it loads no scripts from anyone else.",
    ],
  },
  {
    title: "Let an AI edit, safely",
    from: "realmshaper",
    points: [
      "Give the AI tools, not the file. Meridion draws on the map through MCP, one named action at a time.",
      "Highlight every change and let it wait. Nothing is final until the person presses Keep, and Discard puts the land back.",
      "Save the approved map and the waiting changes separately. Closing the tab then loses nothing and approves nothing.",
    ],
  },
  {
    title: "Content that checks itself",
    from: "dm-portfolio",
    points: [
      "Write content as markdown. A new class in the character builder is a new file, not new code.",
      "Compare every file with a schema, and name the file and the field that is wrong.",
      "Remove secrets on the way out. My Dungeon Master notes are cut when the lore is copied, so players never find them.",
    ],
  },
  {
    title: "Test without real patients",
    from: "clinic",
    points: [
      "Make up the patients. Tests and screenshots never need a real one.",
      "Keep health data out of logs and web addresses. Both end up in places nobody is guarding.",
      "Delete to a trash first. Only an admin can bring a record back, and mistakes stay fixable.",
    ],
  },
  {
    title: "A site that publishes itself",
    from: "law-practice",
    points: [
      "Give readers finished pages. There is no server putting them together on every visit.",
      "Let the Publish button start the build. The author never needs me, or a deploy.",
      "Build from the database every time, never from a PC alone. Then a deploy can't lose an article.",
    ],
  },
  {
    title: "When to skip the framework",
    from: "woodworking",
    points: [
      "Three pages and no database don't need one. There is nothing to build and nothing to update.",
      "Know the price: the header and footer are copied in three files. Past about five pages, I'd use a site generator.",
      "Use what the browser already has. The photo viewer is a plain dialog element, and images load as you reach them.",
    ],
  },
  { title: "Terraform state, without the 3am page", points: [
    "Keep state in a remote backend with a lock from day one. Local state is how two people overwrite each other's work.",
    "One state file per environment, not per team. What can break should match what you can roll back.",
    "Run plan in CI and have a person read the diff before apply." ] },
  { title: "Pipelines that survive a rollback", points: [
    "Build the artifact once and promote that same one through each environment.",
    "Make rollback a stage in the pipeline, not a manual session at 2am.",
    "Lint and unit tests come before anything that touches real infrastructure." ] },
  { title: "When to reach for serverless", points: [
    "It fits spiky, event-driven work. For steady traffic, a container is often cheaper and easier to reason about.",
    "Move from hand-written CloudFormation to CDK once a stack has more than a handful of resources.",
    "Plan for cold starts and growing IAM policies before you plan the code." ] },
  { title: "Turning SIEM noise into signal", points: [
    "Tune detection rules against your own traffic before trusting the defaults. Most alert fatigue starts there.",
    "Send every high-confidence alert through a playbook, so the response is always the same.",
    "Review closed tickets each month and feed the false positives back into the rules." ] },
];

// Client work stays anonymous: no names, places, addresses or screenshots. This repo is public, so not in comments either.
const PRIVATE = "Client work, so no names and no link. I'm happy to talk about how it's built.";

// Decisions and drawings come from each project's own infrastructure code and docs.
export const projects = [
  {
    id: "realmshaper",
    name: "Realmshaper",
    kind: "A fantasy map maker in the browser",
    text: "3D world maps and battle maps, made in a browser tab. Meridion, an AI wizard, builds alongside you, and nothing it changes is final until you press Keep. Accounts, saved maps and paid plans run on AWS.",
    stack: "Unity, C#, MCP, Lambda, Cognito, Stripe and Terraform",
    link: "https://realmshaper.app",
    decisions: [
      ["Tested in a copy first", "Test and production are built from the same Terraform code. Test only lets invited people sign up, and a production deploy has to be confirmed by typing its name."],
      ["Stripe decides the plan", "A signed message from Stripe sets what an account has paid for. The server checks it again on every save, so changing the page unlocks nothing."],
      ["Maps go straight to storage", "The browser uploads a map directly to S3 with a short-lived link. The server checks the file before keeping it, and old versions stay for 30 days."],
      ["Problems find me", "Any server error within five minutes sends me an email. Two budgets watch the bill, at $3 and $15 a month."],
    ],
    diagram: {
      caption: "The path of a request from the editor",
      nodes: [
        { id: "editor", name: "Map editor", at: [0, 1], text: "The Unity app, running in the browser." },
        { id: "ai", name: "AI assistant", at: [0, 2], text: "Claude or ChatGPT, connected as Meridion." },
        { id: "login", name: "Cognito", at: [1, 0], text: "Accounts and sign-in, with passkeys." },
        { id: "cdn", name: "CloudFront", at: [1, 1], text: "One address for the app, the API and the AI." },
        { id: "files", name: "S3", at: [2, 0], text: "The app, and every saved map with its old versions." },
        { id: "gate", name: "API Gateway", at: [2, 1], text: "Checks the sign-in before a request goes further." },
        { id: "mcp", name: "MCP Lambda", at: [2, 2], text: "Passes the AI's edits to your open editor, where they wait for Keep or Discard." },
        { id: "pay", name: "Stripe", at: [3, 0], text: "Takes payments and reports which plan is active." },
        { id: "api", name: "Lambda", at: [3, 1], text: "Accounts, maps and billing." },
        { id: "db", name: "DynamoDB", at: [4, 1], text: "Accounts, plans and the list of maps." },
      ],
      main: ["editor", "cdn", "gate", "api", "db"],
      links: [["editor", "login"], ["cdn", "files"], ["cdn", "mcp"], ["ai", "cdn"], ["pay", "api"], ["mcp", "db"]],
    },
  },
  {
    id: "karachat",
    name: "KaraChat",
    kind: "Private chat for friends",
    text: "Messages, files and calls, encrypted end to end with the open MLS standard. The server only holds text it can't read, and deletes it within 30 days. You sign in with a passkey, and the whole thing has a ceiling of $3 a month.",
    stack: "Rust, WebAssembly, React, TypeScript, Lambda, DynamoDB and Terraform",
    note: "Invite only, so there is no link to the app. The code is going public on GitHub.",
    decisions: [
      ["Nothing billed by the hour", "Every part is serverless, with no NAT gateway, load balancer or container waiting for traffic. Two AWS budgets watch the bill: a $1 target and a $3 ceiling a month, for about 50 people."],
      ["The API only answers to CloudFront", "CloudFront adds a secret header to every request. The Lambda functions check it before they read anything else, and a test after each deploy confirms that calling them directly gets a 403."],
      ["Data that expires by itself", "Messages and files are gone within 30 days. A DynamoDB expiry date, an S3 lifecycle rule and a check on every read each enforce it."],
      ["The plan I read is the plan that runs", "The deploy script saves a Terraform plan for review, then applies exactly that file. Security checks run first, and a failed or missing check stops the deploy."],
    ],
    // at: [column, row] in the drawing. main: the path a message takes.
    diagram: {
      caption: "The path a message takes",
      nodes: [
        { id: "device", name: "Your device", at: [0, 1], text: "The app in the browser. Rust, compiled to WebAssembly, encrypts everything here." },
        { id: "cdn", name: "CloudFront", at: [1, 1], text: "The front door for the app and the API." },
        { id: "socket", name: "API Gateway", at: [1, 2], text: "A WebSocket that says a message is waiting. It never carries the text." },
        { id: "files", name: "S3", at: [2, 0], text: "The app itself, encrypted files and encrypted history." },
        { id: "api", name: "Lambda", at: [2, 1], text: "Accounts, chats and sending, written in TypeScript." },
        { id: "live", name: "Lambda", at: [2, 2], text: "Keeps track of which devices are connected." },
        { id: "mail", name: "SES", at: [3, 0], text: "Sends the email codes for signing up." },
        { id: "db", name: "DynamoDB", at: [3, 1], text: "One table of encrypted messages, each with an expiry date." },
      ],
      main: ["device", "cdn", "api", "db"],
      links: [["cdn", "files"], ["api", "files"], ["api", "mail"], ["device", "socket"], ["socket", "live"], ["live", "db"]],
    },
  },
  {
    id: "dm-portfolio",
    name: "DM KonDArras",
    kind: "The home of my D&D campaigns",
    text: "I run games as a Dungeon Master, and this is where they live: the lore of my own world, a map you can explore and a character builder for 5th edition. The lore is written in markdown and checked against a schema.",
    stack: "React, TypeScript, Tailwind, Leaflet, S3 and CloudFront",
    link: "https://dm.kondarras.link",
    decisions: [
      ["No server to look after", "There is no backend, database or API. The site is a set of files behind CloudFront, so there is little to pay for, patch or break."],
      ["Pages are ready before you arrive", "The build turns each page into finished HTML. Visitors and search engines get the text at once."],
      ["Content is data", "Classes, spells and places are markdown files. Adding a file adds an entry, with no code to change."],
      ["One set of rules", "The same schemas check the content and define the types in the code, so the two can't drift apart."],
    ],
    diagram: {
      caption: "From a written page to a reader",
      nodes: [
        { id: "lore", name: "World notes", at: [0, 0], text: "My own notes. The secrets are cut when they are copied." },
        { id: "text", name: "Markdown", at: [0, 1], text: "Every place, class, spell and campaign, one file each." },
        { id: "rules", name: "Schemas", at: [1, 0], text: "The rules each file has to follow, written with Zod." },
        { id: "build", name: "Build", at: [1, 1], text: "Turns the files into finished pages." },
        { id: "files", name: "S3", at: [2, 1], text: "Holds the finished site." },
        { id: "cdn", name: "CloudFront", at: [3, 1], text: "Serves it from close to the reader." },
        { id: "reader", name: "Reader", at: [4, 1], text: "Characters and settings stay in the reader's own browser." },
      ],
      main: ["text", "build", "files", "cdn", "reader"],
      links: [["lore", "text"], ["rules", "build"]],
    },
  },
  {
    id: "clinic",
    name: "Clinic records",
    kind: "The daily system of a physiotherapy clinic",
    text: "Staff keep patient records, sessions, payments and the calendar in one place, in Greek or English, on a computer, phone or tablet. It holds health data, so tests and screenshots use made-up patients.",
    stack: "React, TypeScript, Lambda, DynamoDB, Cognito and Terraform",
    note: PRIVATE,
    decisions: [
      ["Backups nobody can delete", "Copies are made every night and every month, and a second set is kept in another AWS region. The vaults are locked, so not even the account's owner can erase one early."],
      ["A test system only when needed", "One script builds a full test environment with made-up patients, and another removes it. It isn't left running in between."],
      ["The server decides who sees what", "Therapists don't get prices, payments or receipts. The API leaves them out, so it isn't only the page that hides them."],
      ["Mistakes can be undone", "Deleted records go to a trash for 30 days, and only an admin can bring one back. After that, a job erases everything that belonged to them."],
    ],
    diagram: {
      caption: "The path of a patient record",
      nodes: [
        { id: "staff", name: "Staff device", at: [0, 1], text: "The app on a computer, phone or tablet." },
        { id: "login", name: "Cognito", at: [1, 0], text: "Staff accounts, with passkeys." },
        { id: "cdn", name: "CloudFront", at: [1, 1], text: "The only way in, for the app and the API." },
        { id: "files", name: "S3", at: [2, 0], text: "The app, and documents that open through short-lived links." },
        { id: "gate", name: "API Gateway", at: [2, 1], text: "Turns away anyone who isn't signed in." },
        { id: "cal", name: "Calendar", at: [3, 0], text: "The office's Google Calendar, kept in step with the app." },
        { id: "api", name: "Lambda", at: [3, 1], text: "One function for each area, in TypeScript." },
        { id: "mail", name: "SES", at: [3, 2], text: "Appointment reminders and other emails." },
        { id: "copy", name: "AWS Backup", at: [4, 0], text: "Locked copies, in two regions." },
        { id: "db", name: "DynamoDB", at: [4, 1], text: "Patients, sessions and payments." },
      ],
      main: ["staff", "cdn", "gate", "api", "db"],
      links: [["staff", "login"], ["cdn", "files"], ["api", "cal"], ["api", "mail"], ["db", "copy"]],
    },
  },
  {
    id: "law-practice",
    name: "Law practice",
    kind: "A lawyer's website and back office",
    text: "A site in two languages with articles, court decisions and search, and a form for asking for an appointment. Behind it, a private office for requests, clients and the calendar. Publishing an article rebuilds the site by itself.",
    stack: "Astro, React, TypeScript, Lambda, DynamoDB and Terraform",
    note: PRIVATE,
    decisions: [
      ["Publishing can't break the site", "The Publish button starts a build on AWS. If it fails, visitors keep seeing the last good version, and the office is told."],
      ["Drafts stay out of reach", "The build can read published articles and nothing else. Drafts, clients and cases are closed to it."],
      ["Two sites, one system", "The public site can only send the contact form. Everything else needs the office's own address and a login."],
      ["Priced for a small office", "Nothing runs while nobody is using it. The target is under €3 a month, with an email if it passes €5."],
    ],
    diagram: {
      caption: "The path of a request for an appointment",
      nodes: [
        { id: "visitor", name: "Visitor", at: [0, 1], text: "Reads articles and asks for an appointment." },
        { id: "office", name: "Office", at: [0, 2], text: "Requests, clients, calendar and writing." },
        { id: "cdn", name: "CloudFront", at: [1, 1], text: "One distribution for each of the two sites." },
        { id: "login", name: "Cognito", at: [2, 2], text: "The office login, with an app code or a passkey." },
        { id: "files", name: "S3", at: [2, 0], text: "The finished pages, and private files for the office." },
        { id: "gate", name: "API Gateway", at: [2, 1], text: "Checks the login on everything but the contact form." },
        { id: "build", name: "CodeBuild", at: [3, 0], text: "Rebuilds the public pages after Publish." },
        { id: "api", name: "Lambda", at: [3, 1], text: "One function for each area, each with only the access it needs." },
        { id: "mail", name: "SES", at: [4, 0], text: "Notices and appointment emails." },
        { id: "db", name: "DynamoDB", at: [4, 1], text: "Requests, clients and articles, in one table." },
      ],
      main: ["visitor", "cdn", "gate", "api", "db"],
      links: [["office", "cdn"], ["gate", "login"], ["cdn", "files"], ["api", "build"], ["build", "files"], ["api", "mail"]],
    },
  },
  {
    id: "woodworking",
    name: "Woodworking studio",
    kind: "A new site for an interior design workshop",
    text: "Interiors, furniture and fabrics, rebuilt from an ageing site: 176 photos in galleries you can filter, two languages and scroll animation. Plain HTML, CSS and JavaScript, with nothing to build or update.",
    stack: "HTML, CSS, JavaScript, S3 and CloudFront",
    note: PRIVATE,
    decisions: [
      ["Four resources and a script", "A bucket, a CloudFront distribution, a certificate and the DNS records. One script sets them up and is safe to run again, so Terraform would have added more than it saved."],
      ["The bucket is private", "Only CloudFront can read the files. Visitors always arrive over HTTPS."],
      ["It works without JavaScript", "The text is in the page itself. Scripts add the movement, the galleries and the second language."],
      ["One command to publish", "The deploy script uploads what changed and clears the cache, so a change is live soon after."],
    ],
    diagram: {
      caption: "The path of a visit",
      nodes: [
        { id: "visitor", name: "Visitor", at: [0, 0], text: "Opens the site on a phone or computer." },
        { id: "dns", name: "Route 53", at: [0, 1], text: "Points the address at CloudFront." },
        { id: "cdn", name: "CloudFront", at: [1, 0], text: "Serves the pages and photos." },
        { id: "cert", name: "Certificate", at: [1, 1], text: "Free HTTPS from AWS, renewed automatically." },
        { id: "files", name: "S3", at: [2, 0], text: "Three pages and 176 photos." },
        { id: "script", name: "Deploy script", at: [2, 1], text: "Uploads the site and clears the cache." },
      ],
      main: ["visitor", "cdn", "files"],
      links: [["dns", "visitor"], ["cert", "cdn"], ["script", "files"]],
    },
  },
];
