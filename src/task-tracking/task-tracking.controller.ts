import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
  ParseIntPipe,
} from '@nestjs/common';
import { TaskTrackingService } from './task-tracking.service';
import { CreateTaskDto } from './dto/create-task-tracking.dto';
import { UpdateTaskDto } from './dto/update-task-tracking.dto';

@Controller('tasks')
export class TaskTrackingController {
  constructor(private readonly taskTrackingService: TaskTrackingService) {}

  @Post()
  create(@Body(ValidationPipe) createTaskDto: CreateTaskDto) {
    return this.taskTrackingService.create(createTaskDto);
  }

  @Get()
  findAll() {
    return this.taskTrackingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.taskTrackingService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateTaskDto: UpdateTaskDto,
  ) {
    return this.taskTrackingService.update(id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.taskTrackingService.remove(id);
  }
}