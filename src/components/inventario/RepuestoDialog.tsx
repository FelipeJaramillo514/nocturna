import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import type { Repuesto } from "@/types"

const repuestoSchema = z.object({
  nombre: z.string().min(2),
  codigo: z.string().min(3).transform((value) => value.toUpperCase()),
  categoria: z.enum([
    "Motor",
    "Frenos",
    "Suspensión",
    "Eléctrico",
    "Carrocería",
    "Lubricantes",
    "Otros",
  ]),
  stock: z.coerce.number().min(0),
  stockMinimo: z.coerce.number().min(1),
  precio: z.coerce.number().positive(),
  proveedor: z.string().min(2),
})

export type RepuestoFormValues = z.infer<typeof repuestoSchema>

interface RepuestoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  repuesto?: Repuesto | null
  onSubmit: (values: RepuestoFormValues) => void
}

export function RepuestoDialog({
  open,
  onOpenChange,
  repuesto,
  onSubmit,
}: RepuestoDialogProps) {
  const form = useForm<RepuestoFormValues>({
    resolver: zodResolver(repuestoSchema),
    defaultValues: {
      nombre: "",
      codigo: "",
      categoria: "Motor",
      stock: 0,
      stockMinimo: 1,
      precio: 10000,
      proveedor: "",
    },
  })

  React.useEffect(() => {
    form.reset({
      nombre: repuesto?.nombre ?? "",
      codigo: repuesto?.codigo ?? "",
      categoria: (repuesto?.categoria as RepuestoFormValues["categoria"]) ?? "Motor",
      stock: repuesto?.stock ?? 0,
      stockMinimo: repuesto?.stockMinimo ?? 1,
      precio: repuesto?.precio ?? 10000,
      proveedor: repuesto?.proveedor ?? "",
    })
  }, [form, open, repuesto])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle>{repuesto ? "Editar repuesto" : "Nuevo repuesto"}</DialogTitle>
          <DialogDescription>
            Controla existencias, abastecimiento mínimo y costo de compra.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="nombre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="codigo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Código</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        onChange={(event) => field.onChange(event.target.value.toUpperCase())}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="categoria"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoría</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Motor">Motor</SelectItem>
                        <SelectItem value="Frenos">Frenos</SelectItem>
                        <SelectItem value="Suspensión">Suspensión</SelectItem>
                        <SelectItem value="Eléctrico">Eléctrico</SelectItem>
                        <SelectItem value="Carrocería">Carrocería</SelectItem>
                        <SelectItem value="Lubricantes">Lubricantes</SelectItem>
                        <SelectItem value="Otros">Otros</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="proveedor"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Proveedor</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <FormField
                control={form.control}
                name="stock"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock actual</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stockMinimo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock mínimo</FormLabel>
                    <FormControl>
                      <Input type="number" min={1} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="precio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Precio</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} step={1000} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button type="submit">Guardar repuesto</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
