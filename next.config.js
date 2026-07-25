/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // GitHub Pages project site: https://siddarthadarisi.github.io/haven-ml-pipeline/
  basePath: process.env.NODE_ENV === 'production' ? '/haven-ml-pipeline' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/haven-ml-pipeline/' : undefined,
};

module.exports = nextConfig;
