const { z } = require("zod");

const OutputSchema = z.object({
  company: z.string().describe("The name of the company researched"),
  decision: z.enum(["INVEST", "PASS"]).describe("The final investment decision"),
  confidence: z.enum(["low", "medium", "high"]).describe("Confidence level in the decision"),
  summary: z.string().describe("A brief summary of the research and rationale"),
  reasoning: z.object({
    positives: z.array(z.string()).describe("List of positive factors"),
    risks: z.array(z.string()).describe("List of risk factors"),
    key_factors: z.string().describe("The most critical factors influencing the decision")
  }),
  sources_used: z.array(z.string()).describe("List of URLs used as sources for this research")
});

module.exports = {
  OutputSchema
};
