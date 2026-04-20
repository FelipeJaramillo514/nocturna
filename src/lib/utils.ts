import { clsx, type ClassValue } from "clsx"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { twMerge } from "tailwind-merge"

import type { Cita, Cliente, EstadoOrden, Prioridad, Vehiculo } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatShortDate(value: string) {
  return format(new Date(value), "dd MMM yyyy", { locale: es })
}

export function formatMonthName(value: string) {
  return format(new Date(value), "MMM yyyy", { locale: es })
}

export function getClienteNombre(cliente?: Cliente) {
  if (!cliente) {
    return "Cliente no encontrado"
  }

  return `${cliente.nombre} ${cliente.apellido}`
}

export function getVehiculoEtiqueta(
  vehiculo?: Vehiculo,
  cliente?: Cliente,
) {
  if (!vehiculo) {
    return "Vehiculo no encontrado"
  }

  const base = `${vehiculo.marca} ${vehiculo.modelo} · ${vehiculo.placa}`
  return cliente ? `${base} · ${getClienteNombre(cliente)}` : base
}

export function getInitials(cliente: Cliente) {
  return `${cliente.nombre.charAt(0)}${cliente.apellido.charAt(0)}`.toUpperCase()
}

export function getAvatarColor(id: string) {
  const palette = [
    "bg-slate-200 text-slate-700",
    "bg-zinc-200 text-zinc-700",
    "bg-stone-200 text-stone-700",
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
  ]

  const index =
    id.split("").reduce((total, char) => total + char.charCodeAt(0), 0) %
    palette.length

  return palette[index]
}

export function getEstadoOrdenLabel(estado: EstadoOrden) {
  return {
    recibido: "Recibido",
    en_proceso: "En proceso",
    listo: "Listo",
    entregado: "Entregado",
    cancelado: "Cancelado",
  }[estado]
}

export function getPrioridadLabel(prioridad: Prioridad) {
  return {
    baja: "Baja",
    media: "Media",
    alta: "Alta",
  }[prioridad]
}

export function getCitaEstadoLabel(estado: Cita["estado"]) {
  return {
    pendiente: "Pendiente",
    confirmada: "Confirmada",
    completada: "Completada",
    cancelada: "Cancelada",
  }[estado]
}

export function toIsoDate(value: Date) {
  return format(value, "yyyy-MM-dd")
}
