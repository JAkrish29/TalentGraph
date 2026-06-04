import { mockAIProvider } from "@/lib/providers/mock-ai-provider";
import type { AIProvider } from "@/lib/providers/ai-provider";

export function createOpenAIProvider(): AIProvider {
  // Production integration point: replace delegation with OpenAI Responses API calls.
  return mockAIProvider;
}

export function createAnthropicProvider(): AIProvider {
  // Production integration point: replace delegation with Anthropic Messages API calls.
  return mockAIProvider;
}

export function createAIProvider(): AIProvider {
  switch (process.env.AI_PROVIDER) {
    case "openai":
      return createOpenAIProvider();
    case "anthropic":
      return createAnthropicProvider();
    case "mock":
    default:
      return mockAIProvider;
  }
}
