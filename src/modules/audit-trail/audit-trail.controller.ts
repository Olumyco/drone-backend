import { Controller, Get } from '@nestjs/common';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { AuditTrailService } from './audit-trail.service';


@Controller('audit-trail')
export class AuditTrailController {
    constructor(private readonly auditTrailService: AuditTrailService) {}

    @Get()
    @ResponseMessage('Audit Trail list')
    async getAuditTrail(){
        return await this.auditTrailService.get();
    }
}
