(function (root) {
  const services = {
    automation: [
      "AI & workflow automation",
      "Python, n8n, PostgreSQL",
      [
        "Map repetitive tasks",
        "Automate one core workflow",
        "Add monitoring and analytics",
      ],
    ],
    web: [
      "Custom software development",
      "React, Node.js, PostgreSQL",
      [
        "Define core user journey",
        "Build responsive application",
        "Add secure dashboard",
      ],
    ],
    marketing: [
      "Digital marketing & SEO",
      "Web analytics, Search Console",
      ["Audit search visibility", "Improve landing pages", "Track conversions"],
    ],
    cloud: [
      "Cloud infrastructure",
      "Docker, CI/CD, managed cloud",
      ["Audit infrastructure", "Automate deployment", "Add monitoring"],
    ],
  };
  const industries = {
    retail: "Prioritize customer journeys and inventory workflows.",
    education: "Prioritize learner accessibility and progress.",
    healthcare: "Validate privacy and regulatory requirements.",
    property: "Prioritize property records and operational workflows.",
    technology: "Prioritize integrations and scalability.",
    other: "Validate industry requirements during discovery.",
  };
  function recommend(a) {
    if (
      !Object.hasOwn(services, a.goal) ||
      !Object.hasOwn(industries, a.industry) ||
      !["low", "medium", "high"].includes(a.budget) ||
      !["fast", "normal", "long"].includes(a.timeline)
    )
      throw Error("Complete all four fields");
    const [service, stack, features] = services[a.goal];
    return {
      service,
      stack,
      features: features.slice(0, a.budget === "low" ? 2 : 3),
      scope: {
        low: "Starter MVP",
        medium: "Standard MVP",
        high: "Expanded discovery",
      }[a.budget],
      timeline: {
        fast: "Under 1 month",
        normal: "1–3 months",
        long: "3+ months",
      }[a.timeline],
      industry: industries[a.industry],
      risk:
        a.timeline === "fast"
          ? "Confirm feasibility; prioritize a narrow first release."
          : "Confirm scope and dependencies with Cynbit.",
    };
  }
  if (typeof module !== "undefined") module.exports = { recommend };
  else root.recommend = recommend;
})(globalThis);
