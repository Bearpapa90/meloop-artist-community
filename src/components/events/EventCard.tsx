import Link from "next/link";
import { ArrowOutwardRounded, CalendarMonthRounded, LocationOnRounded, VideocamRounded } from "@mui/icons-material";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";
import { Event } from "@/types/domain";

export function EventCard({ event, compact = false }: { event: Event; compact?: boolean }) {
  return (
    <Card component={Link} href={`/events/${event.id}`} sx={{ textDecoration: "none", color: "inherit", display: "block", height: "100%", overflow: "hidden", bgcolor: "background.paper", transition: "transform 180ms ease, border-color 180ms ease", "&:hover": { transform: "translateY(-3px)", borderColor: `${event.accent}88` } }}>
      <Box sx={{ height: compact ? 72 : 112, background: `linear-gradient(120deg, ${event.accent}, #1c2030 85%)`, position: "relative", p: 1.4 }}>
        <Chip label={event.category} size="small" sx={{ bgcolor: "rgba(12,13,18,0.72)", backdropFilter: "blur(8px)" }} />
        <ArrowOutwardRounded sx={{ position: "absolute", top: 14, right: 14, color: "#17131c" }} />
      </Box>
      <CardContent sx={{ p: compact ? 1.55 : 2.1, "&:last-child": { pb: compact ? 1.55 : 2.1 } }}>
        <Typography fontWeight={850} lineHeight={1.25}>{event.title}</Typography>
        <Stack spacing={0.7} mt={1.35}>
          <Stack direction="row" spacing={0.8} alignItems="center"><CalendarMonthRounded sx={{ fontSize: 16, color: "text.secondary" }} /><Typography variant="caption" color="text.secondary">{event.date} · {event.time}</Typography></Stack>
          <Stack direction="row" spacing={0.8} alignItems="center">{event.type === "Online" ? <VideocamRounded sx={{ fontSize: 16, color: "text.secondary" }} /> : <LocationOnRounded sx={{ fontSize: 16, color: "text.secondary" }} />}<Typography variant="caption" color="text.secondary">{event.city} · {event.type}</Typography></Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
