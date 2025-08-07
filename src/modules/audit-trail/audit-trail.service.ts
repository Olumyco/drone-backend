import { Injectable } from '@nestjs/common';
import { AuditTrailRepository } from './repositories/audit-trail.repository';
import { Transaction } from 'sequelize';
import { DroneModel } from '../drone/models/drone.model';
import { IAuditTrail } from './interfaces/audit-trail.interface';

@Injectable()
export class AuditTrailService {
  constructor(private readonly auditTrailRepository: AuditTrailRepository){}

  async create(data: IAuditTrail, transaction: Transaction) {
      await this.auditTrailRepository.create(data, transaction);
  }

  async bulkCreate(data: IAuditTrail[], transaction: Transaction) {
    await this.auditTrailRepository.bulkCreate(data, transaction);
  }

  async get(){
    return await this.auditTrailRepository.findAll({}, { include: DroneModel });
  }
}
