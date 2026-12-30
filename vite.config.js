import { defineConfig } from "vite";
import { build } from "esbuild";
import { createRequire } from "node:module";

// The page is written in React but shipped as plain HTML: it is rendered here,
// at build time, so visitors download no framework and search engines see the text.
function staticPage() {
  async function render() {
    const out = await build({
      stdin: { contents: 'import {renderToStaticMarkup as r} from "react-dom/server"; import {createElement as h} from "react"; import Page from "./src/Page.jsx"; module.exports = r(h(Page));', resolveDir: import.meta.dirname, loader: "js" },
      bundle: true, write: false, platform: "node", format: "cjs", jsx: "automatic", define: { "process.env.NODE_ENV": '"production"' },
    });
    const m = { exports: "" };
    new Function("module", "exports", "require", out.outputFiles[0].text)(m, m.exports, createRequire(import.meta.url));
    return m.exports;
  }
  return {
    name: "static-page",
    transformIndexHtml: { order: "pre", handler: async (html) => html.replace("<!--page-->", await render()) },
    handleHotUpdate({ file, server }) { if (/src\/(Page\.jsx|data\.js)$/.test(file)) { server.ws.send({ type: "full-reload" }); return []; } },
  };
}

// base: "./" keeps asset paths relative, so the build works from any S3 or CloudFront path.
export default defineConfig({ plugins: [staticPage()], base: "./" });
