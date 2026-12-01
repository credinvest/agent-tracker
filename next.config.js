/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    '/api/runs': ['./data/**'],
  },
};
module.exports = nextConfig;
