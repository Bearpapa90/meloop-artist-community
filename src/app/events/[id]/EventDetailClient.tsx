"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowBackRounded, CalendarMonthRounded, GroupRounded, LocationOnRounded, VideocamRounded } from "@mui/icons-material";
import { Box, Button, Card, CardContent, Chip, Divider, LinearProgress, Stack, Typography } from "@mui/material";
import { useAtomValue } from "jotai";
import { Event } from "@/types/domain";
import { joinedEventIdsAtom } from "@/state/atoms";
import { registrationLabel } from "@/lib/filters";
import { EventJoinDialog } from "@/components/events/EventJoinDialog";

export function EventDetailClient({ event }: { event: Event }) {
  const joinedIds = useAtomValue(joinedEventIdsAtom);
  const [open, setOpen] = useState(false);
  const joined = joinedIds.includes(event.id);
  const full = event.attendees >= event.capacity;
  const attendeeCount = event.attendees + (joined ? 1 : 0);
  const progress = Math.min(100, (attendeeCount / event.capacity) * 100);
  return (
    <Stack spacing={3.2} maxWidth={970}>
      <Button component={Link} href="/events" startIcon={<ArrowBackRounded />} sx={{ alignSelf: "start", color: "text.secondary" }}>Back to events</Button>
      <Card sx={{ overflow: "hidden", background: `linear-gradient(125deg, ${event.accent}38, rgba(255,255,255,0.035) 63%)` }}>
        <Box sx={{ height: { xs: 160, sm: 220 }, position: "relative", overflow: "hidden", background: `radial-gradient(circle at 82% 22%, rgba(255,255,255,0.28), transparent 0 12%), linear-gradient(125deg, ${event.accent}, #161926 80%)` }}><Box sx={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)", backgroundSize: "22px 22px", maskImage: "linear-gradient(to bottom, black, transparent)" }} /></Box>
        <CardContent sx={{ p: { xs: 2.4, sm: 3.5 }, "&:last-child": { pb: { xs: 2.4, sm: 3.5 } } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="start" gap={2}>
            <Box><Chip label={event.category} size="small" sx={{ bgcolor: "rgba(255,255,255,0.10)" }} /><Typography variant="h3" mt={1.4}>{event.title}</Typography><Typography color="text.secondary" mt={0.8}>Hosted by {event.host}</Typography></Box>
            <Chip label={event.type} color={event.type === "Online" ? "secondary" : "primary"} />
          </Stack>
          <Stack spacing={1.1} mt={3}><Stack direction="row" spacing={1} alignItems="center"><CalendarMonthRounded color="primary" /><Typography>{event.date} · {event.time}</Typography></Stack><Stack direction="row" spacing={1} alignItems="center">{event.type === "Online" ? <VideocamRounded color="secondary" /> : <LocationOnRounded color="secondary" />}<Typography>{event.city} · {event.type}</Typography></Stack><Stack direction="row" spacing={1} alignItems="center"><GroupRounded color="primary" /><Typography>{attendeeCount} / {event.capacity} people registered</Typography></Stack></Stack>
          <Divider sx={{ my: 2.4 }} />
          <Typography variant="body1" lineHeight={1.8}>{event.description}</Typography>
          <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap mt={2}>{event.tags.map((tag) => <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.16)" }} />)}</Stack>
        </CardContent>
      </Card>
      <Card><CardContent sx={{ p: { xs: 2.2, sm: 3 }, "&:last-child": { pb: { xs: 2.2, sm: 3 } } }}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" gap={2}><Box flex={1}><Typography fontWeight={850}>Registration</Typography><Typography variant="body2" color="text.secondary" mt={0.5}>{joined ? "You are registered. This event is now visible on your My Page." : full ? "This event is at capacity. You can join the waitlist in a production flow." : "Choose attendance mode and save this event to your creator schedule."}</Typography><LinearProgress variant="determinate" value={progress} sx={{ mt: 1.5, height: 7, borderRadius: 3, bgcolor: "rgba(255,255,255,0.07)", "& .MuiLinearProgress-bar": { bgcolor: event.accent } }} /></Box><Button size="large" variant={joined ? "outlined" : "contained"} disabled={full && !joined} onClick={() => setOpen(true)} sx={{ minWidth: 176, bgcolor: joined ? "transparent" : "primary.main", color: joined ? "text.primary" : "#1b1520", borderColor: "rgba(255,255,255,0.17)" }}>{registrationLabel(joined, full)}</Button></Stack></CardContent></Card>
      <EventJoinDialog event={event} open={open} onClose={() => setOpen(false)} />
    </Stack>
  );
}
