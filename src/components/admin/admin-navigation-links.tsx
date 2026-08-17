"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { useSidebar } from "@/components/ui/sidebar";

import { adminNavigation } from "./admin-navigation";

function isNavigationItemActive(
  pathname: string,
  href: string,
  exact = false,
): boolean {
  if (exact) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminNavigationLinks() {
  const pathname = usePathname();

  const { isMobile, setOpenMobile } = useSidebar();

  function handleNavigate() {
    if (isMobile) {
      setOpenMobile(false);
    }
  }

  return (
    <nav aria-label="Nawigacja administratora" className="space-y-1">
      {adminNavigation.map((item) => {
        const active = isNavigationItemActive(pathname, item.href, item.exact);

        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            onClick={handleNavigate}
            className={cn(
              "flex min-h-10 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "bg-[var(--admin-nav-active)] text-[var(--admin-foreground)]"
                : "text-[var(--admin-muted-foreground)] hover:bg-[var(--admin-nav-hover)] hover:text-[var(--admin-foreground)]",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />

            <span>{item.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
