"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreVertical, Edit, Trash2, Eye, Mail, Phone } from "lucide-react"

const tenants = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "+1 234-567-8901",
    room: "101",
    joinDate: "2024-01-15",
    status: "active",
    balance: 0,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@email.com",
    phone: "+1 234-567-8902",
    room: "102",
    joinDate: "2024-02-01",
    status: "active",
    balance: 0,
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.j@email.com",
    phone: "+1 234-567-8903",
    room: "104",
    joinDate: "2024-01-20",
    status: "active",
    balance: 450,
  },
  {
    id: 4,
    name: "Sarah Williams",
    email: "sarah.w@email.com",
    phone: "+1 234-567-8904",
    room: "201",
    joinDate: "2024-03-10",
    status: "active",
    balance: 0,
  },
  {
    id: 5,
    name: "David Brown",
    email: "david.b@email.com",
    phone: "+1 234-567-8905",
    room: "203",
    joinDate: "2023-12-01",
    status: "active",
    balance: 850,
  },
  {
    id: 6,
    name: "Emily Davis",
    email: "emily.d@email.com",
    phone: "+1 234-567-8906",
    room: "301",
    joinDate: "2024-02-15",
    status: "active",
    balance: 0,
  },
  {
    id: 7,
    name: "Robert Wilson",
    email: "robert.w@email.com",
    phone: "+1 234-567-8907",
    room: "-",
    joinDate: "2024-03-01",
    status: "inactive",
    balance: 0,
  },
]

export function TenantsTable() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredTenants = tenants.filter(
    (tenant) =>
      tenant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tenant.room.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getStatusColor = (status: string) => {
    return status === "active"
      ? "bg-success/10 text-success border-success/20"
      : "bg-muted text-muted-foreground border-border"
  }

  return (
    <Card className="p-6">
      {/* Search */}
      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tenants..."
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
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Tenant</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Contact</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Room</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Join Date</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Status</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Balance</th>
              <th className="pb-3 text-right text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTenants.map((tenant) => (
              <tr key={tenant.id} className="border-b border-border last:border-0">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {getInitials(tenant.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium text-foreground">{tenant.name}</p>
                      <p className="text-xs text-muted-foreground">{tenant.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      <span className="truncate max-w-[150px]">{tenant.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      <span>{tenant.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-sm font-medium text-foreground">{tenant.room}</td>
                <td className="py-4 text-sm text-muted-foreground">{tenant.joinDate}</td>
                <td className="py-4">
                  <Badge variant="outline" className={getStatusColor(tenant.status)}>
                    {tenant.status}
                  </Badge>
                </td>
                <td className="py-4">
                  <span className={`text-sm font-medium ${tenant.balance > 0 ? "text-warning" : "text-success"}`}>
                    ${tenant.balance}
                  </span>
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
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Tenant
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remove Tenant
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
        Showing {filteredTenants.length} of {tenants.length} tenants
      </div>
    </Card>
  )
}
