import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import { formatCurrency, getTodayStr } from '../../data/mockData'
import './VentaModal.css'

const OPCIONES_VENTA = [
  {
    id: 'completa',
    nombre: 'Comida Completa',
    precio: 85,
    icono: '🍱',
    badge: 'Comedor',
    detalles: 'Incluye: Sopa del día, Guisado a elegir, Arroz, Frijoles, Tortillas, Agua y Salsa'
  },
  {
    id: 'llevar',
    nombre: 'Comida Completa para Llevar',
    precio: 95,
    icono: '🥡',
    badge: 'Para Llevar',
    detalles: 'Incluye: Sopa del día, Guisado a elegir, Arroz, Frijoles, Tortillas, Agua y Envases ($10)'
  },
  {
    id: 'guisado',
    nombre: 'Solo Guisado',
    precio: 75,
    icono: '🍲',
    badge: 'Sin sopa/arroz',
    detalles: 'Incluye: Guisado a elegir, Frijoles, Agua y Tortillas'
  },
  {
    id: 'guisado_topper',
    nombre: 'Solo Guisado (sus toppers)',
    precio: 65,
    icono: '🥘',
    badge: 'Sus toppers',
    detalles: 'Incluye: Guisado a elegir, Frijoles, Agua y Tortillas — el cliente trae sus propios recipientes'
  },
  {
    id: 'sin_arroz_sopa',
    nombre: 'Comida sin Arroz o Sopa',
    precio: 80,
    icono: '🍛',
    badge: '-$5 sin sopa',
    detalles: 'Incluye: Guisado a elegir, Frijoles, Tortillas, Agua y Salsa (sin arroz ni sopa)'
  },
  {
    id: 'porcion',
    nombre: 'Porción Individual',
    precio: 15,
    icono: '🍚',
    badge: 'Extra $15',
    detalles: 'Una porción individual a elegir: Arroz, Frijoles o Sopa del día'
  }
]

function VentaModal({ isOpen, onClose, platillos, onVentaExitosa }) {
  // Lista de items en la cuenta / carrito
  const [carrito, setCarrito] = useState([])

  // Estado del creador de item actual
  const [tipoSeleccionado, setTipoSeleccionado] = useState('completa')
  const [guisadoId, setGuisadoId] = useState('')
  const [porcionTipo, setPorcionTipo] = useState('arroz')
  const [cantidad, setCantidad] = useState(1)
  // huevosExtra: número de huevos (0 = sin huevo extra)
  const [huevosExtra, setHuevosExtra] = useState(0)
  // Envío para llevar
  const [cobrarEnvio, setCobrarEnvio] = useState(false)
  const [costoEnvio, setCostoEnvio] = useState(30)
  const [error, setError] = useState('')

  // Descripción / mesa de la cuenta (opcional)
  const [descripcionCuenta, setDescripcionCuenta] = useState('')

  // Tipo de pago
  const [tipoPago, setTipoPago] = useState('efectivo')

  // Componentes del día
  const sopaDelDia = platillos.find(p => p.categoria === 'Sopa' && p.disponibleHoy)
  const guisadosDisponibles = platillos.filter(p => p.categoria === 'Guisado' && p.disponibleHoy)
  const arrozDelDia = platillos.find(p => p.nombre.toLowerCase().includes('arroz') && p.disponibleHoy)
  const frijolDelDia = platillos.find(p => p.nombre.toLowerCase().includes('frijol') && p.disponibleHoy)
  const aguaDelDia = platillos.find(p => p.categoria === 'Bebida' && p.disponibleHoy)

  const opcionActual = OPCIONES_VENTA.find(o => o.id === tipoSeleccionado)

  // Agregar un item a la cuenta / carrito
  const handleAgregarAlCarrito = () => {
    setError('')

    // Validar guisado si la opción lo requiere
    if (['completa', 'llevar', 'guisado', 'guisado_topper', 'sin_arroz_sopa'].includes(tipoSeleccionado)) {
      if (!guisadoId) {
        setError('Por favor selecciona el guisado antes de agregarlo a la cuenta')
        return
      }
      const guisado = guisadosDisponibles.find(g => g.id === Number(guisadoId))
      
      // Calcular cuántas porciones de este guisado ya están en el carrito
      const yaEnCarrito = carrito
        .filter(item => item.guisado?.id === guisado.id)
        .reduce((sum, item) => sum + item.cantidad, 0)

      if (!guisado || guisado.cantidadDisponible < (yaEnCarrito + cantidad)) {
        setError(`Porciones insuficientes de ${guisado ? guisado.nombre : 'guisado'} (Disponibles: ${guisado ? guisado.cantidadDisponible : 0}, ya en cuenta: ${yaEnCarrito})`)
        return
      }
    }

    // Armar el ítem
    let detalleNombre = ''
    let guisadoObj = null
    let porcionNombre = ''
    const descuentosItem = []
    
    // Calcular precio con huevos extra si aplica
    const precioConHuevo = opcionActual.precio + (huevosExtra * 10)

    if (tipoSeleccionado === 'completa' || tipoSeleccionado === 'llevar') {
      guisadoObj = guisadosDisponibles.find(g => g.id === Number(guisadoId))
      descuentosItem.push({ id: guisadoObj.id, cantidad })
      if (sopaDelDia) descuentosItem.push({ id: sopaDelDia.id, cantidad })
      if (arrozDelDia) descuentosItem.push({ id: arrozDelDia.id, cantidad })
      if (frijolDelDia) descuentosItem.push({ id: frijolDelDia.id, cantidad })
      if (aguaDelDia) descuentosItem.push({ id: aguaDelDia.id, cantidad })

      detalleNombre = `${opcionActual.nombre}: ${guisadoObj.nombre}${sopaDelDia ? ` (+ ${sopaDelDia.nombre})` : ''}${huevosExtra > 0 ? ` + ${huevosExtra} huevo${huevosExtra > 1 ? 's' : ''} extra` : ''}`
    } else if (tipoSeleccionado === 'guisado') {
      guisadoObj = guisadosDisponibles.find(g => g.id === Number(guisadoId))
      descuentosItem.push({ id: guisadoObj.id, cantidad })
      if (frijolDelDia) descuentosItem.push({ id: frijolDelDia.id, cantidad })
      if (aguaDelDia) descuentosItem.push({ id: aguaDelDia.id, cantidad })

      detalleNombre = `Solo guisado: ${guisadoObj.nombre}${huevosExtra > 0 ? ` + ${huevosExtra} huevo${huevosExtra > 1 ? 's' : ''} extra` : ''}`
    } else if (tipoSeleccionado === 'guisado_topper') {
      guisadoObj = guisadosDisponibles.find(g => g.id === Number(guisadoId))
      descuentosItem.push({ id: guisadoObj.id, cantidad })
      if (frijolDelDia) descuentosItem.push({ id: frijolDelDia.id, cantidad })
      if (aguaDelDia) descuentosItem.push({ id: aguaDelDia.id, cantidad })

      detalleNombre = `Solo guisado (sus toppers): ${guisadoObj.nombre}${huevosExtra > 0 ? ` + ${huevosExtra} huevo${huevosExtra > 1 ? 's' : ''} extra` : ''}`
    } else if (tipoSeleccionado === 'sin_arroz_sopa') {
      guisadoObj = guisadosDisponibles.find(g => g.id === Number(guisadoId))
      descuentosItem.push({ id: guisadoObj.id, cantidad })
      if (frijolDelDia) descuentosItem.push({ id: frijolDelDia.id, cantidad })
      if (aguaDelDia) descuentosItem.push({ id: aguaDelDia.id, cantidad })

      detalleNombre = `Comida sin arroz/sopa: ${guisadoObj.nombre}${huevosExtra > 0 ? ` + ${huevosExtra} huevo${huevosExtra > 1 ? 's' : ''} extra` : ''}`
    } else if (tipoSeleccionado === 'porcion') {
      let itemPorcion = null
      if (porcionTipo === 'arroz') {
        itemPorcion = arrozDelDia
        porcionNombre = 'Arroz'
      } else if (porcionTipo === 'frijol') {
        itemPorcion = frijolDelDia
        porcionNombre = 'Frijoles de olla'
      } else if (porcionTipo === 'sopa') {
        itemPorcion = sopaDelDia
        porcionNombre = sopaDelDia ? sopaDelDia.nombre : 'Sopa del día'
      }

      if (itemPorcion) {
        descuentosItem.push({ id: itemPorcion.id, cantidad })
      }
      detalleNombre = `Porción extra: ${porcionNombre}`
    }

    const nuevoItem = {
      id: Date.now() + Math.random(),
      tipo: tipoSeleccionado,
      nombreOpcion: opcionActual.nombre,
      detalle: detalleNombre,
      icono: opcionActual.icono,
      precioUnitario: precioConHuevo,
      cantidad,
      subtotal: precioConHuevo * cantidad,
      huevosExtra,
      guisado: guisadoObj,
      descuentos: descuentosItem,
    }

    setCarrito(prev => [...prev, nuevoItem])
    setCantidad(1)     // Reset cantidad a 1 para el siguiente
    setHuevosExtra(0)  // Reset huevos extra
  }

  // Eliminar un ítem del carrito
  const handleEliminarDelCarrito = (id) => {
    setCarrito(prev => prev.filter(item => item.id !== id))
  }

  // Modificar cantidad en carrito
  const handleCambiarCantidadCarrito = (id, delta) => {
    setCarrito(prev => prev.map(item => {
      if (item.id === id) {
        const nuevaCant = Math.max(1, item.cantidad + delta)
        const factor = nuevaCant / item.cantidad
        const nuevosDescuentos = item.descuentos.map(d => ({
          ...d,
          cantidad: Math.round(d.cantidad * factor)
        }))
        return {
          ...item,
          cantidad: nuevaCant,
          subtotal: item.precioUnitario * nuevaCant,
          descuentos: nuevosDescuentos
        }
      }
      return item
    }))
  }

  // Gran Total a Cobrar
  const subtotalComidas = carrito.reduce((sum, item) => sum + item.subtotal, 0)
  const totalEnvio = cobrarEnvio ? costoEnvio : 0
  const totalCuenta = subtotalComidas + totalEnvio
  const totalArticulos = carrito.reduce((sum, item) => sum + item.cantidad, 0)

  // Confirmar y cobrar toda la orden
  const handleCobrarCuenta = (e) => {
    e.preventDefault()
    if (carrito.length === 0) {
      setError('Agrega al menos una comida o platillo a la cuenta antes de cobrar')
      return
    }

    // Consolidar todos los descuentos de platillos
    const mapaDescuentos = {}
    carrito.forEach(item => {
      item.descuentos.forEach(d => {
        mapaDescuentos[d.id] = (mapaDescuentos[d.id] || 0) + d.cantidad
      })
    })

    const descuentosConsolidados = Object.entries(mapaDescuentos).map(([id, cant]) => {
      const pObj = platillos.find(p => String(p.id) === String(id))
      return {
        id: Number(id),
        nombre: pObj ? pObj.nombre : '',
        cantidad: Number(cant),
      }
    })

    // Construir concepto descriptivo para Entradas
    const resumenItems = carrito.map(i => `${i.cantidad}x ${i.detalle}`).join(', ')
    const envioStr = cobrarEnvio ? ` + Envío $${costoEnvio}` : ''
    const conceptoFinal = `Cuenta (${totalArticulos} items): ${resumenItems}${envioStr}`

    const tieneLlevar = carrito.some(i => i.tipo === 'llevar')

    const nuevoMovimiento = {
      tipo: 'entrada',
      concepto: conceptoFinal,
      categoria: tieneLlevar ? 'Pedidos' : 'Ventas',
      monto: totalCuenta,
      fecha: getTodayStr(),
      descripcion: descripcionCuenta || null,
      tipoPago: tipoPago,
      notas: `Orden de ${totalArticulos} alimentos cobrada en Comidas del Día`,
      // Guardar descuentos para poder restaurar porciones si se elimina la venta
      descuentos: descuentosConsolidados,
    }

    onVentaExitosa({ descuentos: descuentosConsolidados, movimiento: nuevoMovimiento })
    setCarrito([])
    setDescripcionCuenta('')
    setTipoPago('efectivo')
    setCobrarEnvio(false)
    setCostoEnvio(30)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="⚡ Punto de Venta — Registro de Cuenta / Comanda" size="xl">
      <div className="pos-layout">
        {/* LADO IZQUIERDO: Constructor de comida */}
        <div className="pos-builder">
          {error && <div className="mov-error">{error}</div>}

          {/* 1. Selector de paquete */}
          <div className="pos-section-label">1. Selecciona el tipo de comida:</div>
          <div className="pos-options-grid">
            {OPCIONES_VENTA.map((opc) => {
              const isSelected = tipoSeleccionado === opc.id
              return (
                <div
                  key={opc.id}
                  className={`pos-option-card ${isSelected ? 'pos-option-card--active' : ''}`}
                  onClick={() => {
                    setTipoSeleccionado(opc.id)
                    setError('')
                  }}
                >
                  <div className="pos-option-top">
                    <span className="pos-option-icon">{opc.icono}</span>
                    <span className="pos-option-price">{formatCurrency(opc.precio)}</span>
                  </div>
                  <div className="pos-option-title">{opc.nombre}</div>
                  <div className="pos-option-badge">{opc.badge}</div>
                </div>
              )
            })}
          </div>

          {/* Sopa del día fija si aplica */}
          {['completa', 'llevar'].includes(tipoSeleccionado) && (
            <div className="pos-sopa-box">
              <span className="pos-sopa-tag">🥣 Sopa del día:</span>
              <strong>{sopaDelDia ? sopaDelDia.nombre : 'Sin sopa registrada'}</strong>
              {sopaDelDia && (
                <span className="pos-sopa-qty">({sopaDelDia.cantidadDisponible} disp.)</span>
              )}
            </div>
          )}

          {/* Selección de Guisado */}
          {['completa', 'llevar', 'guisado', 'guisado_topper', 'sin_arroz_sopa'].includes(tipoSeleccionado) && (
            <div className="form-group">
              <label className="form-label">
                🍛 Selecciona el Guisado del día *
              </label>
              {guisadosDisponibles.length === 0 ? (
                <div className="pos-warning-text">
                  ⚠️ No hay guisados disponibles hoy.
                </div>
              ) : (
                <div className="pos-guisados-list">
                  {guisadosDisponibles.map((g) => {
                    const isSelected = String(guisadoId) === String(g.id)
                    const sinStock = g.cantidadDisponible < 1
                    return (
                      <div
                        key={g.id}
                        className={`pos-guisado-item ${isSelected ? 'pos-guisado-item--selected' : ''} ${sinStock ? 'pos-guisado-item--empty' : ''}`}
                        onClick={() => !sinStock && setGuisadoId(g.id)}
                      >
                        <input
                          type="radio"
                          name="guisado"
                          value={g.id}
                          checked={isSelected}
                          onChange={() => setGuisadoId(g.id)}
                          disabled={sinStock}
                        />
                        <div className="pos-guisado-name">{g.nombre}</div>
                        <div className={`pos-guisado-stock ${sinStock ? 'text-danger' : 'text-muted'}`}>
                          {g.cantidadDisponible} disp.
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* Selección de Porción Individual */}
          {tipoSeleccionado === 'porcion' && (
            <div className="form-group">
              <label className="form-label">🍚 Selecciona la porción ($15 c/u):</label>
              <div className="pos-porcion-selector">
                <label className={`pos-porcion-btn ${porcionTipo === 'arroz' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="porcion"
                    value="arroz"
                    checked={porcionTipo === 'arroz'}
                    onChange={() => setPorcionTipo('arroz')}
                  />
                  <span>Arroz {arrozDelDia ? `(${arrozDelDia.cantidadDisponible})` : ''}</span>
                </label>

                <label className={`pos-porcion-btn ${porcionTipo === 'frijol' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="porcion"
                    value="frijol"
                    checked={porcionTipo === 'frijol'}
                    onChange={() => setPorcionTipo('frijol')}
                  />
                  <span>Frijoles {frijolDelDia ? `(${frijolDelDia.cantidadDisponible})` : ''}</span>
                </label>

                <label className={`pos-porcion-btn ${porcionTipo === 'sopa' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="porcion"
                    value="sopa"
                    checked={porcionTipo === 'sopa'}
                    onChange={() => setPorcionTipo('sopa')}
                  />
                  <span>Sopa ({sopaDelDia ? sopaDelDia.nombre : 'del día'})</span>
                </label>
              </div>
            </div>
          )}

          {/* Huevo Extra — selector de cantidad (solo para comidas con guisado) */}
          {['completa', 'llevar', 'guisado', 'guisado_topper', 'sin_arroz_sopa'].includes(tipoSeleccionado) && (
            <div className="pos-extra-options">
              <div className="pos-huevo-row">
                <span className="pos-checkbox-text">
                  🥚 <strong>Huevos extra</strong> <span className="text-success">(+$10 c/u)</span>
                </span>
                <div className="pos-qty-buttons pos-qty-buttons--sm">
                  <button
                    type="button"
                    className="pos-qty-btn"
                    onClick={() => setHuevosExtra(Math.max(0, huevosExtra - 1))}
                    disabled={huevosExtra === 0}
                  >
                    −
                  </button>
                  <span className="pos-qty-val">{huevosExtra}</span>
                  <button
                    type="button"
                    className="pos-qty-btn"
                    onClick={() => setHuevosExtra(Math.min(5, huevosExtra + 1))}
                    disabled={huevosExtra >= 5}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Envío — solo aparece cuando se selecciona "Para Llevar" */}
          {tipoSeleccionado === 'llevar' && (
            <div className="pos-extra-options">
              <div className="pos-envio-row">
                <label className="pos-checkbox-label">
                  <input
                    type="checkbox"
                    checked={cobrarEnvio}
                    onChange={(e) => setCobrarEnvio(e.target.checked)}
                  />
                  <span className="pos-checkbox-text">
                    🛵 <strong>Cobrar envío</strong>
                  </span>
                </label>
                {cobrarEnvio && (
                  <div className="pos-envio-monto">
                    <span className="text-muted">$</span>
                    <input
                      type="number"
                      className="pos-envio-input"
                      min="0"
                      step="5"
                      value={costoEnvio}
                      onChange={(e) => setCostoEnvio(Math.max(0, Number(e.target.value)))}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Control de cantidad para agregar */}
          <div className="pos-add-row">
            <div className="pos-qty-control">
              <label className="form-label" style={{ margin: 0 }}>Cant:</label>
              <div className="pos-qty-buttons">
                <button
                  type="button"
                  className="pos-qty-btn"
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                >
                  -
                </button>
                <span className="pos-qty-val">{cantidad}</span>
                <button
                  type="button"
                  className="pos-qty-btn"
                  onClick={() => setCantidad(cantidad + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-add-cart"
              onClick={handleAgregarAlCarrito}
            >
              ➕ Agregar a la Cuenta ({formatCurrency((opcionActual.precio + huevosExtra * 10) * cantidad)})
            </button>
          </div>
        </div>

        {/* LADO DERECHO: Resumen de la Cuenta / Carrito */}
        <div className="pos-cart-panel">
          <div className="pos-cart-header">
            <h3 className="pos-cart-title">📋 Cuenta Actual ({totalArticulos} items)</h3>
            {carrito.length > 0 && (
              <button
                type="button"
                className="pos-clear-cart"
                onClick={() => setCarrito([])}
              >
                Vaciar
              </button>
            )}
          </div>

          <div className="pos-cart-items">
            {carrito.length === 0 ? (
              <div className="pos-cart-empty">
                <span style={{ fontSize: '32px' }}>🛒</span>
                <p>No hay comidas en la cuenta.</p>
                <small>Selecciona y presiona "Agregar a la Cuenta".</small>
              </div>
            ) : (
              carrito.map((item) => (
                <div key={item.id} className="pos-cart-item">
                  <div className="pos-cart-item-info">
                    <div className="pos-cart-item-title">
                      <span>{item.icono}</span>
                      <strong>{item.detalle}</strong>
                    </div>
                    <div className="pos-cart-item-meta">
                      {item.cantidad} x {formatCurrency(item.precioUnitario)}
                    </div>
                  </div>

                  <div className="pos-cart-item-actions">
                    <div className="pos-cart-qty-mini">
                      <button
                        type="button"
                        onClick={() => handleCambiarCantidadCarrito(item.id, -1)}
                      >
                        -
                      </button>
                      <span>{item.cantidad}</span>
                      <button
                        type="button"
                        onClick={() => handleCambiarCantidadCarrito(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <strong className="pos-cart-item-subtotal">
                      {formatCurrency(item.subtotal)}
                    </strong>

                    <button
                      type="button"
                      className="pos-cart-del-btn"
                      onClick={() => handleEliminarDelCarrito(item.id)}
                      title="Quitar"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Total y Botón de Cobro Final */}
          <div className="pos-cart-footer">
            {/* Campo descripción / mesa (opcional) */}
            <div className="pos-desc-field">
              <input
                type="text"
                className="pos-desc-input"
                placeholder="🪑 Mesa, nombre o nota (opcional)..."
                value={descripcionCuenta}
                onChange={(e) => setDescripcionCuenta(e.target.value)}
                maxLength={80}
              />
            </div>

            {/* Desglose si hay envío */}
            {cobrarEnvio && (
              <>
                <div className="pos-cart-subtotal-row">
                  <span className="text-muted">Subtotal comidas:</span>
                  <span className="text-muted">{formatCurrency(subtotalComidas)}</span>
                </div>
                <div className="pos-cart-subtotal-row">
                  <span className="text-muted">🛵 Envío:</span>
                  <span className="text-muted">+ {formatCurrency(totalEnvio)}</span>
                </div>
              </>
            )}

            <div className="pos-cart-total-row">
              <span className="pos-cart-total-label">Total a cobrar:</span>
              <span className="pos-cart-total-amount">{formatCurrency(totalCuenta)}</span>
            </div>

            {/* Tipo de pago */}
            <div className="pos-pago-row">
              <label className="pos-pago-label" htmlFor="tipo-pago-venta">
                💳 Tipo de pago:
              </label>
              <select
                id="tipo-pago-venta"
                className="pos-pago-select"
                value={tipoPago}
                onChange={(e) => setTipoPago(e.target.value)}
              >
                <option value="efectivo">💵 Efectivo</option>
                <option value="transferencia">📲 Transferencia</option>
              </select>
            </div>

            <button
              type="button"
              className="btn btn-primary pos-btn-checkout"
              onClick={handleCobrarCuenta}
              disabled={carrito.length === 0}
            >
              ✓ Cobrar Cuenta {formatCurrency(totalCuenta)}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default VentaModal
