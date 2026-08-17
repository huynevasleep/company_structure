import Link from "next/link";

import { ExternalLink, ShieldCheck } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { AdminNavigationLinks } from "./admin-navigation-links";

export function AdminSidebar() {
  return (
    <Sidebar side="left" collapsible="offcanvas" className="border-r">
      <SidebarHeader className="border-b">
        <Link
          href="/adminphs/dashboard"
          className="flex min-h-14 items-center gap-3 px-2"
        >
          <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-background">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">PHS</p>

            <p className="truncate text-xs text-muted-foreground">
              Panel administratora
            </p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Nawigacja</SidebarGroupLabel>

          <SidebarGroupContent>
            <AdminNavigationLinks />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-10 items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ExternalLink className="size-4" aria-hidden="true" />

          <span>Zobacz stronę</span>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
