"use client";

import Link from "next/link";
import { ChatBubbleOutlineRounded, FavoriteBorderRounded, FavoriteRounded, MoreHorizRounded } from "@mui/icons-material";
import { Avatar, Box, Card, CardContent, Chip, IconButton, Stack, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { Post } from "@/types/domain";
import { likedPostIdsAtom } from "@/state/atoms";
import { TrackCard } from "./TrackCard";

export function PostCard({ post }: { post: Post }) {
  const [likedIds, setLikedIds] = useAtom(likedPostIdsAtom);
  const liked = likedIds.includes(post.id);
  const toggleLike = () => setLikedIds((ids) => liked ? ids.filter((id) => id !== post.id) : [...ids, post.id]);
  const visibleLikes = post.likes + (liked ? 1 : 0);
  return (
    <Card sx={{ overflow: "hidden", bgcolor: post.featured ? "rgba(233,162,255,0.075)" : "background.paper" }}>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 }, "&:last-child": { pb: { xs: 2, sm: 2.5 } } }}>
        <Stack direction="row" alignItems="center" spacing={1.2}>
          <Avatar sx={{ bgcolor: post.accent, color: "#17131c", fontWeight: 900 }}>{post.avatar}</Avatar>
          <Box flex={1} minWidth={0}>
            <Typography component={Link} href={`/artists/${post.artistId}`} color="inherit" sx={{ textDecoration: "none" }} variant="body2" fontWeight={850}>{post.artistName}</Typography>
            <Typography variant="caption" color="text.secondary">{post.handle} · {post.createdAt}</Typography>
          </Box>
          <Chip size="small" label={post.genre} sx={{ display: { xs: "none", sm: "flex" }, bgcolor: "rgba(255,255,255,0.065)", color: "text.secondary" }} />
          <IconButton aria-label="Post options" size="small"><MoreHorizRounded /></IconButton>
        </Stack>
        <Typography variant="body2" lineHeight={1.7} mt={2}>{post.body}</Typography>
        {post.track && <TrackCard track={post.track} />}
        <Stack direction="row" spacing={0.5} mt={1.6}>
          <IconButton aria-label={liked ? "Unlike post" : "Like post"} onClick={toggleLike} size="small" sx={{ color: liked ? "#ff9fc3" : "text.secondary" }}>{liked ? <FavoriteRounded /> : <FavoriteBorderRounded />}</IconButton>
          <Typography variant="caption" color="text.secondary" sx={{ alignSelf: "center", mr: 1.2 }}>{visibleLikes}</Typography>
          <IconButton aria-label="Open comments" size="small" sx={{ color: "text.secondary" }}><ChatBubbleOutlineRounded /></IconButton>
          <Typography variant="caption" color="text.secondary" sx={{ alignSelf: "center" }}>{post.comments}</Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}
