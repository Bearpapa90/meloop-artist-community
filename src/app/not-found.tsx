import Link from "next/link";
import { Button, Stack, Typography } from "@mui/material";

export default function NotFound() {
  return <Stack spacing={2}><Typography variant="h3">That page is off-stage.</Typography><Typography color="text.secondary">The route does not exist in this Meloop prototype.</Typography><Button component={Link} href="/" variant="contained" sx={{ alignSelf: "start", bgcolor: "primary.main", color: "#1b1520" }}>Back home</Button></Stack>;
}
