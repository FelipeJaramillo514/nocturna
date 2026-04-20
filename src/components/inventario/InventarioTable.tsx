import * as React from "react"
import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal, Plus, Trash2, Pencil } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { formatCurrency } from "@/lib/utils"
import type { Repuesto } from "@/types"

interface InventarioTableProps {
  data: Repuesto[]
  onCreate: () => void
  onEdit: (repuesto: Repuesto) => void
  onDelete: (repuesto: Repuesto) => void
}

const RowActions = React.memo(function RowActions({
  repuesto,
  onEdit,
  onDelete,
}: {
  repuesto: Repuesto
  onEdit: (repuesto: Repuesto) => void
  onDelete: (repuesto: Repuesto) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onEdit(repuesto)}>
          <Pencil className="mr-2 h-4 w-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onClick={() => onDelete(repuesto)}>
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

function getIndicatorStyles(repuesto: Repuesto) {
  const value = Math.min((repuesto.stock / (repuesto.stockMinimo * 3)) * 100, 100)

  if (repuesto.stock < repuesto.stockMinimo) {
    return {
      value,
      indicatorClassName: "bg-red-500",
    }
  }

  if (repuesto.stock < repuesto.stockMinimo * 1.5) {
    return {
      value,
      indicatorClassName: "bg-amber-500",
    }
  }

  return {
    value,
    indicatorClassName: "bg-emerald-500",
  }
}

export function InventarioTable({
  data,
  onCreate,
  onEdit,
  onDelete,
}: InventarioTableProps) {
  const columns = React.useMemo<ColumnDef<Repuesto>[]>(
    () => [
      {
        accessorKey: "codigo",
        header: ({ column }) => (
          <Button
            variant="ghost"
            className="-ml-3"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Código
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
      },
      {
        accessorKey: "nombre",
        header: "Nombre",
      },
      {
        accessorKey: "categoria",
        header: "Categoría",
        cell: ({ row }) => <Badge variant="secondary">{row.original.categoria}</Badge>,
      },
      {
        accessorKey: "stock",
        header: "Stock actual",
      },
      {
        accessorKey: "stockMinimo",
        header: "Stock mínimo",
      },
      {
        id: "indicador",
        header: "Indicador",
        cell: ({ row }) => {
          const indicator = getIndicatorStyles(row.original)

          return (
            <div className="space-y-2">
              <Progress
                value={indicator.value}
                indicatorClassName={indicator.indicatorClassName}
              />
              <p className="text-xs text-muted-foreground">
                {Math.round(indicator.value)}%
              </p>
            </div>
          )
        },
      },
      {
        accessorKey: "precio",
        header: "Precio",
        cell: ({ row }) => formatCurrency(row.original.precio),
      },
      {
        accessorKey: "proveedor",
        header: "Proveedor",
      },
      {
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <RowActions repuesto={row.original} onEdit={onEdit} onDelete={onDelete} />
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
          Nuevo repuesto
        </Button>
      }
      emptyMessage="No hay repuestos disponibles"
    />
  )
}
