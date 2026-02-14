import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { ToDoApiService } from './to-do-api.service'; 
import { CreateToDoApiDto } from './dto/create-to-do-api.dto';  
import { UpdateToDoApiDto } from './dto/update-to-do-api.dto'; 

@Controller('to-do')
export class ToDoApiController {
  constructor(private readonly todoService: ToDoApiService) {}

  @Post('create/task')
  create(@Body() createDto: CreateToDoApiDto) {
    return this.todoService.create(createDto);
  }

  @Get('search')
  findAll(
    @Query('search') search?: string,
    @Query('status') status?: 'ALL' | 'ACTIVE' | 'COMPLETED',
  ) {
    return this.todoService.findAll(search, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.todoService.findOne(+id);
  }

  @Patch('edit/task')
  update(@Param('id') id: string, @Body() updateDto: UpdateToDoApiDto) {
    return this.todoService.update(+id, updateDto);
  }

  @Delete('delete/task')
  remove(@Param('id') id: string) {
    return this.todoService.remove(+id);
  }

  @Delete('delete/completed')
  clearCompleted() {
    return this.todoService.clearCompleted();
  }

  @Post('set-all-completed')
  setAllCompleted() {
    return this.todoService.setAllCompleted();
  }
}