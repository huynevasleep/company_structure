import type { CSSProperties, ReactNode } from "react";

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { AdminHeader } from "./admin-header";
import { AdminSessionExpiryGuard } from "./admin-session-expiry-guard";
import { AdminSidebar } from "./admin-sidebar";

type AdminShellProps = {
  children: ReactNode;
  username: string;
  expiresAt: string;
};

export function AdminShell({ children, username, expiresAt }: AdminShellProps) {
  return (
    <SidebarProvider
      defaultOpen
      style={
        {
          "--sidebar-width": "16rem",
          "--sidebar-width-mobile": "18rem",
        } as CSSProperties
      }
    >
      <AdminSessionExpiryGuard expiresAt={expiresAt} />

      <AdminSidebar />

      <SidebarInset className="min-w-0 bg-[var(--admin-background)]">
        <AdminHeader username={username} />

        <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
