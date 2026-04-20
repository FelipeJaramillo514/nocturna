import {
  BadgeDollarSign,
  PackageSearch,
  Wrench,
  ClipboardCheck,
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"

interface StatsCardsProps {
  activeOrders: number
  monthlyRevenue: number
  vehiclesInShop: number
  lowStockCount: number
}

export function StatsCards({
  activeOrders,
  monthlyRevenue,
  vehiclesInShop,
  lowStockCount,
}: StatsCardsProps) {
  const cards = [
    {
      title: "Órdenes activas hoy",
      value: activeOrders,
      detail: "+3 desde ayer",
      icon: ClipboardCheck,
    },
    {
      title: "Ingresos del mes",
      value: formatCurrency(monthlyRevenue),
      detail: "+12% vs mes anterior",
      icon: BadgeDollarSign,
    },
    {
      title: "Vehículos en taller",
      value: vehiclesInShop,
      detail: "Carga operativa estable",
      icon: Wrench,
    },
    {
      title: "Repuestos con stock bajo",
      value: lowStockCount,
      detail: "Requieren compra hoy",
      icon: PackageSearch,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title} className="rounded-2xl">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
              </div>
              <div className="rounded-xl border bg-muted/50 p-2">
                <Icon className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold tracking-tight">
                {card.value}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{card.detail}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
