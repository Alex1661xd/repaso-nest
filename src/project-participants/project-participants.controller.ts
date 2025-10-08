import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, ParseIntPipe } from '@nestjs/common';
import { ProjectParticipantsService } from './project-participants.service';
import { CreateProjectParticipantDto } from './dto/create-project-participant.dto';
import { UpdateProjectParticipantDto } from './dto/update-project-participant.dto';

@Controller('project-participants')
export class ProjectParticipantsController {
  constructor(private readonly projectParticipantsService: ProjectParticipantsService) {}

  @Post()
  create(@Body(ValidationPipe) createDto: CreateProjectParticipantDto) {
    return this.projectParticipantsService.create(createDto);
  }

  @Get()
  findAll() {
    return this.projectParticipantsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.projectParticipantsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.projectParticipantsService.remove(id);
  }
}