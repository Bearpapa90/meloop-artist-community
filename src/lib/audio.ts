/**
 * Local, original preview loops bundled with the prototype.
 * They are intentionally short demos, not a streaming implementation.
 */
const audioPreviewSources: Record<string, string> = {
  "t-mina": "/audio/blue-hour-demo.wav",
  "t-ren": "/audio/neon-weather-demo.wav",
  "t-sora": "/audio/side-street-demo.wav",
  "t-aya": "/audio/voice-sketch-demo.wav",
  "t-leo": "/audio/blue-hour-demo.wav",
  "t-hana": "/audio/neon-weather-demo.wav",
};

export const getAudioPreviewSrc = (trackId: string) => audioPreviewSources[trackId] ?? null;

export const formatPreviewTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  const remainder = String(wholeSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
};
