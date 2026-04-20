import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { Layout } from "@/components/layout/Layout"
import { Toaster } from "@/components/ui/toaster"
import { AutoGestProvider } from "@/context/AutoGestContext"
import { ClientesPage } from "@/pages/ClientesPage"
import { CitasPage } from "@/pages/CitasPage"
import { DashboardPage } from "@/pages/DashboardPage"
import { InventarioPage } from "@/pages/InventarioPage"
import { OrdenesPage } from "@/pages/OrdenesPage"
import { VehiculosPage } from "@/pages/VehiculosPage"

function App() {
  return (
    <AutoGestProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardPage />} />
            <Route path="ordenes" element={<OrdenesPage />} />
            <Route path="clientes" element={<ClientesPage />} />
            <Route path="vehiculos" element={<VehiculosPage />} />
            <Route path="inventario" element={<InventarioPage />} />
            <Route path="citas" element={<CitasPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster />
    </AutoGestProvider>
  )
}

export default App
