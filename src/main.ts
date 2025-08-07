import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { loggerMiddleware } from './common/middleware/logger.middleware';
import * as compression from 'compression';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import * as fs from 'fs';


async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  const port = process.env.PORT;

  app.setGlobalPrefix('/api/v1');

  app.use(compression());

  app.use(loggerMiddleware);

  app.useGlobalFilters(new AllExceptionsFilter());

  const imageStoragePath = `${process.cwd()}${process.env.IMAGE_STORAGE_PATH}`;

  if (!fs.existsSync(imageStoragePath)) fs.mkdirSync(imageStoragePath, { recursive: true });

  await app.listen(port, () => console.log(`App running on port ${port}`));
}

bootstrap();
