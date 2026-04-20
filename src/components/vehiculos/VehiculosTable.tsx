import * as React from "react"
import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import type { Cliente, Vehiculo } from "@/types"

export interface VehiculoRow extends Vehiculo {
  propietario: Cliente
  marcaModelo: string
  ordenesActivas: number
}

interface VehiculosTableProps {
  data: VehiculoRow[]
  onCreate: () => void
  onEdit: (vehiculo: Vehiculo) => void
  onDelete: (vehiculo: Vehiculo) => void
}

const RowActions = React.memo(function RowActions({
  vehiculo,
  onEdit,
  onDelete,
}: {
  vehiculo: Vehiculo
  onEdit: (vehiculo: Vehiculo) => void
  onDelete: (vehiculo: Vehiculo) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onEdit(vehiculo)}>
          <Pencil className="mr-2 h-4 w-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onClick={() => onDelete(vehiculo)}>
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

export function VehiculosTable({
  data,
  onCreate,
  onEdit,
  onDelete,
}: VehiculosTableProps) {
  const columns = React.useMemo<ColumnDef<VehiculoRow>[]>(
    () => [
      {
        accessorKey: "placa",
        header: ({ column }) => (
          <Button
            variant="ghost"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Placa
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
      },
      {
        accessorKey: "marcaModelo",
        header: "Marca/Modelo",
      },
      {
        accessorKey: "anio",
        header: "Año",
      },
      {
        accessorKey: "color",
        header: "Color",
      },
      {
        accessorKey: "propietario.nombre",
        header: "Propietario",
        cell: ({ row }) => (
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="link" className="px-0">
                {row.original.propietario.nombre} {row.original.propietario.apellido}
              </Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-72 rounded-xl">
              <div className="space-y-1">
                <p className="font-medium">
                  {row.original.propietario.nombre} {row.original.propietario.apellido}
                </p>
                <p className="text-sm text-muted-foreground">
                  {row.original.propietario.telefono}
                </p>
                <p className="text-sm text-muted-foreground">
                  {row.original.propietario.email}
                </p>
              </div>
            </HoverCardContent>
          </HoverCard>
        ),
      },
      {
        accessorKey: "kilometraje",
        header: "Kilometraje",
      },
      {
        accessorKey: "ordenesActivas",
        header: "Órdenes activas",
        cell: ({ row }) => (
          <Badge variant={row.original.ordenesActivas > 0 ? "default" : "secondary"}>
            {row.original.ordenesActivas}
          </Badge>
        ),
      },
      {
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <RowActions vehiculo={row.original} onEdit={onEdit} onDelete={onDelete} />
        ),
      },
    ],
    [onDelete, onEdit],
  )

  return (
    <DataTable
      columns={columns}
      data={data}
      toolbar={
        <Button onClick={onCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo vehículo
        </Button>
      }
      emptyMessage="No hay vehículos cargados"
    />
  )
}
