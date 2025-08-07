import { Module } from '@nestjs/common';
import { AuditTrailService } from './audit-trail.service';
import { AuditTrailRepository } from './repositories/audit-trail.repository';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuditTrailModel } from './model/audit-trail.model';
import { AuditTrailController } from './audit-trail.controller';


@Module({
  imports: [SequelizeModule.forFeature([AuditTrailModel])],
  controllers: [AuditTrailController],
  providers: [AuditTrailService,AuditTrailRepository],
  exports: [AuditTrailService],
})
export class AuditTrailModule {}
