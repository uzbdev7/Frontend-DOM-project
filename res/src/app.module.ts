import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from 'src/prisma/prisa.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ToDoApiController } from './to-do-api/to-do-api.controller';

@Module({
  imports:[PrismaModule],
  controllers: [AppController,ToDoApiController],
  providers: [AppService, PrismaService],
  exports:[PrismaService],
})
export class AppModule {}
