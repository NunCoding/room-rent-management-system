"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCards } from "@/components/stats-cards"
import { RecentActivity } from "@/components/recent-activity"
import { OccupancyChart } from "@/components/occupancy-chart"
import { useLanguage } from "@/lib/i18n/context"

export default function DashboardPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("dashboard.title")}>
      <div className="space-y-6">
        {/* Stats Overview */}
        <StatsCards />

        {/* Charts and Activity */}
        <div className="grid gap-6 lg:grid-cols-2">
          <OccupancyChart />
          <RecentActivity />
        </div>
      </div>
    </DashboardLayout>
  )
}
