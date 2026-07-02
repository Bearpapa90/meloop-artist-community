import type { Metadata } from "next";
import { AppProviders } from "@/components/providers/AppProviders";
import { AppShell } from "@/components/layout/AppShell";
import { ToastHost } from "@/components/ui/ToastHost";

export const metadata: Metadata = {
  title: "Meloop — Artist Community",
  description: "A portfolio prototype for independent artist activity and community.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><AppProviders><AppShell>{children}</AppShell><ToastHost /></AppProviders></body></html>;
}
