import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      transport: Transport.TCP,
      options: { host: '0.0.0.0', port: 3011 },
    },
  );
  await app.listen();
  console.log('🚀 auth-service microservice is listening on port 3011');
}
bootstrap();
