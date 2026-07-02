"use client";

import { PropsWithChildren } from "react";
import { Provider } from "jotai";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: { default: "#0a0b10", paper: "#13151e" },
    primary: { main: "#d6b3ff" },
    secondary: { main: "#75e4d0" },
    text: { primary: "#f6f3fb", secondary: "#a9a6b8" },
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: { fontWeight: 800, letterSpacing: "-0.05em" },
    h2: { fontWeight: 800, letterSpacing: "-0.04em" },
    h3: { fontWeight: 750, letterSpacing: "-0.03em" },
    button: { fontWeight: 750, textTransform: "none" },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 12, minHeight: 42 } } },
    MuiCard: { styleOverrides: { root: { border: "1px solid rgba(255,255,255,0.07)", boxShadow: "none" } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 700 } } },
  },
});

export function AppProviders({ children }: PropsWithChildren) {
  return <Provider><ThemeProvider theme={theme}><CssBaseline />{children}</ThemeProvider></Provider>;
}
