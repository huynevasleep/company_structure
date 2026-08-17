import { AdminPageHeader } from "@/components/admin/admin-page-header";

import { verifyAdminSession } from "@/modules/auth/presentation/server/session";

export default async function AdminSettingsPage() {
  await verifyAdminSession();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Ustawienia"
        description="Konfiguracja strony internetowej."
      />

      <div className="rounded-lg border bg-[var(--admin-surface)] p-6">
        <p className="text-sm text-muted-foreground">
          Ustawienia strony zostaną dodane w kolejnym etapie.
        </p>
      </div>
    </div>
  );
}
