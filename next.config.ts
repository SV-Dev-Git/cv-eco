import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // Sur GitHub Pages, le site est servi dans le sous-dossier /cv-eco
  basePath: process.env.GITHUB_ACTIONS ? '/cv-eco' : '',
  images: { unoptimized: true },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
