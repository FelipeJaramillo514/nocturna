import { useAutoGestContext } from "@/context/AutoGestContext"

export function useCitas() {
  const { citas, addCita, updateCita, deleteCita } = useAutoGestContext()

  return {
    citas,
    addCita,
    updateCita,
    deleteCita,
  }
}
