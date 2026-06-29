import { calculateAtlasEngineeringScore, type EngineeringSignals } from "./score.js";

export interface SelfImprovementInput {
  repository: string;
  signals: EngineeringSignals;
  repeatedFailures?: string[];
}

export interface SelfImprovementRecommendation {
  repository: string;
  score: number;
  grade: string;
  summary: string;
  recommendations: string[];
  memoryRecord: {
    title: string;
    summary: string;
    tags: string[];
  };
}

export function analyzeFirstSelfImprovement(input: SelfImprovementInput): SelfImprovementRecommendation {
  const score = calculateAtlasEngineeringScore(input.signals);
  const repeatedFailures = input.repeatedFailures ?? [];

  const recommendations = [...score.recommendations];

  if (repeatedFailures.length > 0) {
    recommendations.push(`Investigate repeated failures: ${repeatedFailures.join(", ")}.`);
  }

  const summary = recommendations.length === 0
    ? `${input.repository} is healthy. No corrective action required.`
    : `${input.repository} needs ${recommendations.length} engineering improvement action(s).`;

  return {
    repository: input.repository,
    score: score.score,
    grade: score.grade,
    summary,
    recommendations,
    memoryRecord: {
      title: `Atlas Engineering Intelligence analyzed ${input.repository}`,
      summary,
      tags: ["atlas-engineering-intelligence", "first-self-improvement", input.repository]
    }
  };
}
