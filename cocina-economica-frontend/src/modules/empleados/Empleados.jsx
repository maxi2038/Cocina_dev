import { useState, useEffect } from 'react'
import { api } from '../../lib/api'
import { useAuth } from '../../context/AuthContext'
import EmpleadoModal from './EmpleadoModal'
import './Empleados.css'

const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']

function badgeTurno(emp) {
  if (!emp.diasTurno || !emp.horaInicio) return 'Sin turno'
  return `${emp.horaInicio}–${emp.horaFin}`
}

function Empleados() {
  const { isAdmin } = useAuth()
  const [empleados, setEmpleados] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editando, setEditando]   = useState(null) // null = crear nuevo

  const cargar = async () => {
    setLoading(true)
    try {
      const data = await api.get('/empleados')
      setEmpleados(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { cargar() }, [])

  const handleNuevo = () => { setEditando(null); setModalOpen(true) }
  const handleEditar = (emp) => { setEditando(emp); setModalOpen(true) }

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este empleado?')) return
    try {
      await api.delete(`/empleados/${id}`)
      setEmpleados(prev => prev.filter(e => e.id !== id))
    } catch (e) {
      alert(e.message)
    }
  }

  const handleGuardar = async (datos) => {
    try {
      if (editando) {
        const actualizado = await api.put(`/empleados/${editando.id}`, datos)
        setEmpleados(prev => prev.map(e => e.id === editando.id ? actualizado : e))
      } else {
        const nuevo = await api.post('/empleados', datos)
        setEmpleados(prev => [nuevo, ...prev])
      }
      setModalOpen(false)
    } catch (e) {
      throw e // lo maneja el modal
    }
  }

  if (!isAdmin()) {
    return (
      <div className="emp-no-acceso">
        <span>🔒</span>
        <p>Solo el administrador puede ver esta sección.</p>
      </div>
    )
  }

  return (
    <div className="emp">
      <div className="module-header">
        <div>
          <h1 className="module-title">Empleados</h1>
          <p className="module-subtitle">Gestiona el equipo, turnos y permisos de acceso.</p>
        </div>
        <button className="btn btn--primary" onClick={handleNuevo}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Nuevo empleado
        </button>
      </div>

      {error && <div className="emp-error">{error}</div>}

      <div className="emp-table-wrap card">
        {loading ? (
          <div className="emp-loading">Cargando empleados...</div>
        ) : empleados.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">👥</div>
            <div className="empty-state__text">No hay empleados registrados</div>
          </div>
        ) : (
          <table className="emp-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Turno</th>
                <th>Días</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {empleados.map(emp => (
                <tr key={emp.id} className="emp-row">
                  <td className="font-medium">{emp.nombre}</td>
                  <td className="text-muted">{emp.email}</td>
                  <td>
                    <span className={`badge badge--${emp.rol === 'admin' ? 'entrada' : 'salida'}`}>
                      {emp.rol === 'admin' ? 'Admin' : 'Empleado'}
                    </span>
                  </td>
                  <td className="text-muted">{badgeTurno(emp)}</td>
                  <td className="text-muted emp-dias">
                    {emp.diasTurno?.map(d => d.slice(0,3)).join(', ') || '—'}
                  </td>
                  <td>
                    <span className={`emp-status ${emp.activo ? 'emp-status--active' : 'emp-status--inactive'}`}>
                      {emp.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="emp-actions">
                    <button className="emp-btn-edit" onClick={() => handleEditar(emp)} title="Editar">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                      </svg>
                    </button>
                    <button className="emp-btn-del" onClick={() => handleEliminar(emp.id)} title="Eliminar">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                        <path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="es-count text-muted">
        {empleados.length} empleado{empleados.length !== 1 ? 's' : ''}
      </div>

      {modalOpen && (
        <EmpleadoModal
          empleado={editando}
          onClose={() => setModalOpen(false)}
          onGuardar={handleGuardar}
        />
      )}
    </div>
  )
}

export default Empleados
