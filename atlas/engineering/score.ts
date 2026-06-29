export interface EngineeringSignals {
  buildPassed: boolean;
  testsPassed: boolean;
  lintPassed: boolean;
  typecheckPassed: boolean;
  securityPassed: boolean;
  documentationPresent: boolean;
  ciConfigured: boolean;
}

export interface AtlasEngineeringScore {
  score: number;
  grade: "excellent" | "healthy" | "watch" | "critical";
  recommendations: string[];
}

export function calculateAtlasEngineeringScore(signals: EngineeringSignals): AtlasEngineeringScore {
  const checks = [
    [signals.buildPassed, 20, "Fix build failures."],
    [signals.testsPassed, 20, "Fix failing tests or add missing test coverage."],
    [signals.lintPassed, 10, "Resolve lint issues."],
    [signals.typecheckPassed, 15, "Resolve TypeScript type-check issues."],
    [signals.securityPassed, 15, "Resolve high or critical dependency vulnerabilities."],
    [signals.documentationPresent, 10, "Add or update engineering documentation."],
    [signals.ciConfigured, 10, "Add Mobius Engineering Cloud CI workflow."]
  ] as const;

  let score = 0;
  const recommendations: string[] = [];

  for (const [passed, weight, recommendation] of checks) {
    if (passed) score += weight;
    else recommendations.push(recommendation);
  }

  return {
    score,
    grade: score >= 90 ? "excellent" : score >= 75 ? "healthy" : score >= 50 ? "watch" : "critical",
    recommendations
  };
}
