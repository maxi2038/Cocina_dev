import { useState } from 'react'
import { formatCurrency, CATEGORIAS_PLATILLOS } from '../../data/mockData'
import PlatilloModal from './PlatilloModal'
import VentaModal from './VentaModal'
import './ComidasDelDia.css'

const CATEGORIA_COLORES = {
  Sopa:       '#3B82F6',
  Guisado:    '#EF4444',
  Guarnición: '#10B981',
  Bebida:     '#8B5CF6',
  Antojito:   '#EC4899',
}

function ComidasDelDia({ platillos, setPlatillos, onVenta }) {
  const [modalOpen, setModalOpen]       = useState(false)
  const [ventaModalOpen, setVentaModalOpen] = useState(false)
  const [editando, setEditando]         = useState(null)
  const [filtroHoy, setFiltroHoy]       = useState(false)
  const [mensajeExito, setMensajeExito] = useState('')
  const [busqueda, setBusqueda]         = useState('')

  const fecha = new Date().toLocaleDateString('es-MX', {
    timeZone: 'America/Mexico_City',
    weekday: 'long', day: 'numeric', month: 'long',
  })

  const categorias = CATEGORIAS_PLATILLOS.filter(cat =>
    platillos.some(p => p.categoria === cat)
  )

  let platillosFiltrados = filtroHoy
    ? platillos.filter(p => p.disponibleHoy)
    : platillos

  // Aplicar búsqueda
  if (busqueda.trim()) {
    const termino = busqueda.toLowerCase().trim()
    platillosFiltrados = platillosFiltrados.filter(p =>
      p.nombre.toLowerCase().includes(termino) ||
      p.categoria.toLowerCase().includes(termino)
    )
  }

  const toggleDisponible = (id) => {
    setPlatillos(prev =>
      prev.map(p => p.id === id ? { ...p, disponibleHoy: !p.disponibleHoy } : p)
    )
  }

  const handleGuardar = (datos) => {
    if (editando) {
      setPlatillos(prev => prev.map(p => p.id === editando.id ? { ...p, ...datos } : p))
    } else {
      setPlatillos(prev => [...prev, { ...datos, id: Date.now(), disponibleHoy: true }])
    }
    setModalOpen(false)
    setEditando(null)
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este platillo de la lista?')) {
      setPlatillos(prev => prev.filter(p => p.id !== id))
    }
  }

  const handleEditar = (platillo) => {
    setEditando(platillo)
    setModalOpen(true)
  }

  // Descontar porciones y registrar movimiento financiero
  const handleVentaExitosa = ({ descuentos, movimiento }) => {
    // 1. Descontar las porciones
    setPlatillos(prev => prev.map(p => {
      const desc = descuentos.find(d => 
        (d.id && Number(d.id) === Number(p.id)) ||
        (d.nombre && p.nombre && d.nombre.toLowerCase().trim() === p.nombre.toLowerCase().trim())
      )
      if (desc) {
        const cantActual = Number(p.cantidadDisponible || 0)
        const nuevaCant = Math.max(0, cantActual - Number(desc.cantidad || 0))
        return { ...p, cantidadDisponible: nuevaCant }
      }
      return p
    }))

    // 2. Registrar movimiento en Entradas
    if (onVenta) {
      onVenta(movimiento)
    }

    // 3. Notificación de éxito
    setMensajeExito(`✓ ¡${movimiento.concepto} registrada! (${formatCurrency(movimiento.monto)} sumados a Entradas)`)
    setTimeout(() => setMensajeExito(''), 5000)
  }

  const totalDisponibles = platillos.filter(p => p.disponibleHoy).length

  return (
    <div className="comidas page-enter">
      {/* Header */}
      <div className="module-header">
        <div>
          <h1 className="module-title">Comidas del día</h1>
          <p className="module-subtitle">
            {fecha.charAt(0).toUpperCase() + fecha.slice(1)} — {totalDisponibles} platillo{totalDisponibles !== 1 ? 's' : ''} disponible{totalDisponibles !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="comidas-header-actions">
          <button
            id="registrar-venta-btn"
            className="btn btn--primary btn-pos-action"
            onClick={() => setVentaModalOpen(true)}
          >
            <span style={{ fontSize: '16px' }}>⚡</span>
            <span>Registrar Venta</span>
          </button>

          <button
            id="agregar-platillo-btn"
            className="btn btn--outline"
            onClick={() => { setEditando(null); setModalOpen(true) }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Agregar platillo
          </button>
        </div>
      </div>

      {/* Banner de venta exitosa */}
      {mensajeExito && (
        <div className="comidas-success-banner">
          <span className="success-icon">🎉</span>
          <span className="success-text">{mensajeExito}</span>
          <button className="success-close" onClick={() => setMensajeExito('')}>×</button>
        </div>
      )}

      {/* Buscador y Filtros */}
      <div className="comidas-controls">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Buscar platillos..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          {busqueda && (
            <button
              className="search-clear"
              onClick={() => setBusqueda('')}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </div>
        <button
          id="filtro-hoy-btn"
          className={`btn ${filtroHoy ? 'btn--primary' : 'btn--outline'} btn--sm`}
          onClick={() => setFiltroHoy(v => !v)}
        >
          {filtroHoy ? '✓ Solo disponibles hoy' : 'Solo disponibles hoy'}
        </button>
        <span className="text-muted" style={{fontSize: 13}}>
          {platillosFiltrados.length} platillo{platillosFiltrados.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid por categorías */}
      {platillosFiltrados.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state__icon">🍽️</div>
          <div className="empty-state__text">
            {filtroHoy ? 'Ningún platillo disponible hoy' : 'Agrega el primer platillo del día'}
          </div>
        </div>
      ) : (
        categorias.map(cat => {
          const items = platillosFiltrados.filter(p => p.categoria === cat)
          if (items.length === 0) return null
          return (
            <div key={cat} className="comidas-categoria">
              <div className="comidas-categoria__header">
                <span
                  className="comidas-categoria__dot"
                  style={{ background: CATEGORIA_COLORES[cat] || '#78716C' }}
                />
                <span className="comidas-categoria__nombre">{cat}</span>
                <span className="comidas-categoria__count">{items.length}</span>
              </div>
              <div className="comidas-grid">
                {items.map(p => (
                  <PlatilloCard
                    key={p.id}
                    platillo={p}
                    color={CATEGORIA_COLORES[cat]}
                    onToggle={toggleDisponible}
                    onEditar={handleEditar}
                    onEliminar={handleEliminar}
                  />
                ))}
              </div>
            </div>
          )
        })
      )}

      {/* Modal Agregar / Editar Platillo */}
      {modalOpen && (
        <PlatilloModal
          platillo={editando}
          onClose={() => { setModalOpen(false); setEditando(null) }}
          onGuardar={handleGuardar}
        />
      )}

      {/* Modal Registrar Venta POS */}
      {ventaModalOpen && (
        <VentaModal
          isOpen={ventaModalOpen}
          onClose={() => setVentaModalOpen(false)}
          platillos={platillos}
          onVentaExitosa={handleVentaExitosa}
        />
      )}
    </div>
  )
}

/* ─── Tarjeta de platillo ─── */
function PlatilloCard({ platillo, color, onToggle, onEditar, onEliminar }) {
  const { id, nombre, precio, cantidadDisponible, disponibleHoy, esPermanente } = platillo

  return (
    <div className={`platillo-card ${!disponibleHoy ? 'platillo-card--off' : ''}`}>
      <div className="platillo-card__top">
        <div className="platillo-card__info">
          <div className="platillo-card__nombre">{nombre}</div>
          {esPermanente && (
            <span className="badge badge--primary platillo-badge-perm">Permanente</span>
          )}
        </div>
        <div className="platillo-card__actions">
          <button
            className="btn btn--icon btn--ghost"
            onClick={() => onEditar(platillo)}
            title="Editar"
            aria-label={`Editar ${nombre}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button
            className="btn btn--icon btn--ghost"
            onClick={() => onEliminar(id)}
            title="Eliminar"
            aria-label={`Eliminar ${nombre}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="platillo-card__meta">
        <span className="platillo-card__precio" style={{ color }}>
          {formatCurrency(precio)}
        </span>
        <span className="platillo-card__qty text-muted">
          <strong>{cantidadDisponible}</strong> porciones
        </span>
      </div>

      {/* Toggle disponible */}
      <button
        id={`toggle-disponible-${id}`}
        className={`platillo-toggle ${disponibleHoy ? 'platillo-toggle--on' : 'platillo-toggle--off'}`}
        onClick={() => onToggle(id)}
      >
        <span className="platillo-toggle__thumb" />
        <span className="platillo-toggle__label">
          {disponibleHoy ? 'Disponible hoy' : 'No disponible'}
        </span>
      </button>
    </div>
  )
}

export default ComidasDelDia
