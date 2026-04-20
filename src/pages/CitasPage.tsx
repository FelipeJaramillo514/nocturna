import * as React from "react"

import { CitasCalendar } from "@/components/citas/CitasCalendar"
import { CitaSheet, type CitaFormValues } from "@/components/citas/CitaSheet"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useCitas } from "@/hooks/useCitas"
import { toast } from "@/hooks/use-toast"
import { useClientes } from "@/hooks/useClientes"
import { useVehiculos } from "@/hooks/useVehiculos"
import type { Cita } from "@/types"

export function CitasPage() {
  const { citas, addCita, updateCita, deleteCita } = useCitas()
  const { clientes } = useClientes()
  const { vehiculos } = useVehiculos()
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [selectedCita, setSelectedCita] = React.useState<Cita | null>(null)
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null)

  const handleSave = (values: CitaFormValues) => {
    if (selectedCita) {
      updateCita({ ...selectedCita, ...values })
      toast({ title: "✓ Cambios guardados" })
    } else {
      addCita({
        id: crypto.randomUUID(),
        ...values,
      })
      toast({ title: "✓ Cita creada correctamente" })
    }

    setSheetOpen(false)
    setSelectedCita(null)
  }

  return (
    <>
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Agenda mensual del taller</CardTitle>
        </CardHeader>
        <CardContent>
          <CitasCalendar
            citas={citas}
            clientes={clientes}
            vehiculos={vehiculos}
            onNewCita={(date) => {
              setSelectedCita(null)
              setSelectedDate(date ?? new Date())
              setSheetOpen(true)
            }}
            onEditCita={(cita) => {
              setSelectedCita(cita)
              setSelectedDate(new Date(cita.fecha))
              setSheetOpen(true)
            }}
          />
        </CardContent>
      </Card>

      <CitaSheet
        open={sheetOpen}
        onOpenChange={(open) => {
          setSheetOpen(open)
          if (!open) setSelectedCita(null)
        }}
        cita={selectedCita}
        selectedDate={selectedDate}
        clientes={clientes}
        vehiculos={vehiculos}
        onSubmit={handleSave}
        onDelete={(cita) => {
          deleteCita(cita.id)
          toast({ title: "Cita eliminada" })
          setSheetOpen(false)
          setSelectedCita(null)
        }}
      />
    </>
  )
}
