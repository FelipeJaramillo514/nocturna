import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { getClienteNombre, getVehiculoEtiqueta, toIsoDate } from "@/lib/utils"
import type { Cita, Cliente, Vehiculo } from "@/types"

const citaSchema = z.object({
  clienteId: z.string().min(1),
  vehiculoId: z.string().min(1),
  fecha: z.string().min(1),
  hora: z.string().regex(/^\d{2}:\d{2}$/, "Formato HH:MM"),
  servicio: z.string().min(5),
  estado: z.enum(["pendiente", "confirmada", "completada", "cancelada"]),
  notas: z.string().optional(),
})

export type CitaFormValues = z.infer<typeof citaSchema>

interface CitaSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  cita?: Cita | null
  selectedDate?: Date | null
  clientes: Cliente[]
  vehiculos: Vehiculo[]
  onSubmit: (values: CitaFormValues) => void
  onDelete?: (cita: Cita) => void
}

export function CitaSheet({
  open,
  onOpenChange,
  cita,
  selectedDate,
  clientes,
  vehiculos,
  onSubmit,
  onDelete,
}: CitaSheetProps) {
  const form = useForm<CitaFormValues>({
    resolver: zodResolver(citaSchema),
    defaultValues: {
      clienteId: "",
      vehiculoId: "",
      fecha: selectedDate ? toIsoDate(selectedDate) : toIsoDate(new Date()),
      hora: "08:00",
      servicio: "",
      estado: "pendiente",
      notas: "",
    },
  })

  const selectedClienteId = form.watch("clienteId")
  const vehiculosFiltrados = vehiculos.filter(
    (vehiculo) => vehiculo.clienteId === selectedClienteId,
  )

  React.useEffect(() => {
    form.reset({
      clienteId: cita?.clienteId ?? "",
      vehiculoId: cita?.vehiculoId ?? "",
      fecha: cita?.fecha ?? (selectedDate ? toIsoDate(selectedDate) : toIsoDate(new Date())),
      hora: cita?.hora ?? "08:00",
      servicio: cita?.servicio ?? "",
      estado: cita?.estado ?? "pendiente",
      notas: cita?.notas ?? "",
    })
  }, [cita, form, open, selectedDate])

  React.useEffect(() => {
    const vehiculoSeleccionado = form.getValues("vehiculoId")
    if (
      vehiculoSeleccionado &&
      !vehiculosFiltrados.some((vehiculo) => vehiculo.id === vehiculoSeleccionado)
    ) {
      form.setValue("vehiculoId", "")
    }
  }, [form, selectedClienteId, vehiculosFiltrados])

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[480px] sm:max-w-[480px]">
        <SheetHeader>
          <SheetTitle>{cita ? "Editar cita" : "Nueva cita"}</SheetTitle>
          <SheetDescription>
            Programa servicios con disponibilidad y seguimiento por cliente.
          </SheetDescription>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 flex h-[calc(100%-80px)] flex-col justify-between">
            <div className="space-y-4 overflow-y-auto pr-2">
              <FormField
                control={form.control}
                name="clienteId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cliente</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un cliente" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {clientes.map((cliente) => (
                          <SelectItem key={cliente.id} value={cliente.id}>
                            {getClienteNombre(cliente)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="vehiculoId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehículo</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un vehículo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {vehiculosFiltrados.map((vehiculo) => (
                          <SelectItem key={vehiculo.id} value={vehiculo.id}>
                            {getVehiculoEtiqueta(
                              vehiculo,
                              clientes.find((cliente) => cliente.id === vehiculo.clienteId),
                            )}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="fecha"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="hora"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hora</FormLabel>
                      <FormControl>
                        <Input type="time" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="servicio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Servicio</FormLabel>
                    <FormControl>
                      <Input placeholder="Ej. Diagnóstico eléctrico" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="estado"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estado</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="pendiente">Pendiente</SelectItem>
                        <SelectItem value="confirmada">Confirmada</SelectItem>
                        <SelectItem value="completada">Completada</SelectItem>
                        <SelectItem value="cancelada">Cancelada</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="notas"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notas</FormLabel>
                    <FormControl>
                      <Textarea rows={4} placeholder="Notas internas o del cliente" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <SheetFooter className="mt-6">
              {cita && onDelete ? (
                <Button type="button" variant="destructive" onClick={() => onDelete(cita)}>
                  Eliminar cita
                </Button>
              ) : null}
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar cita</Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}
