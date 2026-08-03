import AIRuntime from "../AIRuntime";
import OllamaProvider from "../../../ai/providers/OllamaProvider";
import defaultConfig from "../../../ai/config/defaultConfig";
import improvePromptTemplate from "../../../ai/prompts/ImprovePrompt";

export default class OllamaRuntime extends AIRuntime {
  constructor(config = null) {
    super();

    this.config = config || defaultConfig;
    this.provider = new OllamaProvider(this.config);
  }

  async improvePrompt(prompt) {
    const text = prompt?.trim();

    if (!text) {
      return { improvedPrompt: "" };
    }

    const response = await this.provider.execute(
      improvePromptTemplate,
      text
    );

    const improvedPrompt =
      typeof response === "string"
        ? response.trim()
        : "";

    return {
      improvedPrompt:
        improvedPrompt || text,
    };
  }

  async evaluatePrompt(_prompt) {
    void _prompt;
    throw new Error("Not implemented: evaluatePrompt via OllamaRuntime");
  }

  async comparePrompt(_basePrompt, _targetPrompt) {
    void _basePrompt;
    void _targetPrompt;
    throw new Error("Not implemented: comparePrompt via OllamaRuntime");
  }

  async convertPrompt(_prompt, _format) {
    void _prompt;
    void _format;
    throw new Error("Not implemented: convertPrompt via OllamaRuntime");
  }

  async recommendFramework(_prompt) {
    void _prompt;
    throw new Error("Not implemented: recommendFramework via OllamaRuntime");
  }

  async generateExamples(_prompt, _count = 1) {
    void _prompt;
    void _count;
    throw new Error("Not implemented: generateExamples via OllamaRuntime");
  }
}
