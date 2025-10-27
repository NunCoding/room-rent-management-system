"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus } from "lucide-react"

export function GenerateBillModal() {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    tenantId: "",
    roomNumber: "",
    billingMonth: "",
    rentAmount: "",
    electricityCharges: "",
    waterCharges: "",
    maintenanceCharges: "",
    otherCharges: "",
    dueDate: "",
    includeLateFee: false,
  })

  const calculateTotal = () => {
    const rent = Number.parseFloat(formData.rentAmount) || 0
    const electricity = Number.parseFloat(formData.electricityCharges) || 0
    const water = Number.parseFloat(formData.waterCharges) || 0
    const maintenance = Number.parseFloat(formData.maintenanceCharges) || 0
    const other = Number.parseFloat(formData.otherCharges) || 0
    return rent + electricity + water + maintenance + other
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const total = calculateTotal()
    console.log("[v0] Bill generated:", { ...formData, totalAmount: total })
    setOpen(false)
    setFormData({
      tenantId: "",
      roomNumber: "",
      billingMonth: "",
      rentAmount: "",
      electricityCharges: "",
      waterCharges: "",
      maintenanceCharges: "",
      otherCharges: "",
      dueDate: "",
      includeLateFee: false,
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Generate Bills
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generate New Bill</DialogTitle>
          <DialogDescription>
            Create a new bill for a tenant. All charges will be calculated automatically.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="tenantId">Tenant *</Label>
                <Select
                  value={formData.tenantId}
                  onValueChange={(value) => setFormData({ ...formData, tenantId: value })}
                  required
                >
                  <SelectTrigger id="tenantId">
                    <SelectValue placeholder="Select tenant" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">John Doe - Room 101</SelectItem>
                    <SelectItem value="2">Jane Smith - Room 102</SelectItem>
                    <SelectItem value="3">Mike Johnson - Room 103</SelectItem>
                    <SelectItem value="4">Sarah Williams - Room 201</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="billingMonth">Billing Month *</Label>
                <Input
                  id="billingMonth"
                  type="month"
                  value={formData.billingMonth}
                  onChange={(e) => setFormData({ ...formData, billingMonth: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rentAmount">Room Rent *</Label>
              <Input
                id="rentAmount"
                type="number"
                placeholder="5000"
                value={formData.rentAmount}
                onChange={(e) => setFormData({ ...formData, rentAmount: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="electricityCharges">Electricity Charges</Label>
                <Input
                  id="electricityCharges"
                  type="number"
                  placeholder="500"
                  value={formData.electricityCharges}
                  onChange={(e) => setFormData({ ...formData, electricityCharges: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="waterCharges">Water Charges</Label>
                <Input
                  id="waterCharges"
                  type="number"
                  placeholder="200"
                  value={formData.waterCharges}
                  onChange={(e) => setFormData({ ...formData, waterCharges: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="maintenanceCharges">Maintenance Charges</Label>
                <Input
                  id="maintenanceCharges"
                  type="number"
                  placeholder="300"
                  value={formData.maintenanceCharges}
                  onChange={(e) => setFormData({ ...formData, maintenanceCharges: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="otherCharges">Other Charges</Label>
                <Input
                  id="otherCharges"
                  type="number"
                  placeholder="0"
                  value={formData.otherCharges}
                  onChange={(e) => setFormData({ ...formData, otherCharges: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date *</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="includeLateFee"
                checked={formData.includeLateFee}
                onCheckedChange={(checked) => setFormData({ ...formData, includeLateFee: checked as boolean })}
              />
              <Label htmlFor="includeLateFee" className="text-sm font-normal">
                Include late payment fee (10% after due date)
              </Label>
            </div>

            <div className="rounded-lg bg-muted p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Total Amount:</span>
                <span className="text-2xl font-bold text-primary">${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Generate Bill</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
