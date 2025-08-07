import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable('audit_trail', {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      drone_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'drones',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      battery_level_in_percentage: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          min: 0,
          max: 100,
        },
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

    // Add index for the foreign key
    await queryInterface.addIndex('audit_trail', ['drone_id']);
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable('audit_trail');
  },
};