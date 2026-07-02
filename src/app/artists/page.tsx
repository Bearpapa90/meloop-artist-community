"use client";

import { useMemo, useState } from "react";
import { SearchRounded } from "@mui/icons-material";
import { Box, Chip, Grid, InputAdornment, Stack, TextField, Typography } from "@mui/material";
import { ArtistCard } from "@/components/artists/ArtistCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { artists } from "@/data/artists";
import { filterArtists } from "@/lib/filters";
import { genres, roles, Genre, Role } from "@/types/domain";

export default function ArtistsPage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState<Genre>("All");
  const [role, setRole] = useState<Role>("All");
  const visible = useMemo(() => filterArtists(artists, query, genre, role), [query, genre, role]);
  return (
    <Stack spacing={3.5}>
      <Box maxWidth={720}>
        <Typography variant="h3">Find your next collaborator</Typography>
        <Typography color="text.secondary" mt={0.7}>Search by sound, role or city. The best collaboration starts with knowing what someone is trying to make.</Typography>
      </Box>
      <TextField value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search artists, cities, skills or tags" InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded color="disabled" /></InputAdornment> }} sx={{ maxWidth: 680 }} />
      <Stack spacing={1.35}>
        <Typography variant="caption" color="text.secondary" fontWeight={850}>GENRE</Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>{genres.map((item) => <Chip key={item} label={item} onClick={() => setGenre(item)} color={genre === item ? "primary" : "default"} sx={{ bgcolor: genre === item ? "primary.main" : "rgba(255,255,255,0.05)", color: genre === item ? "#1b1520" : "text.secondary" }} />)}</Stack>
        <Typography variant="caption" color="text.secondary" fontWeight={850} mt={1.2}>ROLE</Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>{roles.map((item) => <Chip key={item} label={item} onClick={() => setRole(item)} variant={role === item ? "filled" : "outlined"} sx={{ borderColor: "rgba(255,255,255,0.12)", bgcolor: role === item ? "rgba(117,228,208,0.18)" : "transparent" }} />)}</Stack>
      </Stack>
      <Typography variant="body2" color="text.secondary">{visible.length} artists match your filters</Typography>
      {visible.length ? <Grid container spacing={2.25}>{visible.map((artist) => <Grid key={artist.id} size={{ xs: 12, sm: 6, lg: 4 }}><ArtistCard artist={artist} /></Grid>)}</Grid> : <EmptyState title="No artists match yet" description="Try a broader genre or a shorter search phrase." />}
    </Stack>
  );
}
