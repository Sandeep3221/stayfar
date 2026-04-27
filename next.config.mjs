/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow any hostname for local dev; restrict in production
    remotePatterns: [],
  },
};

export default nextConfig;
