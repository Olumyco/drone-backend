import { QueryInterface, DataTypes } from 'sequelize';
import { ModelWeightType, State } from 'src/modules/drone/interfaces/drone.interface';

module.exports = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable('drones', {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      serial_number: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      model: {
        type: DataTypes.ENUM(...Object.values(ModelWeightType)),
        allowNull: false,
      },
      weight_limit_in_gram: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      battery_capacity_in_percentage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0,
          max: 100,
        },
      },
      state: {
        type: DataTypes.ENUM(...Object.values(State)),
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    });

    await queryInterface.addIndex('drones', ['serial_number'], {
      unique: true,
      name: 'drones_serial_number_unique',
    });
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable('drones');
  },
};