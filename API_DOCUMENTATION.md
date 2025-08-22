# Stock Management API

Este proyecto proporciona una API completa para la gestión de stock, incluyendo insumos, productos, ventas y producción.

## Estructura del Proyecto

```
backend/
├── app.js                 # Configuración principal de la aplicación
├── dtos/                  # Data Transfer Objects
│   ├── insumoDto.js
│   ├── productoDto.js
│   ├── ventaDto.js
│   └── produccionDto.js
├── interfaces/            # Interfaces para repositorios y servicios
│   ├── insumoInterface.js
│   ├── productoInterface.js
│   ├── ventaInterface.js
│   └── produccionInterface.js
├── repositories/          # Capa de acceso a datos
│   ├── insumoRepository.js
│   ├── productoRepository.js
│   ├── ventaRepository.js
│   └── produccionRepository.js
├── services/              # Lógica de negocio
│   ├── insumoService.js
│   ├── productoService.js
│   ├── ventaService.js
│   └── produccionService.js
├── controllers/           # Controladores HTTP
│   ├── insumoController.js
│   ├── productoController.js
│   ├── ventaController.js
│   └── produccionController.js
└── routes/                # Definición de rutas
    ├── index.js
    ├── insumoRoutes.js
    ├── productoRoutes.js
    ├── ventaRoutes.js
    └── produccionRoutes.js
```

## API Endpoints

### Insumos (`/api/insumos`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Obtener todos los insumos |
| GET | `/:id` | Obtener un insumo específico |
| POST | `/` | Crear un nuevo insumo |
| PUT | `/:id` | Actualizar un insumo |
| DELETE | `/:id` | Eliminar un insumo |
| GET | `/stock/low?min=5` | Obtener insumos con stock bajo |
| PATCH | `/:id/stock` | Actualizar stock de un insumo |

#### Ejemplo de creación de insumo:
```json
POST /api/insumos
{
  "nombre": "Harina",
  "cantidad": 50,
  "unidad": "kg",
  "precio_unitario": 2.5
}
```

#### Ejemplo de actualización de stock:
```json
PATCH /api/insumos/1/stock
{
  "quantity": 10,
  "operation": "add"  // o "subtract"
}
```

### Productos (`/api/productos`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Obtener todos los productos |
| GET | `/:id` | Obtener un producto específico |
| POST | `/` | Crear un nuevo producto |
| PUT | `/:id` | Actualizar un producto |
| DELETE | `/:id` | Eliminar un producto |
| GET | `/stock/low?min=5` | Obtener productos con stock bajo |
| PATCH | `/:id/stock` | Actualizar stock de un producto |
| GET | `/insumo/:insumoId` | Obtener productos que usan un insumo específico |

#### Ejemplo de creación de producto:
```json
POST /api/productos
{
  "nombre": "Pan",
  "cantidad": 20,
  "unidad": "unidades",
  "precio_venta": 5.0,
  "insumos_ids": [1, 2, 3]
}
```

### Ventas (`/api/ventas`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Obtener todas las ventas |
| GET | `/:id` | Obtener una venta específica |
| POST | `/` | Crear una nueva venta |
| PUT | `/:id` | Actualizar una venta |
| DELETE | `/:id` | Eliminar una venta |
| GET | `/producto/:productoId` | Obtener ventas de un producto específico |
| GET | `/fecha?start=2023-01-01&end=2023-12-31` | Obtener ventas por rango de fechas |
| GET | `/reportes?start=2023-01-01&end=2023-12-31` | Generar reporte de ventas |
| GET | `/ingresos?start=2023-01-01&end=2023-12-31` | Calcular ingresos totales |

#### Ejemplo de creación de venta:
```json
POST /api/ventas
{
  "producto_id": 1,
  "cantidad": 5,
  "precio_unitario": 5.0,
  "fecha": "2023-07-05T10:00:00.000Z"
}
```

### Producciones (`/api/producciones`)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Obtener todas las producciones |
| GET | `/:id` | Obtener una producción específica |
| POST | `/` | Crear una nueva producción |
| PUT | `/:id` | Actualizar una producción |
| DELETE | `/:id` | Eliminar una producción |
| GET | `/producto/:productoId` | Obtener producciones de un producto específico |
| GET | `/fecha?start=2023-01-01&end=2023-12-31` | Obtener producciones por rango de fechas |
| GET | `/reportes?start=2023-01-01&end=2023-12-31` | Generar reporte de producción |
| GET | `/total?start=2023-01-01&end=2023-12-31` | Calcular producción total |

#### Ejemplo de creación de producción:
```json
POST /api/producciones
{
  "nombre_producto": "Pan",
  "cantidad_producida": 50,
  "unidad_producto": "unidades",
  "producto_id": 1,
  "fecha": "2023-07-05T08:00:00.000Z",
  "insumos_usados": [
    {
      "insumo_id": 1,
      "cantidad_usada": 25.0
    },
    {
      "insumo_id": 2,
      "cantidad_usada": 5.0
    }
  ]
}
```

**Nota**: El campo `insumos_usados` es opcional. Si se proporciona:
- Debe contener solo insumos que estén en la lista `insumos_ids` del producto
- Se verificará que hay suficiente stock de cada insumo
- Se descontarán automáticamente las cantidades especificadas del stock de insumos
- Se aumentará el stock del producto producido

## Características Principales

### 1. Arquitectura en Capas
- **DTOs**: Validación y transferencia de datos
- **Interfaces**: Contratos para repositorios y servicios
- **Repositories**: Acceso a datos y operaciones de base de datos
- **Services**: Lógica de negocio
- **Controllers**: Manejo de peticiones HTTP
- **Routes**: Definición de endpoints

### 2. Gestión Automática de Stock
- Las ventas automáticamente reducen el stock de productos
- Las producciones automáticamente incrementan el stock de productos
- Validaciones para evitar ventas sin stock suficiente

### 3. Validación de Datos
- Validación automática en los DTOs
- Mensajes de error descriptivos
- Validación de tipos de datos y rangos

### 4. Reportes y Análisis
- Reportes de ventas por período
- Reportes de producción por período
- Cálculo de ingresos totales
- Alertas de stock bajo

### 5. Relaciones entre Entidades
- Productos pueden incluir múltiples insumos
- Ventas están relacionadas con productos
- Producciones están relacionadas con productos

## Respuestas de la API

Todas las respuestas siguen el formato estándar:

```json
{
  "success": true,
  "data": {...},
  "message": "Descripción de la operación"
}
```

En caso de error:
```json
{
  "success": false,
  "message": "Descripción del error"
}
```

## Códigos de Estado HTTP

- `200`: Operación exitosa
- `201`: Recurso creado exitosamente
- `400`: Error en los datos enviados
- `404`: Recurso no encontrado
- `500`: Error interno del servidor
