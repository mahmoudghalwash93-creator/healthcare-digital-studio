/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export: the site is pre-rendered HTML/CSS/JS and deployed to
  // Cloudflare Pages. The only dynamic endpoint is functions/api/contact.js,
  // a Pages Function that ships alongside the static build.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
