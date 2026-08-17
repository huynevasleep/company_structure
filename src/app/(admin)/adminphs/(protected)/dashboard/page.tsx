import { AdminPageHeader } from "@/components/admin/admin-page-header";

import { getAnalyticsOverview } from "@/modules/analytics/infrastructure/analytics.repository";

import { AnalyticsDashboard } from "@/modules/analytics/presentation/components/analytics-dashboard";

import { verifyAdminSession } from "@/modules/auth/presentation/server/session";

export default async function AdminDashboardPage() {
  await verifyAdminSession();

  const overview = await getAnalyticsOverview();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        description="Ruch użytkowników na publicznej stronie w czasie rzeczywistym."
      />

      <AnalyticsDashboard initialData={overview} />
    </div>
  );
}
