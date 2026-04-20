import * as React from "react"
import { type ColumnDef } from "@tanstack/react-table"
import {
  ArrowUpDown,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react"

import { OrdenStatusBadge } from "@/components/ordenes/OrdenStatusBadge"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { formatCurrency, formatShortDate, getPrioridadLabel } from "@/lib/utils"
import type { EstadoOrden, OrdenServicio, Prioridad } from "@/types"

export interface OrdenRow extends OrdenServicio {
  clienteNombre: string
  vehiculoLabel: string
}

interface OrdenesTableProps {
  data: OrdenRow[]
  estadoFiltro: string
  onEstadoFiltroChange: (value: string) => void
  onCreate: () => void
  onEdit: (orden: OrdenServicio) => void
  onDelete: (orden: OrdenServicio) => void
  onView: (orden: OrdenServicio) => void
  onUpdateEstado: (orden: OrdenServicio, estado: EstadoOrden) => void
}

const priorityTone: Record<Prioridad, string> = {
  baja: "text-muted-foreground",
  media: "text-amber-600 dark:text-amber-300",
  alta: "text-rose-600 dark:text-rose-300",
}

const RowActions = React.memo(function RowActions({
  orden,
  onEdit,
  onDelete,
  onView,
  onUpdateEstado,
}: {
  orden: OrdenServicio
  onEdit: (orden: OrdenServicio) => void
  onDelete: (orden: OrdenServicio) => void
  onView: (orden: OrdenServicio) => void
  onUpdateEstado: (orden: OrdenServicio, estado: EstadoOrden) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuItem onClick={() => onView(orden)}>
          <Eye className="mr-2 h-4 w-4" />
          Ver detalle
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onEdit(orden)}>
          <Pencil className="mr-2 h-4 w-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Cambiar estado</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            {(["recibido", "en_proceso", "listo", "entregado", "cancelado"] as const).map(
              (estado) => (
                <DropdownMenuItem
                  key={estado}
                  onClick={() => onUpdateEstado(orden, estado)}
                >
                  {estado.replace("_", " ")}
                </DropdownMenuItem>
              ),
            )}
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive" onClick={() => onDelete(orden)}>
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

export function OrdenesTable({
  data,
  estadoFiltro,
  onEstadoFiltroChange,
  onCreate,
  onEdit,
  onDelete,
  onView,
  onUpdateEstado,
}: OrdenesTableProps) {
  const columns = React.useMemo<ColumnDef<OrdenRow>[]>(
    () => [
      {
        accessorKey: "id",
        header: ({ column }) => (
          <Button
            variant="ghost"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            ID
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => <span className="font-medium">{row.original.id}</span>,
      },
      {
        accessorKey: "clienteNombre",
        header: ({ column }) => (
          <Button
            variant="ghost"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Cliente
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
      },
      {
        accessorKey: "vehiculoLabel",
        header: "Vehículo",
      },
      {
        accessorKey: "mecanico",
        header: ({ column }) => (
          <Button
            variant="ghost"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Mecánico
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
      },
      {
        accessorKey: "estado",
        header: "Estado",
        cell: ({ row }) => <OrdenStatusBadge estado={row.original.estado} />,
      },
      {
        accessorKey: "prioridad",
        header: "Prioridad",
        cell: ({ row }) => (
          <Tooltip>
            <TooltipTrigger asChild>
              <span className={priorityTone[row.original.prioridad]}>
                {getPrioridadLabel(row.original.prioridad)}
              </span>
            </TooltipTrigger>
            <TooltipContent>Prioridad {row.original.prioridad}</TooltipContent>
          </Tooltip>
        ),
      },
      {
        accessorKey: "fechaIngreso",
        header: "Fecha ingreso",
        cell: ({ row }) => formatShortDate(row.original.fechaIngreso),
      },
      {
        accessorKey: "costoEstimado",
        header: "Costo estimado",
        cell: ({ row }) => formatCurrency(row.original.costoEstimado),
      },
      {
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <RowActions
            orden={row.original}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
            onUpdateEstado={onUpdateEstado}
          />
        ),
      },
    ],
    [onDelete, onEdit, onUpdateEstado, onView],
  )

  return (
    <DataTable
      columns={columns}
      data={data}
      enableSearch
      searchPlaceholder="Buscar por cliente, vehículo o mecánico..."
      toolbar={
        <div className="flex flex-col gap-3 sm:flex-row">
          <Select value={estadoFiltro} onValueChange={onEstadoFiltroChange}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los estados</SelectItem>
              <SelectItem value="recibido">Recibido</SelectItem>
              <SelectItem value="en_proceso">En proceso</SelectItem>
              <SelectItem value="listo">Listo</SelectItem>
              <SelectItem value="entregado">Entregado</SelectItem>
              <SelectItem value="cancelado">Cancelado</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={onCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Nueva orden
          </Button>
        </div>
      }
      emptyMessage="No hay órdenes para mostrar"
    />
  )
}
