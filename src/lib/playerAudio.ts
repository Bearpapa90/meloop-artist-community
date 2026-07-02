"use client";

import { Track } from "@/types/domain";

export type PlayerAudioCommand =
  | { action: "play"; track: Track; restart?: boolean }
  | { action: "pause" };

const EVENT_NAME = "meloop-player-audio";

export const dispatchPlayerAudioCommand = (command: PlayerAudioCommand) => {
  window.dispatchEvent(new CustomEvent<PlayerAudioCommand>(EVENT_NAME, { detail: command }));
};

export const subscribePlayerAudioCommand = (handler: (command: PlayerAudioCommand) => void) => {
  const listener = (event: Event) => handler((event as CustomEvent<PlayerAudioCommand>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
};
