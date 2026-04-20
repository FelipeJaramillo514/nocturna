import { useAutoGestContext } from "@/context/AutoGestContext"

export function useVehiculos() {
  const { vehiculos, addVehiculo, updateVehiculo, deleteVehiculo } =
    useAutoGestContext()

  return {
    vehiculos,
    addVehiculo,
    updateVehiculo,
    deleteVehiculo,
    getVehiculosByCliente: (clienteId: string) =>
      vehiculos.filter((vehiculo) => vehiculo.clienteId === clienteId),
  }
}
