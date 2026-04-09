import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { HttpModule } from '@nestjs/axios';
import { StatisticsModule } from './statiscs/statistics.module';



@Module({
  imports: [AuthModule, HttpModule,StatisticsModule],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
