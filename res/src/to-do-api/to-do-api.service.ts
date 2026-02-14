import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisa.service';
import { CreateToDoApiDto } from './dto/create-to-do-api.dto';
import { UpdateToDoApiDto } from './dto/update-to-do-api.dto';
import { TodoStatus } from 'generated/prisma';

@Injectable()
export class ToDoApiService {
  constructor(private prisma: PrismaService) {}

  // 1️⃣ Yangi task qo'shish
  async create(createDto: CreateToDoApiDto) {
    return this.prisma.todo.create({
      data: {
        title: createDto.title,
        status: TodoStatus.ACTIVE, // har doim default active
      },
    });
  }

  // 2️⃣ Barcha tasklarni olish, search va status filter bilan
  async findAll(search?: string, status?: 'ALL' | 'ACTIVE' | 'COMPLETED') {
    const where: any = {};

    // Search
    if (search) {
      where.text = { contains: search, mode: 'insensitive' };
    }

    // Status filter
    if (status && status !== 'ALL') {
      where.status = status === 'ACTIVE' ? TodoStatus.ACTIVE : TodoStatus.COMPLETED;
    }

    return this.prisma.todo.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  // 3️⃣ Taskni ID bo'yicha olish
  async findOne(id: number) {
    const todo = await this.prisma.todo.findUnique({ where: { id } });
    if (!todo) throw new NotFoundException(`Task #${id} not found`);
    return todo;
  }

  // 4️⃣ Task update qilish (text yoki status)
  async update(id: number, updateDto: UpdateToDoApiDto) {
    await this.findOne(id); // mavjudligini tekshirish

    return this.prisma.todo.update({
      where: { id },
      data: {
        title: updateDto.title,
        status: updateDto.status,
      },
    });
  }

  // 5️⃣ Taskni o'chirish
  async remove(id: number) {
    await this.findOne(id); // mavjudligini tekshirish
    return this.prisma.todo.delete({ where: { id } });
  }

  // 6️⃣ Clear completed
  async clearCompleted() {
    return this.prisma.todo.deleteMany({
      where: { status: TodoStatus.COMPLETED },
    });
  }

  // 7️⃣ Set all active tasks to completed
  async setAllCompleted() {
    return this.prisma.todo.updateMany({
      where: { status: TodoStatus.ACTIVE },
      data: { status: TodoStatus.COMPLETED },
    });
  }
}