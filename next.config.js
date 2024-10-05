const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.soyab.uk",
      },
      {
        protocol: "https",
        hostname: "shipfa.st",
      },
      {
        protocol: "https",
        hostname: "*.rackcdn.com",
      },
      {
        protocol: "https",
        hostname: "heroicons.com",
      },
      {
        protocol: "https",
        hostname: "haikei.app",
      },
      {
        protocol: "https",
        hostname: "lucide.dev",
      },
      {
        protocol: "https",
        hostname: "snippets.alexandru.so",
      },
      {
        protocol: "https",
        hostname: "overflow.design",
      },
      {
        protocol: "https",
        hostname: "screen.studio",
      },
      {
        protocol: "https",
        hostname: "*.beehiiv.com",
      },
      {
        protocol: "https",
        hostname: "byedispute.com",
      },
      {
        protocol: "https",
        hostname: "zenvoice.io",
      },
      {
        protocol: "https",
        hostname: "marvinbot.com",
      },
      {
        protocol: "https",
        hostname: "indiepa.ge",
      },
      {
        protocol: "https",
        hostname: "launchvir.al",
      },
      {
        protocol: "https",
        hostname: "tailwindui.com",
      },
      {
        protocol: "https",
        hostname: "*.gstatic.com",
      },
    ],
  },
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    return config;
  },
};

module.exports = nextConfig;
