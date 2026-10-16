import { useState } from 'react'
import Modal from '../../components/ui/Modal'

const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']
const MODULOS = [
  { id: 'resumen',          label: 'Resumen' },
  { id: 'estadisticas',     label: 'Estadísticas' },
  { id: 'comidas-del-dia',  label: 'Comidas del día' },
  { id: 'entradas-salidas', label: 'Entradas y salidas' },
  { id: 'inventario',       label: 'Inventario' },
  { id: 'inversion',        label: 'Inversión' },
]

function EmpleadoModal({ empleado, onClose, onGuardar }) {
  const esEdicion = !!empleado
  const [form, setForm] = useState({
    nombre:            empleado?.nombre            || '',
    email:             empleado?.email             || '',
    password:          '',
    rol:               empleado?.rol               || 'empleado',
    activo:            empleado?.activo            ?? true,
    horaInicio:        empleado?.horaInicio        || '08:00',
    horaFin:           empleado?.horaFin           || '20:00',
    diasTurno:         empleado?.diasTurno         || ['lunes','martes','miercoles','jueves','viernes'],
    modulosPermitidos: empleado?.modulosPermitidos || ['comidas-del-dia','entradas-salidas'],
  })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const toggleDia = (dia) => {
    setForm(prev => ({
      ...prev,
      diasTurno: prev.diasTurno.includes(dia)
        ? prev.diasTurno.filter(d => d !== dia)
        : [...prev.diasTurno, dia],
    }))
  }

  const toggleModulo = (mod) => {
    setForm(prev => ({
      ...prev,
      modulosPermitidos: prev.modulosPermitidos.includes(mod)
        ? prev.modulosPermitidos.filter(m => m !== mod)
        : [...prev.modulosPermitidos, mod],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) { setError('El nombre es obligatorio'); return }
    if (!form.email.trim())  { setError('El email es obligatorio'); return }
    if (!esEdicion && !form.password) { setError('La contraseña es obligatoria'); return }

    setError('')
    setLoading(true)
    try {
      const datos = { ...form }
      if (!datos.password) delete datos.password // no enviar si no cambió
      await onGuardar(datos)
    } catch (e) {
      setError(e.message || 'Error al guardar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title={esEdicion ? `Editar: ${empleado.nombre}` : 'Nuevo empleado'}
      onClose={onClose}
      size="lg"
    >
      <form className="form" onSubmit={handleSubmit} noValidate>

        {/* Nombre + Email */}
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">Nombre completo</label>
            <input className="form-input" type="text" value={form.nombre}
              onChange={e => set('nombre', e.target.value)} placeholder="María García" autoFocus />
          </div>
          <div className="form-field">
            <label className="form-label">Email (usuario)</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e => set('email', e.target.value)} placeholder="maria@cocina.com" />
          </div>
        </div>

        {/* Password + Rol */}
        <div className="form-row">
          <div className="form-field">
            <label className="form-label">
              Contraseña {esEdicion && <span className="form-label-optional">(dejar vacío para no cambiar)</span>}
            </label>
            <input className="form-input" type="password" value={form.password}
              onChange={e => set('password', e.target.value)} placeholder="••••••••" />
          </div>
          <div className="form-field">
            <label className="form-label">Rol</label>
            <select className="form-input" value={form.rol} onChange={e => set('rol', e.target.value)}>
              <option value="empleado">Empleado</option>
              <option value="admin">Administrador</option>
            </select>
          </div>
        </div>

        {/* Horario — solo si es empleado */}
        {form.rol === 'empleado' && (
          <>
            <div className="form-row">
              <div className="form-field">
                <label className="form-label">Hora inicio del turno</label>
                <input className="form-input" type="time" value={form.horaInicio}
                  onChange={e => set('horaInicio', e.target.value)} />
              </div>
              <div className="form-field">
                <label className="form-label">Hora fin del turno</label>
                <input className="form-input" type="time" value={form.horaFin}
                  onChange={e => set('horaFin', e.target.value)} />
              </div>
            </div>

            {/* Días de turno */}
            <div className="form-field">
              <label className="form-label">Días de trabajo</label>
              <div className="emp-dias-grid">
                {DIAS.map(dia => (
                  <label key={dia} className={`emp-dia-btn ${form.diasTurno.includes(dia) ? 'active' : ''}`}>
                    <input type="checkbox" checked={form.diasTurno.includes(dia)}
                      onChange={() => toggleDia(dia)} style={{ display: 'none' }} />
                    {dia.slice(0,3).charAt(0).toUpperCase() + dia.slice(1,3)}
                  </label>
                ))}
              </div>
            </div>

            {/* Módulos permitidos */}
            <div className="form-field">
              <label className="form-label">Módulos permitidos</label>
              <div className="emp-modulos-grid">
                {MODULOS.map(mod => (
                  <label key={mod.id} className={`emp-modulo-btn ${form.modulosPermitidos.includes(mod.id) ? 'active' : ''}`}>
                    <input type="checkbox" checked={form.modulosPermitidos.includes(mod.id)}
                      onChange={() => toggleModulo(mod.id)} style={{ display: 'none' }} />
                    {mod.label}
                  </label>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Activo/Inactivo (solo edición) */}
        {esEdicion && (
          <div className="form-field">
            <label className="pos-checkbox-label">
              <input type="checkbox" checked={form.activo} onChange={e => set('activo', e.target.checked)} />
              <span className="pos-checkbox-text">Empleado activo</span>
            </label>
          </div>
        )}

        {error && <p className="mov-error">{error}</p>}

        <div className="form-actions">
          <button type="button" className="btn btn--outline" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Crear empleado'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default EmpleadoModal
