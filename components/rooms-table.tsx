"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, MoreVertical, Edit, Trash2, Eye } from "lucide-react"

const rooms = [
  { id: 1, number: "101", floor: "1st Floor", type: "Single", rent: 450, status: "occupied", tenant: "John Doe" },
  { id: 2, number: "102", floor: "1st Floor", type: "Single", rent: 450, status: "occupied", tenant: "Jane Smith" },
  { id: 3, number: "103", floor: "1st Floor", type: "Double", rent: 650, status: "vacant", tenant: null },
  { id: 4, number: "104", floor: "1st Floor", type: "Single", rent: 450, status: "occupied", tenant: "Mike Johnson" },
  { id: 5, number: "201", floor: "2nd Floor", type: "Double", rent: 650, status: "occupied", tenant: "Sarah Williams" },
  { id: 6, number: "202", floor: "2nd Floor", type: "Single", rent: 450, status: "vacant", tenant: null },
  { id: 7, number: "203", floor: "2nd Floor", type: "Suite", rent: 850, status: "occupied", tenant: "David Brown" },
  { id: 8, number: "204", floor: "2nd Floor", type: "Double", rent: 650, status: "maintenance", tenant: null },
  { id: 9, number: "301", floor: "3rd Floor", type: "Single", rent: 450, status: "occupied", tenant: "Emily Davis" },
  { id: 10, number: "302", floor: "3rd Floor", type: "Suite", rent: 850, status: "vacant", tenant: null },
]

export function RoomsTable() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredRooms = rooms.filter(
    (room) =>
      room.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.floor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.tenant?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "occupied":
        return "bg-success/10 text-success border-success/20"
      case "vacant":
        return "bg-muted text-muted-foreground border-border"
      case "maintenance":
        return "bg-warning/10 text-warning border-warning/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <Card className="p-6">
      {/* Search and filters */}
      <div className="mb-6 flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search rooms..."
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
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Room No.</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Floor</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Type</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Rent</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Status</th>
              <th className="pb-3 text-left text-sm font-semibold text-foreground">Tenant</th>
              <th className="pb-3 text-right text-sm font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRooms.map((room) => (
              <tr key={room.id} className="border-b border-border last:border-0">
                <td className="py-4 text-sm font-medium text-foreground">{room.number}</td>
                <td className="py-4 text-sm text-muted-foreground">{room.floor}</td>
                <td className="py-4 text-sm text-muted-foreground">{room.type}</td>
                <td className="py-4 text-sm font-medium text-foreground">${room.rent}</td>
                <td className="py-4">
                  <Badge variant="outline" className={getStatusColor(room.status)}>
                    {room.status}
                  </Badge>
                </td>
                <td className="py-4 text-sm text-muted-foreground">{room.tenant || "-"}</td>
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
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Room
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Room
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
        Showing {filteredRooms.length} of {rooms.length} rooms
      </div>
    </Card>
  )
}
