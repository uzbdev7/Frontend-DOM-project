import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // DTO validation
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // CORS (frontend bilan ishlash uchun)
  app.enableCors();

  const port = process.env.PORT || 3003;
  await app.listen(port);

  console.log(`Server running on http://localhost:${port}`);
}

bootstrap();