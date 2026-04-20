import * as React from "react"
import { format, isSameDay, parseISO } from "date-fns"

import { Calendar, CalendarDayButton } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import type { Cita, Cliente, Vehiculo } from "@/types"

interface CitasCalendarProps {
  citas: Cita[]
  clientes: Cliente[]
  vehiculos: Vehiculo[]
  onNewCita: (date?: Date) => void
  onEditCita: (cita: Cita) => void
}

const citaEstadoVariant: Record<
  Cita["estado"],
  "default" | "secondary" | "destructive" | "outline"
> = {
  pendiente: "secondary",
  confirmada: "default",
  completada: "outline",
  cancelada: "destructive",
}

export function CitasCalendar({
  citas,
  clientes,
  vehiculos,
  onNewCita,
  onEditCita,
}: CitasCalendarProps) {
  const appointmentDates = React.useMemo(
    () => citas.map((cita) => parseISO(cita.fecha)),
    [citas],
  )

  const citasPorFecha = React.useMemo(() => {
    return citas.reduce<Record<string, Cita[]>>((accumulator, cita) => {
      if (!accumulator[cita.fecha]) {
        accumulator[cita.fecha] = []
      }
      accumulator[cita.fecha].push(cita)
      return accumulator
    }, {})
  }, [citas])

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => onNewCita()}>
          Nueva cita
        </Button>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <Calendar
          mode="single"
          modifiers={{ hasAppointments: appointmentDates }}
          modifiersStyles={{
            hasAppointments: {
              fontWeight: 700,
            },
          }}
          onDayClick={(day) => {
            const hasAppointments = appointmentDates.some((date) => isSameDay(date, day))
            if (!hasAppointments) {
              onNewCita(day)
            }
          }}
          className="mx-auto"
          components={{
            DayButton: (props) => {
              const dateKey = format(props.day.date, "yyyy-MM-dd")
              const citasDelDia = citasPorFecha[dateKey] ?? []

              const button = (
                <CalendarDayButton
                  {...props}
                  className={cn(
                    props.className,
                    citasDelDia.length > 0 &&
                      "after:absolute after:bottom-1 after:left-1/2 after:h-1.5 after:w-1.5 after:-translate-x-1/2 after:rounded-full after:bg-primary",
                  )}
                />
              )

              if (citasDelDia.length === 0) {
                return button
              }

              return (
                <Popover>
                  <PopoverTrigger asChild>{button}</PopoverTrigger>
                  <PopoverContent className="w-80 rounded-2xl">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">
                            {format(props.day.date, "dd MMM yyyy")}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {citasDelDia.length} cita(s) programadas
                          </p>
                        </div>
                        <Button size="sm" variant="outline" onClick={() => onNewCita(props.day.date)}>
                          Nueva
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {citasDelDia.map((cita) => {
                          const cliente = clientes.find((item) => item.id === cita.clienteId)
                          const vehiculo = vehiculos.find((item) => item.id === cita.vehiculoId)

                          return (
                            <button
                              key={cita.id}
                              type="button"
                              className="w-full rounded-xl border p-3 text-left transition-colors hover:bg-muted"
                              onClick={() => onEditCita(cita)}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div>
                                  <p className="font-medium">{cita.hora} · {cita.servicio}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {cliente?.nombre} {cliente?.apellido} · {vehiculo?.placa}
                                  </p>
                                </div>
                                <Badge variant={citaEstadoVariant[cita.estado]}>{cita.estado}</Badge>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              )
            },
          }}
        />
      </div>
    </div>
  )
}
