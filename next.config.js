const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.soyab.uk",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "shipfa.st",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "*.rackcdn.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "heroicons.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "haikei.app",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "lucide.dev",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "snippets.alexandru.so",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "overflow.design",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "screen.studio",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "*.beehiiv.com",
        pathname: "**",
      },
    ],
  },
};

module.exports = nextConfig;
