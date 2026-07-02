"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowBackRounded, ForumRounded, PersonAddAlt1Rounded, PersonRemoveRounded } from "@mui/icons-material";
import { Avatar, Box, Button, Card, CardContent, Chip, Divider, Grid, Stack, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { Artist } from "@/types/domain";
import { posts } from "@/data/posts";
import { followedArtistIdsAtom, toastAtom } from "@/state/atoms";
import { TrackCard } from "@/components/feed/TrackCard";
import { PostCard } from "@/components/feed/PostCard";

export function ArtistDetailClient({ artist }: { artist: Artist }) {
  const [followed, setFollowed] = useAtom(followedArtistIdsAtom);
  const [, setToast] = useAtom(toastAtom);
  const [requested, setRequested] = useState(false);
  const isFollowed = followed.includes(artist.id);
  const toggleFollow = () => { setFollowed((ids) => isFollowed ? ids.filter((id) => id !== artist.id) : [...ids, artist.id]); setToast({ message: isFollowed ? `Unfollowed ${artist.name}` : `Following ${artist.name}`, severity: "success" }); };
  const activity = posts.filter((post) => post.artistId === artist.id);
  return (
    <Stack spacing={3.2} maxWidth={960}>
      <Button component={Link} href="/artists" startIcon={<ArrowBackRounded />} sx={{ alignSelf: "start", color: "text.secondary" }}>Back to artists</Button>
      <Card sx={{ overflow: "hidden", background: `linear-gradient(135deg, ${artist.accent}30, rgba(255,255,255,0.035) 55%)` }}>
        <CardContent sx={{ p: { xs: 2.4, sm: 3.5 }, "&:last-child": { pb: { xs: 2.4, sm: 3.5 } } }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2.2} alignItems={{ xs: "start", sm: "center" }}>
            <Avatar sx={{ width: 92, height: 92, bgcolor: artist.accent, color: "#18131c", fontSize: 28, fontWeight: 900 }}>{artist.avatar}</Avatar>
            <Box flex={1}>
              <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap><Typography variant="h3">{artist.name}</Typography><Chip label={artist.role} size="small" /></Stack>
              <Typography color="text.secondary">{artist.handle} · {artist.city} · {artist.followers.toLocaleString()} followers</Typography>
              <Typography mt={1.4} lineHeight={1.7} maxWidth={670}>{artist.bio}</Typography>
              <Stack direction="row" spacing={0.8} mt={1.6} flexWrap="wrap" useFlexGap>{artist.tags.map((tag) => <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.14)" }} />)}</Stack>
            </Box>
            <Stack direction={{ xs: "row", sm: "column" }} spacing={1} width={{ xs: "100%", sm: 180 }}>
              <Button onClick={toggleFollow} variant={isFollowed ? "outlined" : "contained"} startIcon={isFollowed ? <PersonRemoveRounded /> : <PersonAddAlt1Rounded />} sx={{ bgcolor: isFollowed ? "transparent" : "primary.main", color: isFollowed ? "text.primary" : "#1b1520", borderColor: "rgba(255,255,255,0.16)" }}>{isFollowed ? "Following" : "Follow"}</Button>
              <Button onClick={() => { setRequested(true); setToast({ message: `Collaboration request sent to ${artist.name}`, severity: "success" }); }} variant="outlined" startIcon={<ForumRounded />} sx={{ borderColor: "rgba(255,255,255,0.16)", color: "text.primary" }}>{requested ? "Request sent" : "Collaborate"}</Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card><CardContent><Typography fontWeight={850}>Featured track</Typography><TrackCard track={artist.track} /><Divider sx={{ my: 2 }} /><Typography variant="caption" color="text.secondary">PROTOTYPE DETAIL</Typography><Typography variant="body2" mt={0.6} color="text.secondary">A short original audio preview is bundled to demonstrate browser playback and persistent client state. A production client would connect this surface to a licensed streaming / entitlement layer.</Typography></CardContent></Card>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}><Typography variant="h5" fontWeight={850} mb={1.5}>Activity</Typography><Stack spacing={2}>{activity.length ? activity.map((post) => <PostCard key={post.id} post={post} />) : <Card><CardContent><Typography color="text.secondary">No public activity yet.</Typography></CardContent></Card>}</Stack></Grid>
      </Grid>
    </Stack>
  );
}
