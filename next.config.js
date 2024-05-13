const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.soyab.uk",
        pathname: "**",
      },
    ],
  },
};

module.exports = nextConfig;
