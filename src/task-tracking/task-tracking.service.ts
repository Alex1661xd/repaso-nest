import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskTracking } from './entities/task-tracking.entity';
import { CreateTaskDto } from './dto/create-task-tracking.dto';
import { UpdateTaskDto } from './dto/update-task-tracking.dto';

@Injectable()
export class TaskTrackingService {
  constructor(
    @InjectRepository(TaskTracking)
    private taskRepository: Repository<TaskTracking>,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<TaskTracking> {
    const task = this.taskRepository.create({
      ...createTaskDto,
      created_at: new Date(),
    });
    return await this.taskRepository.save(task);
  }

  async findAll(): Promise<TaskTracking[]> {
    return await this.taskRepository.find({
      relations: ['project', 'status'],
    });
  }

  async findOne(id: number): Promise<TaskTracking> {
    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['project', 'status'],
    });

    if (!task) {
      throw new NotFoundException(`Tarea con ID ${id} no encontrada`);
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<TaskTracking> {
    const task = await this.findOne(id);
    Object.assign(task, updateTaskDto);
    return await this.taskRepository.save(task);
  }

  async remove(id: number): Promise<void> {
    const task = await this.findOne(id);
    await this.taskRepository.remove(task);
  }
}
