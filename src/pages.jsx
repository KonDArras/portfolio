import { site, work, before, skills, certificates, studying, education, languages, books, hobbies, release, rollback, guides, projects } from "./data.js";
import * as icons from "./icons.jsx";
import Diagram from "./Diagram.jsx";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const date = (d) => (d ? `${MONTHS[d[1] - 1]} ${d[0]}` : "now");
const Out = ({ href, children }) => (href ? <a href={href} target="_blank" rel="noopener">{children}</a> : children);
const page = (p) => `project-${p.id}.html`;
const NAV = [["experience.html", "Experience"], ["projects.html", "Projects"], ["guides.html", "Guides"], ["about.html", "About"]];

function Layout({ file, children }) {
  const here = file.startsWith("project") ? "projects.html" : file;
  return (
    <>
      <a className="skip" href="#main">Skip to the content</a>
      <header className="bar">
        <div className="wrap">
          <a className="name" href="index.html">{site.name}</a>
          <nav aria-label="Pages">{NAV.map(([href, label]) => <a key={href} href={href} aria-current={href === here ? "page" : undefined}>{label}</a>)}</nav>
          <a className="cta small" href={site.cv} download>Download CV</a>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer id="contact">
        <div className="wrap">
          <h2>Hiring a cloud engineer? Let's talk.</h2>
          <p><a className="mail" href={`mailto:${site.email}`}>{site.email}</a></p>
          <p className="actions"><a className="cta" href={site.cv} download>Download CV</a><Out href={site.linkedin}>LinkedIn</Out></p>
        </div>
      </footer>
    </>
  );
}

function Home() {
  const first = projects.find((p) => p.id === "karachat"), others = projects.filter((p) => p !== first);
  return (
    <>
      <section className="hero wrap">
        <div>
          <h1>{site.name}<span>{site.role}</span></h1>
          <p className="intro">{site.intro}</p>
          <p className="actions"><a className="cta" href={site.cv} download>Download CV</a><a href="#contact">Contact me</a></p>
        </div>
        <img src="profile.jpg" width="320" height="400" alt={site.name} fetchPriority="high" />
      </section>

      <section className="wrap">
        <dl className="facts">
          <div><dt>Working at</dt>{work.filter((w) => !w.to).map((w) => <dd key={w.company}>{w.company}<small>{w.role}, since {date(w.from)}</small></dd>)}</div>
          <div><dt>Certified</dt>{certificates.map((c) => <dd key={c}>{c}</dd>)}<dd><small>Studying for {studying}</small></dd></div>
          <div><dt>Based in</dt><dd>{site.place}</dd></div>
        </dl>
      </section>

      <section className="wrap">
        <h2>What I work with</h2>
        <dl className="skills">{skills.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.items.map(([name]) => name).join(", ")}</dd></div>)}</dl>
      </section>

      <section className="wrap">
        <h2>Systems I've built</h2>
        <article className="first">
          <Diagram project={first} />
          <div>
            <h3 style={{ viewTransitionName: `title-${first.id}` }}><a href={page(first)}>{first.name}</a></h3>
            <p className="kind">{first.kind}</p>
            <p>{first.text}</p>
          </div>
        </article>
        <ul className="rows">
          {others.map((p) => <li key={p.id}><h3 style={{ viewTransitionName: `title-${p.id}` }}><a href={page(p)}>{p.name}</a></h3><p>{p.kind}</p></li>)}
        </ul>
      </section>

      <section className="wrap">
        <h2>Where I've worked</h2>
        <ol className="jobs">
          {work.map((w) => <li key={w.company}><p>{date(w.from)} to {date(w.to)}</p><h3>{w.role}</h3><p>{w.company}</p></li>)}
        </ol>
        <p className="after">{before} I studied {education}. <a href="experience.html">See my full experience</a></p>
      </section>
    </>
  );
}

function Project({ project: p }) {
  const guide = guides.find((g) => g.from === p.id);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="wrap project">
      <header>
        <h1 style={{ viewTransitionName: `title-${p.id}` }}>{p.name}</h1>
        <div>
          <p className="intro">{p.kind}. {p.text}</p>
          {p.link ? <p className="actions"><Out href={p.link}>Open {p.link.replace("https://", "")}</Out></p> : <p className="kind">{p.note}</p>}
        </div>
      </header>
      {p.diagram && (
        <section aria-labelledby="built">
          <h2 id="built" className="skip">How it's built</h2>
          <Diagram project={p} />
          <p className="key"><span /> {p.diagram.caption}</p>
          <dl className="parts">{p.diagram.nodes.map((n) => <div key={n.id}><dt>{n.name}</dt><dd>{n.text}</dd></div>)}</dl>
        </section>
      )}
      {p.decisions && <section><h2>Why it's built this way</h2><dl className="why">{p.decisions.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></section>}
      <section className="split"><h2>Made with</h2><p className="stack">{p.stack}</p></section>
      {guide && <section className="split"><h2>What it taught me</h2><div><h3>{guide.title}</h3><ul className="points">{guide.points.map((t) => <li key={t}>{t}</li>)}</ul></div></section>}
      <p className="next">Next project <a href={page(next)}>{next.name}</a></p>
    </article>
  );
}

function Experience() {
  return (
    <>
      <header className="wrap top"><h1>Experience</h1><p className="intro">Cloud and reliability work today, built on a start in cyber security and IT operations.</p></header>
      <section className="wrap">
        <ol className="career">
          {work.map((w) => (
            <li key={w.company}>
              <p className="kind">{date(w.from)} to {date(w.to)}</p>
              <div>
                <h2>{w.role}</h2>
                <p className="at"><Out href={w.link}>{w.company}</Out>{w.place && `, ${w.place}`}</p>
                <ul className="points">{w.did.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="after">{before}</p>
      </section>
      <section className="wrap" id="release">
        <h2>How I ship a release</h2>
        <ol className="release">
          {release.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          <li className="back"><h3>{rollback[0]}</h3><p>{rollback[1]}</p></li>
        </ol>
      </section>
      <section className="wrap">
        <h2>Skills</h2>
        <div className="levels">
          {skills.map((s) => <div key={s.name}><h3>{s.name}</h3><ul>{s.items.map(([name, level]) => <li key={name}>{name}{level && <span>{level}</span>}</li>)}</ul></div>)}
        </div>
      </section>
      <section className="wrap">
        <h2>Education and certificates</h2>
        <dl className="skills">
          <div><dt>Studied</dt><dd>{education}</dd></div>
          <div><dt>Certified</dt><dd>{certificates.join(", ")}</dd></div>
          <div><dt>Studying for</dt><dd>{studying}</dd></div>
          <div><dt>Languages</dt><dd>{languages}</dd></div>
        </dl>
      </section>
    </>
  );
}

function Projects() {
  return (
    <>
      <header className="wrap top"><h1>Projects</h1><p className="intro">Six systems I designed, built and run on AWS. Open one to see its architecture and the reasons behind it.</p></header>
      <section className="wrap grid">
        {projects.map((p) => (
          <article key={p.id}>
            <Diagram project={p} />
            <h2 style={{ viewTransitionName: `title-${p.id}` }}><a href={page(p)}>{p.name}</a></h2>
            <p>{p.kind}</p>
            <p className="kind">{p.stack}</p>
          </article>
        ))}
      </section>
    </>
  );
}

const Guide = ({ guide: g }) => {
  const from = projects.find((p) => p.id === g.from);
  return <article><h3>{g.title}</h3>{from && <p className="kind">From <a href={page(from)}>{from.name}</a></p>}<ul className="points">{g.points.map((t) => <li key={t}>{t}</li>)}</ul></article>;
};
function Guides() {
  return (
    <>
      <header className="wrap top"><h1>Guides</h1><p className="intro">Short lessons from things I've built and run.</p></header>
      <section className="wrap"><h2>Cloud, delivery and security</h2><div className="guides">{guides.filter((g) => !g.from).map((g) => <Guide key={g.title} guide={g} />)}</div></section>
      <section className="wrap"><h2>Lessons from my projects</h2><div className="guides">{guides.filter((g) => g.from).map((g) => <Guide key={g.title} guide={g} />)}</div></section>
    </>
  );
}

function About() {
  return (
    <>
      <section className="hero about wrap">
        <div>
          <h1>About me</h1>
          <p className="intro">I'm Christos, a cloud engineer in {site.place}. {site.intro}</p>
          <p className="intro">I like explaining technical problems to people who aren't technical, and preparing well enough that the release itself is boring.</p>
          <p className="actions"><a className="cta" href={site.cv} download>Download CV</a><a href="#contact">Contact me</a></p>
        </div>
        <img src="profile.jpg" width="320" height="400" alt={site.name} />
      </section>
      <section className="wrap">
        <h2>Away from the keyboard</h2>
        <ul className="hobbies">
          {hobbies.map((h) => { const Icon = icons[h.icon]; return <li key={h.name}><Icon /><div><h3>{h.name}</h3><p>{h.text}</p></div></li>; })}
        </ul>
      </section>
      <section className="wrap"><dl className="skills"><div><dt>Languages</dt><dd>{languages}</dd></div><div><dt>Reading</dt><dd>{books}</dd></div></dl></section>
    </>
  );
}

const make = (file, title, description, body) => ({ file, title, description, body: <Layout file={file}>{body}</Layout> });
export default [
  make("index.html", `${site.name}, ${site.role}`, "Cloud engineer in Greece. AWS, Terraform and CI/CD for a bank and EU-funded projects, with a background in security.", <Home />),
  make("experience.html", `Experience, ${site.name}`, "Site reliability, DevOps and cyber security roles, skills, certificates and how I ship a release.", <Experience />),
  make("projects.html", `Projects, ${site.name}`, "Six systems on AWS, each with its architecture and the reasons behind it.", <Projects />),
  make("guides.html", `Guides, ${site.name}`, "Short guides on Terraform, pipelines, serverless, security and lessons from my own projects.", <Guides />),
  make("about.html", `About ${site.name}`, "A cloud engineer in Greece, and what I do away from the keyboard.", <About />),
  ...projects.map((p) => make(page(p), `${p.name}, ${site.name}`, `${p.kind}. Made with ${p.stack}.`, <Project project={p} />)),
];
