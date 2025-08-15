/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "blog.hyperhub.ai",
        port: "",
      },
    ],
  },
};

module.exports = nextConfig;
