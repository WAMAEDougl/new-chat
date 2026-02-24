import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChartGateway } from './chart/chart.gateway';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, ChartGateway],
})
export class AppModule {}
