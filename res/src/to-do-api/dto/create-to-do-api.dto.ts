import { IsNotEmpty, IsString } from "class-validator";

export class CreateToDoApiDto {
    @IsNotEmpty()
    @IsString()
    title:string;
}