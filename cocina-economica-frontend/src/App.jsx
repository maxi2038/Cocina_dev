import { useState, useEffect } from 'react'
import Layout from './components/layout/Layout'
import Resumen from './modules/resumen/Resumen'
import EntradasSalidas from './modules/entradas-salidas/EntradasSalidas'
import ComidasDelDia from './modules/comidas-del-dia/ComidasDelDia'
import Inventario from './modules/inventario/Inventario'

import Inversion from './modules/inversion/Inversion'

import {
  movimientosIniciales,
  platillosIniciales,
  inventarioInicial,

  inversionesIniciales
} from './data/mockData'

function App() {
  const [activeModule, setActiveModule] = useState('resumen')

  // Estado con persistencia local
  const [movimientos, setMovimientos] = useState(() => {
    const guardados = localStorage.getItem('cocina_movimientos')
    return guardados ? JSON.parse(guardados) : movimientosIniciales
  })

  const [platillos, setPlatillos] = useState(() => {
    const guardados = localStorage.getItem('cocina_platillos')
    return guardados ? JSON.parse(guardados) : platillosIniciales
  })

  const [inventario, setInventario] = useState(() => {
    const guardados = localStorage.getItem('cocina_inventario')
    return guardados ? JSON.parse(guardados) : inventarioInicial
  })

  const [inversiones, setInversiones] = useState(() => {
    const guardados = localStorage.getItem('cocina_inversiones')
    return guardados ? JSON.parse(guardados) : inversionesIniciales
  })

  // Guardar cambios automáticamente
  useEffect(() => {
    localStorage.setItem('cocina_movimientos', JSON.stringify(movimientos))
  }, [movimientos])

  useEffect(() => {
    localStorage.setItem('cocina_platillos', JSON.stringify(platillos))
  }, [platillos])

  useEffect(() => {
    localStorage.setItem('cocina_inventario', JSON.stringify(inventario))
  }, [inventario])

  useEffect(() => {
    localStorage.setItem('cocina_inversiones', JSON.stringify(inversiones))
  }, [inversiones])

  const handleVenta = (nuevoMovimiento) => {
    setMovimientos((prev) => [
      {
        ...nuevoMovimiento,
        id: Date.now(),
      },
      ...prev,
    ])
  }

  const renderContent = () => {
    switch (activeModule) {
      case 'resumen':
        return <Resumen movimientos={movimientos} platillos={platillos} />
      case 'entradas-salidas':
        return <EntradasSalidas movimientos={movimientos} setMovimientos={setMovimientos} />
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
