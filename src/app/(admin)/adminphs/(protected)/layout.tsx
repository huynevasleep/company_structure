import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/admin-shell";

import { verifyAdminSession } from "@/modules/auth/presentation/server/session";

type ProtectedAdminLayoutProps = {
  children: ReactNode;
};

export default async function ProtectedAdminLayout({
  children,
}: ProtectedAdminLayoutProps) {
  const session = await verifyAdminSession();

  return (
    <AdminShell
      username={session.username}
      expiresAt={session.expiresAt.toISOString()}
    >
      {children}
    </AdminShell>
  );
}
