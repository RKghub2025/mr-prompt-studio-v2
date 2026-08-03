import AIRuntime from "../AIRuntime";

export default class MockRuntime extends AIRuntime {
  async improvePrompt(prompt) {
    return {
      improvedPrompt: `IMPROVED: ${prompt}`,
    };
  }

  async evaluatePrompt(_prompt) {
    void _prompt;
    return {
      score: { overall: 0.5 },
      framework: "mock",
      improvements: [],
      analysis: {},
    };
  }

  async comparePrompt(basePrompt, targetPrompt) {
    return {
      summary: "Mock comparison",
      diffs: [],
      basePrompt,
      targetPrompt,
    };
  }

  async convertPrompt(prompt, format) {
    return `Converted (${format}): ${prompt}`;
  }

  async recommendFramework(_prompt) {
    void _prompt;
    return {
      name: "mock-framework",
      reason: "Mock recommendation",
    };
  }

  async generateExamples(prompt, count = 1) {
    return Array.from({ length: count }).map((_, i) => ({ id: i + 1, prompt: `Example ${i + 1} for ${prompt}` }));
  }
}
