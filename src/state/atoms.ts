"use client";

import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { Genre, Track } from "@/types/domain";

export type PlayerState = {
  track: Track | null;
  isPlaying: boolean;
  progress: number;
};

const initialPlayerState: PlayerState = { track: null, isPlaying: false, progress: 28 };

export const selectedGenreAtom = atom<Genre>("All");
export const likedPostIdsAtom = atomWithStorage<string[]>("meloop-liked-posts", []);
export const followedArtistIdsAtom = atomWithStorage<string[]>("meloop-followed-artists", []);
export const joinedEventIdsAtom = atomWithStorage<string[]>("meloop-joined-events", []);
export const playerAtom = atomWithStorage<PlayerState>("meloop-player", initialPlayerState);
export const playerExpandedAtom = atom(false);
export const toastAtom = atom<{ message: string; severity: "success" | "info" } | null>(null);
