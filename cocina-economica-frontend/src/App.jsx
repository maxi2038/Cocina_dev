import { useState } from 'react'
import Layout from './components/layout/Layout'
import Resumen from './modules/resumen/Resumen'
import EntradasSalidas from './modules/entradas-salidas/EntradasSalidas'
import ComidasDelDia from './modules/comidas-del-dia/ComidasDelDia'
import Inventario from './modules/inventario/Inventario'
import Inversion from './modules/inversion/Inversion'
import { useSupabaseData } from './hooks/useSupabaseData'

import {
  movimientosIniciales,
  platillosIniciales,
  inventarioInicial,
  inversionesIniciales
} from './data/mockData'

function App() {
  const [activeModule, setActiveModule] = useState('resumen')

  // Estado con Supabase (sincronización automática)
  const [movimientos, setMovimientos] = useSupabaseData('movimientos', movimientosIniciales)
  const [platillos, setPlatillos] = useSupabaseData('platillos', platillosIniciales)
  const [inventario, setInventario] = useSupabaseData('inventario', inventarioInicial)
  const [inversiones, setInversiones] = useSupabaseData('inversiones', inversionesIniciales)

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
