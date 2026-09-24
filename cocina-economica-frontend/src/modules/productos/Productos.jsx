import { useState } from 'react'
import Modal from '../../components/ui/Modal'
import { CATEGORIAS_PRODUCTOS, formatCurrency } from '../../data/mockData'
import './Productos.css'

function Productos({ productos, setProductos }) {
  const [busqueda, setBusqueda] = useState('')
  const [categoriaFiltro, setCategoriaFiltro] = useState('Todas')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [productoEnEdicion, setProductoEnEdicion] = useState(null)

  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    categoria: CATEGORIAS_PRODUCTOS[0],
    descripcion: ''
  })
  const [errorForm, setErrorForm] = useState('')

  const abrirModal = (prod = null) => {
    if (prod) {
      setProductoEnEdicion(prod)
      setForm({
        nombre: prod.nombre,
        precio: prod.precio,
        categoria: prod.categoria,
        descripcion: prod.descripcion || ''
      })
    } else {
      setProductoEnEdicion(null)
      setForm({
        nombre: '',
        precio: '',
        categoria: CATEGORIAS_PRODUCTOS[0],
        descripcion: ''
      })
    }
    setErrorForm('')
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setProductoEnEdicion(null)
  }

  const handleGuardar = (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) {
      setErrorForm('El nombre del producto es obligatorio')
      return
    }
    if (form.precio === '' || isNaN(form.precio) || Number(form.precio) <= 0) {
      setErrorForm('Ingresa un precio válido mayor a 0')
      return
    }

    if (productoEnEdicion) {
      setProductos(prev => prev.map(p => p.id === productoEnEdicion.id ? {
        ...p,
        nombre: form.nombre.trim(),
        precio: Number(form.precio),
        categoria: form.categoria,
        descripcion: form.descripcion.trim()
      } : p))
    } else {
      const nuevoProd = {
        id: Date.now(),
        nombre: form.nombre.trim(),
        precio: Number(form.precio),
        categoria: form.categoria,
        descripcion: form.descripcion.trim()
      }
      setProductos(prev => [nuevoProd, ...prev])
    }
    cerrarModal()
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este producto de la carta?')) {
      setProductos(prev => prev.filter(p => p.id !== id))
    }
  }

  const productosFiltrados = productos.filter(p => {
    const matchCat = categoriaFiltro === 'Todas' || p.categoria === categoriaFiltro
    const matchBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
                          p.descripcion.toLowerCase().includes(busqueda.toLowerCase())
    return matchCat && matchBusqueda
  })

  return (
    <div className="productos-container page-enter">
      {/* Barra superior con filtros */}
      <div className="prod-toolbar">
        <div className="prod-search-box">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Buscar producto por nombre o descripción..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="search-input"
          />
          {busqueda && (
            <button className="clear-search-btn" onClick={() => setBusqueda('')}>×</button>
          )}
        </div>

        <button className="btn btn-primary" onClick={() => abrirModal()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          <span>Nuevo Producto</span>
        </button>
      </div>

      {/* Tabs / Pills de categorías */}
      <div className="prod-category-pills">
        <button 
          className={`pill-btn ${categoriaFiltro === 'Todas' ? 'active' : ''}`}
          onClick={() => setCategoriaFiltro('Todas')}
        >
          Todos ({productos.length})
        </button>
        {CATEGORIAS_PRODUCTOS.map(cat => {
          const count = productos.filter(p => p.categoria === cat).length
          return (
            <button
              key={cat}
              className={`pill-btn ${categoriaFiltro === cat ? 'active' : ''}`}
              onClick={() => setCategoriaFiltro(cat)}
            >
              {cat} ({count})
            </button>
          )
        })}
      </div>

      {/* Grid de Productos */}
      <div className="prod-grid">
        {productosFiltrados.length === 0 ? (
          <div className="prod-empty-state">
            <p>No se encontraron productos con estos criterios.</p>
          </div>
        ) : (
          productosFiltrados.map((prod) => (
            <div key={prod.id} className="prod-card">
              <div className="prod-card-header">
                <span className="prod-badge-cat">{prod.categoria}</span>
                <span className="prod-price">{formatCurrency(prod.precio)}</span>
              </div>
              <div className="prod-card-body">
                <h3 className="prod-name">{prod.nombre}</h3>
                <p className="prod-desc">{prod.descripcion || 'Sin descripción adicional'}</p>
              </div>
              <div className="prod-card-footer">
                <button 
                  className="btn-link-edit" 
                  onClick={() => abrirModal(prod)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  Editar
                </button>
                <button 
                  className="btn-link-del" 
                  onClick={() => handleEliminar(prod.id)}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal Agregar / Editar Producto */}
      {modalAbierto && (
        <Modal
          isOpen={modalAbierto}
          onClose={cerrarModal}
          title={productoEnEdicion ? 'Editar Producto del Menú' : 'Registrar Nuevo Producto'}
        >
          <form onSubmit={handleGuardar} className="prod-form">
            {errorForm && <div className="mov-error">{errorForm}</div>}

            <div className="form-group">
              <label className="form-label">Nombre del Producto / Platillo *</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Ej. Comida Corrida Completa, Agua de Horchata..."
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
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
                  {CATEGORIAS_PRODUCTOS.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Precio al Público ($ MXN) *</label>
                <input 
                  type="number" 
                  step="1" 
                  min="1"
                  className="form-control" 
                  placeholder="0.00"
                  value={form.precio}
                  onChange={(e) => setForm({ ...form, precio: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Descripción / Ingredientes incluidos</label>
              <textarea 
                className="form-control" 
                rows="3"
                placeholder="Ej. Incluye primer tiempo (sopa), plato fuerte, guarnición, tortillas y agua del día..."
                value={form.descripcion}
                onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
              ></textarea>
            </div>

            <div className="modal-footer" style={{ padding: '16px 0 0 0', border: 'none' }}>
              <button type="button" className="btn btn-secondary" onClick={cerrarModal}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary">
                {productoEnEdicion ? 'Guardar Cambios' : 'Registrar Producto'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

export default Productos
