import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

/**
 * Hook para manejar datos con Supabase
 * @param {string} table - Nombre de la tabla en Supabase
 * @param {Array} initialData - Datos iniciales si no hay en Supabase
 * @returns {[Array, Function]} - [data, setData]
 */
export function useSupabaseData(table, initialData = []) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  // Cargar datos iniciales
  useEffect(() => {
    loadData()
  }, [table])

  const loadData = async () => {
    try {
      const { data: supabaseData, error } = await supabase
        .from(table)
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Mapear los datos de Supabase al formato de la app
      const mappedData = mapSupabaseToApp(supabaseData, table)
      setData(mappedData)
      
      // NO cargar datos iniciales automáticamente
      // Si necesitas datos de ejemplo, agrégalos manualmente desde la app
    } catch (error) {
      console.error(`Error loading ${table}:`, error)
      // Si falla, usar datos del localStorage como fallback
      const localData = localStorage.getItem(`cocina_${table}`)
      if (localData) {
        setData(JSON.parse(localData))
      } else {
        setData(initialData)
      }
    } finally {
      setLoading(false)
    }
  }

  const seedInitialData = async () => {
    try {
      const dataToInsert = initialData.map(item => mapAppToSupabase(item, table))
      const { error } = await supabase.from(table).insert(dataToInsert)
      if (error) throw error
      await loadData()
    } catch (error) {
      console.error(`Error seeding ${table}:`, error)
      setData(initialData)
    }
  }

  // Función para actualizar datos
  const updateData = async (newDataFn) => {
    const currentData = [...data]
    const newData = typeof newDataFn === 'function' ? newDataFn(currentData) : newDataFn
    
    // Actualizar estado local inmediatamente para mejor UX
    setData(newData)

    try {
      // Detectar qué cambió (añadido, editado, eliminado)
      await syncToSupabase(currentData, newData, table)
      // Recargar datos desde Supabase después de sincronizar
      setTimeout(() => loadData(), 500)
    } catch (error) {
      console.error(`Error updating ${table}:`, error)
      alert(`Error al guardar: ${error.message || 'Error desconocido'}`)
      // Revertir si falla
      setData(currentData)
    }
  }

  return [data, updateData, loading]
}

// Mapear datos de Supabase al formato de la app
function mapSupabaseToApp(data, table) {
  if (table === 'platillos') {
    return data.map(item => ({
      id: item.id,
      nombre: item.nombre,
      precio: Number(item.precio),
      categoria: item.categoria,
      esPermanente: Boolean(item.es_permanente),
      cantidadDisponible: Number(item.cantidad_disponible || 0),
      disponibleHoy: Boolean(item.disponible_hoy)
    }))
  }
  
  if (table === 'inventario') {
    return data.map(item => ({
      id: item.id,
      nombre: item.nombre,
      categoria: item.categoria,
      cantidad: Number(item.cantidad),
      unidad: item.unidad,
      stockMinimo: Number(item.stock_minimo),
      precioUnitario: Number(item.precio_unitario)
    }))
  }

  if (table === 'movimientos') {
    return data.map(item => {
      // hora, descripcion, descuentos y tipoPago se guardan en notas con prefijo "__meta__:{...} | texto"
      let descuentos = []
      let hora = null
      let descripcion = item.descripcion || null
      let notas = item.notas || null
      let tipoPago = null
      if (notas && notas.startsWith('__meta__:')) {
        try {
          const sepIdx = notas.indexOf(' | ')
          const jsonPart = sepIdx !== -1
            ? notas.slice('__meta__:'.length, sepIdx)
            : notas.slice('__meta__:'.length)
          const meta = JSON.parse(jsonPart)
          descuentos  = meta.descuentos  || []
          hora        = meta.hora        || null
          tipoPago    = meta.tipoPago    || null
          if (meta.descripcion) descripcion = meta.descripcion
          notas       = sepIdx !== -1 ? notas.slice(sepIdx + 3) : null
        } catch (_) { /* ignorar si falla el parse */ }
      }
      return {
        id: item.id,
        tipo: item.tipo,
        concepto: item.concepto,
        categoria: item.categoria,
        fecha: item.fecha,
        monto: Number(item.monto),
        descripcion,
        notas,
        hora,
        descuentos,
        tipoPago,
      }
    })
  }

  // Para inversiones, el formato es casi igual
  return data.map(item => ({
    id: item.id,
    ...item,
    monto: Number(item.monto)
  }))
}

// Mapear datos de la app al formato de Supabase
function mapAppToSupabase(item, table) {
  if (table === 'platillos') {
    return {
      nombre: item.nombre,
      precio: Number(item.precio),
      categoria: item.categoria,
      es_permanente: Boolean(item.esPermanente),
      cantidad_disponible: Number(item.cantidadDisponible || 0),
      disponible_hoy: Boolean(item.disponibleHoy)
    }
  }
  
  if (table === 'inventario') {
    return {
      nombre: item.nombre,
      categoria: item.categoria,
      cantidad: item.cantidad,
      unidad: item.unidad,
      stock_minimo: item.stockMinimo,
      precio_unitario: item.precioUnitario
    }
  }

  // Para movimientos e inversiones
  if (table === 'movimientos') {
    // Embedir hora, descripcion, descuentos y tipoPago en notas
    const meta = {
      hora: item.hora || new Date().toLocaleTimeString('en-GB', {
        timeZone: 'America/Mexico_City',
        hour: '2-digit',
        minute: '2-digit',
      }),
      descripcion: item.descripcion || null,
      descuentos: item.descuentos && item.descuentos.length > 0 ? item.descuentos : [],
      tipoPago: item.tipoPago || null,
    }
    const metaStr = `__meta__:${JSON.stringify(meta)}`
    const notasFinal = item.notas ? `${metaStr} | ${item.notas}` : metaStr

    return {
      tipo: item.tipo,
      concepto: item.concepto,
      categoria: item.categoria,
      fecha: item.fecha,
      monto: Number(item.monto),
      notas: notasFinal,
    }
  }

  return {
    tipo: item.tipo,
    concepto: item.concepto,
    categoria: item.categoria,
    fecha: item.fecha,
    monto: item.monto,
    descripcion: item.descripcion || null,
    notas: item.notas || null,
    hora: item.hora || new Date().toLocaleTimeString('en-GB', {
      timeZone: 'America/Mexico_City',
      hour: '2-digit',
      minute: '2-digit',
    }),
  }
}

// Sincronizar cambios con Supabase
async function syncToSupabase(oldData, newData, table) {
  // Detectar nuevos elementos (IDs grandes tipo timestamp son nuevos)
  const added = newData.filter(item => {
    // Si el ID es muy grande (timestamp), es nuevo y no está en Supabase
    const isTemporaryId = item.id > 1000000000000
    const notInOld = !oldData.find(old => old.id === item.id)
    return isTemporaryId || notInOld
  })
  
  // Detectar elementos eliminados
  const removed = oldData.filter(item => !newData.find(newer => newer.id === item.id))
  
  // Detectar elementos modificados
  const modified = newData.filter(item => {
    const oldItem = oldData.find(old => old.id === item.id)
    if (!oldItem || item.id > 1000000000000) return false // Skip nuevos
    return JSON.stringify(oldItem) !== JSON.stringify(item)
  })

  // Insertar nuevos
  if (added.length > 0) {
    const toInsert = added.map(item => mapAppToSupabase(item, table))
    const { data: insertedData, error } = await supabase
      .from(table)
      .insert(toInsert)
      .select()
    
    if (error) {
      console.error('Error inserting:', error)
      throw error
    }
  }

  // Eliminar
  if (removed.length > 0) {
    const ids = removed.map(item => item.id).filter(id => id < 1000000000000) // Solo IDs reales
    if (ids.length > 0) {
      const { error } = await supabase.from(table).delete().in('id', ids)
      if (error) {
        console.error('Error deleting:', error)
        throw error
      }
    }
  }

  // Actualizar modificados
  for (const item of modified) {
    const toUpdate = mapAppToSupabase(item, table)
    toUpdate.updated_at = new Date().toISOString()
    
    const { error } = await supabase
      .from(table)
      .update(toUpdate)
      .eq('id', item.id)
    
    if (error) {
      console.error('Error updating:', error)
      throw error
    }
  }
}
