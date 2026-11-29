import { useState } from 'react'
import Layout from './components/layout/Layout'
import Resumen from './modules/resumen/Resumen'
import Estadisticas from './modules/estadisticas/Estadisticas'
import EntradasSalidas from './modules/entradas-salidas/EntradasSalidas'
import ComidasDelDia from './modules/comidas-del-dia/ComidasDelDia'
import Inventario from './modules/inventario/Inventario'
import Inversion from './modules/inversion/Inversion'
import Empleados from './modules/empleados/Empleados'
import Login from './modules/login/Login'
import { useApiData } from './hooks/useApiData'
import { useAuth } from './context/AuthContext'

function App() {
  const { empleado, loading } = useAuth()
  const [activeModule, setActiveModule] = useState('resumen')

  const isAuth = Boolean(empleado)
  const [movimientos, setMovimientos] = useApiData('movimientos', [], isAuth)
  const [platillos,   setPlatillos]   = useApiData('platillos',   [], isAuth)
  const [inventario,  setInventario]  = useApiData('inventario',  [], isAuth)
  const [inversiones, setInversiones] = useApiData('inversiones', [], isAuth)

  const handleVenta = (nuevoMovimiento) => {
    // Capturar hora de México al momento de registrar la venta
    const horaMX = new Date().toLocaleTimeString('en-GB', {
      timeZone: 'America/Mexico_City',
      hour: '2-digit',
      minute: '2-digit',
    })
    setMovimientos((prev) => [{ ...nuevoMovimiento, id: Date.now(), hora: horaMX }, ...prev])
  }

  // Mientras verifica sesión guardada
  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ width: 32, height: 32, border: '3px solid #f97316', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
      </div>
    )
  }

  // Sin sesión → pantalla de login
  if (!empleado) return <Login />

  const renderContent = () => {
    switch (activeModule) {
      case 'resumen':
        return <Resumen movimientos={movimientos} platillos={platillos} />
      case 'estadisticas':
        return <Estadisticas movimientos={movimientos} />
      case 'entradas-salidas':
        return <EntradasSalidas movimientos={movimientos} setMovimientos={setMovimientos} platillos={platillos} setPlatillos={setPlatillos} />
      case 'comidas-del-dia':
        return (
          <ComidasDelDia
            platillos={platillos}
            setPlatillos={setPlatillos}
            onVenta={handleVenta}
          />
        )
      case 'inventario':
        return <Inventario inventario={inventario} setInventario={setInventario} />
      case 'inversion':
        return <Inversion inversiones={inversiones} setInversiones={setInversiones} movimientos={movimientos} />
      case 'empleados':
        return <Empleados />
      default:
        return <Resumen movimientos={movimientos} platillos={platillos} />
    }
  }

  return (
    <Layout activeModule={activeModule} onNavigate={setActiveModule}>
      {renderContent()}
    </Layout>
  )
}

export default App
