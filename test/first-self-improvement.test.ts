import assert from "node:assert/strict";
import test from "node:test";
import { analyzeFirstSelfImprovement } from "../atlas/engineering/first-self-improvement.js";

test("Atlas Engineering Intelligence recommends improvements from engineering signals", () => {
  const result = analyzeFirstSelfImprovement({
    repository: "mobius-brain",
    signals: {
      buildPassed: true,
      testsPassed: false,
      lintPassed: true,
      typecheckPassed: true,
      securityPassed: true,
      documentationPresent: true,
      ciConfigured: false
    },
    repeatedFailures: ["tests pending", "missing CI"]
  });

  assert.equal(result.repository, "mobius-brain");
  assert.ok(result.score < 100);
  assert.ok(result.recommendations.length >= 2);
  assert.equal(result.memoryRecord.tags.includes("first-self-improvement"), true);
});
