import { Module } from '@nestjs/common';
import { PrismaService } from './prisa.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
