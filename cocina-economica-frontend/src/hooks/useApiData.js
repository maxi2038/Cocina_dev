import { useState, useEffect, useCallback, useRef } from 'react'
import { api } from '../lib/api'

/**
 * Hook para manejar datos contra el backend NestJS (/api/{resource})
 * Mantiene la misma interfaz [data, setData, loading] que useSupabaseData.
 *
 * @param {string} resource - 'movimientos' | 'platillos' | 'inventario' | 'inversiones'
 * @param {Array} initialData
 * @param {boolean} enabled - Si debe cargar (ej. cuando hay usuario autenticado)
 */
export function useApiData(resource, initialData = [], enabled = true) {
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(true)
  const dataRef = useRef(data)
  dataRef.current = data

  const loadData = useCallback(async () => {
    if (!enabled) {
      setLoading(false)
      return
    }
    try {
      const res = await api.get(`/${resource}`)
      const mapped = Array.isArray(res) ? res.map((item) => normalizeFromApi(item, resource)) : []
      setData(mapped)
    } catch (error) {
      console.error(`Error cargando ${resource} desde backend:`, error)
    } finally {
      setLoading(false)
    }
  }, [resource, enabled])

  useEffect(() => {
    loadData()
  }, [loadData])

  const updateData = useCallback(
    async (newDataFn) => {
      const currentData = [...dataRef.current]
      const newData = typeof newDataFn === 'function' ? newDataFn(currentData) : newDataFn

      // Actualización optimista en UI
      setData(newData)

      try {
        await syncWithBackend(currentData, newData, resource)
        // Recargar para tener IDs reales y valores formateados desde Postgres
        const refreshed = await api.get(`/${resource}`)
        if (Array.isArray(refreshed)) {
          setData(refreshed.map((item) => normalizeFromApi(item, resource)))
        }
      } catch (error) {
        console.error(`Error sincronizando ${resource} con backend:`, error)
        alert(`Error al guardar en el servidor: ${error.message || 'Error desconocido'}`)
        // Revertir si falla
        setData(currentData)
      }
    },
    [resource],
  )

  return [data, updateData, loading]
}

function normalizeFromApi(item, resource) {
  if (resource === 'platillos') {
    return {
      ...item,
      precio: Number(item.precio),
      cantidadDisponible: Number(item.cantidadDisponible || 0),
      disponibleHoy: Boolean(item.disponibleHoy),
      esPermanente: Boolean(item.esPermanente),
    }
  }
  if (resource === 'inventario') {
    return {
      ...item,
      cantidad: Number(item.cantidad),
      stockMinimo: Number(item.stockMinimo),
      precioUnitario: Number(item.precioUnitario),
    }
  }
  if (resource === 'movimientos' || resource === 'inversiones') {
    return {
      ...item,
      monto: Number(item.monto),
    }
  }
  return item
}

/**
 * Filtra solo los campos permitidos por los DTOs del backend
 * (el backend tiene ValidationPipe con forbidNonWhitelisted: true)
 */
function buildPayload(item, resource) {
  if (resource === 'movimientos') {
    const payload = {
      tipo: item.tipo,
      concepto: item.concepto,
      categoria: item.categoria,
      monto: Number(item.monto),
    }
    if (item.fecha) payload.fecha = item.fecha
    if (item.hora) payload.hora = item.hora
    if (item.descripcion !== undefined) payload.descripcion = item.descripcion || ''
    if (item.notas !== undefined && item.notas !== null) payload.notas = item.notas
    if (item.tipoPago !== undefined && item.tipoPago !== null) payload.tipoPago = item.tipoPago
    if (Array.isArray(item.descuentos)) payload.descuentos = item.descuentos
    return payload
  }

  if (resource === 'platillos') {
    const payload = {
      nombre: item.nombre,
      categoria: item.categoria,
      precio: Number(item.precio),
      cantidadDisponible: Number(item.cantidadDisponible || 0),
    }
    if (item.disponibleHoy !== undefined) payload.disponibleHoy = Boolean(item.disponibleHoy)
    if (item.esPermanente !== undefined) payload.esPermanente = Boolean(item.esPermanente)
    return payload
  }

  if (resource === 'inventario') {
    const payload = {
      nombre: item.nombre,
      categoria: item.categoria,
      cantidad: Number(item.cantidad),
      unidad: item.unidad,
      stockMinimo: Number(item.stockMinimo),
      precioUnitario: Number(item.precioUnitario),
    }
    if (item.proveedor) payload.proveedor = item.proveedor
    if (item.notas) payload.notas = item.notas
    return payload
  }

  if (resource === 'inversiones') {
    const payload = {
      concepto: item.concepto,
      categoria: item.categoria,
      monto: Number(item.monto),
    }
    if (item.fecha) payload.fecha = item.fecha
    if (item.proveedor) payload.proveedor = item.proveedor
    if (item.notas) payload.notas = item.notas
    return payload
  }

  return item
}

async function syncWithBackend(oldData, newData, resource) {
  const added = newData.filter((item) => {
    const isTemporaryId = item.id > 1000000000000
    const notInOld = !oldData.find((old) => old.id === item.id)
    return isTemporaryId || notInOld
  })

  const removed = oldData.filter((item) => !newData.find((newer) => newer.id === item.id))

  const modified = newData.filter((item) => {
    const oldItem = oldData.find((old) => old.id === item.id)
    if (!oldItem || item.id > 1000000000000) return false
    return JSON.stringify(oldItem) !== JSON.stringify(item)
  })

  for (const item of added) {
    await api.post(`/${resource}`, buildPayload(item, resource))
  }

  for (const item of removed) {
    if (item.id < 1000000000000) {
      await api.delete(`/${resource}/${item.id}`)
    }
  }

  for (const item of modified) {
    await api.put(`/${resource}/${item.id}`, buildPayload(item, resource))
  }
}
