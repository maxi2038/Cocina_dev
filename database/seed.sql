-- ============================================================================
-- DATOS INICIALES (SEED DATA) PARA COCINA ECONÓMICA
-- ============================================================================

-- 1. Categorías Maestras
INSERT INTO categorias (tipo, nombre, descripcion) VALUES
('movimiento_entrada', 'Ventas', 'Ingresos por venta en comedor y mostrador'),
('movimiento_entrada', 'Pedidos', 'Ingresos por pedidos a domicilio y para llevar'),
('movimiento_entrada', 'Catering', 'Eventos especiales'),
('movimiento_salida',  'Insumos', 'Compra de verduras, carne, abarrotes'),
('movimiento_salida',  'Servicios', 'Gas, agua, luz, internet'),
('movimiento_salida',  'Nómina', 'Sueldos de cocineros y ayudantes'),
('movimiento_salida',  'Renta', 'Renta del local comercial');

-- 2. Platillos Iniciales
INSERT INTO platillos (nombre, precio, categoria, es_permanente, cantidad_disponible, disponible_hoy) VALUES
('Sopa de fideos',       25.00, 'Sopa',       TRUE,  40, TRUE),
('Sopa de verduras',     25.00, 'Sopa',       FALSE, 30, TRUE),
('Pollo en salsa roja',  65.00, 'Guisado',    FALSE, 25, TRUE),
('Bistec a la mexicana', 75.00, 'Guisado',    FALSE, 20, FALSE),
('Milanesa empanizada',  70.00, 'Guisado',    FALSE, 15, TRUE),
('Arroz rojo',           15.00, 'Guarnición', TRUE,  60, TRUE),
('Frijoles de olla',     15.00, 'Guarnición', TRUE,  50, TRUE),
('Agua de jamaica',      20.00, 'Bebida',     TRUE,  70, TRUE),
('Agua de limón',        20.00, 'Bebida',     TRUE,  70, TRUE),
('Refresco',             18.00, 'Bebida',     FALSE, 30, TRUE),
('Gelatina',             15.00, 'Postre',     FALSE, 20, TRUE),
('Arroz con leche',      20.00, 'Postre',     FALSE, 15, FALSE);

-- 3. Insumos de Inventario
INSERT INTO inventario (nombre, categoria, cantidad, unidad, stock_minimo, precio_unitario) VALUES
('Tomate',          'Verdura',  8.00,  'kg',      5.00, 18.00),
('Cebolla',         'Verdura',  6.00,  'kg',      3.00, 12.00),
('Chile serrano',   'Verdura',  1.50,  'kg',      1.00, 40.00),
('Pollo entero',    'Proteína', 12.00, 'kg',      5.00, 65.00),
('Carne de res',    'Proteína', 4.00,  'kg',      5.00, 120.00),
('Arroz',           'Cereal',   15.00, 'kg',      5.00, 22.00),
('Frijol negro',    'Legumbre', 8.00,  'kg',      3.00, 28.00),
('Aceite vegetal',  'Aceite',   3.00,  'L',       2.00, 45.00),
('Sal de mesa',     'Condim.',  2.00,  'kg',      1.00, 10.00),
('Tortillas',       'Cereal',   3.00,  'kg',      2.00, 18.00),
('Agua purificada', 'Bebida',   19.00, 'garrafón',5.00, 25.00),
('Fideos',          'Cereal',   4.00,  'kg',      2.00, 20.00);

-- 4. Productos / Carta
INSERT INTO productos (nombre, precio, categoria, descripcion) VALUES
('Comida corrida completa', 90.00, 'Menú',   'Sopa, guisado, arroz, frijoles, tortillas y agua'),
('Media comida',            55.00, 'Menú',   'Guisado, arroz y tortillas'),
('Solo guisado',            65.00, 'Plato',  'Guisado del día con tortillas'),
('Sopa del día',            25.00, 'Plato',  'Sopa de temporada'),
('Agua fresca',             20.00, 'Bebida', 'Agua del día: jamaica, limón, horchata'),
('Postre del día',          20.00, 'Postre', 'Postre de temporada'),
('Orden de tortillas',      10.00, 'Extra',  'Paquete de 5 tortillas'),
('Porciones para llevar',   80.00, 'Llevar', 'Comida completa para llevar en contenedor');

-- 5. Inversiones
INSERT INTO inversiones (concepto, categoria, fecha, monto) VALUES
('Estufa industrial 6 quemadores', 'Equipo',      '2026-08-15', 8500.00),
('Refrigerador comercial',         'Equipo',      '2026-08-20', 12000.00),
('Utensilios de cocina',           'Utensilios',  '2026-08-22', 2800.00),
('Remodelación cocina',            'Instalación', '2026-09-01', 5500.00),
('Contenedores y desechables',     'Insumos',     '2026-09-05', 1200.00),
('Letrero exterior',               'Marketing',   '2026-09-10', 900.00),
('Licuadora industrial',           'Equipo',      '2026-09-12', 3200.00);

-- 6. Movimientos Recientes
INSERT INTO movimientos (tipo, concepto, categoria, fecha, monto) VALUES
('salida',  'Gas',                      'Servicios', '2026-09-21', 220.00),
('salida',  'Compra de verduras',        'Insumos',   '2026-09-21', 380.00),
('entrada', 'Pedidos para llevar',       'Ventas',    '2026-09-21', 640.00),
('entrada', 'Ventas mostrador mañana',   'Ventas',    '2026-09-21', 1850.00),
('salida',  'Sueldo ayudante',           'Nómina',    '2026-09-20', 300.00),
('salida',  'Carne y pollo',             'Insumos',   '2026-09-20', 730.00),
('entrada', 'Ventas mostrador tarde',    'Ventas',    '2026-09-20', 2400.00),
('entrada', 'Pedidos para llevar',       'Pedidos',   '2026-09-20', 820.00);
