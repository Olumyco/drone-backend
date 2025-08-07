import { Module } from '@nestjs/common';
import { DroneService } from './drone.service';
import { DroneController } from './drone.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { DroneModel } from './models/drone.model';
import { MedicationModel } from './models/medication.model';
import { AuditTrailModule } from '../audit-trail/audit-trail.module';
import { DroneRepository } from './repositories/drone.repository';
import { MedicationRepository } from './repositories/medication.repository';

@Module({
  imports: [SequelizeModule.forFeature([DroneModel, MedicationModel]), AuditTrailModule],
  controllers: [DroneController],
  providers: [DroneService, DroneRepository, MedicationRepository],
  exports: [DroneService]
})
export class DroneModule {}
