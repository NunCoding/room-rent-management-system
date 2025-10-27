"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { BillsTable } from "@/components/bills-table"
import { GenerateBillModal } from "@/components/generate-bill-modal"
import { useLanguage } from "@/lib/i18n/context"

export default function BillsPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("bills.title")}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("bills.management")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("bills.description")}</p>
          </div>
          <GenerateBillModal />
        </div>

        <BillsTable />
      </div>
    </DashboardLayout>
  )
}
