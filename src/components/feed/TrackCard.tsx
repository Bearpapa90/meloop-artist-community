"use client";

import { PauseRounded, PlayArrowRounded } from "@mui/icons-material";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { Track } from "@/types/domain";
import { playerAtom } from "@/state/atoms";
import { dispatchPlayerAudioCommand } from "@/lib/playerAudio";

export function TrackCard({ track, compact = false }: { track: Track; compact?: boolean }) {
  const [player, setPlayer] = useAtom(playerAtom);
  const isCurrent = player.track?.id === track.id;

  const play = () => {
    const restartingFinishedTrack = isCurrent && !player.isPlaying && player.progress >= 100;
    const nextIsPlaying = isCurrent ? !player.isPlaying : true;

    setPlayer({
      track,
      isPlaying: nextIsPlaying,
      progress: isCurrent ? (restartingFinishedTrack ? 0 : player.progress) : 0,
    });

    if (nextIsPlaying) {
      dispatchPlayerAudioCommand({ action: "play", track, restart: !isCurrent || restartingFinishedTrack });
    } else {
      dispatchPlayerAudioCommand({ action: "pause" });
    }
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1.25}
      sx={{ mt: compact ? 0 : 1.5, p: compact ? 0 : 1.15, borderRadius: 2.5, bgcolor: compact ? "transparent" : "rgba(255,255,255,0.05)" }}
    >
      <Box
        sx={{
          width: compact ? 42 : 48,
          height: compact ? 42 : 48,
          borderRadius: 2,
          flexShrink: 0,
          background: `linear-gradient(135deg, ${track.accent}, rgba(255,255,255,0.10))`,
        }}
      />
      <Box minWidth={0} flex={1}>
        <Typography noWrap fontWeight={800} variant="body2">
          {track.title}
        </Typography>
        <Typography noWrap variant="caption" color="text.secondary">
          {track.artistName} · {track.duration}
        </Typography>
      </Box>
      <IconButton
        aria-label={`${isCurrent && player.isPlaying ? "Pause" : "Play"} ${track.title}`}
        onClick={play}
        size="small"
        sx={{ bgcolor: isCurrent && player.isPlaying ? "primary.main" : "rgba(255,255,255,0.09)", color: isCurrent && player.isPlaying ? "#15111a" : "inherit" }}
      >
        {isCurrent && player.isPlaying ? <PauseRounded /> : <PlayArrowRounded />}
      </IconButton>
    </Stack>
  );
}
