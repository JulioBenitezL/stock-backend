import app from './app.js';
import sequelizeConfig from './config/sequelizeConfig.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3001;

console.log('🔧 Configuración de entorno:');
console.log('- NODE_ENV:', process.env.NODE_ENV);
console.log('- PORT:', PORT);
console.log('- DATABASE_URL existe:', !!process.env.DATABASE_URL);
if (process.env.DATABASE_URL) {
  console.log('- DATABASE_URL preview:', process.env.DATABASE_URL.substring(0, 20) + '...');
} else {
  console.log('- Variables DB individuales:', {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: !!process.env.DB_USER,
    password: !!process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });
}

console.log('🚀 Intentando conectar a la base de datos...');

// Probar conexión antes de sync
sequelizeConfig.sequelize.authenticate()
  .then(() => {
    console.log('✅ Autenticación de base de datos exitosa');
    return sequelizeConfig.sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ Sincronización de base de datos exitosa');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🌐 Servidor corriendo en puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Error al conectar con la base de datos:', error.message);
    console.error('Tipo de error:', error.constructor.name);
    console.error('Detalles completos:', error);
    process.exit(1);
  });
