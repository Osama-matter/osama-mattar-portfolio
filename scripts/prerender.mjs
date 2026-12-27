import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const SITE_URL = "https://osamamattar-portfolio.vercel.app";

const escapeAttr = (str) =>
  String(str)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const replaceSeoTags = (html, { title, description, url }) => {
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(description);
  const safeUrl = escapeAttr(url);

  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title.replaceAll("<", "&lt;")}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
      `<link rel="canonical" href="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
};

async function prerender() {
  const templatePath = path.join(distDir, "index.html");
  const template = fs.readFileSync(templatePath, "utf-8");

  const entryPath = path.join(ssrDir, "entry-server.mjs");
  const altEntryPath = path.join(ssrDir, "entry-server.js");
  const resolvedEntry = fs.existsSync(entryPath) ? entryPath : altEntryPath;

  const { render, homeProjectSlugs, getProjectBySlug } = await import(
    pathToFileURL(resolvedEntry).href
  );

  // 1. Prerender Home page (/)
  const homeAppHtml = render("/");
  const homeHtml = template.replace(
    '<div id="root"></div>',
    `<div id="root">${homeAppHtml}</div>`
  );
  fs.writeFileSync(templatePath, homeHtml, "utf-8");
  console.log("Prerendered: / -> dist/index.html");

  // 2. Prerender each project page (/projects/:slug)
  for (const slug of homeProjectSlugs) {
    const project = getProjectBySlug(slug);
    if (!project) continue;

    const routePath = `/projects/${slug}`;
    const pageUrl = `${SITE_URL}${routePath}`;
    const pageTitle = `${project.title} | Osama Mattar (أسامة مطر)`;
    const pageDescription = `${project.summary} — Built by Osama Mattar (أسامة مطر).`;

    const projectAppHtml = render(routePath);
    let projectHtml = template.replace(
      '<div id="root"></div>',
      `<div id="root">${projectAppHtml}</div>`
    );
    projectHtml = replaceSeoTags(projectHtml, {
      title: pageTitle,
      description: pageDescription,
      url: pageUrl,
    });

    const outDir = path.join(distDir, "projects", slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), projectHtml, "utf-8");
    console.log(`Prerendered: ${routePath} -> dist/projects/${slug}/index.html`);
  }

  // Clean up temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
