import { useState, useMemo } from 'react'
import {
  formatCurrency,
  formatDate,
  formatDateTime,
  getTodayStr,
  getMondayOfWeek,
  getSundayOfWeek,
  getWeekDays,
  formatWeekLabel,
} from '../../data/mockData'
import './Estadisticas.css'

function Estadisticas({ movimientos = [] }) {
  const hoyStr = getTodayStr()
  const lunesActual = useMemo(() => getMondayOfWeek(hoyStr), [hoyStr])

  // Obtener todos los lunes únicos de los movimientos registrados + semana actual
  const semanasDisponibles = useMemo(() => {
    const setLunes = new Set()
    setLunes.add(lunesActual)

    movimientos.forEach(m => {
      if (m.fecha) {
        setLunes.add(getMondayOfWeek(m.fecha))
      }
    })

    // Ordenar descendente (semanas más recientes primero)
    return Array.from(setLunes).sort((a, b) => b.localeCompare(a))
  }, [movimientos, lunesActual])

  // Semana seleccionada (por defecto la actual)
  const [semanaSeleccionada, setSemanaSeleccionada] = useState(lunesActual)
  const [diaExpandido, setDiaExpandido] = useState(null)
  const [vistaGrafica, setVistaGrafica] = useState('comparativo') // 'comparativo' (Entradas vs Salidas) o 'balance' (Balance neto)

  const domingoSeleccionado = useMemo(
    () => getSundayOfWeek(semanaSeleccionada),
    [semanaSeleccionada]
  )

  // Días de la semana seleccionada (Lunes a Domingo)
  const diasSemana = useMemo(() => {
    const dias = getWeekDays(semanaSeleccionada)
    return dias.map(d => {
      const movsDelDia = movimientos.filter(m => m.fecha === d.dateStr)
      const entradas = movsDelDia
        .filter(m => m.tipo === 'entrada')
        .reduce((sum, m) => sum + (Number(m.monto) || 0), 0)
      const salidas = movsDelDia
        .filter(m => m.tipo === 'salida')
        .reduce((sum, m) => sum + (Number(m.monto) || 0), 0)
      const balance = entradas - salidas
      const margen = entradas > 0 ? (balance / entradas) * 100 : 0

      return {
        ...d,
        movimientos: movsDelDia,
        entradas,
        salidas,
        balance,
        margen,
        totalMovs: movsDelDia.length,
        numEntradas: movsDelDia.filter(m => m.tipo === 'entrada').length,
        numSalidas: movsDelDia.filter(m => m.tipo === 'salida').length,
      }
    })
  }, [semanaSeleccionada, movimientos])

  // Totales de la semana
  const resumenSemana = useMemo(() => {
    const totalEntradas = diasSemana.reduce((sum, d) => sum + d.entradas, 0)
    const totalSalidas = diasSemana.reduce((sum, d) => sum + d.salidas, 0)
    const balance = totalEntradas - totalSalidas
    const totalMovs = diasSemana.reduce((sum, d) => sum + d.totalMovs, 0)
    const margen = totalEntradas > 0 ? (balance / totalEntradas) * 100 : 0
    const diasActivos = diasSemana.filter(d => d.totalMovs > 0).length
    const promedioDiario = diasActivos > 0 ? balance / diasActivos : 0

    // Mejor día de la semana (por mayor ganancia)
    const diasConGanancia = diasSemana.filter(d => d.balance > 0)
    const mejorDia = diasConGanancia.length > 0
      ? [...diasConGanancia].sort((a, b) => b.balance - a.balance)[0]
      : null

    // Categorías de la semana
    const catEntradas = {}
    const catSalidas = {}
    diasSemana.forEach(d => {
      d.movimientos.forEach(m => {
        const monto = Number(m.monto) || 0
        const cat = m.categoria || 'Sin categoría'
        if (m.tipo === 'entrada') {
          catEntradas[cat] = (catEntradas[cat] || 0) + monto
        } else {
          catSalidas[cat] = (catSalidas[cat] || 0) + monto
        }
      })
    })

    return {
      totalEntradas,
      totalSalidas,
      balance,
      totalMovs,
      margen,
      diasActivos,
      promedioDiario,
      mejorDia,
      catEntradas: Object.entries(catEntradas).sort((a, b) => b[1] - a[1]),
      catSalidas: Object.entries(catSalidas).sort((a, b) => b[1] - a[1]),
    }
  }, [diasSemana])

  // Resumen comparativo de todas las semanas disponibles
  const historialSemanas = useMemo(() => {
    return semanasDisponibles.map(lunes => {
      const domingo = getSundayOfWeek(lunes)
      const movsSemana = movimientos.filter(
        m => m.fecha && m.fecha >= lunes && m.fecha <= domingo
      )
      const entradas = movsSemana
        .filter(m => m.tipo === 'entrada')
        .reduce((sum, m) => sum + (Number(m.monto) || 0), 0)
      const salidas = movsSemana
        .filter(m => m.tipo === 'salida')
        .reduce((sum, m) => sum + (Number(m.monto) || 0), 0)
      const balance = entradas - salidas
      const margen = entradas > 0 ? (balance / entradas) * 100 : 0

      return {
        lunes,
        domingo,
        label: formatWeekLabel(lunes, domingo),
        esActual: lunes === lunesActual,
        entradas,
        salidas,
        balance,
        margen,
        totalMovs: movsSemana.length,
      }
    })
  }, [semanasDisponibles, movimientos, lunesActual])

  // Navegación entre semanas
  const indiceActual = semanasDisponibles.indexOf(semanaSeleccionada)
  const puedeIrAnterior = indiceActual < semanasDisponibles.length - 1
  const puedeIrSiguiente = indiceActual > 0

  const handleSemanaAnterior = () => {
    if (puedeIrAnterior) {
      setSemanaSeleccionada(semanasDisponibles[indiceActual + 1])
      setDiaExpandido(null)
    }
  }

  const handleSemanaSiguiente = () => {
    if (puedeIrSiguiente) {
      setSemanaSeleccionada(semanasDisponibles[indiceActual - 1])
      setDiaExpandido(null)
    }
  }

  const handleIrSemanaActual = () => {
    setSemanaSeleccionada(lunesActual)
    setDiaExpandido(null)
  }

  const toggleExpandirDia = (dateStr) => {
    setDiaExpandido(prev => (prev === dateStr ? null : dateStr))
  }

  // Valor máximo para escalar las barras del gráfico
  const maxGrafico = useMemo(() => {
    let maxVal = 0
    diasSemana.forEach(d => {
      if (vistaGrafica === 'comparativo') {
        maxVal = Math.max(maxVal, d.entradas, d.salidas)
      } else {
        maxVal = Math.max(maxVal, Math.abs(d.balance))
      }
    })
    return maxVal > 0 ? maxVal : 1000
  }, [diasSemana, vistaGrafica])

  const esSemanaActual = semanaSeleccionada === lunesActual

  return (
    <div className="estadisticas page-enter">
      {/* ─── ENCABEZADO ─── */}
      <div className="module-header">
        <div>
          <h1 className="module-title">Estadísticas y Balance</h1>
          <p className="module-subtitle">
            Balance del día a día consolidado en resumen semanal
          </p>
        </div>

        {/* Acciones rápidas */}
        <div className="estadisticas-header-actions">
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => window.print()}
            title="Imprimir o guardar reporte semanal en PDF"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 6 2 18 2 18 9"/>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
              <rect x="6" y="14" width="12" height="8"/>
            </svg>
            Imprimir reporte
          </button>
        </div>
      </div>

      {/* ─── BARRA DE NAVEGACIÓN DE SEMANA ─── */}
      <div className="card estadisticas-nav">
        <div className="estadisticas-nav__controls">
          <button
            type="button"
            className="btn btn--outline btn--sm estadisticas-nav__btn"
            onClick={handleSemanaAnterior}
            disabled={!puedeIrAnterior}
            title="Semana anterior"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            <span>Anterior</span>
          </button>

          <div className="estadisticas-nav__selector">
            <span className="estadisticas-nav__label">Semana:</span>
            <select
              className="estadisticas-select"
              value={semanaSeleccionada}
              onChange={(e) => {
                setSemanaSeleccionada(e.target.value)
                setDiaExpandido(null)
              }}
            >
              {semanasDisponibles.map((lunes) => {
                const dom = getSundayOfWeek(lunes)
                const esAct = lunes === lunesActual
                return (
                  <option key={lunes} value={lunes}>
                    {formatWeekLabel(lunes, dom)} {esAct ? '(Esta semana)' : ''}
                  </option>
                )
              })}
            </select>
            {esSemanaActual && (
              <span className="badge badge--primary">Esta semana</span>
            )}
          </div>

          <button
            type="button"
            className="btn btn--outline btn--sm estadisticas-nav__btn"
            onClick={handleSemanaSiguiente}
            disabled={!puedeIrSiguiente}
            title="Semana siguiente"
          >
            <span>Siguiente</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>

        {!esSemanaActual && (
          <button
            type="button"
            className="btn btn--primary btn--sm estadisticas-nav__today-btn"
            onClick={handleIrSemanaActual}
          >
            Ir a semana actual
          </button>
        )}
      </div>

      {/* ─── TARJETAS KPI DE LA SEMANA ─── */}
      <div className="section-label" style={{ marginTop: 24 }}>
        Resumen financiero: {formatWeekLabel(semanaSeleccionada, domingoSeleccionado)}
      </div>
      <div className="estadisticas-kpis">
        {/* Entradas */}
        <div className="estadisticas-kpi estadisticas-kpi--entrada">
          <div className="estadisticas-kpi__header">
            <span className="estadisticas-kpi__title">Entradas de la semana</span>
            <div className="estadisticas-kpi__icon bg-success-soft">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                <polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
          </div>
          <div className="estadisticas-kpi__value text-success">
            {formatCurrency(resumenSemana.totalEntradas)}
          </div>
          <div className="estadisticas-kpi__footer">
            {diasSemana.reduce((s, d) => s + d.numEntradas, 0)} cobro(s) registrados
          </div>
        </div>

        {/* Salidas */}
        <div className="estadisticas-kpi estadisticas-kpi--salida">
          <div className="estadisticas-kpi__header">
            <span className="estadisticas-kpi__title">Salidas de la semana</span>
            <div className="estadisticas-kpi__icon bg-danger-soft">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
                <polyline points="17 18 23 18 23 12"/>
              </svg>
            </div>
          </div>
          <div className="estadisticas-kpi__value text-danger">
            {formatCurrency(resumenSemana.totalSalidas)}
          </div>
          <div className="estadisticas-kpi__footer">
            {diasSemana.reduce((s, d) => s + d.numSalidas, 0)} gasto(s) registrados
          </div>
        </div>

        {/* Balance Neto */}
        <div className={`estadisticas-kpi ${resumenSemana.balance >= 0 ? 'estadisticas-kpi--pos' : 'estadisticas-kpi--neg'}`}>
          <div className="estadisticas-kpi__header">
            <span className="estadisticas-kpi__title">Balance neto semanal</span>
            <div className={`estadisticas-kpi__icon ${resumenSemana.balance >= 0 ? 'bg-success-soft' : 'bg-danger-soft'}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={resumenSemana.balance >= 0 ? 'var(--success)' : 'var(--danger)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {resumenSemana.balance >= 0 ? (
                  <path d="M20 6L9 17l-5-5"/>
                ) : (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </>
                )}
              </svg>
            </div>
          </div>
          <div className={`estadisticas-kpi__value ${resumenSemana.balance >= 0 ? 'text-success' : 'text-danger'}`}>
            {formatCurrency(resumenSemana.balance)}
          </div>
          <div className="estadisticas-kpi__footer">
            {resumenSemana.balance >= 0 ? (
              <span className="badge badge--entrada">
                ✓ Ganancia ({resumenSemana.margen.toFixed(1)}% margen)
              </span>
            ) : (
              <span className="badge badge--salida">
                ↓ Pérdida neta
              </span>
            )}
          </div>
        </div>

        {/* Promedio diario / Mejor día */}
        <div className="estadisticas-kpi">
          <div className="estadisticas-kpi__header">
            <span className="estadisticas-kpi__title">Rendimiento diario</span>
            <div className="estadisticas-kpi__icon bg-primary-soft">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
          </div>
          <div className="estadisticas-kpi__value">
            {formatCurrency(resumenSemana.promedioDiario)}
          </div>
          <div className="estadisticas-kpi__footer text-muted">
            {resumenSemana.mejorDia ? (
              <span>
                ⭐ Mejor: <strong>{resumenSemana.mejorDia.shortName}</strong> (+{formatCurrency(resumenSemana.mejorDia.balance)})
              </span>
            ) : (
              <span>Promedio por día activo</span>
            )}
          </div>
        </div>
      </div>

      {/* ─── GRÁFICO INTERACTIVO DÍA A DÍA ─── */}
      <div className="card estadisticas-chart-card" style={{ marginTop: 24 }}>
        <div className="estadisticas-chart-card__header">
          <div>
            <h2 className="estadisticas-chart-title">Evolución día a día de la semana</h2>
            <p className="estadisticas-chart-subtitle">
              Comparativa diaria de flujo de caja (Lunes a Domingo)
            </p>
          </div>

          <div className="estadisticas-chart-toggle">
            <button
              type="button"
              className={`estadisticas-toggle-btn ${vistaGrafica === 'comparativo' ? 'active' : ''}`}
              onClick={() => setVistaGrafica('comparativo')}
            >
              Entradas vs Salidas
            </button>
            <button
              type="button"
              className={`estadisticas-toggle-btn ${vistaGrafica === 'balance' ? 'active' : ''}`}
              onClick={() => setVistaGrafica('balance')}
            >
              Balance Neto
            </button>
          </div>
        </div>

        {/* Gráfico de barras */}
        <div className="estadisticas-bars-container">
          <div className="estadisticas-bars-grid">
            {diasSemana.map((d) => {
              const alturaEntrada = maxGrafico > 0 ? (d.entradas / maxGrafico) * 100 : 0
              const alturaSalida  = maxGrafico > 0 ? (d.salidas / maxGrafico) * 100 : 0
              const alturaBalance = maxGrafico > 0 ? (Math.abs(d.balance) / maxGrafico) * 100 : 0

              const tieneDatos = d.totalMovs > 0

              return (
                <div
                  key={d.dateStr}
                  className={`estadisticas-bar-col ${d.isToday ? 'estadisticas-bar-col--today' : ''} ${diaExpandido === d.dateStr ? 'estadisticas-bar-col--selected' : ''}`}
                  onClick={() => toggleExpandirDia(d.dateStr)}
                  title={`${d.dayName} ${d.dateStr}\nEntradas: ${formatCurrency(d.entradas)}\nSalidas: ${formatCurrency(d.salidas)}\nBalance: ${formatCurrency(d.balance)}`}
                >
                  {/* Balance badge arriba */}
                  <div className="estadisticas-bar-pill">
                    {tieneDatos ? (
                      <span className={`badge ${d.balance >= 0 ? 'badge--entrada' : 'badge--salida'}`}>
                        {d.balance >= 0 ? '+' : ''}{formatCurrency(d.balance)}
                      </span>
                    ) : (
                      <span className="badge badge--neutral">$0</span>
                    )}
                  </div>

                  {/* Área de barras */}
                  <div className="estadisticas-bar-track">
                    {vistaGrafica === 'comparativo' ? (
                      <div className="estadisticas-bars-pair">
                        {/* Barra Entrada */}
                        <div
                          className="estadisticas-bar-fill estadisticas-bar-fill--entrada"
                          style={{ height: `${Math.max(alturaEntrada, d.entradas > 0 ? 6 : 0)}%` }}
                        />
                        {/* Barra Salida */}
                        <div
                          className="estadisticas-bar-fill estadisticas-bar-fill--salida"
                          style={{ height: `${Math.max(alturaSalida, d.salidas > 0 ? 6 : 0)}%` }}
                        />
                      </div>
                    ) : (
                      <div className="estadisticas-bars-single">
                        <div
                          className={`estadisticas-bar-fill ${d.balance >= 0 ? 'estadisticas-bar-fill--entrada' : 'estadisticas-bar-fill--salida'}`}
                          style={{ height: `${Math.max(alturaBalance, Math.abs(d.balance) > 0 ? 6 : 0)}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Leyenda de día al pie */}
                  <div className="estadisticas-bar-label">
                    <span className="estadisticas-bar-day">{d.shortName}</span>
                    <span className="estadisticas-bar-date">{d.dayNum}</span>
                    {d.isToday && <span className="estadisticas-today-dot" title="Hoy" />}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Leyenda del gráfico */}
          <div className="estadisticas-chart-legend">
            {vistaGrafica === 'comparativo' ? (
              <>
                <div className="estadisticas-legend-item">
                  <span className="estadisticas-legend-dot bg-success" />
                  <span>Entradas del día</span>
                </div>
                <div className="estadisticas-legend-item">
                  <span className="estadisticas-legend-dot bg-danger" />
                  <span>Salidas del día</span>
                </div>
              </>
            ) : (
              <>
                <div className="estadisticas-legend-item">
                  <span className="estadisticas-legend-dot bg-success" />
                  <span>Ganancia neta</span>
                </div>
                <div className="estadisticas-legend-item">
                  <span className="estadisticas-legend-dot bg-danger" />
                  <span>Pérdida neta</span>
                </div>
              </>
            )}
            <div className="estadisticas-legend-item text-muted">
              <span>* Haz clic en cualquier día para ver sus movimientos</span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── TABLA DETALLADA DEL BALANCE DÍA A DÍA ─── */}
      <div className="section-label" style={{ marginTop: 32 }}>
        Desglose detallado del balance día a día
      </div>
      <div className="card estadisticas-table-card">
        <div className="table-responsive">
          <table className="estadisticas-table">
            <thead>
              <tr>
                <th>Día y Fecha</th>
                <th className="text-right">Entradas</th>
                <th className="text-right">Salidas</th>
                <th className="text-right">Balance del día</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Movimientos</th>
                <th className="text-center">Detalle</th>
              </tr>
            </thead>
            <tbody>
              {diasSemana.map((d) => {
                const estaExpandido = diaExpandido === d.dateStr
                const tieneMovs = d.totalMovs > 0

                return (
                  <tr
                    key={d.dateStr}
                    className={`estadisticas-row ${d.isToday ? 'estadisticas-row--today' : ''} ${estaExpandido ? 'estadisticas-row--open' : ''}`}
                  >
                    {/* Día y Fecha */}
                    <td>
                      <div className="estadisticas-day-col">
                        <span className="estadisticas-day-name">{d.dayName}</span>
                        <span className="estadisticas-day-sub text-muted">
                          {d.dayNum} de {d.monthShort}
                        </span>
                        {d.isToday && (
                          <span className="badge badge--primary estadisticas-today-badge">Hoy</span>
                        )}
                      </div>
                    </td>

                    {/* Entradas */}
                    <td className="text-right font-medium text-success">
                      {formatCurrency(d.entradas)}
                      {d.numEntradas > 0 && (
                        <div className="estadisticas-sub-count">
                          {d.numEntradas} entrada(s)
                        </div>
                      )}
                    </td>

                    {/* Salidas */}
                    <td className="text-right font-medium text-danger">
                      {formatCurrency(d.salidas)}
                      {d.numSalidas > 0 && (
                        <div className="estadisticas-sub-count">
                          {d.numSalidas} salida(s)
                        </div>
                      )}
                    </td>

                    {/* Balance */}
                    <td className="text-right font-bold">
                      <span className={d.balance > 0 ? 'text-success' : d.balance < 0 ? 'text-danger' : 'text-muted'}>
                        {d.balance > 0 ? '+' : ''}{formatCurrency(d.balance)}
                      </span>
                    </td>

                    {/* Estado */}
                    <td className="text-center">
                      {!tieneMovs ? (
                        <span className="badge badge--neutral">Sin actividad</span>
                      ) : d.balance > 0 ? (
                        <span className="badge badge--entrada">✓ Ganancia</span>
                      ) : d.balance < 0 ? (
                        <span className="badge badge--salida">↓ Pérdida</span>
                      ) : (
                        <span className="badge badge--warning">= En ceros</span>
                      )}
                    </td>

                    {/* Cantidad de movimientos */}
                    <td className="text-center">
                      <span className="badge badge--neutral">
                        {d.totalMovs} reg.
                      </span>
                    </td>

                    {/* Botón expandir */}
                    <td className="text-center">
                      {tieneMovs ? (
                        <button
                          type="button"
                          className="btn btn--outline btn--sm estadisticas-expand-btn"
                          onClick={() => toggleExpandirDia(d.dateStr)}
                          aria-label={estaExpandido ? 'Ocultar movimientos' : 'Ver movimientos'}
                        >
                          <span>{estaExpandido ? 'Ocultar' : 'Ver'}</span>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ transform: estaExpandido ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                          >
                            <polyline points="6 9 12 15 18 9"/>
                          </svg>
                        </button>
                      ) : (
                        <span className="text-muted" style={{ fontSize: 12 }}>—</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Panel desplegable con los movimientos del día seleccionado */}
        {diaExpandido && (
          <div className="estadisticas-day-details">
            {(() => {
              const diaObj = diasSemana.find(d => d.dateStr === diaExpandido)
              if (!diaObj || diaObj.movimientos.length === 0) return null

              return (
                <div className="estadisticas-details-box">
                  <div className="estadisticas-details-box__header">
                    <div>
                      <h3 className="estadisticas-details-box__title">
                        Movimientos del {diaObj.dayName} {diaObj.dayNum} de {diaObj.monthShort}
                      </h3>
                      <span className="text-muted" style={{ fontSize: 13 }}>
                        {diaObj.totalMovs} registro(s) • Balance: <strong className={diaObj.balance >= 0 ? 'text-success' : 'text-danger'}>{formatCurrency(diaObj.balance)}</strong>
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => setDiaExpandido(null)}
                    >
                      Cerrar detalle
                    </button>
                  </div>

                  <div className="estadisticas-movs-list">
                    {diaObj.movimientos.map(m => (
                      <div key={m.id} className="estadisticas-mov-row">
                        <span className={`badge badge--${m.tipo}`}>
                          {m.tipo === 'entrada' ? 'Entrada' : 'Salida'}
                        </span>
                        <div className="estadisticas-mov-info">
                          <span className="estadisticas-mov-concepto font-medium">{m.concepto}</span>
                          <span className="estadisticas-mov-meta text-muted">
                            {m.categoria} {m.hora ? `• ${m.hora}` : ''} {m.descripcion ? `• ${m.descripcion}` : ''}
                          </span>
                        </div>
                        <span className={`estadisticas-mov-monto font-bold ${m.tipo === 'entrada' ? 'text-success' : 'text-danger'}`}>
                          {m.tipo === 'entrada' ? '+' : '-'}{formatCurrency(m.monto)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}
          </div>
        )}
      </div>

      {/* ─── DESGLOSE DE CATEGORÍAS EN LA SEMANA ─── */}
      <div className="section-label" style={{ marginTop: 32 }}>
        Distribución por categorías de la semana
      </div>
      <div className="estadisticas-categories-grid">
        {/* Categorías de Ingresos */}
        <div className="card estadisticas-cat-card">
          <div className="estadisticas-cat-header">
            <span className="estadisticas-cat-title">Fuentes de ingresos</span>
            <span className="text-success font-bold">{formatCurrency(resumenSemana.totalEntradas)}</span>
          </div>

          {resumenSemana.catEntradas.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 0' }}>
              <div className="empty-state__text">Sin ingresos registrados en esta semana</div>
            </div>
          ) : (
            <div className="estadisticas-cat-list">
              {resumenSemana.catEntradas.map(([cat, monto]) => {
                const pct = resumenSemana.totalEntradas > 0 ? (monto / resumenSemana.totalEntradas) * 100 : 0
                return (
                  <div key={cat} className="estadisticas-cat-item">
                    <div className="estadisticas-cat-info">
                      <span className="font-medium">{cat}</span>
                      <span className="text-success font-semi">{formatCurrency(monto)} ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="estadisticas-cat-bar">
                      <div
                        className="estadisticas-cat-bar-fill bg-success"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Categorías de Gastos */}
        <div className="card estadisticas-cat-card">
          <div className="estadisticas-cat-header">
            <span className="estadisticas-cat-title">Destino de egresos</span>
            <span className="text-danger font-bold">{formatCurrency(resumenSemana.totalSalidas)}</span>
          </div>

          {resumenSemana.catSalidas.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 0' }}>
              <div className="empty-state__text">Sin salidas registradas en esta semana</div>
            </div>
          ) : (
            <div className="estadisticas-cat-list">
              {resumenSemana.catSalidas.map(([cat, monto]) => {
                const pct = resumenSemana.totalSalidas > 0 ? (monto / resumenSemana.totalSalidas) * 100 : 0
                return (
                  <div key={cat} className="estadisticas-cat-item">
                    <div className="estadisticas-cat-info">
                      <span className="font-medium">{cat}</span>
                      <span className="text-danger font-semi">{formatCurrency(monto)} ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="estadisticas-cat-bar">
                      <div
                        className="estadisticas-cat-bar-fill bg-danger"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* ─── HISTORIAL COMPARATIVO DE TODAS LAS SEMANAS ─── */}
      <div className="section-label" style={{ marginTop: 32 }}>
        Historial comparativo de semanas
      </div>
      <div className="card estadisticas-history-card">
        <div className="table-responsive">
          <table className="estadisticas-table">
            <thead>
              <tr>
                <th>Semana</th>
                <th className="text-right">Entradas</th>
                <th className="text-right">Salidas</th>
                <th className="text-right">Balance Neto</th>
                <th className="text-center">Margen</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acción</th>
              </tr>
            </thead>
            <tbody>
              {historialSemanas.map((s) => {
                const esLaSeleccionada = s.lunes === semanaSeleccionada
                return (
                  <tr
                    key={s.lunes}
                    className={`estadisticas-row ${esLaSeleccionada ? 'estadisticas-row--selected' : ''}`}
                  >
                    <td>
                      <div className="estadisticas-week-label">
                        <span className="font-medium">{s.label}</span>
                        {s.esActual && <span className="badge badge--primary">Esta semana</span>}
                        {esLaSeleccionada && <span className="badge badge--neutral">En pantalla</span>}
                      </div>
                    </td>
                    <td className="text-right text-success font-medium">
                      {formatCurrency(s.entradas)}
                    </td>
                    <td className="text-right text-danger font-medium">
                      {formatCurrency(s.salidas)}
                    </td>
                    <td className="text-right font-bold">
                      <span className={s.balance >= 0 ? 'text-success' : 'text-danger'}>
                        {s.balance >= 0 ? '+' : ''}{formatCurrency(s.balance)}
                      </span>
                    </td>
                    <td className="text-center text-muted" style={{ fontSize: 13 }}>
                      {s.entradas > 0 ? `${s.margen.toFixed(1)}%` : '—'}
                    </td>
                    <td className="text-center">
                      {s.totalMovs === 0 ? (
                        <span className="badge badge--neutral">Sin datos</span>
                      ) : s.balance >= 0 ? (
                        <span className="badge badge--entrada">✓ Ganancia</span>
                      ) : (
                        <span className="badge badge--salida">↓ Pérdida</span>
                      )}
                    </td>
                    <td className="text-center">
                      <button
                        type="button"
                        className={`btn btn--sm ${esLaSeleccionada ? 'btn--primary' : 'btn--outline'}`}
                        onClick={() => {
                          setSemanaSeleccionada(s.lunes)
                          setDiaExpandido(null)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                      >
                        {esLaSeleccionada ? 'Viendo' : 'Ver detalle'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Estadisticas
