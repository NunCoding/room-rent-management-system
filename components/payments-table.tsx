"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreVertical, Download, Eye } from "lucide-react"

const payments = [
  {
    id: 1,
    transactionId: "TXN-2024-001",
    tenant: "John Doe",
    room: "101",
    amount: 500,
    method: "Bank Transfer",
    date: "2024-06-01",
    billNo: "BILL-2024-001",
    status: "completed",
  },
  {
    id: 2,
    transactionId: "TXN-2024-002",
    tenant: "Jane Smith",
    room: "102",
    amount: 495,
    method: "Cash",
    date: "2024-06-02",
    billNo: "BILL-2024-002",
    status: "completed",
  },
  {
    id: 3,
    transactionId: "TXN-2024-003",
    tenant: "Sarah Williams",
    room: "201",
    amount: 720,
    method: "Credit Card",
    date: "2024-06-03",
    billNo: "BILL-2024-004",
    status: "completed",
  },
  {
    id: 4,
    transactionId: "TXN-2024-004",
    tenant: "Emily Davis",
    room: "301",
    amount: 498,
    method: "Bank Transfer",
    date: "2024-06-04",
    billNo: "BILL-2024-006",
    status: "completed",
  },
  {
    id: 5,
    transactionId: "TXN-2024-005",
    tenant: "Mike Johnson",
    room: "104",
    amount: 505,
    method: "Cash",
    date: "2024-06-05",
    billNo: "BILL-2024-003",
    status: "pending",
  },
  {
    id: 6,
    transactionId: "TXN-2024-006",
    tenant: "David Brown",
    room: "203",
    amount: 470,
    method: "Bank Transfer",
    date: "2024-05-28",
    billNo: "BILL-2024-005",
    status: "failed",
  },
]

export function PaymentsTable() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredPayments = payments.filter(
    (payment) =>
      payment.transactionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.tenant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.room.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.billNo.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success/10 text-success border-success/20"
      case "pending":
        return "bg-warning/10 text-warning border-warning/20"
      case "failed":
        return "bg-destructive/10 text-destructive border-destructive/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  const getMethodColor = (method: string) => {
    switch (method) {
      case "Bank Transfer":
        return "bg-primary/10 text-primary border-primary/20"
      case "Cash":
        return "bg-success/10 text-success border-success/20"
      case "Credit Card":
        return "bg-accent text-accent-foreground border-border"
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
            placeholder="Search payments..."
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
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Transaction ID</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Tenant</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Room</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Amount</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Method</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Date</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Bill No.</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Status</th>
              <th className="pb-3 text-right text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((payment) => (
              <tr key={payment.id} className="border-b border-border last:border-0">
                <td className="py-4 text-sm font-medium text-foreground">{payment.transactionId}</td>
                <td className="py-4 text-sm text-muted-foreground">{payment.tenant}</td>
                <td className="py-4 text-sm text-muted-foreground">{payment.room}</td>
                <td className="py-4 text-sm font-medium text-foreground">${payment.amount}</td>
                <td className="py-4">
                  <Badge variant="outline" className={getMethodColor(payment.method)}>
                    {payment.method}
                  </Badge>
                </td>
                <td className="py-4 text-sm text-muted-foreground">{payment.date}</td>
                <td className="py-4 text-sm text-muted-foreground">{payment.billNo}</td>
                <td className="py-4">
                  <Badge variant="outline" className={getStatusColor(payment.status)}>
                    {payment.status}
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
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download Receipt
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
        Showing {filteredPayments.length} of {payments.length} payments
      </div>
    </Card>
  )
}
