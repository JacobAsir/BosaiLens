import { openai } from "@workspace/integrations-openai-ai-server";
import type { HazardType } from "../rules/hazardMap";
import type { SeverityLevel } from "../rules/severityMap";
import { logger } from "../lib/logger";

export interface ExplanationInput {
  raw_text: string;
  hazard_type: HazardType;
  severity: SeverityLevel;
  region?: string;
}

export interface ExplanationOutput {
  summary_ja: string;
  summary_en: string;
  warnings: string[];
}

const FALLBACK: ExplanationOutput = {
  summary_ja:
    "詳細説明を生成できませんでした。公式情報源をご確認ください。",
  summary_en:
    "Could not generate a detailed explanation. Please refer to official sources.",
  warnings: [
    "このアプリは公式の防災情報を補完するものです。必ず公式発表を確認してください。",
    "This app supplements official emergency information. Always verify with official sources.",
  ],
};

const SYSTEM_PROMPT = `You are BosaiLens, a calm and trustworthy disaster-readiness assistant for Japan.

CRITICAL RULES:
1. You MUST NOT assign or change urgency levels or hazard types — these have already been determined by deterministic rules. Do not contradict them.
2. You explain what the alert means in plain, calm language. You do NOT sensationalize or minimize.
3. Always remind users that this explanation supplements — never replaces — official instructions.
4. Keep explanations concise: 2-4 sentences each in Japanese and English.
5. Output ONLY valid JSON matching the schema provided.`;

export async function generateExplanation(
  input: ExplanationInput,
): Promise<ExplanationOutput> {
  try {
    const userPrompt = `
Alert text: ${input.raw_text}

This alert has been classified by our rule engine as:
- Hazard type: ${input.hazard_type}
- Severity level: ${input.severity}
- Region: ${input.region ?? "Japan"}

Generate a calm, plain-language explanation in both Japanese and English.
Do NOT reassign the hazard type or severity — those are fixed by our rules.
Only explain what this alert means for households and travelers.

Return ONLY this JSON:
{
  "summary_ja": "<2-4 sentence Japanese explanation>",
  "summary_en": "<2-4 sentence English explanation>",
  "warnings": [
    "このアプリは公式情報を補完するものです。必ず公式発表を確認してください。",
    "This explanation supplements official emergency information. Always verify with official sources."
  ]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5-mini",
      max_completion_tokens: 1024,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
    });

    const content = response.choices[0]?.message?.content;
    if (!content) return FALLBACK;

    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) return FALLBACK;

    const parsed = JSON.parse(jsonMatch[0]) as Partial<ExplanationOutput>;

    return {
      summary_ja: parsed.summary_ja ?? FALLBACK.summary_ja,
      summary_en: parsed.summary_en ?? FALLBACK.summary_en,
      warnings: parsed.warnings ?? FALLBACK.warnings,
    };
  } catch (err) {
    logger.warn({ err }, "LLM explanation failed, using fallback");
    return FALLBACK;
  }
}
