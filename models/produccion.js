export default (sequelize, DataTypes) => {
  const Produccion = sequelize.define('Produccion', {
    nombre_producto: {
      type: DataTypes.STRING,
      allowNull: false
    },
    cantidad_producida: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    unidad_producto: {
      type: DataTypes.STRING,
      defaultValue: 'unidades',
      allowNull: false
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Productos',
        key: 'id'
      }
    }
  });

  Produccion.associate = models => {
    Produccion.belongsTo(models.Producto, { 
      foreignKey: 'producto_id',
      as: 'producto'
    });
    Produccion.hasMany(models.ProduccionInsumo, {
      foreignKey: 'produccion_id',
      as: 'insumos_utilizados'
    });
    Produccion.belongsToMany(models.Insumo, {
      through: models.ProduccionInsumo,
      foreignKey: 'produccion_id',
      otherKey: 'insumo_id',
      as: 'insumos'
    });
  };

  return Produccion;
};