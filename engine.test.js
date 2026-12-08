const { test } = require("node:test");
const assert = require("node:assert/strict");
const { recommend } = require("./engine");
for (const goal of ["automation", "web", "marketing", "cloud"])
  test(goal + " all combinations", () => {
    for (const industry of [
      "retail",
      "education",
      "healthcare",
      "property",
      "technology",
      "other",
    ])
      for (const budget of ["low", "medium", "high"])
        for (const timeline of ["fast", "normal", "long"]) {
          const r = recommend({ goal, industry, budget, timeline });
          assert.ok(r.service && r.stack && r.industry);
          assert.equal(r.features.length, budget === "low" ? 2 : 3);
        }
  });
test("invalid input rejected", () =>
  assert.throws(() => recommend({ goal: "unknown" })));
