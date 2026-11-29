import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import './MovimientoModal.css'
import './EntradasSalidas.css'

/**
 * Modal para EDITAR un movimiento ya registrado.
 * Permite modificar: concepto, descripción, monto, tipo de pago y agregar
 * un monto extra (ej. un huevo que se olvidó cobrar).
 *
 * Props:
 *  - movimiento: el movimiento a editar
 *  - onClose: función para cerrar
 *  - onGuardar: función(movimientoActualizado) => void
 */
function EditarMovimientoModal({ movimiento, onClose, onGuardar }) {
  const [concepto, setConcepto]       = useState(movimiento.concepto || '')
  const [descripcion, setDescripcion] = useState(movimiento.descripcion || '')
  const [monto, setMonto]             = useState(movimiento.monto ?? '')
  const [tipoPago, setTipoPago]       = useState(movimiento.tipoPago || 'efectivo')

  // Extra a cobrar (ej. huevo que se olvidó)
  const [extraDesc, setExtraDesc]   = useState('')
  const [extraMonto, setExtraMonto] = useState('')

  const [error, setError] = useState('')

  const handleGuardar = () => {
    if (!concepto.trim()) { setError('El concepto no puede quedar vacío'); return }
    const montoBase = parseFloat(monto)
    if (isNaN(montoBase) || montoBase <= 0) { setError('El monto debe ser mayor a 0'); return }

    const montoExtra = extraMonto ? parseFloat(extraMonto) : 0
    if (extraMonto && (isNaN(montoExtra) || montoExtra < 0)) {
      setError('El monto extra debe ser un número positivo')
      return
    }

    const montoFinal = montoBase + montoExtra
    // Si se agregó un extra, lo reflejamos en el concepto
    let conceptoFinal = concepto.trim()
    if (montoExtra > 0 && extraDesc.trim()) {
      conceptoFinal = `${conceptoFinal} + ${extraDesc.trim()} ($${montoExtra.toFixed(2)})`
    }

    setError('')
    onGuardar({
      ...movimiento,
      concepto: conceptoFinal,
      descripcion: descripcion.trim() || null,
      monto: montoFinal,
      tipoPago,
    })
  }

  return (
    <Modal title="✏️ Editar comanda / movimiento" onClose={onClose}>
      <div className="form">

        {/* Concepto */}
        <div className="form-field">
          <label className="form-label" htmlFor="edit-concepto">Concepto</label>
          <input
            id="edit-concepto"
            className="form-input"
            type="text"
            value={concepto}
            onChange={(e) => setConcepto(e.target.value)}
            maxLength={200}
          />
        </div>

        {/* Descripción */}
        <div className="form-field">
          <label className="form-label" htmlFor="edit-desc">
            Descripción <span className="form-label-optional">(opcional)</span>
          </label>
          <input
            id="edit-desc"
            className="form-input"
            type="text"
            placeholder="Mesa, nombre del cliente, nota..."
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            maxLength={120}
          />
        </div>

        {/* Monto base */}
        <div className="form-field">
          <label className="form-label" htmlFor="edit-monto">Monto registrado ($)</label>
          <input
            id="edit-monto"
            className="form-input"
            type="number"
            min="0.01"
            step="0.01"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
          />
        </div>

        {/* Tipo de pago */}
        <div className="form-field">
          <label className="form-label" htmlFor="edit-tipo-pago">Tipo de pago</label>
          <select
            id="edit-tipo-pago"
            className="form-input"
            value={tipoPago}
            onChange={(e) => setTipoPago(e.target.value)}
          >
            <option value="efectivo">💵 Efectivo</option>
            <option value="transferencia">📲 Transferencia</option>
          </select>
        </div>

        {/* Separador de extras */}
        <div className="edit-extra-section">
          <div className="edit-extra-title">➕ Agregar cobro extra (opcional)</div>
          <p className="edit-extra-hint">
            Si el cliente pidió algo adicional (ej. un huevo), escríbelo aquí.
            Se sumará al monto total sin borrar la comanda.
          </p>
          <div className="form-row">
            <div className="form-field" style={{ flex: 2 }}>
              <label className="form-label" htmlFor="edit-extra-desc">¿Qué se agrega?</label>
              <input
                id="edit-extra-desc"
                className="form-input"
                type="text"
                placeholder="ej. Huevo extra"
                value={extraDesc}
                onChange={(e) => setExtraDesc(e.target.value)}
                maxLength={80}
              />
            </div>
            <div className="form-field" style={{ flex: 1 }}>
              <label className="form-label" htmlFor="edit-extra-monto">Monto ($)</label>
              <input
                id="edit-extra-monto"
                className="form-input"
                type="number"
                min="0"
                step="0.50"
                placeholder="0.00"
                value={extraMonto}
                onChange={(e) => setExtraMonto(e.target.value)}
              />
            </div>
          </div>
          {extraMonto > 0 && (
            <div className="edit-extra-preview">
              Nuevo total: <strong>
                ${(parseFloat(monto || 0) + parseFloat(extraMonto || 0)).toFixed(2)}
              </strong>
            </div>
          )}
        </div>

        {error && <p className="mov-error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn--outline" onClick={onClose}>Cancelar</button>
          <button type="button" className="btn btn--primary" onClick={handleGuardar}>
            Guardar cambios
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default EditarMovimientoModal
