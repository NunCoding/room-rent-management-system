"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const data = [
  { month: "Jan", revenue: 22400, collected: 21100 },
  { month: "Feb", revenue: 23800, collected: 22900 },
  { month: "Mar", revenue: 24200, collected: 22800 },
  { month: "Apr", revenue: 25100, collected: 24200 },
  { month: "May", revenue: 24800, collected: 23500 },
  { month: "Jun", revenue: 25600, collected: 24100 },
]

export function RevenueChart() {
  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Revenue Trend</h3>
        <p className="text-sm text-muted-foreground">Monthly revenue vs collected amounts</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis dataKey="month" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
          <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "var(--radius)",
            }}
          />
          <Legend />
          <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} name="Total Revenue" />
          <Line type="monotone" dataKey="collected" stroke="hsl(var(--success))" strokeWidth={2} name="Collected" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
