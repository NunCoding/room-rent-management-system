"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { RevenueChart } from "@/components/revenue-chart"
import { OccupancyReport } from "@/components/occupancy-report"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Calendar } from "lucide-react"
import { useLanguage } from "@/lib/i18n/context"

export default function ReportsPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("reports.title")}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("reports.financial")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("reports.description")}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Calendar className="h-4 w-4 mr-2" />
              {t("common.search")}
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="p-6">
            <p className="text-sm font-medium text-muted-foreground">{t("reports.totalRevenue")}</p>
            <p className="mt-2 text-3xl font-bold text-foreground">$149,400</p>
            <p className="mt-1 text-xs text-success">+12.5% from last year</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Collected</p>
            <p className="mt-2 text-3xl font-bold text-foreground">$137,060</p>
            <p className="mt-1 text-xs text-muted-foreground">91.7% collection rate</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-medium text-muted-foreground">Outstanding</p>
            <p className="mt-2 text-3xl font-bold text-foreground">$12,340</p>
            <p className="mt-1 text-xs text-warning">8 pending payments</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm font-medium text-muted-foreground">{t("reports.averageOccupancy")}</p>
            <p className="mt-2 text-3xl font-bold text-foreground">87.5%</p>
            <p className="mt-1 text-xs text-success">+3.2% from last month</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <RevenueChart />
          <OccupancyReport />
        </div>
      </div>
    </DashboardLayout>
  )
}
