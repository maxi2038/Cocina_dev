import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import { CATEGORIAS_MOVIMIENTO, getTodayStr } from '../../data/mockData'

function MovimientoModal({ onClose, onGuardar }) {
  const [form, setForm] = useState({
    tipo:        'entrada',
    concepto:    '',
    categoria:   '',
    monto:       '',
    fecha:       getTodayStr(),
    descripcion: '',
  })
  const [error, setError] = useState('')

  const set = (field, value) =>
    setForm(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'tipo' ? { categoria: '' } : {}),
    }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.concepto.trim()) { setError('El concepto es obligatorio'); return }
    if (!form.categoria)       { setError('Selecciona una categoría'); return }
    if (!form.monto || Number(form.monto) <= 0) { setError('El monto debe ser mayor a 0'); return }
    setError('')
    onGuardar(form)
  }

  const cats = CATEGORIAS_MOVIMIENTO[form.tipo]

  return (
    <Modal title="Registrar movimiento" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit} noValidate>

        {/* Tipo */}
        <div className="form-field">
          <label className="form-label">Tipo de movimiento</label>
          <div className="tipo-toggle">
            <button
              type="button"
              id="tipo-entrada"
              className={`tipo-btn tipo-btn--entrada ${form.tipo === 'entrada' ? 'active' : ''}`}
              onClick={() => set('tipo', 'entrada')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>
              </svg>
              Entrada
            </button>
            <button
              type="button"
              id="tipo-salida"
              className={`tipo-btn tipo-btn--salida ${form.tipo === 'salida' ? 'active' : ''}`}
              onClick={() => set('tipo', 'salida')}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/>
              </svg>
              Salida
            </button>
          </div>
        </div>

        {/* Concepto */}
        <div className="form-field">
          <label className="form-label" htmlFor="mov-concepto">Concepto</label>
          <input
            id="mov-concepto"
            className="form-input"
            type="text"
            placeholder={form.tipo === 'entrada' ? 'ej. Ventas del mediodía' : 'ej. Compra de verduras'}
            value={form.concepto}
            onChange={e => set('concepto', e.target.value)}
            autoFocus
          />
        </div>

        {/* Descripción (opcional) */}
        <div className="form-field">
          <label className="form-label" htmlFor="mov-descripcion">
            Descripción <span className="form-label-optional">(opcional)</span>
          </label>
          <input
            id="mov-descripcion"
            className="form-input"
            type="text"
            placeholder="ej. Mesa 3, cliente frecuente, efectivo..."
            value={form.descripcion}
            onChange={e => set('descripcion', e.target.value)}
            maxLength={120}
          />
        </div>

        {/* Categoría */}
        <div className="form-field">
          <label className="form-label" htmlFor="mov-categoria">Categoría</label>
          <select
            id="mov-categoria"
            className="form-input"
            value={form.categoria}
            onChange={e => set('categoria', e.target.value)}
          >
            <option value="">— Seleccionar —</option>
            {cats.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Fila: monto + fecha */}
        <div className="form-row">
          <div className="form-field">
            <label className="form-label" htmlFor="mov-monto">Monto ($)</label>
            <input
              id="mov-monto"
              className="form-input"
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={form.monto}
              onChange={e => set('monto', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="mov-fecha">Fecha</label>
            <input
              id="mov-fecha"
              className="form-input"
              type="date"
              value={form.fecha}
              onChange={e => set('fecha', e.target.value)}
            />
          </div>
        </div>

        {/* Error */}
        {error && <p className="mov-error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn--outline" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn--primary">Guardar movimiento</button>
        </div>
      </form>
    </Modal>
  )
}

export default MovimientoModal
