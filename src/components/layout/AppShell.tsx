"use client";

import { PropsWithChildren, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AutoAwesomeRounded,
  CalendarMonthRounded,
  ExploreRounded,
  HomeRounded,
  MenuRounded,
  MusicNoteRounded,
  PersonRounded,
  SearchRounded,
} from "@mui/icons-material";
import {
  AppBar,
  Avatar,
  Box,
  Drawer,
  IconButton,
  InputBase,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useAtomValue } from "jotai";
import { followedArtistIdsAtom, joinedEventIdsAtom } from "@/state/atoms";
import { MiniPlayer } from "./MiniPlayer";

const navItems = [
  { href: "/", label: "Home", icon: <HomeRounded /> },
  { href: "/feed", label: "Feed", icon: <ExploreRounded /> },
  { href: "/artists", label: "Artists", icon: <MusicNoteRounded /> },
  { href: "/events", label: "Events", icon: <CalendarMonthRounded /> },
  { href: "/me", label: "My page", icon: <PersonRounded /> },
];

function Brand() {
  return (
    <Stack direction="row" spacing={1.1} alignItems="center">
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: 2.25,
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(135deg, #e9a2ff, #75e4d0)",
          color: "#111",
        }}
      >
        <AutoAwesomeRounded fontSize="small" />
      </Box>
      <Typography variant="h6" fontWeight={900} letterSpacing="-0.05em">
        meloop
      </Typography>
    </Stack>
  );
}

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <List sx={{ px: 1.25, py: 2 }}>
      {navItems.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

        return (
          <ListItemButton
            component={Link}
            href={item.href}
            key={item.href}
            selected={active}
            onClick={onNavigate}
            sx={{
              mb: 0.75,
              borderRadius: 2.5,
              "&.Mui-selected": {
                bgcolor: "rgba(214,179,255,0.16)",
                color: "#f6f3fb",
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 38, color: active ? "primary.main" : "text.secondary" }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: active ? 800 : 650 }} />
          </ListItemButton>
        );
      })}
    </List>
  );
}

function ActivitySummary() {
  const joined = useAtomValue(joinedEventIdsAtom);
  const followed = useAtomValue(followedArtistIdsAtom);

  return (
    <Box
      sx={{
        position: "absolute",
        left: 20,
        right: 20,
        bottom: 24,
        p: 2,
        borderRadius: 3,
        bgcolor: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <Typography variant="caption" color="secondary.main" fontWeight={800}>
        YOUR ACTIVITY
      </Typography>
      <Typography variant="body2" mt={0.7} fontWeight={750} lineHeight={1.45}>
        {joined.length} events registered
      </Typography>
      <Typography variant="body2" color="text.secondary" lineHeight={1.45}>
        {followed.length} artists followed
      </Typography>
    </Box>
  );
}

function Sidebar() {
  return (
    <Box
      sx={{
        position: "fixed",
        inset: "0 auto 0 0",
        zIndex: 10,
        display: { xs: "none", md: "block" },
        width: 252,
        bgcolor: "rgba(11,12,18,0.9)",
        borderRight: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(16px)",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Brand />
      </Box>
      <Navigation />
      <ActivitySummary />
    </Box>
  );
}

function MobileHeader({ onOpen }: { onOpen: () => void }) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        display: { md: "none" },
        bgcolor: "rgba(10,11,16,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: "64px !important" }}>
        <IconButton onClick={onOpen} aria-label="Open navigation">
          <MenuRounded />
        </IconButton>
        <Brand />
        <Avatar sx={{ width: 32, height: 32, bgcolor: "#e9a2ff", color: "#17131c", fontWeight: 900 }}>
          JH
        </Avatar>
      </Toolbar>
    </AppBar>
  );
}

export function AppShell({ children }: PropsWithChildren) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <Box
      minHeight="100vh"
      sx={{
        background:
          "radial-gradient(circle at 12% 0%, rgba(214,179,255,0.10), transparent 28%), radial-gradient(circle at 90% 4%, rgba(117,228,208,0.07), transparent 25%), #0a0b10",
      }}
    >
      <Sidebar />
      <MobileHeader onOpen={() => setOpen(true)} />
      <Drawer
        open={open && !desktop}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 280, bgcolor: "#0e1018" } }}
      >
        <Box sx={{ p: 3 }}>
          <Brand />
        </Box>
        <Navigation onNavigate={() => setOpen(false)} />
      </Drawer>
      <Box component="main" sx={{ ml: { md: "252px" }, pb: 16 }}>
        <Box sx={{ maxWidth: 1440, mx: "auto", px: { xs: 2, sm: 3, lg: 5 }, py: { xs: 3, md: 4 } }}>
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              justifyContent: "space-between",
              mb: 4,
            }}
          >
            <Box
              sx={{
                width: 360,
                px: 1.5,
                py: 0.7,
                display: "flex",
                alignItems: "center",
                gap: 1,
                borderRadius: 3,
                bgcolor: "rgba(255,255,255,0.045)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <SearchRounded fontSize="small" color="disabled" />
              <InputBase
                placeholder="Search artists, events or ideas"
                inputProps={{ "aria-label": "Search artists, events or ideas" }}
                sx={{ fontSize: 14, width: "100%" }}
              />
            </Box>
            <Stack direction="row" spacing={1.25} alignItems="center">
              <Typography variant="body2" color="text.secondary">
                Good evening, JOOJIHOON
              </Typography>
              <Avatar sx={{ bgcolor: "#e9a2ff", color: "#17131c", fontWeight: 900 }}>JH</Avatar>
            </Stack>
          </Box>
          {children}
        </Box>
      </Box>
      <MiniPlayer />
    </Box>
  );
}
