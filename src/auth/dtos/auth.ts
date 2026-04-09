import { IsNotEmpty } from "class-validator"

export class SignUpDTO{
    @IsNotEmpty()
    name: string

    @IsNotEmpty()
    cpf: string

    @IsNotEmpty()
    password: string
}
export class SignInDTO{
    @IsNotEmpty()
    cpf: string
    @IsNotEmpty()
    password: string
}