import { Module } from '@nestjs/common';
import { ToDoApiService } from './to-do-api.service';
import { ToDoApiController } from './to-do-api.controller'; 
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule], 
  controllers: [ToDoApiController],
  providers: [ToDoApiService],
})
export class ToDoApiModule {}