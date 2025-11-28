import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const port = process.env.PORT || 3002;
  await app.listen(port);
  console.log(`HTTP server ${port} portda ishlayapti`);

  
  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'order_queue',
      queueOptions: { durable: true },
    },
  });

  await app.startAllMicroservices();
  console.log(`ORDER SERVICE RMQ orqali ishlayapti`);
}

bootstrap();