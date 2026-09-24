import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import { CATEGORIAS_INVERSIONES, formatCurrency, formatDate, getTodayStr } from '../../data/mockData'
import './Inversion.css'

// Helper para convertir porcentaje a coordenadas en el círculo
function getCoordinates(percentage) {
  const angle = percentage * 2 * Math.PI - Math.PI / 2 // Empezar desde arriba
  const x = 100 + 80 * Math.cos(angle)
  const y = 100 + 80 * Math.sin(angle)
  return [x, y]
}

function Inversion({ inversiones, setInversiones, movimientos }) {
  const [modalAbierto, setModalAbierto] = useState(false)
  const [inversionEnEdicion, setInversionEnEdicion] = useState(null)

  const [form, setForm] = useState({
    concepto: '',
    categoria: CATEGORIAS_INVERSIONES[0],
    fecha: getTodayStr(),
    monto: ''
  })
  const [errorForm, setErrorForm] = useState('')

  // Cálculos financieros
  const totalInvertido = inversiones.reduce((acc, inv) => acc + inv.monto, 0)
  
  // Utilidad acumulada de movimientos para calcular retorno de inversión
  const totalEntradas = movimientos.filter(m => m.tipo === 'entrada').reduce((acc, m) => acc + m.monto, 0)
  const totalSalidas = movimientos.filter(m => m.tipo === 'salida').reduce((acc, m) => acc + m.monto, 0)
  const gananciaNeta = Math.max(0, totalEntradas - totalSalidas)
  const porcentajeRecuperado = totalInvertido > 0 ? Math.min(100, Math.round((gananciaNeta / totalInvertido) * 100)) : 0

  // Distribución por categorías
  const distribucionCategorias = CATEGORIAS_INVERSIONES.map(cat => {
    const totalCat = inversiones.filter(i => i.categoria === cat).reduce((acc, i) => acc + i.monto, 0)
    const porcentaje = totalInvertido > 0 ? Math.round((totalCat / totalInvertido) * 100) : 0
    return { categoria: cat, total: totalCat, porcentaje }
  }).filter(c => c.total > 0)

  const abrirModal = (inv = null) => {
    if (inv) {
      setInversionEnEdicion(inv)
      setForm({
        concepto: inv.concepto,
        categoria: inv.categoria,
        fecha: inv.fecha,
        monto: inv.monto
      })
    } else {
      setInversionEnEdicion(null)
      setForm({
        concepto: '',
        categoria: CATEGORIAS_INVERSIONES[0],
        fecha: getTodayStr(),
        monto: ''
      })
    }
    setErrorForm('')
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setInversionEnEdicion(null)
  }

  const handleGuardar = (e) => {
    e.preventDefault()
    if (!form.concepto.trim()) {
      setErrorForm('El concepto de la inversión es obligatorio')
      return
    }
    if (form.monto === '' || isNaN(form.monto) || Number(form.monto) <= 0) {
      setErrorForm('Ingresa un monto válido mayor a 0')
      return
    }

    if (inversionEnEdicion) {
      setInversiones(prev => prev.map(item => item.id === inversionEnEdicion.id ? {
        ...item,
        concepto: form.concepto.trim(),
        categoria: form.categoria,
        fecha: form.fecha,
        monto: Number(form.monto)
      } : item))
    } else {
      const nuevaInv = {
        id: Date.now(),
        concepto: form.concepto.trim(),
        categoria: form.categoria,
        fecha: form.fecha,
        monto: Number(form.monto)
      }
      setInversiones(prev => [nuevaInv, ...prev])
    }
    cerrarModal()
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Deseas eliminar este registro de inversión?')) {
      setInversiones(prev => prev.filter(item => item.id !== id))
    }
  }

  return (
    <div className="inversion-container page-enter">
      {/* Resumen Superior */}
      <div className="inv-metrics-grid">
        <div className="metric-card">
          <div className="metric-icon-box bg-purple-light">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8B5CF6" strokeWidth="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </div>
          <div>
            <div className="metric-subtitle">Total Invertido en Negocio</div>
            <div className="metric-value">{formatCurrency(totalInvertido)}</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-emerald-light">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--emerald)" strokeWidth="2">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
          </div>
          <div>
            <div className="metric-subtitle">Ganancia Neta Actual</div>
            <div className="metric-value">{formatCurrency(gananciaNeta)}</div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon-box bg-blue-light">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M16 12l-4-4-4 4M12 16V9"></path>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div className="metric-subtitle">Recuperación de Inversión (ROI)</div>
            <div className="roi-bar-container">
              <div className="roi-bar">
                <div className="roi-progress" style={{ width: `${porcentajeRecuperado}%` }}></div>
              </div>
              <span className="roi-percent">{porcentajeRecuperado}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Distribución por Categoría */}
      <div className="inv-distribution-card">
        <h3 className="section-title">Distribución del Capital</h3>
        <div className="distribution-chart-container">
          <div className="pie-chart-wrapper">
            <svg viewBox="0 0 200 200" className="pie-chart">
              {distribucionCategorias.length > 0 ? (
                (() => {
                  let acumulado = 0
                  const colores = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']
                  return distribucionCategorias.map((item, index) => {
                    const porcentaje = item.porcentaje / 100
                    const inicio = acumulado
                    acumulado += porcentaje
                    const [startX, startY] = getCoordinates(inicio)
                    const [endX, endY] = getCoordinates(acumulado)
                    const largeArc = porcentaje > 0.5 ? 1 : 0
                    const path = `M 100 100 L ${startX} ${startY} A 80 80 0 ${largeArc} 1 ${endX} ${endY} Z`
                    return (
                      <path
                        key={item.categoria}
                        d={path}
                        fill={colores[index % colores.length]}
                        opacity="0.9"
                      />
                    )
                  })
                })()
              ) : (
                <circle cx="100" cy="100" r="80" fill="#E5E7EB" />
              )}
              <circle cx="100" cy="100" r="50" fill="var(--surface)" />
            </svg>
            {totalInvertido > 0 && (
              <div className="pie-chart-center">
                <div className="pie-chart-total">{formatCurrency(totalInvertido)}</div>
                <div className="pie-chart-label">Total Invertido</div>
              </div>
            )}
          </div>
          <div className="pie-legend">
            {distribucionCategorias.map((item, index) => {
              const colores = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']
              return (
                <div key={item.categoria} className="legend-item">
                  <div className="legend-color" style={{ background: colores[index % colores.length] }}></div>
                  <div className="legend-info">
                    <div className="legend-name">{item.categoria}</div>
                    <div className="legend-value">{formatCurrency(item.total)} ({item.porcentaje}%)</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Lista de Inversiones */}
      <div className="inversion-table-section">
        <div className="inv-section-header">
          <div>
            <h3 className="section-title">Historial de Inversiones y Activos</h3>
            <p className="section-desc">Maquinaria, equipamiento, mobiliario y gastos iniciales</p>
          </div>
          <button className="btn btn-primary" onClick={() => abrirModal()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span>Registrar Inversión</span>
          </button>
        </div>

        <div className="table-responsive">
          <table className="inversion-table">
            <thead>
              <tr>
                <th>Concepto / Activo</th>
                <th>Categoría</th>
                <th>Fecha</th>
                <th>Monto Invertido</th>
                <th style={{ textAlign: 'right' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {inversiones.map((inv) => (
                <tr key={inv.id}>
                  <td>
                    <div className="inv-concepto">{inv.concepto}</div>
                  </td>
                  <td>
                    <span className="inv-badge">{inv.categoria}</span>
                  </td>
                  <td>{formatDate(inv.fecha)}</td>
                  <td>
                    <strong className="inv-monto">{formatCurrency(inv.monto)}</strong>
                  </td>
                  <td>
                    <div className="inv-row-actions">
                      <button 
                        className="inv-btn-icon" 
                        title="Editar" 
                        onClick={() => abrirModal(inv)}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                      </button>
                      <button 
                        className="inv-btn-icon btn-del" 
                        title="Eliminar" 
                        onClick={() => handleEliminar(inv.id)}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Registrar / Editar Inversión */}
      {modalAbierto && (
        <Modal
          isOpen={modalAbierto}
          onClose={cerrarModal}
          title={inversionEnEdicion ? 'Editar Registro de Inversión' : 'Registrar Nueva Inversión'}
        >
          <form onSubmit={handleGuardar} className="inversion-form">
            {errorForm && <div className="mov-error">{errorForm}</div>}

            <div className="form-group">
              <label className="form-label">Concepto del Activo o Gasto de Capital *</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Ej. Campana extractora, Vajilla y cubiertos..."
                value={form.concepto}
                onChange={(e) => setForm({ ...form, concepto: e.target.value })}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Categoría *</label>
                <select 
                  className="form-control"
                  value={form.categoria}
                  onChange={(e) => setForm({ ...form, categoria: e.target.value })}
                >
                  {CATEGORIAS_INVERSIONES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Fecha de Compra *</label>
                <input 
                  type="date" 
                  className="form-control" 
                  value={form.fecha}
                  onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Monto Invertido ($ MXN) *</label>
              <input 
                type="number" 
                step="1" 
                min="1"
                className="form-control" 
                placeholder="0.00"
                value={form.monto}
                onChange={(e) => setForm({ ...form, monto: e.target.value })}
                required
              />
            </div>

            <div className="modal-footer" style={{ padding: '16px 0 0 0', border: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={cerrarModal}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {inversionEnEdicion ? 'Guardar Cambios' : 'Registrar Inversión'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

export default Inversion
