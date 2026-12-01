import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/showcase",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/showcase/categories/:category",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/showcase/:slug((?!feed\\.xml$).*)",
        destination: "/projects/:slug",
        permanent: true,
      },
      {
        source: "/research-areas",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research-areas/:slug",
        destination: "/research?area=:slug",
        permanent: true,
      },
      {
        source: "/collections",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/methodology",
        destination: "/about#how-this-site-works",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
