// ─────────────────────────────────────────
// MOVIMIENTOS (Entradas y Salidas)
// Total entradas: $16,580 | Total salidas: $4,780
// ─────────────────────────────────────────
export const movimientosIniciales = [
  // 2026-09-21
  { id: 1,  tipo: 'salida',  concepto: 'Gas',                      categoria: 'Servicios', fecha: '2026-09-21', monto: 220 },
  { id: 2,  tipo: 'salida',  concepto: 'Compra de verduras',        categoria: 'Insumos',   fecha: '2026-09-21', monto: 380 },
  { id: 3,  tipo: 'entrada', concepto: 'Pedidos para llevar',       categoria: 'Ventas',    fecha: '2026-09-21', monto: 640 },
  { id: 4,  tipo: 'entrada', concepto: 'Ventas mostrador mañana',   categoria: 'Ventas',    fecha: '2026-09-21', monto: 1850 },
  // 2026-09-20
  { id: 5,  tipo: 'salida',  concepto: 'Sueldo ayudante',           categoria: 'Nómina',    fecha: '2026-09-20', monto: 300 },
  { id: 6,  tipo: 'salida',  concepto: 'Carne y pollo',             categoria: 'Insumos',   fecha: '2026-09-20', monto: 730 },
  { id: 7,  tipo: 'entrada', concepto: 'Ventas mostrador tarde',    categoria: 'Ventas',    fecha: '2026-09-20', monto: 2400 },
  { id: 8,  tipo: 'entrada', concepto: 'Pedidos para llevar',       categoria: 'Pedidos',   fecha: '2026-09-20', monto: 820 },
  // 2026-09-19
  { id: 9,  tipo: 'salida',  concepto: 'Gas LP',                    categoria: 'Servicios', fecha: '2026-09-19', monto: 450 },
  { id: 10, tipo: 'salida',  concepto: 'Verduras y chiles',         categoria: 'Insumos',   fecha: '2026-09-19', monto: 680 },
  { id: 11, tipo: 'entrada', concepto: 'Ventas mostrador mañana',   categoria: 'Ventas',    fecha: '2026-09-19', monto: 3200 },
  { id: 12, tipo: 'entrada', concepto: 'Catering evento',           categoria: 'Ventas',    fecha: '2026-09-19', monto: 1890 },
  // 2026-09-18
  { id: 13, tipo: 'salida',  concepto: 'Servilletas y desechables', categoria: 'Insumos',   fecha: '2026-09-18', monto: 320 },
  { id: 14, tipo: 'salida',  concepto: 'Sueldo ayudante',           categoria: 'Nómina',    fecha: '2026-09-18', monto: 450 },
  { id: 15, tipo: 'entrada', concepto: 'Ventas mostrador mañana',   categoria: 'Ventas',    fecha: '2026-09-18', monto: 2100 },
  { id: 16, tipo: 'entrada', concepto: 'Pedidos WhatsApp',          categoria: 'Pedidos',   fecha: '2026-09-18', monto: 1680 },
  // 2026-09-17
  { id: 17, tipo: 'salida',  concepto: 'Condimentos y especias',    categoria: 'Insumos',   fecha: '2026-09-17', monto: 350 },
  { id: 18, tipo: 'salida',  concepto: 'Renta semanal cocina',      categoria: 'Servicios', fecha: '2026-09-17', monto: 900 },
  { id: 19, tipo: 'entrada', concepto: 'Ventas mostrador mañana',   categoria: 'Ventas',    fecha: '2026-09-17', monto: 2000 },
]

// ─────────────────────────────────────────
// PLATILLOS (Comidas del Día)
// ─────────────────────────────────────────
export const platillosIniciales = [
  // Sopas
  { id: 1,  nombre: 'Sopa de fideos',       precio: 25,  categoria: 'Sopa',       esPermanente: true,  cantidadDisponible: 40, disponibleHoy: true  },
  { id: 2,  nombre: 'Sopa de verduras',     precio: 25,  categoria: 'Sopa',       esPermanente: false, cantidadDisponible: 30, disponibleHoy: true  },
  // Guisados
  { id: 3,  nombre: 'Pollo en salsa roja',  precio: 65,  categoria: 'Guisado',    esPermanente: false, cantidadDisponible: 25, disponibleHoy: true  },
  { id: 4,  nombre: 'Bistec a la mexicana', precio: 75,  categoria: 'Guisado',    esPermanente: false, cantidadDisponible: 20, disponibleHoy: false },
  { id: 5,  nombre: 'Milanesa empanizada',  precio: 70,  categoria: 'Guisado',    esPermanente: false, cantidadDisponible: 15, disponibleHoy: true  },
  // Guarniciones
  { id: 6,  nombre: 'Arroz rojo',           precio: 15,  categoria: 'Guarnición', esPermanente: true,  cantidadDisponible: 60, disponibleHoy: true  },
  { id: 7,  nombre: 'Frijoles de olla',     precio: 15,  categoria: 'Guarnición', esPermanente: true,  cantidadDisponible: 50, disponibleHoy: true  },
  // Bebidas
  { id: 8,  nombre: 'Agua de jamaica',      precio: 20,  categoria: 'Bebida',     esPermanente: true,  cantidadDisponible: 70, disponibleHoy: true  },
  { id: 9,  nombre: 'Agua de limón',        precio: 20,  categoria: 'Bebida',     esPermanente: true,  cantidadDisponible: 70, disponibleHoy: true  },
  { id: 10, nombre: 'Refresco',             precio: 18,  categoria: 'Bebida',     esPermanente: false, cantidadDisponible: 30, disponibleHoy: true  },
]

export const CATEGORIAS_PLATILLOS = ['Sopa', 'Guisado', 'Guarnición', 'Bebida', 'Antojito']

// ─────────────────────────────────────────
// INVENTARIO
// ─────────────────────────────────────────
export const inventarioInicial = [
  { id: 1,  nombre: 'Tomate',         categoria: 'Verdura',  cantidad: 8,    unidad: 'kg',     stockMinimo: 5,  precioUnitario: 18  },
  { id: 2,  nombre: 'Cebolla',        categoria: 'Verdura',  cantidad: 6,    unidad: 'kg',     stockMinimo: 3,  precioUnitario: 12  },
  { id: 3,  nombre: 'Chile serrano',  categoria: 'Verdura',  cantidad: 1.5,  unidad: 'kg',     stockMinimo: 1,  precioUnitario: 40  },
  { id: 4,  nombre: 'Pollo entero',   categoria: 'Proteína', cantidad: 12,   unidad: 'kg',     stockMinimo: 5,  precioUnitario: 65  },
  { id: 5,  nombre: 'Carne de res',   categoria: 'Proteína', cantidad: 4,    unidad: 'kg',     stockMinimo: 5,  precioUnitario: 120 },
  { id: 6,  nombre: 'Arroz',          categoria: 'Cereal',   cantidad: 15,   unidad: 'kg',     stockMinimo: 5,  precioUnitario: 22  },
  { id: 7,  nombre: 'Frijol negro',   categoria: 'Legumbre', cantidad: 8,    unidad: 'kg',     stockMinimo: 3,  precioUnitario: 28  },
  { id: 8,  nombre: 'Aceite vegetal', categoria: 'Aceite',   cantidad: 3,    unidad: 'L',      stockMinimo: 2,  precioUnitario: 45  },
  { id: 9,  nombre: 'Sal de mesa',    categoria: 'Condim.',  cantidad: 2,    unidad: 'kg',     stockMinimo: 1,  precioUnitario: 10  },
  { id: 10, nombre: 'Tortillas',      categoria: 'Cereal',   cantidad: 3,    unidad: 'kg',     stockMinimo: 2,  precioUnitario: 18  },
  { id: 11, nombre: 'Agua purificada',categoria: 'Bebida',   cantidad: 19,   unidad: 'garrafón',stockMinimo: 5, precioUnitario: 25  },
  { id: 12, nombre: 'Fideos',         categoria: 'Cereal',   cantidad: 4,    unidad: 'kg',     stockMinimo: 2,  precioUnitario: 20  },
]

export const CATEGORIAS_INVENTARIO = ['Verdura', 'Proteína', 'Cereal', 'Legumbre', 'Aceite', 'Condim.', 'Bebida', 'Desechable']
export const UNIDADES_INVENTARIO = ['kg', 'g', 'L', 'mL', 'piezas', 'garrafón', 'caja', 'bolsa']

// ─────────────────────────────────────────
// PRODUCTOS
// ─────────────────────────────────────────
export const productosIniciales = [
  { id: 1, nombre: 'Comida corrida completa', precio: 90,  categoria: 'Menú',    descripcion: 'Sopa, guisado, arroz, frijoles, tortillas y agua' },
  { id: 2, nombre: 'Media comida',            precio: 55,  categoria: 'Menú',    descripcion: 'Guisado, arroz y tortillas' },
  { id: 3, nombre: 'Solo guisado',            precio: 65,  categoria: 'Plato',   descripcion: 'Guisado del día con tortillas' },
  { id: 4, nombre: 'Sopa del día',            precio: 25,  categoria: 'Plato',   descripcion: 'Sopa de temporada' },
  { id: 5, nombre: 'Agua fresca',             precio: 20,  categoria: 'Bebida',  descripcion: 'Agua del día: jamaica, limón, horchata' },
  { id: 6, nombre: 'Postre del día',          precio: 20,  categoria: 'Postre',  descripcion: 'Postre de temporada' },
  { id: 7, nombre: 'Orden de tortillas',      precio: 10,  categoria: 'Extra',   descripcion: 'Paquete de 5 tortillas' },
  { id: 8, nombre: 'Porciones para llevar',   precio: 80,  categoria: 'Llevar',  descripcion: 'Comida completa para llevar en contenedor' },
]

export const CATEGORIAS_PRODUCTOS = ['Menú', 'Plato', 'Bebida', 'Postre', 'Extra', 'Llevar']

// ─────────────────────────────────────────
// INVERSIONES
// ─────────────────────────────────────────
export const inversionesIniciales = [
  { id: 1, concepto: 'Estufa industrial 6 quemadores', categoria: 'Equipo',      fecha: '2026-08-15', monto: 8500  },
  { id: 2, concepto: 'Refrigerador comercial',         categoria: 'Equipo',      fecha: '2026-08-20', monto: 12000 },
  { id: 3, concepto: 'Utensilios de cocina',           categoria: 'Utensilios',  fecha: '2026-08-22', monto: 2800  },
  { id: 4, concepto: 'Remodelación cocina',            categoria: 'Instalación', fecha: '2026-09-01', monto: 5500  },
  { id: 5, concepto: 'Contenedores y desechables',     categoria: 'Insumos',     fecha: '2026-09-05', monto: 1200  },
  { id: 6, concepto: 'Letrero exterior',               categoria: 'Marketing',   fecha: '2026-09-10', monto: 900   },
  { id: 7, concepto: 'Licuadora industrial',           categoria: 'Equipo',      fecha: '2026-09-12', monto: 3200  },
]

export const CATEGORIAS_INVERSIONES = ['Equipo', 'Utensilios', 'Instalación', 'Insumos', 'Marketing', 'Otro']

// ─────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────
export const CATEGORIAS_MOVIMIENTO = {
  entrada: ['Ventas', 'Pedidos', 'Catering', 'Otro ingreso'],
  salida:  ['Insumos', 'Servicios', 'Nómina', 'Equipo', 'Renta', 'Otro gasto'],
}

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount)

export const formatDate = (dateStr) => {
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const formatDateTime = (dateStr, horaStr) => {
  const fechaFmt = formatDate(dateStr)
  if (!horaStr) return fechaFmt
  // horaStr viene como "HH:MM:SS" o "HH:MM"
  const [h, m] = horaStr.split(':').map(Number)
  const suffix = h >= 12 ? 'pm' : 'am'
  const h12 = h % 12 || 12
  return `${fechaFmt}, ${h12}:${String(m).padStart(2, '0')} ${suffix}`
}

export const getTodayStr = () => {
  // Usa la zona horaria de México (America/Mexico_City) para que la fecha
  // sea correcta aunque el servidor/navegador esté en otra zona horaria
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Mexico_City' })
}

export const formatDateISO = (d) => {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const parseDateLocal = (dateStr) => {
  if (!dateStr) return new Date()
  const [y, m, d] = dateStr.split('-').map(Number)
  return new Date(y, m - 1, d, 12, 0, 0)
}

/**
 * Obtiene el lunes (YYYY-MM-DD) de la semana que contiene a `dateStr`
 */
export const getMondayOfWeek = (dateStr) => {
  const dt = parseDateLocal(dateStr)
  const day = dt.getDay() // 0 = Domingo, 1 = Lunes, ...
  const diff = day === 0 ? -6 : 1 - day
  const monday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + diff, 12, 0, 0)
  return formatDateISO(monday)
}

/**
 * Obtiene el domingo (YYYY-MM-DD) de la semana a partir de su lunes
 */
export const getSundayOfWeek = (mondayStr) => {
  const dt = parseDateLocal(mondayStr)
  const sunday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 6, 12, 0, 0)
  return formatDateISO(sunday)
}

/**
 * Genera el array de 7 días (Lunes a Domingo) para la semana que empieza en `mondayStr`
 */
export const getWeekDays = (mondayStr) => {
  const dt = parseDateLocal(mondayStr)
  const days = []
  const names = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
  const shortNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
  const today = getTodayStr()

  for (let i = 0; i < 7; i++) {
    const cur = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + i, 12, 0, 0)
    const dateStr = formatDateISO(cur)
    days.push({
      dateStr,
      dayName: names[i],
      shortName: shortNames[i],
      dayNum: cur.getDate(),
      monthShort: cur.toLocaleDateString('es-MX', { month: 'short' }),
      isToday: dateStr === today,
    })
  }
  return days
}

/**
 * Formatea un rango de semana de forma amigable (ej. "13 al 19 de oct 2026")
 */
export const formatWeekLabel = (mondayStr, sundayStr) => {
  const mDt = parseDateLocal(mondayStr)
  const sDt = parseDateLocal(sundayStr)
  const mMes = mDt.toLocaleDateString('es-MX', { month: 'short' })
  const sMes = sDt.toLocaleDateString('es-MX', { month: 'short' })
  const sYear = sDt.getFullYear()

  if (mMes === sMes) {
    return `${mDt.getDate()} al ${sDt.getDate()} de ${sMes} ${sYear}`
  }
  return `${mDt.getDate()} ${mMes} al ${sDt.getDate()} ${sMes} ${sYear}`
}
