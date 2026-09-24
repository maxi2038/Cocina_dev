import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import { CATEGORIAS_PLATILLOS } from '../../data/mockData'

function PlatilloModal({ platillo, onClose, onGuardar }) {
  const isEditing = Boolean(platillo)

  const [form, setForm] = useState({
    nombre:             platillo?.nombre            ?? '',
    precio:             platillo?.precio            ?? '',
    categoria:          platillo?.categoria         ?? '',
    cantidadDisponible: platillo?.cantidadDisponible ?? '',
    esPermanente:       platillo?.esPermanente       ?? false,
  })
  const [error, setError] = useState('')

  const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nombre.trim())            { setError('El nombre es obligatorio'); return }
    if (!form.categoria)                { setError('Selecciona una categoría'); return }
    if (!form.precio || Number(form.precio) <= 0)            { setError('El precio debe ser mayor a 0'); return }
    if (!form.cantidadDisponible || Number(form.cantidadDisponible) < 0) { setError('La cantidad no puede ser negativa'); return }
    setError('')
    onGuardar({
      ...form,
      precio:             Number(form.precio),
      cantidadDisponible: Number(form.cantidadDisponible),
    })
  }

  return (
    <Modal
      title={isEditing ? `Editar: ${platillo.nombre}` : 'Agregar platillo'}
      onClose={onClose}
    >
      <form className="form" onSubmit={handleSubmit} noValidate>

        {/* Nombre */}
        <div className="form-field">
          <label className="form-label" htmlFor="platillo-nombre">Nombre del platillo</label>
          <input
            id="platillo-nombre"
            className="form-input"
            type="text"
            placeholder="ej. Pollo en salsa verde"
            value={form.nombre}
            onChange={e => set('nombre', e.target.value)}
            autoFocus
          />
        </div>

        {/* Categoría */}
        <div className="form-field">
          <label className="form-label" htmlFor="platillo-categoria">Categoría</label>
          <select
            id="platillo-categoria"
            className="form-input"
            value={form.categoria}
            onChange={e => set('categoria', e.target.value)}
          >
            <option value="">— Seleccionar —</option>
            {CATEGORIAS_PLATILLOS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Precio + Cantidad */}
        <div className="form-row">
          <div className="form-field">
            <label className="form-label" htmlFor="platillo-precio">Precio ($)</label>
            <input
              id="platillo-precio"
              className="form-input"
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={form.precio}
              onChange={e => set('precio', e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label" htmlFor="platillo-cantidad">Porciones disponibles</label>
            <input
              id="platillo-cantidad"
              className="form-input"
              type="number"
              placeholder="0"
              min="0"
              step="1"
              value={form.cantidadDisponible}
              onChange={e => set('cantidadDisponible', e.target.value)}
            />
          </div>
        </div>

        {/* Es permanente */}
        <label className="platillo-perm-check" htmlFor="platillo-permanente">
          <input
            id="platillo-permanente"
            type="checkbox"
            checked={form.esPermanente}
            onChange={e => set('esPermanente', e.target.checked)}
          />
          <div>
            <span className="platillo-perm-check__label">Platillo permanente</span>
            <span className="platillo-perm-check__hint">Aparece en el menú todos los días por defecto</span>
          </div>
        </label>

        {error && <p className="mov-error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn--outline" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn--primary">
            {isEditing ? 'Guardar cambios' : 'Agregar platillo'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default PlatilloModal
