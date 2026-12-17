import type { ReactNode } from "react";
import { getSiteData } from "@/lib/supabase";
import SiteShellClient from "./site-shell-client";

export default async function SiteShell({ children }: { children: ReactNode }) {
  const { categories, settings } = await getSiteData();

  return (
    <SiteShellClient categories={categories} settings={settings}>
      {children}
    </SiteShellClient>
  );
}
