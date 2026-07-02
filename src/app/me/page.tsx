"use client";

import Link from "next/link";
import { EditRounded, FavoriteRounded, GroupRounded, LocalActivityRounded } from "@mui/icons-material";
import { useMemo, useState } from "react";
import { Avatar, Box, Button, Card, CardContent, Chip, Divider, Grid, Stack, TextField, Typography } from "@mui/material";
import { useAtomValue } from "jotai";
import { artists } from "@/data/artists";
import { events } from "@/data/events";
import { posts } from "@/data/posts";
import { EventCard } from "@/components/events/EventCard";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { followedArtistIdsAtom, joinedEventIdsAtom, likedPostIdsAtom } from "@/state/atoms";
import { EmptyState } from "@/components/ui/EmptyState";

export default function MyPage() {
  const joined = useAtomValue(joinedEventIdsAtom);
  const liked = useAtomValue(likedPostIdsAtom);
  const followed = useAtomValue(followedArtistIdsAtom);
  const [editing, setEditing] = useState(false);
  const myEvents = useMemo(() => events.filter((event) => joined.includes(event.id)), [joined]);
  const myArtists = useMemo(() => artists.filter((artist) => followed.includes(artist.id)), [followed]);
  const likedPosts = useMemo(() => posts.filter((post) => liked.includes(post.id)), [liked]);
  return (
    <Stack spacing={3.5}>
      <Card sx={{ background: "linear-gradient(125deg, rgba(233,162,255,0.19), rgba(117,228,208,0.08))" }}><CardContent sx={{ p: { xs: 2.4, sm: 3.2 }, "&:last-child": { pb: { xs: 2.4, sm: 3.2 } } }}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={2.5}><Stack direction="row" spacing={2} alignItems="center"><Avatar sx={{ width: 74, height: 74, bgcolor: "#e9a2ff", color: "#17131c", fontSize: 22, fontWeight: 900 }}>JH</Avatar><Box><Typography variant="h4">JOOJIHOON</Typography><Typography color="text.secondary">@joojihoon · Creator profile</Typography><Stack direction="row" spacing={0.8} mt={1}><Chip size="small" label="Music explorer" /><Chip size="small" label="Tokyo" /></Stack></Box></Stack><Button onClick={() => setEditing(!editing)} startIcon={<EditRounded />} variant="outlined" sx={{ alignSelf: { xs: "stretch", sm: "center" }, borderColor: "rgba(255,255,255,0.18)", color: "text.primary" }}>{editing ? "Save profile" : "Edit profile"}</Button></Stack>{editing && <Stack spacing={1.4} mt={2.6} maxWidth={620}><TextField label="Display name" defaultValue="JOOJIHOON" /><TextField label="Short bio" defaultValue="I like discovering strong hooks, original creator stories and people who ship their ideas." multiline minRows={2} /></Stack>}</CardContent></Card>
      <Grid container spacing={2}>{[[<LocalActivityRounded color="primary" />, joined.length, "events registered"],[<GroupRounded color="secondary" />, followed.length, "artists followed"],[<FavoriteRounded sx={{ color: "#ff9fc3" }} />, liked.length, "posts liked"]].map(([icon, value, label]) => <Grid key={String(label)} size={{ xs: 12, sm: 4 }}><Card sx={{ bgcolor: "rgba(255,255,255,0.035)" }}><CardContent><Stack direction="row" alignItems="center" justifyContent="space-between"><Box><Typography variant="h4" fontWeight={900}>{value}</Typography><Typography variant="caption" color="text.secondary">{label}</Typography></Box>{icon}</Stack></CardContent></Card></Grid>)}</Grid>
      <Box><Typography variant="h5" fontWeight={850} mb={1.6}>My events</Typography>{myEvents.length ? <Grid container spacing={2}>{myEvents.map((event) => <Grid key={event.id} size={{ xs: 12, sm: 6, lg: 4 }}><EventCard event={event} /></Grid>)}</Grid> : <EmptyState title="No events saved yet" description="Explore events and register for one to see it here." />}</Box>
      <Box><Typography variant="h5" fontWeight={850} mb={1.6}>Following</Typography>{myArtists.length ? <Grid container spacing={2}>{myArtists.map((artist) => <Grid key={artist.id} size={{ xs: 12, sm: 6, lg: 4 }}><ArtistCard artist={artist} /></Grid>)}</Grid> : <EmptyState title="No artists followed yet" description="Find a creator whose work you want to keep up with." />}</Box>
      <Card sx={{ bgcolor: "rgba(255,255,255,0.03)" }}><CardContent><Typography fontWeight={850}>Liked activity</Typography><Typography variant="body2" color="text.secondary" mt={0.5}>{likedPosts.length ? `${likedPosts.length} posts saved in your local prototype session.` : "Like a post in the feed and your activity will appear here."}</Typography>{likedPosts.length > 0 && <Stack direction="row" gap={1} mt={1.5} flexWrap="wrap">{likedPosts.map((post) => <Chip component={Link} href="/feed" key={post.id} clickable label={`${post.artistName}: ${post.genre}`} />)}</Stack>}</CardContent></Card>
    </Stack>
  );
}
