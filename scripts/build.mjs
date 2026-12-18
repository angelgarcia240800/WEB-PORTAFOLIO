import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { transform } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

async function copyIfExists(source, destination) {
  try {
    await cp(source, destination, { recursive: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

await cp(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true });
await copyIfExists(path.join(root, "CNAME"), path.join(dist, "CNAME"));
await writeFile(path.join(dist, ".nojekyll"), "", "utf8");

const htmlSource = await readFile(path.join(root, "index.html"), "utf8");
const html = htmlSource.replace(/<!--[\s\S]*?-->/g, "");
await writeFile(path.join(dist, "index.html"), html, "utf8");

const cssSource = await readFile(path.join(root, "styles.css"), "utf8");
const css = await transform(cssSource, {
  loader: "css",
  minify: true,
  legalComments: "none",
  target: ["chrome100", "firefox100", "safari15"],
});
await writeFile(path.join(dist, "styles.css"), css.code, "utf8");

const jsSource = await readFile(path.join(root, "script.js"), "utf8");
const js = await transform(jsSource, {
  loader: "js",
  minify: true,
  legalComments: "none",
  target: ["es2020"],
});
await writeFile(path.join(dist, "script.js"), js.code, "utf8");

// El artefacto publicado no debe exponer comentarios de HTML, CSS ni JavaScript.
if (html.includes("<!--")) throw new Error("El HTML de produccion conserva comentarios");
if (css.code.includes("/*")) throw new Error("El CSS de produccion conserva comentarios");
if (js.code.includes("/*") || /(^|[^:"'`\\])\/\/[^\n]*/.test(js.code)) {
  throw new Error("El JavaScript de produccion conserva comentarios");
}

const files = ["index.html", "styles.css", "script.js"];
const sizes = await Promise.all(
  files.map(async (file) => {
    const content = await readFile(path.join(dist, file));
    return `${file}: ${content.byteLength} bytes`;
  })
);
console.log(`Paquete de produccion listo en dist/\n${sizes.join("\n")}`);
