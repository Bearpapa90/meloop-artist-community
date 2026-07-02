"use client";

import Link from "next/link";
import { ArrowForwardRounded, CalendarMonthRounded, LocalFireDepartmentRounded, PlayArrowRounded, TrendingUpRounded } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Chip, Grid, Stack, Typography } from "@mui/material";
import { artists } from "@/data/artists";
import { events } from "@/data/events";
import { posts } from "@/data/posts";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { EventCard } from "@/components/events/EventCard";
import { PostCard } from "@/components/feed/PostCard";
import { GenreFilter } from "@/components/ui/GenreFilter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { filterPostsByGenre } from "@/lib/filters";
import { useAtomValue } from "jotai";
import { followedArtistIdsAtom, joinedEventIdsAtom, likedPostIdsAtom, selectedGenreAtom } from "@/state/atoms";

export default function HomePage() {
  const selectedGenre = useAtomValue(selectedGenreAtom);
  const joined = useAtomValue(joinedEventIdsAtom);
  const followed = useAtomValue(followedArtistIdsAtom);
  const liked = useAtomValue(likedPostIdsAtom);
  const visiblePosts = filterPostsByGenre(posts, selectedGenre).slice(0, 2);
  return (
    <Stack spacing={4.5}>
      <Box sx={{ position: "relative", overflow: "hidden", borderRadius: { xs: 4, md: 5 }, p: { xs: 2.4, sm: 3.2, md: 4.5 }, background: "linear-gradient(125deg, rgba(233,162,255,0.28), rgba(117,228,208,0.12) 55%, rgba(255,255,255,0.03))", border: "1px solid rgba(255,255,255,0.10)" }}>
        <Box sx={{ position: "absolute", width: 380, height: 380, borderRadius: "50%", right: -110, top: -190, bgcolor: "rgba(117,228,208,0.17)", filter: "blur(22px)" }} />
        <Stack maxWidth={670} spacing={1.6} position="relative">
          <Chip icon={<LocalFireDepartmentRounded />} label="Your creator week is moving" sx={{ alignSelf: "start", bgcolor: "rgba(11,12,17,0.35)" }} />
          <Typography variant="h2" sx={{ fontSize: { xs: 35, md: 54 }, lineHeight: 0.98 }}>Make the next connection count.</Typography>
          <Typography color="text.secondary" lineHeight={1.75}>Discover people, share momentum, and turn one idea into your next stage, demo, or collaboration.</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.2} pt={1}>
            <Button component={Link} href="/artists" variant="contained" endIcon={<ArrowForwardRounded />} sx={{ bgcolor: "primary.main", color: "#1b1520" }}>Explore artists</Button>
            <Button component={Link} href="/events" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.22)", color: "text.primary" }}>Find an event</Button>
          </Stack>
        </Stack>
      </Box>

      <Grid container spacing={2}>
        {[
          [String(joined.length), "events registered", <CalendarMonthRounded color="primary" />],
          [String(followed.length), "artists followed", <TrendingUpRounded color="secondary" />],
          [String(liked.length), "posts liked", <PlayArrowRounded color="primary" />],
        ].map(([value, label, icon]) => <Grid size={{ xs: 12, sm: 4 }} key={String(label)}><Card sx={{ bgcolor: "rgba(255,255,255,0.035)" }}><CardContent><Stack direction="row" justifyContent="space-between" alignItems="center"><Box><Typography variant="h4" fontWeight={900}>{value}</Typography><Typography variant="caption" color="text.secondary">{label}</Typography></Box>{icon}</Stack></CardContent></Card></Grid>)}
      </Grid>

      <Box>
        <SectionHeading eyebrow="Discover" title="What is moving right now" action={<Button component={Link} href="/feed" size="small" endIcon={<ArrowForwardRounded />}>View feed</Button>} />
        <GenreFilter />
        <Grid container spacing={2} mt={0.3}>
          {visiblePosts.map((post) => <Grid key={post.id} size={{ xs: 12, lg: 6 }}><PostCard post={post} /></Grid>)}
        </Grid>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <SectionHeading eyebrow="Upcoming" title="Save something worth showing up for" action={<Button component={Link} href="/events" size="small" endIcon={<ArrowForwardRounded />}>All events</Button>} />
          <Grid container spacing={2}>
            {events.slice(0, 2).map((event) => <Grid key={event.id} size={{ xs: 12, sm: 6 }}><EventCard event={event} /></Grid>)}
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, lg: 5 }}>
          <SectionHeading eyebrow="People" title="Artists to follow" action={<Button component={Link} href="/artists" size="small" endIcon={<ArrowForwardRounded />}>Explore</Button>} />
          <Stack spacing={2}>{artists.slice(0, 2).map((artist) => <ArtistCard key={artist.id} artist={artist} />)}</Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}
