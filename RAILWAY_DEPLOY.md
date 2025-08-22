# Railway Deployment Guide

## Pasos para desplegar en Railway:

### 1. Preparar el repositorio
```bash
cd backend
git add .
git commit -m "Fix Railway database configuration"
git push
```

### 2. Crear proyecto en Railway
1. Ve a [railway.app](https://railway.app)
2. Conecta tu cuenta de GitHub
3. Crea un nuevo proyecto
4. Selecciona "Deploy from GitHub repo"

### 3. Configurar base de datos
1. En tu proyecto de Railway, haz clic en "+ New"
2. Selecciona "Database" > "PostgreSQL"
3. Railway creará automáticamente la variable `DATABASE_URL`

### 4. Variables de entorno automáticas
Railway configurará automáticamente:
- `DATABASE_URL` (URL completa de PostgreSQL)
- `RAILWAY_ENVIRONMENT=production`
- `PORT` (puerto asignado por Railway)

### 5. NO configurar variables individuales
❌ NO agregues estas variables (Railway usa DATABASE_URL):
- DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME

✅ Railway detectará automáticamente la configuración desde DATABASE_URL

### 6. Deploy
1. Conecta tu repositorio
2. Railway detectará automáticamente que es una app Node.js
3. Utilizará el `railway.toml` para la configuración
4. El deploy comenzará automáticamente

### 7. Verificar deployment
- Ve a la URL proporcionada por Railway
- Verifica el endpoint `/health`
- Revisa los logs en el dashboard de Railway

## Endpoints disponibles después del deploy:

- `GET /` - Información de la API
- `GET /health` - Health check
- `GET /api/insumos` - Listar insumos
- `POST /api/insumos` - Crear insumo
- `GET /api/productos` - Listar productos  
- `POST /api/productos` - Crear producto
- `GET /api/producciones` - Listar producciones
- `POST /api/producciones` - Crear producción
- `GET /api/ventas` - Listar ventas
- `POST /api/ventas` - Crear venta

## Características del deployment:

✅ Configuración automática de SSL  
✅ Health checks incluidos  
✅ Auto-sync de base de datos  
✅ Logging optimizado para producción  
✅ CORS configurado  
✅ Variables de entorno seguras
