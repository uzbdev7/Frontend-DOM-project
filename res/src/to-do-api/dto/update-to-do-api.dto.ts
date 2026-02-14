import { PartialType } from '@nestjs/mapped-types';
import { CreateToDoApiDto } from './create-to-do-api.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { TodoStatus } from 'generated/prisma';

export class UpdateToDoApiDto extends PartialType(CreateToDoApiDto) {
  @IsOptional()
  @IsEnum(TodoStatus)
  status?: TodoStatus;
}
