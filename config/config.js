import dotenv from 'dotenv';
dotenv.config();

// Railway proporciona DATABASE_URL automáticamente
const databaseUrl = process.env.DATABASE_URL;

console.log('🔍 Debug configuración de base de datos:');
console.log('- DATABASE_URL existe:', !!databaseUrl);
console.log('- NODE_ENV:', process.env.NODE_ENV);

export const config = {
  // SIEMPRE usar DATABASE_URL si existe (Railway)
  ...(databaseUrl ? { 
    url: databaseUrl,
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  } : {
    // Solo para desarrollo local sin DATABASE_URL
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres'
  }),
  logging: process.env.NODE_ENV === 'production' ? false : console.log
};

console.log('📝 Configuración final:', databaseUrl ? 'Usando DATABASE_URL (Railway)' : 'Usando variables individuales (Local)');
