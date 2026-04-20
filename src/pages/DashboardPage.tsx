import * as React from "react"
import { isSameMonth, parseISO } from "date-fns"

import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { StatsCards } from "@/components/dashboard/StatsCards"
import { OrdenStatusBadge } from "@/components/ordenes/OrdenStatusBadge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useAutoGestContext } from "@/context/AutoGestContext"
import { mockRevenueByYear } from "@/data/mock"
import { formatCurrency, formatShortDate, getClienteNombre, getVehiculoEtiqueta } from "@/lib/utils"

export function DashboardPage() {
  const [loading, setLoading] = React.useState(true)
  const { clientes, vehiculos, ordenes, repuestos } = useAutoGestContext()

  React.useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1500)
    return () => window.clearTimeout(timer)
  }, [])

  const activeOrders = ordenes.filter(
    (orden) => orden.estado === "recibido" || orden.estado === "en_proceso" || orden.estado === "listo",
  ).length
  const monthlyRevenue = ordenes
    .filter(
      (orden) =>
        orden.estado === "entregado" &&
        orden.costoFinal &&
        isSameMonth(parseISO(orden.fechaIngreso), new Date()),
    )
    .reduce((total, orden) => total + (orden.costoFinal ?? 0), 0)
  const vehiclesInShop = new Set(
    ordenes
      .filter((orden) => orden.estado === "recibido" || orden.estado === "en_proceso")
      .map((orden) => orden.vehiculoId),
  ).size
  const lowStockCount = repuestos.filter(
    (repuesto) => repuesto.stock < repuesto.stockMinimo,
  ).length

  const recentOrders = [...ordenes]
    .sort(
      (a, b) =>
        new Date(b.fechaIngreso).getTime() - new Date(a.fechaIngreso).getTime(),
    )
    .slice(0, 5)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={index} className="rounded-2xl">
              <CardHeader>
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="rounded-2xl">
          <CardHeader>
            <Skeleton className="h-6 w-56" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[340px] w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <Tabs defaultValue="resumen" className="space-y-6">
      <TabsList>
        <TabsTrigger value="resumen">Resumen</TabsTrigger>
        <TabsTrigger value="ordenes">Órdenes recientes</TabsTrigger>
      </TabsList>

      <TabsContent value="resumen" className="space-y-6">
        <StatsCards
          activeOrders={activeOrders}
          monthlyRevenue={monthlyRevenue}
          vehiclesInShop={vehiclesInShop}
          lowStockCount={lowStockCount}
        />
        <RevenueChart revenueByYear={mockRevenueByYear} />
      </TabsContent>

      <TabsContent value="ordenes">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Últimas 5 órdenes registradas</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Vehículo</TableHead>
                  <TableHead>Ingreso</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Costo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOrders.map((orden) => {
                  const cliente = clientes.find((item) => item.id === orden.clienteId)
                  const vehiculo = vehiculos.find((item) => item.id === orden.vehiculoId)

                  return (
                    <TableRow key={orden.id}>
                      <TableCell className="font-medium">{orden.id}</TableCell>
                      <TableCell>{getClienteNombre(cliente)}</TableCell>
                      <TableCell>{getVehiculoEtiqueta(vehiculo)}</TableCell>
                      <TableCell>{formatShortDate(orden.fechaIngreso)}</TableCell>
                      <TableCell>
                        <OrdenStatusBadge estado={orden.estado} />
                      </TableCell>
                      <TableCell className="text-right">
                        {formatCurrency(orden.costoFinal ?? orden.costoEstimado)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
