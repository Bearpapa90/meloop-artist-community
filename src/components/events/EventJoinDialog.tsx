"use client";

import { useState } from "react";
import { CheckCircleRounded } from "@mui/icons-material";
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, FormControlLabel, Radio, RadioGroup, Stack, TextField, Typography } from "@mui/material";
import { useAtom } from "jotai";
import { Event } from "@/types/domain";
import { joinedEventIdsAtom, toastAtom } from "@/state/atoms";

export function EventJoinDialog({ event, open, onClose }: { event: Event; open: boolean; onClose: () => void }) {
  const [joined, setJoined] = useAtom(joinedEventIdsAtom);
  const [, setToast] = useAtom(toastAtom);
  const [attendance, setAttendance] = useState(event.type);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const alreadyJoined = joined.includes(event.id);

  const submit = () => {
    if (!alreadyJoined) setJoined((ids) => [...ids, event.id]);
    setSubmitted(true);
    setToast({ message: `You are registered for ${event.title}`, severity: "success" });
  };
  const close = () => { setSubmitted(false); onClose(); };

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="sm" PaperProps={{ sx: { bgcolor: "#161824", backgroundImage: "none" } }}>
      <DialogTitle fontWeight={850}>{submitted || alreadyJoined ? "Registration confirmed" : "Join this event"}</DialogTitle>
      <DialogContent>
        {submitted || alreadyJoined ? (
          <Box textAlign="center" py={2}>
            <CheckCircleRounded sx={{ color: "secondary.main", fontSize: 52 }} />
            <Typography variant="h6" fontWeight={850} mt={1}>You are on the list.</Typography>
            <Typography variant="body2" color="text.secondary" mt={0.8}>We saved this event to your My Page. A reminder would be sent from the production notification system.</Typography>
          </Box>
        ) : (
          <Stack spacing={2.2} pt={0.5}>
            <Alert severity="info" sx={{ bgcolor: "rgba(117,228,208,0.10)", color: "text.primary" }}><strong>{event.title}</strong><br />{event.date} · {event.time} · {event.city}</Alert>
            <FormControl>
              <Typography variant="body2" fontWeight={800} mb={0.6}>How will you attend?</Typography>
              <RadioGroup row value={attendance} onChange={(e) => setAttendance(e.target.value as Event["type"])}>
                <FormControlLabel value="Online" control={<Radio />} label="Online" />
                <FormControlLabel value="In person" control={<Radio />} label="In person" />
              </RadioGroup>
            </FormControl>
            <TextField value={note} onChange={(e) => setNote(e.target.value)} label="A note for the host (optional)" placeholder="What are you hoping to get from this event?" multiline minRows={3} />
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={close}>{submitted || alreadyJoined ? "Done" : "Cancel"}</Button>
        {!submitted && !alreadyJoined && <Button onClick={submit} variant="contained" sx={{ bgcolor: "primary.main", color: "#1b1520" }}>Confirm registration</Button>}
      </DialogActions>
    </Dialog>
  );
}
