import { Body, Controller, Get, Param, Post, Request, UseGuards } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dtos/auth';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
    
    constructor (private authService: AuthService){}
    
    @UseGuards(AuthGuard)
    @Post ('signup')
    async signup(@Body() body:SignUpDTO) {
        return this.authService.signup(body)

    }
    @UseGuards(AuthGuard)
    @Post ('signin')
    async signin(@Body() body:SignInDTO) {
        return this.authService.signin(body)
        
    }
    @UseGuards(AuthGuard)
    @Get('me')
    async me (@Request() request){
        return request.user;

    }
  @Get('token/:uraName')
    async getToken(@Param('uraName') uraName: string) {
        return this.authService.getToken(uraName);
    }
}
