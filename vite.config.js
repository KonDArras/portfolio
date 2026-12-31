import { defineConfig } from "vite";
import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, basename } from "node:path";

// Every page is written in React but shipped as plain HTML: src/pages.jsx is rendered here, at build time, into the
// template index.html. Visitors download no framework, and search engines see the text.
const root = import.meta.dirname;
async function render() {
  const out = await build({
    stdin: { contents: 'import {renderToStaticMarkup as r} from "react-dom/server"; import pages from "./src/pages.jsx"; module.exports = pages.map((p) => ({ ...p, body: r(p.body) }));', resolveDir: root, loader: "js" },
    bundle: true, write: false, platform: "node", format: "cjs", jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' },
  });
  const m = { exports: [] };
  new Function("module", "exports", "require", out.outputFiles[0].text)(m, m.exports, createRequire(import.meta.url));
  const template = readFileSync(resolve(root, "index.html"), "utf8");
  const text = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return new Map(m.exports.map((p) => [p.file, template
    .replaceAll("%title%", () => text(p.title)).replaceAll("%description%", () => text(p.description))
    .replace("<!--page-->", () => p.body + (p.file === "index.html" ? '\n<script type="module" src="/src/redirect.js"></script>' : ""))]));
}

let pages;
const isPage = (id) => pages?.has(basename(id)) && resolve(root, basename(id)) === resolve(id);
const staticPages = {
  name: "static-pages",
  enforce: "pre",
  async config(_, { command }) {
    if (command !== "build") return;
    pages = await render();
    return { build: { rollupOptions: { input: [...pages.keys()].map((f) => resolve(root, f)) } } };
  },
  resolveId: (id) => (isPage(id) ? id : undefined),
  load: (id) => (isPage(id) ? pages.get(basename(id)) : undefined),
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const url = req.url.split("?")[0], file = url === "/" ? "index.html" : url.slice(1);
      if (!file.endsWith(".html")) return next();
      try {
        const html = (await render()).get(file);
        if (!html) return next();
        res.setHeader("Content-Type", "text/html").end(await server.transformIndexHtml(url, html));
      } catch (e) { next(e); }
    });
  },
  handleHotUpdate({ file, server }) { if (/src\/(.+\.jsx|data\.js)$/.test(file)) { server.ws.send({ type: "full-reload" }); return []; } },
};

// base: "./" keeps asset paths relative, so the build works from any S3 or CloudFront path.
export default defineConfig({ plugins: [staticPages], base: "./" });
