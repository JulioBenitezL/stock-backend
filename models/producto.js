export default (sequelize, DataTypes) => {
  const Producto = sequelize.define('Producto', {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    cantidad: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
      allowNull: false
    },
    unidad: {
      type: DataTypes.STRING,
      allowNull: false
    },
    precio_venta: {
      type: DataTypes.FLOAT,
      allowNull: true
    },
    insumos_ids: {
      type: DataTypes.JSON,
      defaultValue: [],
      allowNull: false,
      comment: 'Lista de IDs de insumos que utiliza este producto'
    }
  });

    Producto.associate = models => {
    Producto.hasMany(models.Venta, { foreignKey: 'producto_id' });
    Producto.hasMany(models.Produccion, { 
      foreignKey: 'producto_id',
      as: 'producciones'
    });
  };

  Producto.associate = models => {
    Producto.hasMany(models.Venta, { foreignKey: 'producto_id' });
  };

  return Producto;
};
