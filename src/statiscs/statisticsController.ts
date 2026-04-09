import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { StatisticsService } from "./statisticsService";


@Controller('statistics')
export class StatisticsController{
    constructor (private statistscsService: StatisticsService){}

    @Get('/:ddd/:number')
    async getToken(
        @Param('ddd') ddd: string,
        @Param('number', ParseIntPipe) celnumber: string
    ) {
        const response = await this.statistscsService.getInfoByDDD(ddd, celnumber);
        return response;
        }
}