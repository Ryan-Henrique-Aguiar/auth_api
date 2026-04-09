import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDTO, SignUpDTO } from './dtos/auth';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor (private prismaService: PrismaService, private jwtService: JwtService){}
    async signup(data: SignUpDTO){
        const userAlreadyExists =  await this.prismaService.user.findUnique({
            where:{
                cpf:data.cpf
            }
        })
        if(userAlreadyExists){
            throw new UnauthorizedException('User already existis')
        }
        const hashedPassword = await bcrypt.hash(data.password,10)

        const user = await this.prismaService.user.create({data:{
            ...data,
            password:hashedPassword
        }})
        console.log({data})
        return {
            id: user.id,
            name: user.name
        };
    }
    async signin(data: SignInDTO){
        const user = await this.prismaService.user.findUnique({
            where: {
                cpf: data.cpf,
            }
        })

        if(!user){
            throw new UnauthorizedException ('Invalid credentials')
        }
        const passwordMatch = await bcrypt.compare(data.password, user.password);

        if(! passwordMatch){
            throw new UnauthorizedException('Invalid credentials')
        }
        
        await this.prismaService.loginLog.create({
            data: {
                userId: user.id,
                cpf: user.cpf
            }
        });
                    

        return{
            id: user.id,
            name: user.name
        } ;
    }
    
    
    async getToken(uraName: string) {
    // Cria um payload que identifica que quem está usando é a URA
    const payload = { 
        sub: uraName, 
        role: 'URA_SERVICE',
        description: 'Acesso permanente para o Shell Script'
    };

    // Gerar Token
    const token = await this.jwtService.signAsync(payload, {
        expiresIn: '1y'
    });

    return {
        accessToken: token
    };
}
}
