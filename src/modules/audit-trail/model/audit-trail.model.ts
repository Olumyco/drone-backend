import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Index, Model, PrimaryKey, Table } from "sequelize-typescript";
import { DroneModel } from "src/modules/drone/models/drone.model";


@Table({
    tableName: "audit_trail",
    modelName: "AuditTrailModel",
    underscored: true,
    freezeTableName: true
})
export class AuditTrailModel extends Model<AuditTrailModel>{
    @PrimaryKey
    @Default(DataType.UUIDV4)
    @Column(DataType.UUID)
    id: string;

    @Index
    @AllowNull(false)
    @ForeignKey(()=> DroneModel)
    @Column
    droneId: string; 

    @AllowNull(false)
    @Column
    batteryLevelInPercentage: string;

    @BelongsTo(()=> DroneModel, 'droneId')
    admin: DroneModel;
}