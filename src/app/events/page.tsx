"use client";

import { useMemo, useState } from "react";
import { CalendarMonthRounded } from "@mui/icons-material";
import { Box, Chip, Grid, Stack, Typography } from "@mui/material";
import { EventCard } from "@/components/events/EventCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { events } from "@/data/events";
import { filterEvents } from "@/lib/filters";
import { Event } from "@/types/domain";

const types: ("All" | Event["type"])[] = ["All", "Online", "In person"];
const cities = ["All", "Tokyo", "Osaka", "Online"];

export default function EventsPage() {
  const [type, setType] = useState<(typeof types)[number]>("All");
  const [city, setCity] = useState("All");
  const visible = useMemo(() => filterEvents(events, type, city), [type, city]);
  return (
    <Stack spacing={3.5}>
      <Box maxWidth={720}><Typography variant="h3">Events with a reason to stay late</Typography><Typography color="text.secondary" mt={0.7}>Join a workshop, share a demo, or meet the person who makes the missing piece of your next project.</Typography></Box>
      <Stack spacing={1.25}><Typography variant="caption" color="text.secondary" fontWeight={850}>FORMAT</Typography><Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>{types.map((item) => <Chip key={item} label={item} onClick={() => setType(item)} color={type === item ? "primary" : "default"} sx={{ bgcolor: type === item ? "primary.main" : "rgba(255,255,255,0.05)", color: type === item ? "#1b1520" : "text.secondary" }} />)}</Stack></Stack>
      <Stack spacing={1.25}><Typography variant="caption" color="text.secondary" fontWeight={850}>LOCATION</Typography><Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>{cities.map((item) => <Chip key={item} label={item} onClick={() => setCity(item)} variant={city === item ? "filled" : "outlined"} sx={{ borderColor: "rgba(255,255,255,0.13)", bgcolor: city === item ? "rgba(117,228,208,0.16)" : "transparent" }} />)}</Stack></Stack>
      <Stack direction="row" spacing={1} alignItems="center"><CalendarMonthRounded color="primary" /><Typography variant="body2" color="text.secondary">{visible.length} events available</Typography></Stack>
      {visible.length ? <Grid container spacing={2.25}>{visible.map((event) => <Grid key={event.id} size={{ xs: 12, sm: 6, lg: 4 }}><EventCard event={event} /></Grid>)}</Grid> : <EmptyState title="No events match these filters" description="Try Online or switch the city filter to All." />}
    </Stack>
  );
}
