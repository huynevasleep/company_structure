import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

import { logoutAdminAction } from "@/modules/auth/presentation/actions/logout.action";

import { LogoutButton } from "@/modules/auth/presentation/components/logout-button";

import { AdminRouteTitle } from "./admin-route-title";

type AdminHeaderProps = {
  username: string;
};

export function AdminHeader({ username }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-[var(--admin-surface)] px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <SidebarTrigger />

        <Separator orientation="vertical" className="mx-1 h-5" />

        <AdminRouteTitle />
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <div className="hidden text-right md:block">
          <p className="text-xs text-muted-foreground">Administrator</p>

          <p className="max-w-40 truncate text-sm font-medium">{username}</p>
        </div>

        <form action={logoutAdminAction}>
          <LogoutButton />
        </form>
      </div>
    </header>
  );
}
