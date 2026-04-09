import { Module } from "@nestjs/common";
import { StatisticsService } from "./statisticsService";
import { StatisticsController } from "./statisticsController";
import { JwtModule } from "@nestjs/jwt";
import { jwtConstants } from "src/auth/constants";
import { PrismaService } from "src/prisma/prisma.service";



@Module({
    imports:[JwtModule.register({
        global:true,
        secret:jwtConstants.secret,
        signOptions:{expiresIn:'60s'},
    })],
  controllers: [StatisticsController],
  providers: [StatisticsService, PrismaService],
})
export class StatisticsModule {}