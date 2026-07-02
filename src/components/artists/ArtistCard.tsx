"use client";

import Link from "next/link";
import { PersonAddAlt1Rounded, PersonRemoveRounded } from "@mui/icons-material";
import { Avatar, Box, Button, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { Artist } from "@/types/domain";
import { followedArtistIdsAtom, toastAtom } from "@/state/atoms";
import { TrackCard } from "@/components/feed/TrackCard";

export function ArtistCard({ artist, showTrack = true }: { artist: Artist; showTrack?: boolean }) {
  const [followed, setFollowed] = useAtom(followedArtistIdsAtom);
  const [, setToast] = useAtom(toastAtom);
  const isFollowed = followed.includes(artist.id);

  const toggle = () => {
    setFollowed((ids) =>
      isFollowed ? ids.filter((id) => id !== artist.id) : [...ids, artist.id],
    );
    setToast({
      message: isFollowed ? `Unfollowed ${artist.name}` : `Following ${artist.name}`,
      severity: "success",
    });
  };

  return (
    <Card sx={{ height: "100%", bgcolor: "background.paper" }}>
      <CardContent sx={{ p: 2.25, "&:last-child": { pb: 2.25 } }}>
        <Stack direction="row" spacing={1.25} alignItems="start">
          <Avatar
            sx={{ width: 48, height: 48, bgcolor: artist.accent, color: "#17131c", fontWeight: 900 }}
          >
            {artist.avatar}
          </Avatar>
          <Box minWidth={0} flex={1}>
            <Stack direction="row" spacing={0.55} alignItems="baseline" flexWrap="wrap" useFlexGap>
              <Typography
                component={Link}
                href={`/artists/${artist.id}`}
                color="inherit"
                sx={{ textDecoration: "none", lineHeight: 1.25 }}
                noWrap
                fontWeight={850}
              >
                {artist.name}
              </Typography>
              <Typography variant="caption" color="text.secondary" aria-hidden>
                ·
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {artist.role}
              </Typography>
              <Typography variant="caption" color="text.secondary" aria-hidden>
                ·
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {artist.city}
              </Typography>
            </Stack>
          </Box>
        </Stack>
        <Stack direction="row" spacing={0.7} mt={1.7} flexWrap="wrap" useFlexGap>
          <Chip label={artist.genre} size="small" sx={{ bgcolor: "rgba(255,255,255,0.065)" }} />
          <Chip
            label={`${artist.followers.toLocaleString()} followers`}
            size="small"
            variant="outlined"
            sx={{ borderColor: "rgba(255,255,255,0.12)", color: "text.secondary" }}
          />
        </Stack>
        <Typography variant="body2" lineHeight={1.55} color="text.secondary" mt={1.5} sx={{ minHeight: 65 }}>
          {artist.bio}
        </Typography>
        {showTrack && <TrackCard track={artist.track} compact />}
        <Button
          onClick={toggle}
          fullWidth
          variant={isFollowed ? "outlined" : "contained"}
          startIcon={isFollowed ? <PersonRemoveRounded /> : <PersonAddAlt1Rounded />}
          sx={{
            mt: 1.6,
            bgcolor: isFollowed ? "transparent" : "primary.main",
            color: isFollowed ? "text.primary" : "#1d1721",
            borderColor: "rgba(255,255,255,0.16)",
          }}
        >
          {isFollowed ? "Following" : "Follow"}
        </Button>
      </CardContent>
    </Card>
  );
}
