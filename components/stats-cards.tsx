"use client"

import { Home, Users, DollarSign, AlertCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/i18n/context"

export function StatsCards() {
  const { t } = useLanguage()

  const stats = [
    {
      name: t("dashboard.totalRooms"),
      value: "48",
      change: `+2 ${t("dashboard.thisMonth")}`,
      icon: Home,
      color: "text-primary",
    },
    {
      name: t("dashboard.occupiedRooms"),
      value: "42",
      change: `87.5% ${t("dashboard.occupancy")}`,
      icon: Users,
      color: "text-success",
    },
    {
      name: t("dashboard.monthlyRevenue"),
      value: "$12,450",
      change: `+8.2% ${t("dashboard.fromLastMonth")}`,
      icon: DollarSign,
      color: "text-success",
    },
    {
      name: t("dashboard.pendingPayments"),
      value: "8",
      change: `$2,340 ${t("dashboard.outstanding")}`,
      icon: AlertCircle,
      color: "text-warning",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.name} className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
              <p className="mt-2 text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.change}</p>
            </div>
            <div className={`rounded-lg bg-muted p-3 ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
