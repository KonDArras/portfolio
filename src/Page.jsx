import { site, work, before, layers, certificates, studying, education, offHours, release, abort, guides, projects } from "./data.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const date = (d) => (d ? `${MONTHS[d[1] - 1]} ${d[0]}` : "now");
const now = new Date();
const START = 2020 * 12 + 9, END = now.getFullYear() * 12 + now.getMonth() + 1;
const place = ([y, m]) => ((y * 12 + m - 1 - START) / (END - START)) * 100;
const Out = ({ href, children }) => (href ? <a href={href} target="_blank" rel="noopener">{children}</a> : children);
const curve = (pts) => pts.slice(1).reduce((d, p, i) => { const a = pts[i], h = (p.x - a.x) / 2; return `${d}C${a.x + h} ${a.y} ${p.x - h} ${p.y} ${p.x} ${p.y}`; }, `M${pts[0].x} ${pts[0].y}`);

function Links() {
  return (
    <p className="links">
      <a className="buoy" href={`mailto:${site.email}`}>Email me</a>
      <a href={site.cv} download>Download CV</a>
      <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
    </p>
  );
}

const Diver = () => (
  <svg id="diver" viewBox="0 0 60 150" aria-hidden="true">
    <path className="fin" d="M26 52 16 6q-1-6 5-4l8 3 1 46zM33 52l1-46 8-4q6-1 4 5L38 52z" />
    <path className="suit" d="M25 50q5-3 14 0l1 26q3 12-1 24l-3 9h-9l-3-9q-4-12-1-24z" />
    <path className="suit" d="m25 100-3 26 5 20q3 4 4-1l-3-19 3-20zM39 100l2 26-5 20q-3 4-4-1l4-19-4-20z" />
    <ellipse className="skin" cx="31.5" cy="116" rx="7" ry="9" /><path className="mask" d="M25 116h13l-2 6h-9z" />
  </svg>
);

export default function Page() {
  const current = work.filter((w) => !w.to);
  return (
    <>
      <a className="skip" href="#now">Skip to the content</a>
      <div id="line" aria-hidden="true"><div id="tags" /><Diver /><output id="depth">0 m</output></div>
      <canvas id="plankton" aria-hidden="true" />

      <header id="top">
        <div className="sky">
          <nav aria-label="Sections">
            <a href="#now">Now</a><a href="#release">How I ship</a><a href="#stack">Stack</a><a href="#log">Log</a>
            {projects.length > 0 && <a href="#projects">Projects</a>}<a href="#guides">Guides</a><a href="#contact">Contact</a>
          </nav>
          <div className="who">
            <div><h1>{site.name}</h1><p className="role">{site.role}</p></div>
            <div className="lens"><img src="profile.jpg" width="400" height="400" alt={site.name} fetchpriority="high" /></div>
          </div>
        </div>
        <svg className="surface" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path className="back" d="M0 38Q120 12 240 38T480 38T720 38T960 38T1200 38T1440 38T1680 38T1920 38V90H0Z" /><path className="front" d="M0 56Q90 32 180 56T360 56T540 56T720 56T900 56T1080 56T1260 56T1440 56T1620 56T1800 56V90H0Z" />
        </svg>
        <svg className="float" viewBox="0 0 80 70" aria-hidden="true"><path d="M40 4v22" /><path className="flag" d="M41 4h24l-6 8 6 8H41z" /><ellipse cx="40" cy="44" rx="34" ry="17" /><ellipse className="hole" cx="40" cy="39" rx="15" ry="6" /></svg>
        <div className="shallow"><p className="intro">{site.intro}</p><Links /></div>
      </header>

      <main>
        <section id="now">
          <h2>Two jobs, right now</h2>
          <div className="two">
            {current.map((w) => (
              <article key={w.company}>
                <h3><Out href={w.link}>{w.company}</Out></h3>
                <p className="sub">{w.role}, {w.place}. Since {date(w.from)}.</p>
                <ul>{w.did.map((d) => <li key={d}>{d}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="release">
          <h2>I ship the way I dive</h2>
          <p className="lead">In freediving you plan the dive, follow the line and know when to turn. A release works the same way. Drag along the line.</p>
          <div className="dive" data-release={JSON.stringify({ steps: release, abort })}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path className="water" d={`${curve(release)}V0H${release[0].x}Z`} /><path className="route" d={curve(release)} />
              <path className="turn" d={curve([release[4], abort])} />
            </svg>
            <ol className="stops">{release.map((s, i) => <li key={s.ship} style={{ left: `${s.x}%`, top: `${s.y}%` }}><button type="button" data-step={i}>{s.ship}</button></li>)}</ol>
            <span className="here" aria-hidden="true" />
          </div>
          <input id="scrub" type="range" min="0" max={release.length - 1} step="1" defaultValue="3" aria-label="Step of the release" />
          <div className="step" aria-live="polite"><p className="dives">{release[3].dive}</p><h3>{release[3].ship}</h3><p className="what">{release[3].text}</p></div>
          <button id="abort" type="button" aria-pressed="false">What if it goes wrong?</button>
          <noscript><ol className="plain">{release.map((s) => <li key={s.ship}><b>{s.ship}.</b> {s.text}</li>)}</ol></noscript>
        </section>

        <section id="stack">
          <h2>What is down there</h2>
          <p className="lead">Everyone sees the surface. These are the layers under it, and I've worked in all four.</p>
        </section>
        <ol className="layers">
          {layers.map((l) => <li key={l.name}><h3>{l.name}</h3><p className="sub">{l.why}</p><p className="items">{l.items.join(", ")}</p></li>)}
        </ol>

        <section id="log">
          <h2>Dive log</h2>
          <ol className="log">
            {work.map((w) => (
              <li key={w.company}>
                <div className="bar" aria-hidden="true"><i style={{ left: `${place(w.from)}%`, right: `${w.to ? 100 - place([w.to[0], w.to[1] + 1]) : 0}%` }} /></div>
                <p className="when">{date(w.from)} to {date(w.to)}</p>
                <div><h3>{w.role}</h3><p className="sub"><Out href={w.link}>{w.company}</Out></p>{w.to && <ul>{w.did.map((d) => <li key={d}>{d}</li>)}</ul>}</div>
              </li>
            ))}
          </ol>
          <p className="sub">{before}</p>
        </section>

        {projects.length > 0 && (
          <section id="projects"><h2>Projects</h2><div className="two">{projects.map((p) => <article key={p.name}><h3><Out href={p.link}>{p.name}</Out></h3><p>{p.text}</p></article>)}</div></section>
        )}

        <section id="guides">
          <h2>Notes from the way down</h2>
          <div className="two">{guides.map((g) => <article key={g.title}><h3>{g.title}</h3><ul>{g.points.map((p) => <li key={p}>{p}</li>)}</ul></article>)}</div>
        </section>
      </main>

      <footer id="contact">
        <div className="deep">
          <h2>You reached the bottom. Say hello.</h2>
          <Links />
          <dl>
            <div><dt>Studied</dt><dd>{education}</dd></div>
            <div><dt>Certified</dt><dd>{certificates.join(", ")}</dd></div>
            <div><dt>Studying for</dt><dd>{studying}</dd></div>
            <div><dt>Out of office</dt><dd>{offHours}</dd></div>
          </dl>
          <p><a href="#top">Back to the surface</a></p>
        </div>
        <svg className="bed" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path className="r1" d="M0 120q180-70 360-30t330 10 300-40 450 40v120H0z" /><path className="r2" d="M900 220q10-70 70-86t90 20 80-8 70 74zM240 220q14-44 60-52t74 52z" /><path className="r3" d="M0 172q240-36 520-8t480-6 440 4v58H0z" />
        </svg>
      </footer>
    </>
  );
}
