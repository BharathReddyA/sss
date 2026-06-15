// Prefixes static asset paths so they resolve under a GitHub Pages subpath
// (the site is served from /sss/). NEXT_PUBLIC_BASE_PATH is set to "/sss" in
// the deploy workflow and is empty in local dev.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p) => `${basePath}${p}`;
