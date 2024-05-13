module.exports = {
  siteUrl: process.env.SITE_URL || "http://localhost:3000/",
  generateRobotsTxt: true,
  exclude: ["/twitter-image.*", "/opengraph-image.*", "/icon.*", "apple-icon.*"],
};
