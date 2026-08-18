const { getCaseStudies } = require("./lib/sheet");

module.exports = {
  siteUrl: "https://www.anumjawaid.org",
  generateRobotsTxt: true,
  exclude: ["/api/*"],
  additionalPaths: async () => {
    try {
      const caseStudies = await getCaseStudies();
      return caseStudies.map((c) => ({
        loc: `/case-studies/${c.id}`,
        changefreq: "weekly",
        priority: 0.8,
      }));
    } catch (err) {
      console.error("Sitemap: couldn't fetch case studies, skipping dynamic routes", err);
      return [];
    }
  },
};