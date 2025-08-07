import { ModelRepository } from 'src/shared/database/repository/model.repository';
import { Injectable } from '@nestjs/common';
import { MedicationModel } from '../models/medication.model';

@Injectable()
export class MedicationRepository extends ModelRepository<MedicationModel> {
  constructor() {
    super(MedicationModel);
  }
}
