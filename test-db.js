import { config } from './config/config.js';
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔧 Testing database connection...');
console.log('Environment variables:');
console.log('- DATABASE_URL exists:', !!process.env.DATABASE_URL);
console.log('- NODE_ENV:', process.env.NODE_ENV);

if (process.env.DATABASE_URL) {
  console.log('- DATABASE_URL preview:', process.env.DATABASE_URL.substring(0, 30) + '...');
  console.log('✅ Using DATABASE_URL (Railway mode)');
} else {
  console.log('- DB_HOST:', process.env.DB_HOST);
  console.log('- DB_PORT:', process.env.DB_PORT);
  console.log('- DB_NAME:', process.env.DB_NAME);
  console.log('🔄 Using individual variables (Local mode)');
}

console.log('- Config has URL:', !!config.url);
console.log('- Config dialect:', config.dialect);

const sequelize = config.url 
  ? new Sequelize(config.url, config)
  : new Sequelize(config.database, config.username, config.password, config);

async function testConnection() {
  try {
    console.log('🔌 Attempting to connect...');
    await sequelize.authenticate();
    console.log('✅ Connection has been established successfully.');
    await sequelize.close();
    console.log('🔐 Connection closed.');
  } catch (error) {
    console.error('❌ Unable to connect to the database:');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    if (error.original) {
      console.error('Original error:', error.original.message);
    }
  }
}

testConnection();
