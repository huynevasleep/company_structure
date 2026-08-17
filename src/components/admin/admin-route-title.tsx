"use client";

import { usePathname } from "next/navigation";

import { adminNavigation } from "./admin-navigation";

function findRouteTitle(pathname: string): string {
  const item = adminNavigation.find((navigationItem) => {
    if (navigationItem.exact) {
      return pathname === navigationItem.href;
    }

    return (
      pathname === navigationItem.href ||
      pathname.startsWith(`${navigationItem.href}/`)
    );
  });

  return item?.title ?? "Panel administratora";
}

export function AdminRouteTitle() {
  const pathname = usePathname();

  return (
    <p className="truncate text-sm font-medium">{findRouteTitle(pathname)}</p>
  );
}
