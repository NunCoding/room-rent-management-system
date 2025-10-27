"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/lib/i18n/context"

export default function SettingsPage() {
  const { t } = useLanguage()

  return (
    <DashboardLayout title={t("settings.title")}>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{t("settings.title")}</h2>
          <p className="text-sm text-muted-foreground mt-1">Manage your hostel and system preferences</p>
        </div>

        {/* Hostel Information */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">{t("settings.hostelInfo")}</h3>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hostel-name">{t("settings.hostelName")}</Label>
                <Input id="hostel-name" defaultValue="Sunshine Hostel" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">{t("settings.email")}</Label>
                <Input id="contact-email" type="email" defaultValue="admin@hostel.com" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="phone">{t("settings.phone")}</Label>
                <Input id="phone" defaultValue="+1 234-567-8900" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">{t("settings.address")}</Label>
                <Input id="address" defaultValue="123 Main Street, City" />
              </div>
            </div>
            <Button>{t("common.save")}</Button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">{t("settings.notifications")}</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t("settings.emailNotifications")}</Label>
                <p className="text-sm text-muted-foreground">Receive email alerts for important events</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t("settings.paymentReminders")}</Label>
                <p className="text-sm text-muted-foreground">Send automatic payment reminders to tenants</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t("settings.smsNotifications")}</Label>
                <p className="text-sm text-muted-foreground">Get notified via SMS</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>{t("settings.maintenanceAlerts")}</Label>
                <p className="text-sm text-muted-foreground">Receive maintenance alerts</p>
              </div>
              <Switch />
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
