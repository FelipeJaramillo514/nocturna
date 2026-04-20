import * as React from "react"
import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DataTable } from "@/components/ui/data-table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getAvatarColor, getInitials } from "@/lib/utils"
import type { Cliente } from "@/types"

export interface ClienteRow extends Cliente {
  nombreCompleto: string
  vehiculosRegistrados: number
}

interface ClientesTableProps {
  data: ClienteRow[]
  onCreate: () => void
  onEdit: (cliente: Cliente) => void
  onDelete: (cliente: Cliente) => void
}

const RowActions = React.memo(function RowActions({
  cliente,
  onEdit,
  onDelete,
}: {
  cliente: Cliente
  onEdit: (cliente: Cliente) => void
  onDelete: (cliente: Cliente) => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onEdit(cliente)}>
          <Pencil className="mr-2 h-4 w-4" />
          Editar
        </DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onClick={() => onDelete(cliente)}>
          <Trash2 className="mr-2 h-4 w-4" />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
})

export function ClientesTable({
  data,
  onCreate,
  onEdit,
  onDelete,
}: ClientesTableProps) {
  const columns = React.useMemo<ColumnDef<ClienteRow>[]>(
    () => [
      {
        accessorKey: "nombreCompleto",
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
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className={getAvatarColor(row.original.id)}>
                {getInitials(row.original)}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium">{row.original.nombreCompleto}</span>
          </div>
        ),
      },
      {
        accessorKey: "telefono",
        header: "Teléfono",
      },
      {
        accessorKey: "email",
        header: "Email",
      },
      {
        accessorKey: "vehiculosRegistrados",
        header: "Vehículos registrados",
      },
      {
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <RowActions cliente={row.original} onEdit={onEdit} onDelete={onDelete} />
        ),
      },
    ],
    [onDelete, onEdit],
  )

  return (
    <DataTable
      columns={columns}
      data={data}
      enableSearch
      searchPlaceholder="Buscar por nombre, teléfono o email..."
      toolbar={
        <Button onClick={onCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo cliente
        </Button>
      }
      emptyMessage="No hay clientes registrados"
    />
  )
}
