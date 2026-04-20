import { useAutoGestContext } from "@/context/AutoGestContext"

export function useClientes() {
  const { clientes, addCliente, updateCliente, deleteCliente } =
    useAutoGestContext()

  return {
    clientes,
    addCliente,
    updateCliente,
    deleteCliente,
  }
}
