import { Controller, Get, Post, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { DroneService } from './drone.service';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';
import { CreateDroneDto, CreateMedicationDto } from './dto/drone.dto';
import { Transaction } from 'sequelize';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerConfig } from 'src/common/configs/multer.config';


@Controller('drones')
export class DroneController {
  constructor(private readonly droneService: DroneService) {}

  @Post()
  @ResponseMessage('Drone created successfully')
  create(@Body() body: CreateDroneDto, transaction: Transaction) {
    return this.droneService.create(body, transaction);
  }

  @Post('load-medication')
  @ResponseMessage('Medication loaded successfully')
  loadMedication(@Body() body: CreateMedicationDto, transaction: Transaction) {
    return this.droneService.loadMedication(body, transaction);
  }

  @Get()
  getDrones() {
    return this.droneService.getDrones();
  }

  @Get('loaded-medications')
  getLoadedMedications() {
    return this.droneService.getLoadedMedications();
  }

  @Post('upload/image')
  @UseInterceptors(FileInterceptor('image', multerConfig))
  uploadImage(@UploadedFile() file: Express.Multer.File) {
    return {
      message: 'Image uploaded successfully',
      filename: file.filename,
      path: file.path,
    };
  }
}
