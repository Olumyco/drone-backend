import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateDroneDto, CreateMedicationDto } from './dto/drone.dto';
import { DroneRepository } from './repositories/drone.repository';
import { Transaction } from 'sequelize';
import constants from 'src/common/utils/constants';
import { State } from './interfaces/drone.interface';
import { MedicationRepository } from './repositories/medication.repository';
import { MedicationModel } from './models/medication.model';
import { DroneModel } from './models/drone.model';
import { AuditTrailRepository } from '../audit-trail/repositories/audit-trail.repository';
import { AuditTrailService } from '../audit-trail/audit-trail.service';


@Injectable()
export class DroneService {
  constructor(
    private readonly droneRepository: DroneRepository,
    private readonly medicationRepository: MedicationRepository,
    private readonly auditTrailService: AuditTrailService
  ) {}

  async create(data: CreateDroneDto, transaction: Transaction) {
    const { batteryCapacityInPercentage, state } = data;

    if (batteryCapacityInPercentage === constants.MIN_LOADING_BATTERY_CAPACITY && state === State.LOADING ) {
      throw new BadRequestException('Invalid operation');
    }

    return await this.droneRepository.create(data, transaction);
  }

  async loadMedication(data: CreateMedicationDto, transaction) {
    const drone = await this.droneRepository.findById(data.droneId);

    if (!drone) throw new BadRequestException('No drone found!');

    if (data.weightInGram > drone.weightLimitInGram) throw new BadRequestException('Invalid operation. Drone cannot carry beyond its weight limit');

    return await this.medicationRepository.create(data, transaction);
  }

  async getDrones() {
    return await this.droneRepository.findAll({}, { include: [MedicationModel] });
  }

  async getLoadedMedications() {
    return await this.medicationRepository.findAll({}, { include: [DroneModel] });
  }

  // This is a simple implementation... scaling and optimizing it would involve batching it and queuing it (batch processing and job queue)
  async handleBatteryLevelCheck(transaction) {
    const drones = await this.droneRepository.findAll();

    const droneAudits = drones.map(drone => {
      const payload = {
        droneId: drone.id,
        batteryLevelInPercentage: drone.batteryCapacityInPercentage
      };

      return payload;
    });

    await this.auditTrailService.bulkCreate(droneAudits, transaction);
  }

}
