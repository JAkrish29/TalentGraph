import { mockVoiceProvider } from "@/lib/providers/mock-voice-provider";
import type { VoiceProvider } from "@/lib/providers/voice-provider";

export function createVoiceProvider(): VoiceProvider {
  switch (process.env.VOICE_PROVIDER) {
    case "deepgram":
    case "assemblyai":
      // Production integration point: preserve the interface and replace mock delegation.
      return mockVoiceProvider;
    case "mock":
    default:
      return mockVoiceProvider;
  }
}
