import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { DroneService } from 'src/modules/drone/drone.service';
import sequelize from '../database/models';


@Injectable()
export class CronService {
    constructor(private readonly droneService: DroneService) {}

    private readonly logger = new Logger(CronService.name);

    @Cron(CronExpression.EVERY_MINUTE)
    async handleBatteryLevelCheckCron() {
        const transaction = await sequelize.transaction();

        try {
            this.logger.debug('Battery level checking cron job');

            await this.droneService.handleBatteryLevelCheck(transaction);

            transaction.commit();
        } catch (err) {
            this.logger.error(err);
             
            await transaction.rollback();

            throw err;
        }
    }
}
