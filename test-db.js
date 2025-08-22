import { config } from './config/config.js';
import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

console.log('🔧 Testing database connection...');
console.log('Environment variables:');
console.log('- DATABASE_URL exists:', !!process.env.DATABASE_URL);
console.log('- NODE_ENV:', process.env.NODE_ENV);
console.log('- Config:', JSON.stringify({
  ...config,
  url: config.url ? '[URL_HIDDEN]' : undefined
}, null, 2));

const sequelize = config.url 
  ? new Sequelize(config.url, config)
  : new Sequelize(config.database, config.username, config.password, config);

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Connection has been established successfully.');
    await sequelize.close();
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message,
      original: error.original?.message
    });
  }
}

testConnection();
