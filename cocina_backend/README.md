# Cocina Económica — Backend API (NestJS + PostgreSQL)

API REST modular para el sistema de gestión de Cocina Económica.

---

## 🚀 Requisitos

- Node.js 18+
- PostgreSQL 14+

---

## ⚙️ Configuración (`.env`)

Copia o edita el archivo `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=cocina_db
DB_SYNC=false
```

---

## 🛠️ Comandos

```bash
# Instalar dependencias
npm install

# Compilar proyecto
npm run build

# Iniciar en modo desarrollo con recarga en vivo
npm run start:dev

# Iniciar en modo producción
npm run start:prod
```

---

## 📡 Endpoints Disponibles (`/api`)

### 1. Resumen (`/api/resumen`)
- `GET /api/resumen` — Resumen consolidado del día, acumulados, últimos movimientos y menú activo.

### 2. Movimientos (`/api/movimientos`)
- `GET /api/movimientos` — Listar movimientos (Filtros: `?tipo=entrada|salida&fecha=YYYY-MM-DD`).
- `GET /api/movimientos/totales` — Total de entradas, salidas y balance neto.
- `GET /api/movimientos/:id` — Detalle de un movimiento.
- `POST /api/movimientos` — Registrar nuevo movimiento.
- `DELETE /api/movimientos/:id` — Eliminar movimiento.

### 3. Platillos y Menú del Día (`/api/platillos`)
- `GET /api/platillos` — Listar platillos (Filtro: `?disponibleHoy=true`).
- `GET /api/platillos/:id` — Detalle de platillo.
- `POST /api/platillos` — Crear nuevo platillo.
- `PUT /api/platillos/:id` — Actualizar platillo.
- `PATCH /api/platillos/:id/toggle` — Alternar disponibilidad diaria (On/Off).
- `DELETE /api/platillos/:id` — Eliminar platillo.

### 4. Inventario (`/api/inventario`)
- `GET /api/inventario` — Listar insumos (Filtro: `?categoria=Verdura`).
- `GET /api/inventario/stats` — Alertas de stock bajo, artículos críticos y valor total.
- `GET /api/inventario/:id` — Detalle de insumo.
- `POST /api/inventario` — Registrar nuevo insumo.
- `PUT /api/inventario/:id` — Actualizar insumo.
- `PATCH /api/inventario/:id/ajustar-stock` — Ajuste rápido `+ / -` de existencias (`{ "delta": 1 }` o `{ "delta": -1 }`).
- `DELETE /api/inventario/:id` — Eliminar insumo.

### 5. Productos y Carta (`/api/productos`)
- `GET /api/productos` — Listar catálogo de la carta (Filtro: `?categoria=Menú`).
- `POST /api/productos` — Registrar nuevo producto.
- `PUT /api/productos/:id` — Actualizar producto.
- `DELETE /api/productos/:id` — Eliminar producto.

### 6. Inversiones (`/api/inversiones`)
- `GET /api/inversiones` — Listar inversiones y activos.
- `GET /api/inversiones/totales` — Total invertido y desglose porcentual por categoría.
- `POST /api/inversiones` — Registrar inversión.
- `PUT /api/inversiones/:id` — Actualizar inversión.
- `DELETE /api/inversiones/:id` — Eliminar inversión.
