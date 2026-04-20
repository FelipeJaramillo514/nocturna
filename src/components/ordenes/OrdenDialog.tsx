import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useForm } from "react-hook-form"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import { Textarea } from "@/components/ui/textarea"
import { getClienteNombre, getVehiculoEtiqueta, toIsoDate } from "@/lib/utils"
import type { Cliente, OrdenServicio, Vehiculo } from "@/types"

const ordenSchema = z.object({
  vehiculoId: z.string().min(1, "Selecciona un vehículo"),
  descripcion: z.string().min(10, "Mínimo 10 caracteres"),
  estado: z.enum(["recibido", "en_proceso", "listo", "entregado", "cancelado"]),
  prioridad: z.enum(["baja", "media", "alta"]),
  mecanico: z.string().min(2, "Nombre del mecánico requerido"),
  fechaEstimada: z.string().min(1, "Fecha requerida"),
  costoEstimado: z.coerce.number().positive("Debe ser mayor a 0"),
  notas: z.string().optional(),
})

export type OrdenFormValues = z.infer<typeof ordenSchema>

interface OrdenDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  orden?: OrdenServicio | null
  clientes: Cliente[]
  vehiculos: Vehiculo[]
  onSubmit: (values: OrdenFormValues) => void
}

export function OrdenDialog({
  open,
  onOpenChange,
  orden,
  clientes,
  vehiculos,
  onSubmit,
}: OrdenDialogProps) {
  const form = useForm<OrdenFormValues>({
    resolver: zodResolver(ordenSchema),
    defaultValues: {
      vehiculoId: "",
      descripcion: "",
      estado: "recibido",
      prioridad: "media",
      mecanico: "",
      fechaEstimada: toIsoDate(new Date()),
      costoEstimado: 100000,
      notas: "",
    },
  })

  React.useEffect(() => {
    if (orden) {
      form.reset({
        vehiculoId: orden.vehiculoId,
        descripcion: orden.descripcion,
        estado: orden.estado,
        prioridad: orden.prioridad,
        mecanico: orden.mecanico,
        fechaEstimada: orden.fechaEstimada,
        costoEstimado: orden.costoEstimado,
        notas: orden.notas ?? "",
      })
      return
    }

    form.reset({
      vehiculoId: "",
      descripcion: "",
      estado: "recibido",
      prioridad: "media",
      mecanico: "",
      fechaEstimada: toIsoDate(new Date()),
      costoEstimado: 100000,
      notas: "",
    })
  }, [form, orden, open])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle>{orden ? "Editar orden" : "Nueva orden"}</DialogTitle>
          <DialogDescription>
            Registra el trabajo, estado operativo y fecha comprometida.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                      {vehiculos.map((vehiculo) => {
                        const cliente = clientes.find(
                          (item) => item.id === vehiculo.clienteId,
                        )

                        return (
                          <SelectItem key={vehiculo.id} value={vehiculo.id}>
                            {getVehiculoEtiqueta(vehiculo, cliente)}
                          </SelectItem>
                        )
                      })}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="descripcion"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descripción</FormLabel>
                  <FormControl>
                    <Textarea rows={4} placeholder="Describe el trabajo solicitado" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 md:grid-cols-2">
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
                        <SelectItem value="recibido">Recibido</SelectItem>
                        <SelectItem value="en_proceso">En proceso</SelectItem>
                        <SelectItem value="listo">Listo</SelectItem>
                        <SelectItem value="entregado">Entregado</SelectItem>
                        <SelectItem value="cancelado">Cancelado</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="prioridad"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prioridad</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="baja">Baja</SelectItem>
                        <SelectItem value="media">Media</SelectItem>
                        <SelectItem value="alta">Alta</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="mecanico"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mecánico</FormLabel>
                    <FormControl>
                      <Input placeholder="Nombre del mecánico" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fechaEstimada"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fecha estimada</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="costoEstimado"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Costo estimado</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} step={1000} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notas"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notas</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      placeholder={`Ejemplo: Cliente ${getClienteNombre(
                        clientes.find(
                          (cliente) =>
                            cliente.id ===
                            vehiculos.find(
                              (vehiculo) =>
                                vehiculo.id === form.watch("vehiculoId"),
                            )?.clienteId,
                        ),
                      )}...`}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar orden</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
