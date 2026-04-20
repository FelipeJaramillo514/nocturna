import * as React from "react"

import { InventarioTable } from "@/components/inventario/InventarioTable"
import { RepuestoDialog, type RepuestoFormValues } from "@/components/inventario/RepuestoDialog"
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
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { useInventario } from "@/hooks/useInventario"
import { toast } from "@/hooks/use-toast"
import type { Repuesto } from "@/types"

export function InventarioPage() {
  const { repuestos, addRepuesto, updateRepuesto, deleteRepuesto, repuestosCriticos } =
    useInventario()
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [selectedRepuesto, setSelectedRepuesto] = React.useState<Repuesto | null>(null)
  const [repuestoToDelete, setRepuestoToDelete] = React.useState<Repuesto | null>(null)
  const [soloCriticos, setSoloCriticos] = React.useState(false)
  const hasWarnedRef = React.useRef(false)

  React.useEffect(() => {
    if (!hasWarnedRef.current && repuestosCriticos.length > 0) {
      toast({
        title: `⚠ ${repuestosCriticos.length} repuestos con stock bajo`,
        variant: "warning",
      })
      hasWarnedRef.current = true
    }
  }, [repuestosCriticos.length])

  const data = soloCriticos
    ? repuestos.filter((repuesto) => repuesto.stock < repuesto.stockMinimo)
    : repuestos

  const handleSave = (values: RepuestoFormValues) => {
    if (selectedRepuesto) {
      updateRepuesto({ ...selectedRepuesto, ...values, codigo: values.codigo })
      toast({ title: "✓ Cambios guardados" })
    } else {
      addRepuesto({
        id: crypto.randomUUID(),
        ...values,
        codigo: values.codigo,
      })
      toast({ title: "✓ Repuesto creado correctamente" })
    }

    setDialogOpen(false)
    setSelectedRepuesto(null)
  }

  return (
    <>
      <div className="space-y-6">
        {repuestosCriticos.length > 0 ? (
          <Alert variant="destructive" className="rounded-2xl">
            <AlertTitle>Stock crítico detectado</AlertTitle>
            <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span>
                Hay {repuestosCriticos.length} repuestos por debajo del mínimo recomendado.
              </span>
              <Button variant="secondary" onClick={() => setSoloCriticos(true)}>
                Ver solo críticos
              </Button>
            </AlertDescription>
          </Alert>
        ) : null}

        <Card className="rounded-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Inventario de repuestos</CardTitle>
            <div className="flex items-center gap-3">
              <Switch checked={soloCriticos} onCheckedChange={setSoloCriticos} />
              <span className="text-sm text-muted-foreground">
                Mostrar solo stock crítico
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <InventarioTable
              data={data}
              onCreate={() => {
                setSelectedRepuesto(null)
                setDialogOpen(true)
              }}
              onEdit={(repuesto) => {
                setSelectedRepuesto(repuesto)
                setDialogOpen(true)
              }}
              onDelete={setRepuestoToDelete}
            />
          </CardContent>
        </Card>
      </div>

      <RepuestoDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setSelectedRepuesto(null)
        }}
        repuesto={selectedRepuesto}
        onSubmit={handleSave}
      />

      <AlertDialog open={Boolean(repuestoToDelete)} onOpenChange={(open) => !open && setRepuestoToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar repuesto?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará el item del inventario mock actual.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!repuestoToDelete) return
                deleteRepuesto(repuestoToDelete.id)
                toast({ title: "Repuesto eliminado" })
                setRepuestoToDelete(null)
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
