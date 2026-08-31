import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_SERVICE',
        transport: Transport.TCP,
        options: { host: 'localhost', port: 3011 },
      },
      {
        name: 'STORES_SERVICE',
        transport: Transport.TCP,
        options: { host: 'localhost', port: 3012 },
      },
    ]),
  ],
  controllers: [AppController],
})
export class AppModule {}
