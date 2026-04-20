import * as React from "react"
import { format } from "date-fns"

import { OrdenDialog, type OrdenFormValues } from "@/components/ordenes/OrdenDialog"
import { OrdenesTable } from "@/components/ordenes/OrdenesTable"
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
import { useAutoGestContext } from "@/context/AutoGestContext"
import { useOrdenes } from "@/hooks/useOrdenes"
import { getClienteNombre, getVehiculoEtiqueta } from "@/lib/utils"
import type { OrdenServicio } from "@/types"

export function OrdenesPage() {
  const { ordenes, addOrden, updateOrden, deleteOrden, updateEstado } = useOrdenes()
  const { clientes, vehiculos } = useAutoGestContext()
  const [estadoFiltro, setEstadoFiltro] = React.useState("todos")
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [selectedOrden, setSelectedOrden] = React.useState<OrdenServicio | null>(null)
  const [ordenToDelete, setOrdenToDelete] = React.useState<OrdenServicio | null>(null)

  const filtered = ordenes
    .filter((orden) => (estadoFiltro === "todos" ? true : orden.estado === estadoFiltro))
    .map((orden) => {
      const cliente = clientes.find((item) => item.id === orden.clienteId)
      const vehiculo = vehiculos.find((item) => item.id === orden.vehiculoId)

      return {
        ...orden,
        clienteNombre: getClienteNombre(cliente),
        vehiculoLabel: getVehiculoEtiqueta(vehiculo),
      }
    })

  const handleSave = (values: OrdenFormValues) => {
    const vehiculo = vehiculos.find((item) => item.id === values.vehiculoId)
    if (!vehiculo) return

    const payload: OrdenServicio = {
      id: selectedOrden?.id ?? `OS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      clienteId: vehiculo.clienteId,
      fechaIngreso: selectedOrden?.fechaIngreso ?? format(new Date(), "yyyy-MM-dd"),
      costoFinal:
        values.estado === "entregado"
          ? selectedOrden?.costoFinal ?? values.costoEstimado
          : selectedOrden?.costoFinal,
      ...values,
    }

    if (selectedOrden) {
      updateOrden(payload)
    } else {
      addOrden(payload)
    }

    toast({
      title: "Orden guardada correctamente",
      description: payload.id,
    })
    setDialogOpen(false)
    setSelectedOrden(null)
  }

  return (
    <>
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Operación de órdenes</CardTitle>
        </CardHeader>
        <CardContent>
          <OrdenesTable
            data={filtered}
            estadoFiltro={estadoFiltro}
            onEstadoFiltroChange={setEstadoFiltro}
            onCreate={() => {
              setSelectedOrden(null)
              setDialogOpen(true)
            }}
            onEdit={(orden) => {
              setSelectedOrden(orden)
              setDialogOpen(true)
            }}
            onDelete={setOrdenToDelete}
            onView={(orden) =>
              toast({
                title: orden.id,
                description: orden.descripcion,
              })
            }
            onUpdateEstado={(orden, estado) => {
              updateEstado(orden.id, estado)
              toast({ title: "✓ Cambios guardados", description: `Estado actualizado a ${estado}.` })
            }}
          />
        </CardContent>
      </Card>

      <OrdenDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setSelectedOrden(null)
        }}
        orden={selectedOrden}
        clientes={clientes}
        vehiculos={vehiculos}
        onSubmit={handleSave}
      />

      <AlertDialog open={Boolean(ordenToDelete)} onOpenChange={(open) => !open && setOrdenToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar orden?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará la orden seleccionada del estado local.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!ordenToDelete) return
                deleteOrden(ordenToDelete.id)
                toast({ title: "Orden eliminada" })
                setOrdenToDelete(null)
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
