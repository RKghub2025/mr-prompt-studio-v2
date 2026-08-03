import MockRuntime from "./providers/MockRuntime";
import OllamaRuntime from "./providers/OllamaRuntime";

const providers = {
  mock: () => new MockRuntime(),
  ollama: (cfg) => new OllamaRuntime(cfg),
};

export function createRuntime(providerName = null, config = null) {
  const name = providerName || (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_AI_PROVIDER) || "mock";

  const factory = providers[name] || providers["mock"];

  return factory(config);
}

export default {
  createRuntime,
};
