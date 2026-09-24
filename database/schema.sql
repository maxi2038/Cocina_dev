-- ============================================================================
-- BASE DE DATOS: Cocina Económica (Sistema de Gestión Integral)
-- Compatible con: PostgreSQL / MySQL 8.0+ / SQLite
-- ============================================================================

-- 1. TABLA: Categorías maestras (clasificación de gastos, ingresos, insumos, etc.)
CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL, -- 'movimiento_entrada', 'movimiento_salida', 'platillo', 'inventario', 'producto', 'inversion'
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. TABLA: Movimientos (Flujo de Caja - Entradas y Salidas de dinero)
CREATE TABLE IF NOT EXISTS movimientos (
    id SERIAL PRIMARY KEY,
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('entrada', 'salida')),
    concepto VARCHAR(255) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    monto DECIMAL(12, 2) NOT NULL CHECK (monto > 0),
    fecha DATE NOT NULL DEFAULT CURRENT_DATE,
    comprobante_url VARCHAR(500),
    notas TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. TABLA: Platillos (Catálogo y Comidas del Día)
CREATE TABLE IF NOT EXISTS platillos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    categoria VARCHAR(50) NOT NULL, -- 'Sopa', 'Guisado', 'Guarnición', 'Bebida', 'Postre', 'Antojito'
    precio DECIMAL(10, 2) NOT NULL CHECK (precio >= 0),
    cantidad_disponible INT NOT NULL DEFAULT 0 CHECK (cantidad_disponible >= 0),
    disponible_hoy BOOLEAN DEFAULT TRUE,
    es_permanente BOOLEAN DEFAULT FALSE, -- Si se mantiene a diario o rota por día
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. TABLA: Historial de Menú Diario (Opcional para auditoría/reportes históricos)
CREATE TABLE IF NOT EXISTS menu_diario_registro (
    id SERIAL PRIMARY KEY,
    fecha DATE NOT NULL,
    platillo_id INT NOT NULL,
    porciones_preparadas INT NOT NULL DEFAULT 0,
    porciones_vendidas INT NOT NULL DEFAULT 0,
    precio_del_dia DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (platillo_id) REFERENCES platillos(id) ON DELETE CASCADE,
    UNIQUE (fecha, platillo_id)
);

-- 5. TABLA: Inventario de Insumos e Ingredientes
CREATE TABLE IF NOT EXISTS inventario (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    categoria VARCHAR(50) NOT NULL, -- 'Verdura', 'Proteína', 'Cereal', 'Legumbre', 'Aceite', 'Condim.', 'Bebida', 'Desechable'
    cantidad DECIMAL(10, 2) NOT NULL DEFAULT 0 CHECK (cantidad >= 0),
    unidad VARCHAR(30) NOT NULL, -- 'kg', 'g', 'L', 'mL', 'piezas', 'garrafón', 'caja', 'bolsa'
    stock_minimo DECIMAL(10, 2) NOT NULL DEFAULT 0,
    precio_unitario DECIMAL(10, 2) NOT NULL DEFAULT 0 CHECK (precio_unitario >= 0),
    proveedor VARCHAR(150),
    notas TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. TABLA: Productos de la Carta / Paquetes de Venta
CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    categoria VARCHAR(50) NOT NULL, -- 'Menú', 'Plato', 'Bebida', 'Postre', 'Extra', 'Llevar'
    precio DECIMAL(10, 2) NOT NULL CHECK (precio > 0),
    descripcion TEXT,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. TABLA: Inversiones y Activos Fijos del Negocio
CREATE TABLE IF NOT EXISTS inversiones (
    id SERIAL PRIMARY KEY,
    concepto VARCHAR(255) NOT NULL,
    categoria VARCHAR(50) NOT NULL, -- 'Equipo', 'Utensilios', 'Instalación', 'Insumos', 'Marketing', 'Otro'
    monto DECIMAL(12, 2) NOT NULL CHECK (monto > 0),
    fecha DATE NOT NULL DEFAULT CURRENT_DATE,
    proveedor VARCHAR(150),
    comprobante_url VARCHAR(500),
    notas TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. TABLA RELACIONAL: Receta / Insumos por Platillo (Opcional: deducción automática de stock)
CREATE TABLE IF NOT EXISTS platillo_insumos (
    id SERIAL PRIMARY KEY,
    platillo_id INT NOT NULL,
    insumo_id INT NOT NULL,
    cantidad_requerida DECIMAL(10, 2) NOT NULL, -- Cuánto del insumo ocupa 1 porción
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (platillo_id) REFERENCES platillos(id) ON DELETE CASCADE,
    FOREIGN KEY (insumo_id) REFERENCES inventario(id) ON DELETE CASCADE,
    UNIQUE(platillo_id, insumo_id)
);

-- ============================================================================
-- ÍNDICES PARA OPTIMIZACIÓN DE CONSULTAS Y REPORTES
-- ============================================================================
CREATE INDEX idx_movimientos_fecha ON movimientos(fecha);
CREATE INDEX idx_movimientos_tipo ON movimientos(tipo);
CREATE INDEX idx_platillos_disponible ON platillos(disponible_hoy);
CREATE INDEX idx_inventario_categoria ON inventario(categoria);
CREATE INDEX idx_inversiones_fecha ON inversiones(fecha);
