import {
  CalendarClock,
  CarFront,
  ClipboardList,
  LayoutDashboard,
  PackageSearch,
  Users,
} from "lucide-react"

export const navItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Órdenes",
    href: "/ordenes",
    icon: ClipboardList,
  },
  {
    title: "Clientes",
    href: "/clientes",
    icon: Users,
  },
  {
    title: "Vehículos",
    href: "/vehiculos",
    icon: CarFront,
  },
  {
    title: "Inventario",
    href: "/inventario",
    icon: PackageSearch,
  },
  {
    title: "Citas",
    href: "/citas",
    icon: CalendarClock,
  },
] as const

export const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/ordenes": "Órdenes de servicio",
  "/clientes": "Clientes",
  "/vehiculos": "Vehículos",
  "/inventario": "Inventario de repuestos",
  "/citas": "Agenda de citas",
}
