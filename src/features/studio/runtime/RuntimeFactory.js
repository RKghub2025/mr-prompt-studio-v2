import MockRuntime from "./providers/MockRuntime";
import OllamaRuntime from "./providers/OllamaRuntime";

const providers = {
  mock: () => new MockRuntime(),
  ollama: (config) => new OllamaRuntime(config),
};

export function createRuntime(providerName = null, config = null) {
  const runtimeName =
    providerName ||
    import.meta.env.VITE_AI_PROVIDER ||
    "mock";

  console.log("[RuntimeFactory] Selected runtime:", runtimeName);

  const factory = providers[runtimeName] || providers.mock;

  return factory(config);
}

export function getRuntime(providerName = null, config = null) {
  return createRuntime(providerName, config);
}

export default {
  createRuntime,
  getRuntime,
};