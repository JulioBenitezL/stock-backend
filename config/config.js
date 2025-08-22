import dotenv from 'dotenv';
dotenv.config();

// Railway proporciona DATABASE_URL automáticamente
const databaseUrl = process.env.DATABASE_URL;

console.log('🔍 Debug configuración de base de datos:');
console.log('- DATABASE_URL existe:', !!databaseUrl);
console.log('- NODE_ENV:', process.env.NODE_ENV);

export const config = {
  // Si existe DATABASE_URL (Railway), usarla directamente
  ...(databaseUrl ? { 
    url: databaseUrl,
    dialect: 'postgres',
    dialectOptions: {
      ssl: process.env.NODE_ENV === 'production' ? {
        require: true,
        rejectUnauthorized: false
      } : false
    }
  } : {
    // Fallback para desarrollo local
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    dialectOptions: {
      ssl: process.env.NODE_ENV === 'production' ? {
        require: true,
        rejectUnauthorized: false
      } : false
    }
  }),
  logging: process.env.NODE_ENV === 'production' ? false : console.log
};

console.log('📝 Configuración final:', databaseUrl ? 'Usando DATABASE_URL' : 'Usando variables individuales');
