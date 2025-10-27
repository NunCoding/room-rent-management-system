"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreVertical, Download, Send, Eye } from "lucide-react"

const bills = [
  {
    id: 1,
    billNo: "BILL-2024-001",
    tenant: "John Doe",
    room: "101",
    month: "June 2024",
    rent: 450,
    utilities: 50,
    total: 500,
    dueDate: "2024-06-05",
    status: "paid",
  },
  {
    id: 2,
    billNo: "BILL-2024-002",
    tenant: "Jane Smith",
    room: "102",
    month: "June 2024",
    rent: 450,
    utilities: 45,
    total: 495,
    dueDate: "2024-06-05",
    status: "paid",
  },
  {
    id: 3,
    billNo: "BILL-2024-003",
    tenant: "Mike Johnson",
    room: "104",
    month: "June 2024",
    rent: 450,
    utilities: 55,
    total: 505,
    dueDate: "2024-06-05",
    status: "pending",
  },
  {
    id: 4,
    billNo: "BILL-2024-004",
    tenant: "Sarah Williams",
    room: "201",
    month: "June 2024",
    rent: 650,
    utilities: 70,
    total: 720,
    dueDate: "2024-06-05",
    status: "paid",
  },
  {
    id: 5,
    billNo: "BILL-2024-005",
    tenant: "David Brown",
    room: "203",
    month: "June 2024",
    rent: 850,
    utilities: 90,
    total: 940,
    dueDate: "2024-06-05",
    status: "overdue",
  },
  {
    id: 6,
    billNo: "BILL-2024-006",
    tenant: "Emily Davis",
    room: "301",
    month: "June 2024",
    rent: 450,
    utilities: 48,
    total: 498,
    dueDate: "2024-06-05",
    status: "paid",
  },
]

export function BillsTable() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredBills = bills.filter(
    (bill) =>
      bill.billNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bill.tenant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bill.room.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-success/10 text-success border-success/20"
      case "pending":
        return "bg-warning/10 text-warning border-warning/20"
      case "overdue":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <Card className="p-6">
      {/* Search */}
      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search bills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Bill No.</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Tenant</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Room</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Month</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Rent</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Utilities</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Total</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Due Date</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Status</th>
              <th className="pb-3 text-right text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBills.map((bill) => (
              <tr key={bill.id} className="border-b border-border last:border-0">
                <td className="py-4 text-sm font-medium text-foreground">{bill.billNo}</td>
                <td className="py-4 text-sm text-muted-foreground">{bill.tenant}</td>
                <td className="py-4 text-sm text-muted-foreground">{bill.room}</td>
                <td className="py-4 text-sm text-muted-foreground">{bill.month}</td>
                <td className="py-4 text-sm text-muted-foreground">${bill.rent}</td>
                <td className="py-4 text-sm text-muted-foreground">${bill.utilities}</td>
                <td className="py-4 text-sm font-medium text-foreground">${bill.total}</td>
                <td className="py-4 text-sm text-muted-foreground">{bill.dueDate}</td>
                <td className="py-4">
                  <Badge variant="outline" className={getStatusColor(bill.status)}>
                    {bill.status}
                  </Badge>
                </td>
                <td className="py-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View Bill
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download PDF
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Send className="mr-2 h-4 w-4" />
                        Send to Tenant
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Results count */}
      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredBills.length} of {bills.length} bills
      </div>
    </Card>
  )
}
