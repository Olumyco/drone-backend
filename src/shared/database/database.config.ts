import { ConfigModule, ConfigService } from "@nestjs/config";
import { SequelizeModuleAsyncOptions } from "@nestjs/sequelize";


export const databaseConfig: SequelizeModuleAsyncOptions = {
    imports: [ConfigModule],
    useFactory: (configService: ConfigService) => ({
      dialect: 'sqlite',
      storage: `${process.cwd()}${configService.get<string>('dbStoragePath')}/${configService.get<string>('dbName')}`,
      autoLoadModels: true,
      synchronize: false
    }),
    inject: [ConfigService]
};