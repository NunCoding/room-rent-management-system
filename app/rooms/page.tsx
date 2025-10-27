"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { RoomsTable } from "@/components/rooms-table"
import { AddRoomModal } from "@/components/add-room-modal"
import { useLanguage } from "@/lib/i18n/context"

export default function RoomsPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("rooms.title")}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("rooms.management")}</h2>
            <p className="text-sm text-muted-foreground mt-1">{t("rooms.description")}</p>
          </div>
          <AddRoomModal />
        </div>

        <RoomsTable />
      </div>
    </DashboardLayout>
  )
}
