import { AdminPageHeader } from "@/components/admin/admin-page-header";

import { verifyAdminSession } from "@/modules/auth/presentation/server/session";

export default async function AdminPagesPage() {
  await verifyAdminSession();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Strony"
        description="Zarządzanie stronami statycznymi."
      />

      <div className="rounded-lg border bg-[var(--admin-surface)] p-6">
        <p className="text-sm text-muted-foreground">
          Moduł stron zostanie dodany w kolejnym etapie.
        </p>
      </div>
    </div>
  );
}
