import RuntimeFactory from "../runtime/RuntimeFactory";
import StorageService from "../../../core/services/StorageService";
import defaultConfig from "../../ai/config/defaultConfig";

export default class ImprovementService {
  static async improve(prompt) {
    if (!prompt?.trim()) {
      return "";
    }

    const config =
      StorageService.get("ai-config") ||
      defaultConfig;

    const runtime = RuntimeFactory.getRuntime(
      config?.provider,
      config
    );

    const response = await runtime.improvePrompt(prompt);

    if (typeof response === "string") {
      return response.trim() || prompt;
    }

    return (
      response?.improvedPrompt?.trim() ||
      prompt
    );
  }
}