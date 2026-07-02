import { ReactNode } from "react";
import { Box, Typography } from "@mui/material";

export function SectionHeading({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return (
    <Box display="flex" alignItems="end" justifyContent="space-between" gap={2} mb={2}>
      <Box>
        {eyebrow && <Typography variant="caption" fontWeight={850} letterSpacing="0.12em" color="secondary.main">{eyebrow.toUpperCase()}</Typography>}
        <Typography variant="h5" fontWeight={850}>{title}</Typography>
      </Box>
      {action}
    </Box>
  );
}
