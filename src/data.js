// All the words on the site. Work history and skills follow the CV in public/.
export const site = {
  name: "Christos Karagiannis",
  role: "Site Reliability Engineer, DevOps and Cloud",
  place: "Artemida, Greece",
  email: "christos.s.karagiannis@gmail.com",
  linkedin: "https://www.linkedin.com/in/chris-karagiannis/",
  cv: "christos-karagiannis-cv.pdf",
  intro:
    "I keep cloud systems running for a bank and build new ones for EU-funded projects. Mostly AWS, Terraform and pipelines. I started in security, so I look at every system from below as well.",
};

// `from` and `to` are [year, month]. Leave `to` out for a job that is still going.
export const work = [
  {
    company: "NN (Nationale-Nederlanden)", link: "https://www.linkedin.com/company/nationale-nederlanden",
    role: "Site Reliability Engineer", place: "Netherlands, remote", from: [2025, 10],
    did: [
      "Migrate applications between AWS environments, mapping what they depend on first",
      "Watch the bank's systems in CloudWatch and handle incidents in ServiceNow",
      "Track compliance through AWS Config, Security Hub, Inspector, SCPs and Azure Policy",
      "Maintain and upgrade the CI/CD pipelines in Azure DevOps",
    ],
  },
  {
    company: "VASS", link: "https://www.linkedin.com/company/vass",
    role: "DevOps and Cloud Engineer", place: "EU-funded projects", from: [2023, 5],
    did: [
      "Build serverless AWS architectures with AI components, delivered on schedule",
      "Write the infrastructure in Terraform, serverless and server-based",
      "Build test and deployment pipelines in GitLab CI and Jenkins",
      "Found and fixed critical bugs before they became security issues",
    ],
  },
  {
    company: "Encode (Obrela Security Industries)", link: "https://gr.linkedin.com/company/encode-sa",
    role: "Cyber Security Analyst", from: [2022, 9], to: [2023, 5],
    did: ["Investigated security events from firewalls, IDS/IPS and the SIEM, and took part in incident response", "Analysed phishing, malware and social engineering cases"],
  },
  {
    company: "Alphaomegazed Ltd.", link: "https://www.linkedin.com/company/alphaomegazed",
    role: "IT and Security Engineer", from: [2022, 3], to: [2022, 8],
    did: ["Ran vulnerability assessments for clients working towards ISO 27001 and 27701", "Deployed an Open XDR platform for a client and trained their staff"],
  },
  {
    company: "Hellenic Army, Computer Science Department",
    role: "IT Manager, Lieutenant", from: [2020, 11], to: [2022, 1],
    did: ["Ran the department's IT and wrote its policies and manuals", "Set up the VoIP network across several army camps"],
  },
];
export const before = "Before that, 2017 to 2020: e-commerce operations, online sales and technical support.";

// From the surface down.
export const layers = [
  { name: "Delivery", why: "How a change gets out", items: ["Azure DevOps", "GitLab CI", "Jenkins", "Docker"] },
  { name: "Cloud", why: "What it runs on", items: ["AWS", "Terraform", "Serverless", "AWS CDK", "CloudFormation", "CloudWatch", "Azure"] },
  { name: "Systems", why: "What holds that up", items: ["Linux", "Networking", "Bash", "Python", "Active Directory", "Windows", "VoIP"] },
  { name: "Security", why: "What everything rests on", items: ["Security Hub", "AWS Config", "QRadar SIEM", "Incident response", "Vulnerability assessment", "Penetration testing", "ISO 27001"] },
];
export const certificates = ["AWS Certified Cloud Practitioner", "Stellar Cyber Certified Associate"];
export const studying = "AWS Certified CloudOps Engineer, Associate";
export const education = "Computer Engineering, University of Patras";
export const offHours = "Freediving, triathlon, hiking and brewing beer. Tree hugger. Aspiring homesteader.";

// x and y are percent of the drawing: x is time, y is depth.
export const release = [
  { x: 4, y: 12, dive: "Brief the dive", ship: "Agree the state", text: "Terraform state lives in a remote backend with a lock, one per environment. Everyone looks at the same plan." },
  { x: 19, y: 30, dive: "Equalise early", ship: "Fail fast", text: "Lint and unit tests run before anything touches real infrastructure. If it hurts at five metres, you stop at five metres." },
  { x: 34, y: 58, dive: "Follow one line", ship: "Build once", text: "One artifact is built, and that same artifact moves through every environment. Nothing is rebuilt on the way." },
  { x: 47, y: 84, dive: "Check before the turn", ship: "Read the diff", text: "The pipeline runs the plan, and a person reads it. The diff is the code review." },
  { x: 57, y: 92, dive: "Touch the plate", ship: "Apply", text: "The change goes in. This is the shortest part, because everything above made it boring." },
  { x: 77, y: 46, dive: "Come up slowly", ship: "Verify", text: "Health checks, alarms and compliance rules are watched while traffic returns." },
  { x: 95, y: 12, dive: "Signal that you're OK", ship: "Released", text: "A dive only counts once the diver surfaces and gives the OK sign. A release only counts once it's healthy." },
];
export const abort = { x: 74, y: 12, dive: "Turn early", ship: "Roll back", text: "Something is wrong, so we go straight up. Rollback is a stage in the pipeline, tested like the others. Nobody opens an SSH session at 2am." };

export const guides = [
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

// Add { name, link, text } here and a Projects section appears.
export const projects = [];
