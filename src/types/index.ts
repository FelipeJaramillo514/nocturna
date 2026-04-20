export type EstadoOrden =
  | "recibido"
  | "en_proceso"
  | "listo"
  | "entregado"
  | "cancelado"

export type Prioridad = "baja" | "media" | "alta"

export interface Cliente {
  id: string
  nombre: string
  apellido: string
  telefono: string
  email: string
  createdAt: string
}

export interface Vehiculo {
  id: string
  clienteId: string
  marca: string
  modelo: string
  anio: number
  placa: string
  color: string
  kilometraje: number
}

export interface OrdenServicio {
  id: string
  vehiculoId: string
  clienteId: string
  descripcion: string
  estado: EstadoOrden
  prioridad: Prioridad
  mecanico: string
  fechaIngreso: string
  fechaEstimada: string
  costoEstimado: number
  costoFinal?: number
  notas?: string
}

export interface Repuesto {
  id: string
  nombre: string
  codigo: string
  categoria: string
  stock: number
  stockMinimo: number
  precio: number
  proveedor: string
}

export interface Cita {
  id: string
  clienteId: string
  vehiculoId: string
  fecha: string
  hora: string
  servicio: string
  estado: "pendiente" | "confirmada" | "completada" | "cancelada"
  notas?: string
}
