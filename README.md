# Stock Management System Backend

Este es el backend para el sistema de gestión de stock.

## Despliegue en Railway

El backend está configurado para desplegarse automáticamente en Railway.

### Variables de entorno requeridas:

- `DB_HOST`: Host de la base de datos PostgreSQL
- `DB_PORT`: Puerto de la base de datos
- `DB_USER`: Usuario de la base de datos
- `DB_PASSWORD`: Contraseña de la base de datos
- `DB_NAME`: Nombre de la base de datos
- `PORT`: Puerto del servidor (Railway lo asigna automáticamente)

### Configuración automática:

1. La aplicación sincroniza automáticamente las tablas con `sequelize.sync({ alter: true })`
2. Utiliza el puerto asignado por Railway mediante `process.env.PORT`
3. Configurado para producción con `railway.toml`

### API Endpoints:

- `/api/insumos` - Gestión de insumos
- `/api/productos` - Gestión de productos
- `/api/producciones` - Gestión de producciones
- `/api/ventas` - Gestión de ventas
