import * as React from "react"
import { format } from "date-fns"

import { ClienteDialog, type ClienteFormValues } from "@/components/clientes/ClienteDialog"
import { ClientesTable } from "@/components/clientes/ClientesTable"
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
import { useClientes } from "@/hooks/useClientes"
import { toast } from "@/hooks/use-toast"
import { useVehiculos } from "@/hooks/useVehiculos"
import type { Cliente } from "@/types"

export function ClientesPage() {
  const { clientes, addCliente, updateCliente, deleteCliente } = useClientes()
  const { vehiculos } = useVehiculos()
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [selectedCliente, setSelectedCliente] = React.useState<Cliente | null>(null)
  const [clienteToDelete, setClienteToDelete] = React.useState<Cliente | null>(null)

  const rows = clientes.map((cliente) => ({
    ...cliente,
    nombreCompleto: `${cliente.nombre} ${cliente.apellido}`,
    vehiculosRegistrados: vehiculos.filter(
      (vehiculo) => vehiculo.clienteId === cliente.id,
    ).length,
  }))

  const handleSave = (values: ClienteFormValues) => {
    if (selectedCliente) {
      updateCliente({ ...selectedCliente, ...values })
      toast({ title: "✓ Cambios guardados" })
    } else {
      addCliente({
        id: crypto.randomUUID(),
        createdAt: format(new Date(), "yyyy-MM-dd"),
        ...values,
      })
      toast({ title: "✓ Cliente creado correctamente" })
    }

    setDialogOpen(false)
    setSelectedCliente(null)
  }

  return (
    <>
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Base de clientes</CardTitle>
        </CardHeader>
        <CardContent>
          <ClientesTable
            data={rows}
            onCreate={() => {
              setSelectedCliente(null)
              setDialogOpen(true)
            }}
            onEdit={(cliente) => {
              setSelectedCliente(cliente)
              setDialogOpen(true)
            }}
            onDelete={setClienteToDelete}
          />
        </CardContent>
      </Card>

      <ClienteDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setSelectedCliente(null)
        }}
        cliente={selectedCliente}
        onSubmit={handleSave}
      />

      <AlertDialog open={Boolean(clienteToDelete)} onOpenChange={(open) => !open && setClienteToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar cliente?</AlertDialogTitle>
            <AlertDialogDescription>
              También se eliminarán sus vehículos, órdenes y citas relacionadas.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!clienteToDelete) return
                deleteCliente(clienteToDelete.id)
                toast({ title: "Cliente eliminado" })
                setClienteToDelete(null)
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
