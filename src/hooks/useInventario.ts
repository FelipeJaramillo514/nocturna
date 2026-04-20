import { useAutoGestContext } from "@/context/AutoGestContext"

export function useInventario() {
  const { repuestos, addRepuesto, updateRepuesto, deleteRepuesto } =
    useAutoGestContext()

  const repuestosCriticos = repuestos.filter(
    (repuesto) => repuesto.stock < repuesto.stockMinimo,
  )

  return {
    repuestos,
    addRepuesto,
    updateRepuesto,
    deleteRepuesto,
    repuestosCriticos,
  }
}
