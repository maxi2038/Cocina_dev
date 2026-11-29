import { useState } from 'react'
import { formatCurrency, formatDateTime, getTodayStr } from '../../data/mockData'
import MovimientoModal from './MovimientoModal'
import EditarMovimientoModal from './EditarMovimientoModal'
import './EntradasSalidas.css'

const FILTROS = [
  { id: 'todos',   label: 'Todos' },
  { id: 'entrada', label: 'Entradas' },
  { id: 'salida',  label: 'Salidas' },
]

function EntradasSalidas({ movimientos, setMovimientos, platillos, setPlatillos }) {
  const [filtro, setFiltro]           = useState('todos')
  const [modalOpen, setModalOpen]     = useState(false)
  const [busqueda, setBusqueda]       = useState('')
  const [editando, setEditando]       = useState(null)   // movimiento que se está editando

  const totalEntradas = movimientos.filter(m => m.tipo === 'entrada').reduce((s, m) => s + m.monto, 0)
  const totalSalidas  = movimientos.filter(m => m.tipo === 'salida').reduce((s, m) => s + m.monto, 0)

  const movimientosFiltrados = movimientos.filter(m => {
    const pasaFiltro = filtro === 'todos' || m.tipo === filtro
    const pasaBusqueda = !busqueda ||
      m.concepto.toLowerCase().includes(busqueda.toLowerCase()) ||
      m.categoria.toLowerCase().includes(busqueda.toLowerCase()) ||
      (m.descripcion && m.descripcion.toLowerCase().includes(busqueda.toLowerCase()))
    return pasaFiltro && pasaBusqueda
  })

  const handleAgregar = (datos) => {
    // Capturar hora de México al momento de guardar
    const horaMX = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'America/Mexico_City',
      hour: '2-digit',
      minute: '2-digit',
    })
    setMovimientos(prev => [{
      ...datos,
      id: Date.now(),
      monto: parseFloat(datos.monto),
      hora: horaMX,
    }, ...prev])
    setModalOpen(false)
  }

  const handleEliminar = (id) => {
    const mov = movimientos.find(m => m.id === id)
    if (mov && setPlatillos) {
      let descuentos = Array.isArray(mov.descuentos) ? [...mov.descuentos] : []

      // Fallback: Si no trae el array descuentos estructurado (ej. ventas registradas previamente),
      // inferir los platillos involucrados buscando sus nombres en el concepto / descripción
      if (descuentos.length === 0 && (mov.tipo === 'entrada' || mov.categoria === 'Ventas' || mov.categoria === 'Pedidos')) {
        const texto = `${mov.concepto || ''} ${mov.descripcion || ''} ${mov.notas || ''}`.toLowerCase()
        if (platillos && platillos.length > 0) {
          platillos.forEach(p => {
            if (p.nombre && p.nombre.trim().length >= 3) {
              const nomLower = p.nombre.toLowerCase().trim()
              if (texto.includes(nomLower)) {
                // Buscar si viene una cantidad ej. "2x Pollo" o "2 Pollo", si no, 1
                const regex = new RegExp(`(\\d+)\\s*x?\\s*${nomLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)
                const match = texto.match(regex)
                const cant = match ? parseInt(match[1], 10) : 1
                descuentos.push({ id: p.id, nombre: p.nombre, cantidad: cant })
              }
            }
          })
        }
      }

      // Devolver las porciones a los platillos
      if (descuentos.length > 0) {
        setPlatillos(prev => prev.map(p => {
          const desc = descuentos.find(d => 
            (d.id && Number(d.id) === Number(p.id)) ||
            (d.nombre && p.nombre && d.nombre.toLowerCase().trim() === p.nombre.toLowerCase().trim())
          )
          if (desc) {
            const cantActual = Number(p.cantidadDisponible || 0)
            const cantADevolver = Number(desc.cantidad || 0)
            return { ...p, cantidadDisponible: cantActual + cantADevolver }
          }
          return p
        }))
      }
    }
    setMovimientos(prev => prev.filter(m => m.id !== id))
  }

  const handleEditar = (movimiento) => {
    setEditando(movimiento)
  }

  const handleGuardarEdicion = (movimientoActualizado) => {
    setMovimientos(prev =>
      prev.map(m => m.id === movimientoActualizado.id ? movimientoActualizado : m)
    )
    setEditando(null)
  }

  return (
    <div className="es">
      {/* Header */}
      <div className="module-header">
        <div>
          <h1 className="module-title">Entradas y salidas</h1>
          <p className="module-subtitle">Registra y consulta todos los movimientos de dinero.</p>
        </div>
        <button
          id="registrar-movimiento-btn"
          className="btn btn--primary"
          onClick={() => setModalOpen(true)}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Registrar movimiento
        </button>
      </div>

      {/* Totales */}
      <div className="es-totals">
        <div className="es-total-card es-total-card--entrada">
          <div className="es-total-card__label">Total entradas</div>
          <div className="es-total-card__value text-success">{formatCurrency(totalEntradas)}</div>
        </div>
        <div className="es-total-card es-total-card--salida">
          <div className="es-total-card__label">Total salidas</div>
          <div className="es-total-card__value text-danger">{formatCurrency(totalSalidas)}</div>
        </div>
        <div className="es-total-card es-total-card--balance">
          <div className="es-total-card__label">Balance neto</div>
          <div className={`es-total-card__value ${(totalEntradas - totalSalidas) >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatCurrency(totalEntradas - totalSalidas)}
          </div>
        </div>
      </div>

      {/* Filtros y búsqueda */}
      <div className="es-controls">
        <div className="es-tabs" role="tablist" aria-label="Filtrar movimientos">
          {FILTROS.map(f => (
            <button
              key={f.id}
              id={`filtro-${f.id}`}
              role="tab"
              className={`es-tab ${filtro === f.id ? 'es-tab--active' : ''}`}
              onClick={() => setFiltro(f.id)}
              aria-selected={filtro === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="es-search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="es-search__icon">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            id="busqueda-movimientos"
            className="es-search__input"
            type="search"
            placeholder="Buscar concepto o categoría…"
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {/* Tabla */}
      <div className="es-table-wrap card">
        {movimientosFiltrados.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📋</div>
            <div className="empty-state__text">No hay movimientos que coincidan</div>
          </div>
        ) : (
          <table className="es-table" role="grid">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Categoría</th>
                <th>Pago</th>
                <th>Fecha y hora</th>
                <th className="text-right">Monto</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {movimientosFiltrados.map(m => (
                <tr key={m.id} className="es-row">
                  <td>
                    <div className="es-concepto">
                      <span className={`badge badge--${m.tipo}`}>
                        {m.tipo === 'entrada' ? 'Entrada' : 'Salida'}
                      </span>
                      <div className="es-concepto-text">
                        <span className="font-medium">{m.concepto}</span>
                        {m.descripcion && (
                          <span className="es-descripcion">{m.descripcion}</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="text-muted es-cell-sm">{m.categoria}</td>
                  <td className="es-cell-sm es-cell-pago">
                    {m.tipoPago === 'transferencia'
                      ? <span className="es-pago-badge es-pago-badge--transf">📲 Transferencia</span>
                      : m.tipoPago === 'efectivo'
                        ? <span className="es-pago-badge es-pago-badge--efect">💵 Efectivo</span>
                        : <span className="text-muted">—</span>
                    }
                  </td>
                  <td className="text-muted es-cell-sm">{formatDateTime(m.fecha, m.hora)}</td>
                  <td className={`text-right font-medium ${m.tipo === 'entrada' ? 'text-success' : 'text-danger'}`}>
                    {m.tipo === 'entrada' ? '+' : '-'}{formatCurrency(m.monto)}
                  </td>
                  <td className="es-cell-action">
                    <div className="es-actions">
                      <button
                        className="es-edit-btn"
                        onClick={() => handleEditar(m)}
                        title="Editar movimiento"
                        aria-label={`Editar ${m.concepto}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                      </button>
                      <button
                        className="es-delete-btn"
                        onClick={() => handleEliminar(m.id)}
                        title="Eliminar movimiento"
                        aria-label={`Eliminar ${m.concepto}`}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"/>
                          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                          <path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="es-count text-muted">
        {movimientosFiltrados.length} movimiento{movimientosFiltrados.length !== 1 ? 's' : ''}
      </div>

      {modalOpen && (
        <MovimientoModal
          onClose={() => setModalOpen(false)}
          onGuardar={handleAgregar}
        />
      )}

      {editando && (
        <EditarMovimientoModal
          movimiento={editando}
          onClose={() => setEditando(null)}
          onGuardar={handleGuardarEdicion}
        />
      )}
    </div>
  )
}

export default EntradasSalidas
