"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { TenantsTable } from "@/components/tenants-table"
import { AddTenantModal } from "@/components/add-tenant-modal"
import { useLanguage } from "@/lib/i18n/context"

export default function TenantsPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("tenants.title")}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("tenants.management")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("tenants.description")}</p>
          </div>
          <AddTenantModal />
        </div>

        <TenantsTable />
      </div>
    </DashboardLayout>
  )
}
