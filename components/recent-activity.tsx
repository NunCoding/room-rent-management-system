import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { UserPlus, DollarSign, Home, FileText } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "payment",
    message: "Payment received from John Doe",
    amount: "$450",
    time: "2 hours ago",
    icon: DollarSign,
    color: "text-success",
  },
  {
    id: 2,
    type: "tenant",
    message: "New tenant added to Room 204",
    time: "5 hours ago",
    icon: UserPlus,
    color: "text-primary",
  },
  {
    id: 3,
    type: "room",
    message: "Room 105 marked as vacant",
    time: "1 day ago",
    icon: Home,
    color: "text-muted-foreground",
  },
  {
    id: 4,
    type: "bill",
    message: "Monthly bills generated",
    time: "2 days ago",
    icon: FileText,
    color: "text-primary",
  },
  {
    id: 5,
    type: "payment",
    message: "Payment received from Sarah Smith",
    amount: "$450",
    time: "3 days ago",
    icon: DollarSign,
    color: "text-success",
  },
]

export function RecentActivity() {
  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">Latest updates and changes</p>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-4">
            <div className={`rounded-lg bg-muted p-2 ${activity.color}`}>
              <activity.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{activity.message}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
            </div>
            {activity.amount && (
              <Badge variant="secondary" className="font-semibold">
                {activity.amount}
              </Badge>
            )}
          </div>
        ))}
      </div>
    </Card>
  )
}
