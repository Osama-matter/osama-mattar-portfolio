export const SITE_URL = "https://osamamattar-portfolio.vercel.app";

export const DEFAULT_TITLE = "Osama Mattar (أسامة مطر) | Backend .NET Developer";
export const DEFAULT_DESCRIPTION =
  "Osama Mattar (أسامة مطر) — Backend .NET developer and content creator building secure APIs, web applications, and multi-tenant SaaS products with ASP.NET Core, SQL Server, and PostgreSQL.";

const setMetaByAttr = (attr, key, value) => {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.setAttribute("content", value);
};

/**
 * Sync document title, meta description, robots directive, canonical link, and social tags per route.
 */
export const updatePageSeo = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonicalPath = "/",
  robots = "index, follow",
} = {}) => {
  const normalizedPath = canonicalPath.startsWith("/")
    ? canonicalPath
    : `/${canonicalPath}`;
  const fullUrl = `${SITE_URL}${normalizedPath}`;

  document.title = title;
  setMetaByAttr("name", "description", description);
  setMetaByAttr("name", "robots", robots);
  setMetaByAttr("property", "og:url", fullUrl);
  setMetaByAttr("property", "og:title", title);
  setMetaByAttr("property", "og:description", description);
  setMetaByAttr("name", "twitter:title", title);
  setMetaByAttr("name", "twitter:description", description);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute("href", fullUrl);
  }
};
