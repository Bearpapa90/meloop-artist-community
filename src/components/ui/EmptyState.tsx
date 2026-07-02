import { AutoAwesomeRounded } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Box sx={{ py: 6, px: 3, textAlign: "center", borderRadius: 4, bgcolor: "rgba(255,255,255,0.035)", border: "1px dashed rgba(255,255,255,0.12)" }}>
      <AutoAwesomeRounded color="primary" />
      <Typography mt={1} fontWeight={850}>{title}</Typography>
      <Typography variant="body2" color="text.secondary" mt={0.5}>{description}</Typography>
    </Box>
  );
}
