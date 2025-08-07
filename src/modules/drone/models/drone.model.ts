import { AllowNull, Column, DataType, Default, HasMany, Model, PrimaryKey, Table } from 'sequelize-typescript';
import { ModelWeightType, State } from '../interfaces/drone.interface';
import { MedicationModel } from './medication.model';

@Table({
  tableName: 'drones',
  modelName: 'DroneModel',
  underscored: true,
  freezeTableName: true
})
export class DroneModel extends Model<DroneModel> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @AllowNull(false)
  @Column
  serialNumber: string;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(ModelWeightType)))
  model: ModelWeightType;

  @AllowNull(false)
  @Column
  weightLimitInGram: number;

  @AllowNull(false)
  @Column
  batteryCapacityInPercentage: number;

  @AllowNull(false)
  @Column(DataType.ENUM(...Object.values(State)))
  state: State;

  @HasMany(() => MedicationModel, { foreignKey: 'droneId' })
  medication: MedicationModel[];
}
