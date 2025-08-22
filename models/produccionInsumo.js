export default (sequelize, DataTypes) => {
  const ProduccionInsumo = sequelize.define('ProduccionInsumo', {
    produccion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Produccions',
        key: 'id'
      }
    },
    insumo_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Insumos',
        key: 'id'
      }
    },
    cantidad_utilizada: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        min: 0.01
      }
    }
  });

  ProduccionInsumo.associate = models => {
    ProduccionInsumo.belongsTo(models.Produccion, { 
      foreignKey: 'produccion_id',
      as: 'produccion'
    });
    ProduccionInsumo.belongsTo(models.Insumo, { 
      foreignKey: 'insumo_id',
      as: 'insumo'
    });
  };

  return ProduccionInsumo;
};
