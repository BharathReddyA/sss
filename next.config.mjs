/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export to static HTML in ./out for GitHub Pages
  output: "export",
  // Served from https://<user>.github.io/sss/ — set in the deploy workflow
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  // Pages serves folder/index.html
  trailingSlash: true,
  // No Next image optimization server in a static export
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
