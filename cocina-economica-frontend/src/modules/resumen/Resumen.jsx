import { formatCurrency, formatDate, getTodayStr } from '../../data/mockData'
import './Resumen.css'

function Resumen({ movimientos, platillos }) {
  const hoy = getTodayStr()

  const movHoy        = movimientos.filter(m => m.fecha === hoy)
  const entradasHoy   = movHoy.filter(m => m.tipo === 'entrada').reduce((s, m) => s + m.monto, 0)
  const salidasHoy    = movHoy.filter(m => m.tipo === 'salida').reduce((s, m) => s + m.monto, 0)
  const balanceHoy    = entradasHoy - salidasHoy

  const totalEntradas = movimientos.filter(m => m.tipo === 'entrada').reduce((s, m) => s + m.monto, 0)
  const totalSalidas  = movimientos.filter(m => m.tipo === 'salida').reduce((s, m) => s + m.monto, 0)
  const balanceTotal  = totalEntradas - totalSalidas

  const platillosHoy  = platillos.filter(p => p.disponibleHoy)

  const fechaTexto = new Date().toLocaleDateString('es-MX', {
    timeZone: 'America/Mexico_City',
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  // Agrupar platillos por categoría
  const categorias = [...new Set(platillosHoy.map(p => p.categoria))]

  return (
    <div className="resumen">
      <div className="module-header">
        <div>
          <h1 className="module-title">Resumen</h1>
          <p className="module-subtitle">
            {fechaTexto.charAt(0).toUpperCase() + fechaTexto.slice(1)}
          </p>
        </div>
      </div>

      {/* ─── HOY ─── */}
      <div className="section-label">Hoy</div>
      <div className="resumen-stats-grid">
        <div className="resumen-stat resumen-stat--entrada">
          <div className="resumen-stat__label">Entradas del día</div>
          <div className="resumen-stat__value text-success">{formatCurrency(entradasHoy)}</div>
          <div className="resumen-stat__sub">{movHoy.filter(m=>m.tipo==='entrada').length} movimiento(s)</div>
        </div>
        <div className="resumen-stat resumen-stat--salida">
          <div className="resumen-stat__label">Salidas del día</div>
          <div className="resumen-stat__value text-danger">{formatCurrency(salidasHoy)}</div>
          <div className="resumen-stat__sub">{movHoy.filter(m=>m.tipo==='salida').length} movimiento(s)</div>
        </div>
        <div className={`resumen-stat resumen-stat--balance ${balanceHoy >= 0 ? 'resumen-stat--pos' : 'resumen-stat--neg'}`}>
          <div className="resumen-stat__label">Balance del día</div>
          <div className={`resumen-stat__value ${balanceHoy >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatCurrency(balanceHoy)}
          </div>
          <div className="resumen-stat__sub">{balanceHoy >= 0 ? '✓ Ganancia' : '↓ Pérdida'}</div>
        </div>
      </div>

      {/* ─── ACUMULADO ─── */}
      <div className="section-label" style={{marginTop: 32}}>Total acumulado</div>
      <div className="resumen-stats-grid resumen-stats-grid--2">
        <div className="resumen-stat">
          <div className="resumen-stat__label">Total entradas</div>
          <div className="resumen-stat__value text-success">{formatCurrency(totalEntradas)}</div>
          <div className="resumen-stat__sub">{movimientos.filter(m=>m.tipo==='entrada').length} registros</div>
        </div>
        <div className="resumen-stat">
          <div className="resumen-stat__label">Total salidas</div>
          <div className="resumen-stat__value text-danger">{formatCurrency(totalSalidas)}</div>
          <div className="resumen-stat__sub">{movimientos.filter(m=>m.tipo==='salida').length} registros</div>
        </div>
      </div>

      {/* ─── ÚLTIMOS MOVIMIENTOS ─── */}
      <div className="section-label" style={{marginTop: 32}}>Últimos movimientos</div>
      <div className="card resumen-mov-list">
        {movimientos.slice(0, 5).map(m => (
          <div key={m.id} className="resumen-mov-item">
            <span className={`badge badge--${m.tipo}`}>
              {m.tipo === 'entrada' ? 'Entrada' : 'Salida'}
            </span>
            <span className="resumen-mov-concepto">{m.concepto}</span>
            <span className="resumen-mov-cat text-muted">{m.categoria}</span>
            <span className="resumen-mov-fecha text-muted">{formatDate(m.fecha)}</span>
            <span className={`resumen-mov-monto font-medium ${m.tipo==='entrada'?'text-success':'text-danger'}`}>
              {m.tipo==='entrada' ? '+' : '-'}{formatCurrency(m.monto)}
            </span>
          </div>
        ))}
      </div>

      {/* ─── MENÚ DEL DÍA ─── */}
      <div className="section-label" style={{marginTop: 32}}>Menú del día</div>
      {platillosHoy.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state__icon">🍽️</div>
          <div className="empty-state__text">Sin platillos registrados para hoy</div>
        </div>
      ) : (
        <div className="resumen-menu">
          {categorias.map(cat => (
            <div key={cat} className="resumen-menu-group">
              <div className="resumen-menu-group__title">{cat}</div>
              {platillosHoy.filter(p => p.categoria === cat).map(p => (
                <div key={p.id} className="resumen-menu-item">
                  <span className="resumen-menu-item__nombre">{p.nombre}</span>
                  <span className="resumen-menu-item__qty">{p.cantidadDisponible} porciones</span>
                  <span className="resumen-menu-item__precio font-medium">{formatCurrency(p.precio)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Resumen
