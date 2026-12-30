/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Generate /route/index.html so URLs with trailing slashes resolve on Cloudflare Pages.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
