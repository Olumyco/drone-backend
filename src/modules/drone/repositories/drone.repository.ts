import { ModelRepository } from 'src/shared/database/repository/model.repository';
import { Injectable } from '@nestjs/common';
import { DroneModel } from '../models/drone.model';

@Injectable()
export class DroneRepository extends ModelRepository<DroneModel> {
  constructor() {
    super(DroneModel);
  }
}
