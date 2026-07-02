"use client";

import { Stack, Chip } from "@mui/material";
import { useAtom } from "jotai";
import { genres } from "@/types/domain";
import { selectedGenreAtom } from "@/state/atoms";

export function GenreFilter() {
  const [genre, setGenre] = useAtom(selectedGenreAtom);
  return (
    <Stack direction="row" spacing={1} sx={{ overflowX: "auto", pb: 0.5, "&::-webkit-scrollbar": { display: "none" } }}>
      {genres.map((item) => <Chip key={item} label={item} onClick={() => setGenre(item)} color={genre === item ? "primary" : "default"} sx={{ bgcolor: genre === item ? "primary.main" : "rgba(255,255,255,0.045)", color: genre === item ? "#1b1720" : "text.secondary", flexShrink: 0 }} />)}
    </Stack>
  );
}
