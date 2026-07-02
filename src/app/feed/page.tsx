"use client";

import { useState } from "react";
import { AutoAwesomeRounded } from "@mui/icons-material";
import { Box, Button, Chip, Stack, Tab, Tabs, Typography } from "@mui/material";
import { posts } from "@/data/posts";
import { PostCard } from "@/components/feed/PostCard";
import { GenreFilter } from "@/components/ui/GenreFilter";
import { EmptyState } from "@/components/ui/EmptyState";
import { filterPostsByGenre } from "@/lib/filters";
import { useAtomValue } from "jotai";
import { selectedGenreAtom } from "@/state/atoms";

export default function FeedPage() {
  const selectedGenre = useAtomValue(selectedGenreAtom);
  const [tab, setTab] = useState(0);
  const visiblePosts = filterPostsByGenre(tab === 0 ? posts : posts.filter((post) => ["mina-park", "aya-sato"].includes(post.artistId)), selectedGenre);
  return (
    <Stack spacing={3} maxWidth={850}>
      <Box>
        <Typography variant="h3">Community feed</Typography>
        <Typography color="text.secondary" mt={0.7}>Small updates, useful feedback and the kind of work-in-progress that becomes a real release.</Typography>
      </Box>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Tabs value={tab} onChange={(_, value) => setTab(value)}><Tab label="Discover" /><Tab label="Following" /></Tabs>
        <Button startIcon={<AutoAwesomeRounded />} sx={{ display: { xs: "none", sm: "inline-flex" } }}>New post</Button>
      </Box>
      <GenreFilter />
      <Stack spacing={2.25}>
        {visiblePosts.length ? visiblePosts.map((post) => <PostCard key={post.id} post={post} />) : <EmptyState title="Nothing in this genre yet" description="Try another filter to see more artist activity." />}
      </Stack>
      <Chip label="Prototype note: Create post UI is intentionally scoped out to focus on exploration and engagement flows." sx={{ alignSelf: "start", bgcolor: "rgba(255,255,255,0.05)", color: "text.secondary" }} />
    </Stack>
  );
}
