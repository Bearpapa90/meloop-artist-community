"use client";

import { useEffect, useRef, useState } from "react";
import { PauseRounded, PlayArrowRounded, QueueMusicRounded, SkipNextRounded } from "@mui/icons-material";
import { Box, IconButton, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { playerAtom } from "@/state/atoms";
import { formatPreviewTime, getAudioPreviewSrc } from "@/lib/audio";
import { dispatchPlayerAudioCommand, subscribePlayerAudioCommand } from "@/lib/playerAudio";

/**
 * Uses a short original local preview loop. A production player would replace
 * this with a licensed streaming/entitlement layer, but controls and progress
 * here are backed by a real HTMLAudioElement.
 */
export function MiniPlayer() {
  const [player, setPlayer] = useAtom(playerAtom);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const latestPlayerRef = useRef(player);
  const [durationSeconds, setDurationSeconds] = useState(0);

  latestPlayerRef.current = player;
  const audioSrc = player.track ? getAudioPreviewSrc(player.track.id) : null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncDuration = () => setDurationSeconds(audio.duration || 0);

    const syncProgress = () => {
      const state = latestPlayerRef.current;
      if (!state.track || !audio.duration) return;
      const progress = Math.min(100, (audio.currentTime / audio.duration) * 100);
      if (Math.abs(state.progress - progress) > 0.35) {
        setPlayer({ ...state, progress });
      }
    };

    const markEnded = () => {
      const state = latestPlayerRef.current;
      setPlayer({ ...state, isPlaying: false, progress: 100 });
    };

    const unsubscribe = subscribePlayerAudioCommand((command) => {
      if (command.action === "pause") {
        audio.pause();
        return;
      }

      const src = getAudioPreviewSrc(command.track.id);
      if (!src) return;

      const sourceChanged = !audio.currentSrc.endsWith(src);
      if (sourceChanged) {
        audio.src = src;
        audio.load();
        setDurationSeconds(0);
      }

      if (command.restart) {
        audio.currentTime = 0;
      }

      // This listener is triggered directly from the user's click on a track
      // or the player, so browsers permit the resulting audio playback.
      void audio.play().catch(() => {
        const state = latestPlayerRef.current;
        setPlayer({ ...state, isPlaying: false });
      });
    });

    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("timeupdate", syncProgress);
    audio.addEventListener("ended", markEnded);

    return () => {
      unsubscribe();
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("timeupdate", syncProgress);
      audio.removeEventListener("ended", markEnded);
    };
  }, [setPlayer]);

  // Browser autoplay rules mean refresh should restore the selected track and
  // position, but not start audio without a new user gesture.
  useEffect(() => {
    if (!player.track || !audioSrc || player.isPlaying) return;
    const audio = audioRef.current;
    if (!audio || audio.currentSrc.endsWith(audioSrc)) return;
    audio.src = audioSrc;
    audio.load();
  }, [audioSrc, player.isPlaying, player.track?.id]);

  const toggle = () => {
    if (!player.track) return;

    const hasFinished = player.progress >= 100;
    const nextState = {
      ...player,
      progress: hasFinished ? 0 : player.progress,
      isPlaying: hasFinished ? true : !player.isPlaying,
    };
    setPlayer(nextState);

    if (nextState.isPlaying) {
      dispatchPlayerAudioCommand({ action: "play", track: player.track, restart: hasFinished });
    } else {
      dispatchPlayerAudioCommand({ action: "pause" });
    }
  };

  const previewElapsed = durationSeconds ? (player.progress / 100) * durationSeconds : 0;

  return (
    <>
      <audio ref={audioRef} preload="metadata" />
      {!player.track || !audioSrc ? null : (
        <Paper
          elevation={0}
          sx={{
            position: "fixed",
            zIndex: 20,
            left: { xs: 12, md: 278 },
            right: 12,
            bottom: 12,
            px: { xs: 1.25, sm: 2 },
            py: 1.1,
            borderRadius: 3.5,
            bgcolor: "rgba(21,23,34,0.92)",
            border: "1px solid rgba(255,255,255,0.10)",
            backdropFilter: "blur(18px)",
          }}
        >
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: 2,
                flexShrink: 0,
                background: `linear-gradient(135deg, ${player.track.accent}, rgba(255,255,255,0.12))`,
              }}
            />
            <Box minWidth={0} sx={{ flex: 1 }}>
              <Typography noWrap variant="body2" fontWeight={850}>
                {player.track.title}
              </Typography>
              <Typography noWrap variant="caption" color="text.secondary">
                {player.track.artistName} · Original demo preview · {formatPreviewTime(previewElapsed)} / {formatPreviewTime(durationSeconds)}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={player.progress}
                aria-label="Playback progress"
                sx={{
                  mt: 0.65,
                  height: 3,
                  borderRadius: 3,
                  bgcolor: "rgba(255,255,255,0.08)",
                  "& .MuiLinearProgress-bar": { background: player.track.accent, transition: "transform 180ms linear" },
                }}
              />
            </Box>
            <IconButton aria-label={player.isPlaying ? "Pause" : "Play"} onClick={toggle} sx={{ bgcolor: "rgba(255,255,255,0.08)" }}>
              {player.isPlaying ? <PauseRounded /> : <PlayArrowRounded />}
            </IconButton>
            <IconButton aria-label="Next track" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              <SkipNextRounded />
            </IconButton>
            <IconButton aria-label="Open queue" sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              <QueueMusicRounded />
            </IconButton>
          </Stack>
        </Paper>
      )}
    </>
  );
}
