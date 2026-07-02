"use client";

import { Alert, Snackbar } from "@mui/material";
import { useAtom } from "jotai";
import { toastAtom } from "@/state/atoms";

export function ToastHost() {
  const [toast, setToast] = useAtom(toastAtom);
  return <Snackbar open={Boolean(toast)} autoHideDuration={2600} onClose={() => setToast(null)} anchorOrigin={{ vertical: "top", horizontal: "center" }}><Alert severity={toast?.severity ?? "info"} variant="filled" onClose={() => setToast(null)}>{toast?.message}</Alert></Snackbar>;
}
