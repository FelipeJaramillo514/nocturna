import * as React from "react"
import { CarFront, ClipboardList, Search, Users } from "lucide-react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

import { Header } from "@/components/layout/Header"
import { Sidebar } from "@/components/layout/Sidebar"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useAutoGestContext } from "@/context/AutoGestContext"
import { pageTitles } from "@/lib/navigation"
import { getClienteNombre, getVehiculoEtiqueta } from "@/lib/utils"

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const { clientes, vehiculos, ordenes, repuestos } = useAutoGestContext()

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const criticalStockCount = repuestos.filter(
    (repuesto) => repuesto.stock < repuesto.stockMinimo,
  ).length

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-muted/30">
        <div className="grid min-h-screen grid-cols-[88px_1fr]">
          <Sidebar criticalStockCount={criticalStockCount} />
          <div className="flex min-w-0 flex-col">
            <Header
              title={pageTitles[location.pathname] ?? "AutoGest"}
              onOpenCommand={() => setOpen(true)}
            />
            <main className="flex-1 p-6">
              <Outlet />
            </main>
          </div>
        </div>
      </div>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Buscar por cliente, vehículo, orden o placa..." />
        <CommandList>
          <CommandEmpty>No se encontraron resultados.</CommandEmpty>

          <CommandGroup heading="Clientes">
            {clientes.map((cliente) => (
              <CommandItem
                key={cliente.id}
                value={`${cliente.nombre} ${cliente.apellido} ${cliente.email}`}
                onSelect={() => {
                  setOpen(false)
                  navigate("/clientes")
                }}
              >
                <Users className="h-4 w-4" />
                <span>{getClienteNombre(cliente)}</span>
                <CommandShortcut>Clientes</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Vehículos">
            {vehiculos.map((vehiculo) => {
              const cliente = clientes.find(
                (item) => item.id === vehiculo.clienteId,
              )

              return (
                <CommandItem
                  key={vehiculo.id}
                  value={`${vehiculo.placa} ${vehiculo.marca} ${vehiculo.modelo}`}
                  onSelect={() => {
                    setOpen(false)
                    navigate("/vehiculos")
                  }}
                >
                  <CarFront className="h-4 w-4" />
                  <span>{getVehiculoEtiqueta(vehiculo, cliente)}</span>
                  <CommandShortcut>Vehículos</CommandShortcut>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandGroup heading="Órdenes">
            {ordenes.map((orden) => {
              const vehiculo = vehiculos.find(
                (item) => item.id === orden.vehiculoId,
              )

              return (
                <CommandItem
                  key={orden.id}
                  value={`${orden.id} ${orden.mecanico} ${orden.descripcion} ${vehiculo?.placa ?? ""}`}
                  onSelect={() => {
                    setOpen(false)
                    navigate("/ordenes")
                  }}
                >
                  <ClipboardList className="h-4 w-4" />
                  <span>{orden.id}</span>
                  <CommandShortcut>{vehiculo?.placa ?? "Orden"}</CommandShortcut>
                </CommandItem>
              )
            })}
          </CommandGroup>

          <CommandGroup heading="Atajo">
            <CommandItem
              value="abrir buscador"
              onSelect={() => setOpen(false)}
            >
              <Search className="h-4 w-4" />
              <span>Cerrar buscador</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </TooltipProvider>
  )
}
