import { Sequelize, DataTypes } from 'sequelize';
import { config } from '../config/config.js';

import InsumoModel from './insumo.js';
import ProductoModel from './producto.js';
import ProduccionModel from './produccion.js';
import ProduccionInsumoModel from './produccionInsumo.js';
import VentaModel from './venta.js';

// Crear conexión de Sequelize basada en la configuración
const sequelize = config.url 
  ? new Sequelize(config.url, config)
  : new Sequelize(config.database, config.username, config.password, config);

const Insumo = InsumoModel(sequelize, DataTypes);
const Producto = ProductoModel(sequelize, DataTypes);
const Produccion = ProduccionModel(sequelize, DataTypes);
const ProduccionInsumo = ProduccionInsumoModel(sequelize, DataTypes);
const Venta = VentaModel(sequelize, DataTypes);

// Crear objeto con todos los modelos
const models = {
  Insumo,
  Producto,
  Produccion,
  ProduccionInsumo,
  Venta
};

// Configurar asociaciones pasando todos los modelos
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

export {
  sequelize,
  Sequelize,
  Insumo,
  Producto,
  Produccion,
  ProduccionInsumo,
  Venta
};
