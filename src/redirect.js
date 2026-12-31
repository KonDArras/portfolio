// Links to the earlier versions of the site (#/projects/karachat, #karachat, #release) still lead somewhere sensible.
const old = location.hash.replace(/^#\/?/, "");
const pages = { projects: "projects", guides: "guides", now: "experience", log: "experience", stack: "experience" };
const id = old.replace("projects/", "");
if (/^(realmshaper|karachat|dm-portfolio|clinic|law-practice|woodworking)$/.test(id)) location.replace(`project-${id}.html`);
else if (old === "release") location.replace("experience.html#release");
else if (Object.hasOwn(pages, old)) location.replace(`${pages[old]}.html`);
