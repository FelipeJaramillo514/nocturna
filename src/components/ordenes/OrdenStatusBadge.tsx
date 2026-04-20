import { Badge } from "@/components/ui/badge"
import { cn, getEstadoOrdenLabel } from "@/lib/utils"
import type { EstadoOrden } from "@/types"

interface OrdenStatusBadgeProps {
  estado: EstadoOrden
}

export function OrdenStatusBadge({ estado }: OrdenStatusBadgeProps) {
  const badgeClass = {
    recibido: "",
    en_proceso:
      "border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-50 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-200",
    listo:
      "border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-200",
    entregado: "",
    cancelado: "",
  }[estado]

  const variant =
    estado === "cancelado"
      ? "destructive"
      : estado === "recibido"
        ? "secondary"
        : "default"

  return <Badge className={cn(badgeClass)} variant={variant}>{getEstadoOrdenLabel(estado)}</Badge>
}
