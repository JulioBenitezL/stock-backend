export default (sequelize, DataTypes) => {
  const Venta = sequelize.define('Venta', {
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    cantidad: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    precio_unitario: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    fecha: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  });

  Venta.associate = models => {
    Venta.belongsTo(models.Producto, { foreignKey: 'producto_id' });
  };

  return Venta;
};
