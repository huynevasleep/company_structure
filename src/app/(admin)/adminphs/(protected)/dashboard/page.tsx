import { AdminPageHeader } from "@/components/admin/admin-page-header";

import { verifyAdminSession } from "@/modules/auth/presentation/server/session";

export default async function AdminDashboardPage() {
  await verifyAdminSession();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        description="Podstawowe informacje o panelu administracyjnym."
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-lg border bg-[var(--admin-surface)] p-5">
          <p className="text-sm text-muted-foreground">Status</p>

          <p className="mt-2 text-xl font-semibold">Aktywny</p>
        </div>

        <div className="rounded-lg border bg-[var(--admin-surface)] p-5">
          <p className="text-sm text-muted-foreground">System</p>

          <p className="mt-2 text-xl font-semibold">PHS</p>
        </div>

        <div className="rounded-lg border bg-[var(--admin-surface)] p-5">
          <p className="text-sm text-muted-foreground">Język</p>

          <p className="mt-2 text-xl font-semibold">Polski</p>
        </div>
      </section>
    </div>
  );
}
