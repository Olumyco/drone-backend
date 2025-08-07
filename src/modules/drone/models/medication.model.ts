import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Index, Model, PrimaryKey, Table } from 'sequelize-typescript';
import { DroneModel } from './drone.model';


@Table({
  tableName: 'medications',
  modelName: 'MedicationModel',
  underscored: true,
  freezeTableName: true
})
export class MedicationModel extends Model<MedicationModel> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id: string;

  @Index
  @ForeignKey(() => DroneModel)
  @AllowNull(false)
  @Column(DataType.UUID)
  droneId: string; 

  @AllowNull(false)
  @Column
  name: string;

  @AllowNull(false)
  @Column
  weightInGram: number;

  @AllowNull(false)
  @Column
  code: string;

  @AllowNull(false)
  @Column
  imageFilename: string;

  @BelongsTo(() => DroneModel, { foreignKey: 'droneId' })
  drone: DroneModel;
}
