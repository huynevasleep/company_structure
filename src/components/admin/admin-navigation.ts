import type { LucideIcon } from "lucide-react";

import { FileText, LayoutDashboard, Settings } from "lucide-react";

export type AdminNavigationItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
};

export const adminNavigation: AdminNavigationItem[] = [
  {
    title: "Dashboard",
    href: "/adminphs/dashboard",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    title: "Strony",
    href: "/adminphs/pages",
    icon: FileText,
  },
  {
    title: "Ustawienia",
    href: "/adminphs/settings",
    icon: Settings,
  },
];
