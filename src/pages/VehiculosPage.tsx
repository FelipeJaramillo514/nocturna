import * as React from "react"

import { VehiculoDialog, type VehiculoFormValues } from "@/components/vehiculos/VehiculoDialog"
import { VehiculosTable } from "@/components/vehiculos/VehiculosTable"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "@/hooks/use-toast"
import { useClientes } from "@/hooks/useClientes"
import { useOrdenes } from "@/hooks/useOrdenes"
import { useVehiculos } from "@/hooks/useVehiculos"
import type { Vehiculo } from "@/types"

export function VehiculosPage() {
  const { clientes } = useClientes()
  const { vehiculos, addVehiculo, updateVehiculo, deleteVehiculo } = useVehiculos()
  const { ordenes } = useOrdenes()
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [selectedVehiculo, setSelectedVehiculo] = React.useState<Vehiculo | null>(null)
  const [vehiculoToDelete, setVehiculoToDelete] = React.useState<Vehiculo | null>(null)

  const rows = vehiculos
    .map((vehiculo) => {
      const propietario = clientes.find((cliente) => cliente.id === vehiculo.clienteId)
      if (!propietario) return null

      return {
        ...vehiculo,
        propietario,
        marcaModelo: `${vehiculo.marca} ${vehiculo.modelo}`,
        ordenesActivas: ordenes.filter(
          (orden) =>
            orden.vehiculoId === vehiculo.id &&
            orden.estado !== "entregado" &&
            orden.estado !== "cancelado",
        ).length,
      }
    })
    .filter((row): row is NonNullable<typeof row> => Boolean(row))

  const handleSave = (values: VehiculoFormValues) => {
    if (selectedVehiculo) {
      updateVehiculo({ ...selectedVehiculo, ...values })
      toast({ title: "✓ Cambios guardados" })
    } else {
      addVehiculo({
        id: crypto.randomUUID(),
        ...values,
      })
      toast({ title: "✓ Vehículo creado correctamente" })
    }

    setDialogOpen(false)
    setSelectedVehiculo(null)
  }

  return (
    <>
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Flota registrada</CardTitle>
        </CardHeader>
        <CardContent>
          <VehiculosTable
            data={rows}
            onCreate={() => {
              setSelectedVehiculo(null)
              setDialogOpen(true)
            }}
            onEdit={(vehiculo) => {
              setSelectedVehiculo(vehiculo)
              setDialogOpen(true)
            }}
            onDelete={setVehiculoToDelete}
          />
        </CardContent>
      </Card>

      <VehiculoDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setSelectedVehiculo(null)
        }}
        vehiculo={selectedVehiculo}
        clientes={clientes}
        onSubmit={handleSave}
      />

      <AlertDialog open={Boolean(vehiculoToDelete)} onOpenChange={(open) => !open && setVehiculoToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar vehículo?</AlertDialogTitle>
            <AlertDialogDescription>
              También se eliminarán órdenes y citas ligadas a este vehículo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!vehiculoToDelete) return
                deleteVehiculo(vehiculoToDelete.id)
                toast({ title: "Vehículo eliminado" })
                setVehiculoToDelete(null)
              }}
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
