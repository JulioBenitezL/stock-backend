export default (sequelize, DataTypes) => {
  const Insumo = sequelize.define('Insumo', {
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
    precio_unitario: {
      type: DataTypes.FLOAT,
      allowNull: true
    }
  });

  Insumo.associate = models => {
    Insumo.hasMany(models.ProduccionInsumo, {
      foreignKey: 'insumo_id',
      as: 'producciones_utilizadas'
    });
    Insumo.belongsToMany(models.Produccion, {
      through: models.ProduccionInsumo,
      foreignKey: 'insumo_id',
      otherKey: 'produccion_id',
      as: 'producciones'
    });
  };

  return Insumo;
};
