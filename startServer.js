import app from './app.js';
import sequelizeConfig from './config/sequelizeConfig.js';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 3001;

sequelizeConfig.sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
  });
}).catch((error) => {
  console.error('Error al conectar con la base de datos:', error);
  process.exit(1);
});
