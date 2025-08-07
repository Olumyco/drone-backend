import { Module } from '@nestjs/common';
import { CronService } from './cron.service';
import { ScheduleModule } from '@nestjs/schedule';
import { DroneModule } from 'src/modules/drone/drone.module';


@Module({
  imports: [ScheduleModule.forRoot(), DroneModule],
  providers: [CronService],
})
export class CronModule {}
