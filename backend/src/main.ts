import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { join } from 'path';
import express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: [
      'http://localhost:5173',
      'https://conducting-pro-perspective-wave.trycloudflare.com',
    ],
  });

  const expressApp = app.getHttpAdapter().getInstance();

  expressApp.use(
    '/uploads',
    express.static(join(process.cwd(), 'uploads')),
  );

  await app.listen(process.env.PORT ?? 4000);
}

bootstrap();
