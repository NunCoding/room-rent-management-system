"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { PaymentsTable } from "@/components/payments-table"
import { RecordPaymentModal } from "@/components/record-payment-modal"
import { useLanguage } from "@/lib/i18n/context"

export default function PaymentsPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("payments.title")}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("payments.management")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("payments.description")}</p>
          </div>
          <RecordPaymentModal />
        </div>

        <PaymentsTable />
      </div>
    </DashboardLayout>
  )
}
