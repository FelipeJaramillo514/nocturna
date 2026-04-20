import { useAutoGestContext } from "@/context/AutoGestContext"

export function useOrdenes() {
  const { ordenes, addOrden, updateOrden, deleteOrden, updateEstado } =
    useAutoGestContext()

  return {
    ordenes,
    addOrden,
    updateOrden,
    deleteOrden,
    updateEstado,
  }
}
