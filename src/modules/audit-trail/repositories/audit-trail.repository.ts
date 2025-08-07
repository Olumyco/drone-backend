import { ModelRepository } from "src/shared/database/repository/model.repository";
import { Injectable } from "@nestjs/common";
import { AuditTrailModel } from "../model/audit-trail.model";



@Injectable()
export class AuditTrailRepository extends ModelRepository<AuditTrailModel> {
    constructor() {
        super(AuditTrailModel);
    }
}