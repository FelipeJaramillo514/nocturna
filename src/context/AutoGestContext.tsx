import * as React from "react"

import {
  mockCitas,
  mockClientes,
  mockOrdenes,
  mockRepuestos,
  mockVehiculos,
} from "@/data/mock"
import type { Cita, Cliente, EstadoOrden, OrdenServicio, Repuesto, Vehiculo } from "@/types"

interface AutoGestState {
  clientes: Cliente[]
  vehiculos: Vehiculo[]
  ordenes: OrdenServicio[]
  repuestos: Repuesto[]
  citas: Cita[]
}

type AutoGestAction =
  | { type: "ADD_CLIENTE"; payload: Cliente }
  | { type: "UPDATE_CLIENTE"; payload: Cliente }
  | { type: "DELETE_CLIENTE"; payload: string }
  | { type: "ADD_VEHICULO"; payload: Vehiculo }
  | { type: "UPDATE_VEHICULO"; payload: Vehiculo }
  | { type: "DELETE_VEHICULO"; payload: string }
  | { type: "ADD_ORDEN"; payload: OrdenServicio }
  | { type: "UPDATE_ORDEN"; payload: OrdenServicio }
  | { type: "DELETE_ORDEN"; payload: string }
  | { type: "UPDATE_ORDEN_ESTADO"; payload: { id: string; estado: EstadoOrden } }
  | { type: "ADD_REPUESTO"; payload: Repuesto }
  | { type: "UPDATE_REPUESTO"; payload: Repuesto }
  | { type: "DELETE_REPUESTO"; payload: string }
  | { type: "ADD_CITA"; payload: Cita }
  | { type: "UPDATE_CITA"; payload: Cita }
  | { type: "DELETE_CITA"; payload: string }

const initialState: AutoGestState = {
  clientes: mockClientes,
  vehiculos: mockVehiculos,
  ordenes: mockOrdenes,
  repuestos: mockRepuestos,
  citas: mockCitas,
}

function reducer(state: AutoGestState, action: AutoGestAction): AutoGestState {
  switch (action.type) {
    case "ADD_CLIENTE":
      return { ...state, clientes: [action.payload, ...state.clientes] }
    case "UPDATE_CLIENTE":
      return {
        ...state,
        clientes: state.clientes.map((cliente) =>
          cliente.id === action.payload.id ? action.payload : cliente,
        ),
      }
    case "DELETE_CLIENTE": {
      const vehiculosRelacionados = state.vehiculos
        .filter((vehiculo) => vehiculo.clienteId === action.payload)
        .map((vehiculo) => vehiculo.id)

      return {
        ...state,
        clientes: state.clientes.filter((cliente) => cliente.id !== action.payload),
        vehiculos: state.vehiculos.filter(
          (vehiculo) => vehiculo.clienteId !== action.payload,
        ),
        ordenes: state.ordenes.filter(
          (orden) =>
            orden.clienteId !== action.payload &&
            !vehiculosRelacionados.includes(orden.vehiculoId),
        ),
        citas: state.citas.filter(
          (cita) =>
            cita.clienteId !== action.payload &&
            !vehiculosRelacionados.includes(cita.vehiculoId),
        ),
      }
    }
    case "ADD_VEHICULO":
      return { ...state, vehiculos: [action.payload, ...state.vehiculos] }
    case "UPDATE_VEHICULO":
      return {
        ...state,
        vehiculos: state.vehiculos.map((vehiculo) =>
          vehiculo.id === action.payload.id ? action.payload : vehiculo,
        ),
      }
    case "DELETE_VEHICULO":
      return {
        ...state,
        vehiculos: state.vehiculos.filter((vehiculo) => vehiculo.id !== action.payload),
        ordenes: state.ordenes.filter((orden) => orden.vehiculoId !== action.payload),
        citas: state.citas.filter((cita) => cita.vehiculoId !== action.payload),
      }
    case "ADD_ORDEN":
      return { ...state, ordenes: [action.payload, ...state.ordenes] }
    case "UPDATE_ORDEN":
      return {
        ...state,
        ordenes: state.ordenes.map((orden) =>
          orden.id === action.payload.id ? action.payload : orden,
        ),
      }
    case "DELETE_ORDEN":
      return {
        ...state,
        ordenes: state.ordenes.filter((orden) => orden.id !== action.payload),
      }
    case "UPDATE_ORDEN_ESTADO":
      return {
        ...state,
        ordenes: state.ordenes.map((orden) =>
          orden.id === action.payload.id
            ? { ...orden, estado: action.payload.estado }
            : orden,
        ),
      }
    case "ADD_REPUESTO":
      return { ...state, repuestos: [action.payload, ...state.repuestos] }
    case "UPDATE_REPUESTO":
      return {
        ...state,
        repuestos: state.repuestos.map((repuesto) =>
          repuesto.id === action.payload.id ? action.payload : repuesto,
        ),
      }
    case "DELETE_REPUESTO":
      return {
        ...state,
        repuestos: state.repuestos.filter(
          (repuesto) => repuesto.id !== action.payload,
        ),
      }
    case "ADD_CITA":
      return { ...state, citas: [action.payload, ...state.citas] }
    case "UPDATE_CITA":
      return {
        ...state,
        citas: state.citas.map((cita) =>
          cita.id === action.payload.id ? action.payload : cita,
        ),
      }
    case "DELETE_CITA":
      return {
        ...state,
        citas: state.citas.filter((cita) => cita.id !== action.payload),
      }
    default:
      return state
  }
}

interface AutoGestContextValue extends AutoGestState {
  addCliente: (cliente: Cliente) => void
  updateCliente: (cliente: Cliente) => void
  deleteCliente: (clienteId: string) => void
  addVehiculo: (vehiculo: Vehiculo) => void
  updateVehiculo: (vehiculo: Vehiculo) => void
  deleteVehiculo: (vehiculoId: string) => void
  addOrden: (orden: OrdenServicio) => void
  updateOrden: (orden: OrdenServicio) => void
  deleteOrden: (ordenId: string) => void
  updateEstado: (ordenId: string, estado: EstadoOrden) => void
  addRepuesto: (repuesto: Repuesto) => void
  updateRepuesto: (repuesto: Repuesto) => void
  deleteRepuesto: (repuestoId: string) => void
  addCita: (cita: Cita) => void
  updateCita: (cita: Cita) => void
  deleteCita: (citaId: string) => void
}

const AutoGestContext = React.createContext<AutoGestContextValue | null>(null)

export function AutoGestProvider({ children }: React.PropsWithChildren) {
  const [state, dispatch] = React.useReducer(reducer, initialState)

  const value: AutoGestContextValue = {
    ...state,
    addCliente: (cliente) => dispatch({ type: "ADD_CLIENTE", payload: cliente }),
    updateCliente: (cliente) =>
      dispatch({ type: "UPDATE_CLIENTE", payload: cliente }),
    deleteCliente: (clienteId) =>
      dispatch({ type: "DELETE_CLIENTE", payload: clienteId }),
    addVehiculo: (vehiculo) =>
      dispatch({ type: "ADD_VEHICULO", payload: vehiculo }),
    updateVehiculo: (vehiculo) =>
      dispatch({ type: "UPDATE_VEHICULO", payload: vehiculo }),
    deleteVehiculo: (vehiculoId) =>
      dispatch({ type: "DELETE_VEHICULO", payload: vehiculoId }),
    addOrden: (orden) => dispatch({ type: "ADD_ORDEN", payload: orden }),
    updateOrden: (orden) => dispatch({ type: "UPDATE_ORDEN", payload: orden }),
    deleteOrden: (ordenId) =>
      dispatch({ type: "DELETE_ORDEN", payload: ordenId }),
    updateEstado: (ordenId, estado) =>
      dispatch({ type: "UPDATE_ORDEN_ESTADO", payload: { id: ordenId, estado } }),
    addRepuesto: (repuesto) =>
      dispatch({ type: "ADD_REPUESTO", payload: repuesto }),
    updateRepuesto: (repuesto) =>
      dispatch({ type: "UPDATE_REPUESTO", payload: repuesto }),
    deleteRepuesto: (repuestoId) =>
      dispatch({ type: "DELETE_REPUESTO", payload: repuestoId }),
    addCita: (cita) => dispatch({ type: "ADD_CITA", payload: cita }),
    updateCita: (cita) => dispatch({ type: "UPDATE_CITA", payload: cita }),
    deleteCita: (citaId) => dispatch({ type: "DELETE_CITA", payload: citaId }),
  }

  return (
    <AutoGestContext.Provider value={value}>{children}</AutoGestContext.Provider>
  )
}

export function useAutoGestContext() {
  const context = React.useContext(AutoGestContext)

  if (!context) {
    throw new Error("useAutoGestContext debe usarse dentro de AutoGestProvider")
  }

  return context
}
