import * as React from "react"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { formatCurrency } from "@/lib/utils"

interface RevenueChartProps {
  revenueByYear: Record<number, { mes: string; ingresos: number }[]>
}

export function RevenueChart({ revenueByYear }: RevenueChartProps) {
  const years = Object.keys(revenueByYear).map(Number)
  const [selectedYear, setSelectedYear] = React.useState(String(years.at(-1) ?? ""))

  const data = revenueByYear[Number(selectedYear)] ?? []

  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Ingresos del taller</CardTitle>
          <CardDescription>
            Comportamiento mensual de los últimos 6 meses.
          </CardDescription>
        </div>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Año" />
          </SelectTrigger>
          <SelectContent>
            {years.map((year) => (
              <SelectItem key={year} value={String(year)}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="mes" />
            <YAxis tickFormatter={(value) => `${Math.round(value / 1000000)}M`} />
            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              cursor={{ fill: "hsl(var(--muted))", opacity: 0.3 }}
            />
            <Bar dataKey="ingresos" fill="hsl(var(--primary))" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
