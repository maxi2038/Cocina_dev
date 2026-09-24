import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import { CATEGORIAS_INVENTARIO, UNIDADES_INVENTARIO, formatCurrency } from '../../data/mockData'
import './Inventario.css'

function Inventario({ inventario, setInventario }) {
  const [busqueda, setBusqueda] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [itemEnEdicion, setItemEnEdicion] = useState(null)

  // Form state
  const [form, setForm] = useState({
    nombre: '',
    categoria: CATEGORIAS_INVENTARIO[0],
    cantidad: '',
    unidad: UNIDADES_INVENTARIO[0],
    stockMinimo: '',
    precioUnitario: ''
  })
  const [errorForm, setErrorForm] = useState('')

  const abrirModal = (item = null) => {
    if (item) {
      setItemEnEdicion(item)
      setForm({
        nombre: item.nombre,
        categoria: item.categoria,
        cantidad: item.cantidad,
        unidad: item.unidad,
        stockMinimo: item.stockMinimo,
        precioUnitario: item.precioUnitario
      })
    } else {
      setItemEnEdicion(null)
      setForm({
        nombre: '',
        categoria: CATEGORIAS_INVENTARIO[0],
        cantidad: '',
        unidad: UNIDADES_INVENTARIO[0],
        stockMinimo: '',
        precioUnitario: ''
      })
    }
    setErrorForm('')
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setItemEnEdicion(null)
  }

  const handleGuardar = (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) {
      setErrorForm('El nombre es obligatorio')
      return
    }
    if (form.cantidad === '' || isNaN(form.cantidad) || Number(form.cantidad) < 0) {
      setErrorForm('Ingresa una cantidad válida (mayor o igual a 0)')
      return
    }
    if (form.stockMinimo === '' || isNaN(form.stockMinimo) || Number(form.stockMinimo) < 0) {
      setErrorForm('Ingresa un stock mínimo válido')
      return
    }
    if (form.precioUnitario === '' || isNaN(form.precioUnitario) || Number(form.precioUnitario) < 0) {
      setErrorForm('Ingresa un costo/precio unitario válido')
      return
    }

    if (itemEnEdicion) {
      setInventario(prev => prev.map(item => item.id === itemEnEdicion.id ? {
        ...item,
        nombre: form.nombre.trim(),
        categoria: form.categoria,
        cantidad: Number(form.cantidad),
        unidad: form.unidad,
        stockMinimo: Number(form.stockMinimo),
        precioUnitario: Number(form.precioUnitario)
      } : item))
    } else {
      const nuevoItem = {
        id: Date.now(),
        nombre: form.nombre.trim(),
        categoria: form.categoria,
        cantidad: Number(form.cantidad),
        unidad: form.unidad,
        stockMinimo: Number(form.stockMinimo),
        precioUnitario: Number(form.precioUnitario)
      }
      setInventario(prev => [nuevoItem, ...prev])
    }
    cerrarModal()
  }

  const handleAjustarStock = (id, delta) => {
    setInventario(prev => prev.map(item => {
      if (item.id === id) {
        const nuevaCant = Math.max(0, +(item.cantidad + delta).toFixed(2))
        return { ...item, cantidad: nuevaCant }
      }
      return item
    }))
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Deseas eliminar este insumo del inventario?')) {
      setInventario(prev => prev.filter(item => item.id !== id))
    }
  }

  // Filtrado
  const itemsFiltrados = inventario.filter(item => {
    const matchCat = categoriaFiltro === 'Todas' || item.categoria === categoriaFiltro
    const matchBusqueda = item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                          item.categoria.toLowerCase().includes(busqueda.toLowerCase())
    return matchCat && matchBusqueda
  })

  // Estadísticas
  const totalArticulos = inventario.length
  const articulosBajoStock = inventario.filter(i => i.cantidad <= i.stockMinimo)
  const valorInventario = inventario.reduce((acc, i) => acc + (i.cantidad * i.precioUnitario), 0)

  return (
    <div className="inventario-container page-enter">
      {/* Resumen Superior */}
      <div className="inv-stats-grid">
        <div className="stat-card">
          <div className="stat-icon-wrapper bg-blue-light">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </div>
          <div>
            <div className="stat-label">Total de Insumos</div>
            <div className="stat-val">{totalArticulos} <span className="stat-sub">artículos</span></div>
          </div>
        </div>

        <div className={`stat-card ${articulosBajoStock.length > 0 ? 'border-warning' : ''}`}>
          <div className="stat-icon-wrapper bg-amber-light">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <div>
            <div className="stat-label">Stock Bajo / Crítico</div>
            <div className="stat-val" style={{ color: articulosBajoStock.length > 0 ? '#D97706' : 'var(--text)' }}>
              {articulosBajoStock.length} <span className="stat-sub">por resurtir</span>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper bg-emerald-light">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
          </div>
          <div>
            <div className="stat-label">Valor Estimado</div>
            <div className="stat-val">{formatCurrency(valorInventario)}</div>
          </div>
        </div>
      </div>

      {/* Alerta de Stock Bajo si existen */}
      {articulosBajoStock.length > 0 && (
        <div className="inv-alert-banner">
          <div className="inv-alert-icon">⚠️</div>
          <div className="inv-alert-text">
            <strong>Atención requerida:</strong> Hay {articulosBajoStock.length} insumos con existencias por debajo del stock mínimo ({articulosBajoStock.map(i => i.nombre).join(', ')}).
          </div>
        </div>
      )}

      {/* Barra de Filtros y Acción */}
      <div className="inv-toolbar">
        <div className="inv-search-box">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Buscar insumo por nombre o categoría..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="search-input"
          />
          {busqueda && (
            <button className="clear-search-btn" onClick={() => setBusqueda('')}>×</button>
          )}
        </div>

        <div className="inv-actions">
          <select 
            value={categoriaFiltro} 
            onChange={(e) => setCategoriaFiltro(e.target.value)}
            className="inv-category-select"
          >
            <option value="Todas">Todas las categorías</option>
            {CATEGORIAS_INVENTARIO.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={() => abrirModal()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>Nuevo Insumo</span>
          </button>
        </div>
      </div>

      {/* Tabla de Inventario */}
      <div className="inv-table-card">
        <div className="table-responsive">
          <table className="inv-table">
            <thead>
              <tr>
                <th>Insumo</th>
                <th>Categoría</th>
                <th>Stock Actual</th>
                <th>Mínimo</th>
                <th>Costo Unit.</th>
                <th>Valor Total</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {itemsFiltrados.length === 0 ? (
                <tr>
                  <td colSpan="8" className="inv-empty-state">
                    No se encontraron insumos que coincidan con la búsqueda.
                  </td>
                </tr>
              ) : (
                itemsFiltrados.map((item) => {
                  const bajoStock = item.cantidad <= item.stockMinimo
                  const critico = item.cantidad === 0
                  return (
                    <tr key={item.id} className={bajoStock ? 'row-warning' : ''}>
                      <td>
                        <div className="inv-item-name">{item.nombre}</div>
                      </td>
                      <td>
                        <span className="inv-badge-cat">{item.categoria}</span>
                      </td>
                      <td>
                        <div className="inv-stock-control">
                          <button 
                            className="inv-btn-quick" 
                            title="Restar 1"
                            onClick={() => handleAjustarStock(item.id, -1)}
                          >
                            -
                          </button>
                          <span className="inv-stock-qty">
                            <strong>{item.cantidad}</strong> {item.unidad}
                          </span>
                          <button 
                            className="inv-btn-quick" 
                            title="Sumar 1"
                            onClick={() => handleAjustarStock(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>
                        <span className="inv-min-qty">{item.stockMinimo} {item.unidad}</span>
                      </td>
                      <td>{formatCurrency(item.precioUnitario)}</td>
                      <td>{formatCurrency(item.cantidad * item.precioUnitario)}</td>
                      <td>
                        {critico ? (
                          <span className="badge badge-danger">Agotado</span>
                        ) : bajoStock ? (
                          <span className="badge badge-warning">Resurtir</span>
                        ) : (
                          <span className="badge badge-success">Óptimo</span>
                        )}
                      </td>
                      <td>
                        <div className="inv-actions-cell">
                          <button 
                            className="inv-btn-icon" 
                            title="Editar" 
                            onClick={() => abrirModal(item)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                          </button>
                          <button 
                            className="inv-btn-icon btn-del" 
                            title="Eliminar" 
                            onClick={() => handleEliminar(item.id)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal para Crear / Editar Insumo */}
      {modalAbierto && (
        <Modal 
          isOpen={modalAbierto} 
          onClose={cerrarModal} 
          title={itemEnEdicion ? 'Editar Insumo de Inventario' : 'Registrar Nuevo Insumo'}
        >
          <form onSubmit={handleGuardar} className="inv-form">
            {errorForm && <div className="mov-error">{errorForm}</div>}

            <div className="form-group">
              <label className="form-label">Nombre del Insumo *</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Ej. Tomate saladet, Pechuga de pollo..."
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Categoría</label>
                <select 
                  className="form-control"
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                >
                  {CATEGORIAS_INVENTARIO.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Unidad de Medida</label>
                <select 
                  className="form-control"
                  value={form.unidad}
                  onChange={(e) => setForm({ ...form, unidad: e.target.value })}
                >
                  {UNIDADES_INVENTARIO.map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Cantidad Actual *</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="0"
                  className="form-control" 
                  placeholder="0"
                  value={form.cantidad}
                  onChange={(e) => setForm({ ...form, cantidad: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Stock Mínimo (Alerta) *</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="0"
                  className="form-control" 
                  placeholder="Ej. 2"
                  value={form.stockMinimo}
                  onChange={(e) => setForm({ ...form, stockMinimo: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Costo Estimado Unitario ($ MXN) *</label>
              <input 
                type="number" 
                step="0.5" 
                min="0"
                className="form-control" 
                placeholder="0.00"
                value={form.precioUnitario}
                onChange={(e) => setForm({ ...form, precioUnitario: e.target.value })}
                required
              />
            </div>

            <div className="modal-footer" style={{ padding: '16px 0 0 0', border: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={cerrarModal}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {itemEnEdicion ? 'Guardar Cambios' : 'Registrar Insumo'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

export default Inventario
