import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { Status } from '../status/entities/status.entity';
import { TaskTracking } from '../task-tracking/entities/task-tracking.entity';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(Status)
    private statusRepository: Repository<Status>,
    @InjectRepository(TaskTracking)
    private taskRepository: Repository<TaskTracking>,
  ) {}

  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    // Regla 4: Validar fechas
    const startDate = new Date(createProjectDto.start_date);
    const endDate = new Date(createProjectDto.end_date);

    if (endDate <= startDate) {
      throw new BadRequestException(
        'La fecha de finalización debe ser posterior a la fecha de inicio',
      );
    }

    // Regla 1: Validar jerarquía de proyectos
    if (createProjectDto.parent_id) {
      const parent = await this.projectRepository.findOne({
        where: { id: createProjectDto.parent_id },
      });

      if (!parent) {
        throw new NotFoundException('Proyecto padre no encontrado');
      }

      if (parent.type !== 'macro') {
        throw new BadRequestException(
          'Un proyecto solo puede tener como padre a un proyecto de tipo "macro"',
        );
      }
    }

    const project = this.projectRepository.create({
      ...createProjectDto,
      start_date: startDate,
      end_date: endDate,
    });

    return await this.projectRepository.save(project);
  }

  async findAll(): Promise<Project[]> {
    return await this.projectRepository.find({
      relations: ['status', 'parent', 'children', 'projectParticipants', 'tasks'],
    });
  }

  async findOne(id: number): Promise<Project> {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['status', 'parent', 'children', 'projectParticipants', 'tasks'],
    });

    if (!project) {
      throw new NotFoundException(`Proyecto con ID ${id} no encontrado`);
    }

    return project;
  }

  async update(id: number, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id);

    // Regla 4: Validar fechas
    if (updateProjectDto.start_date || updateProjectDto.end_date) {
      const startDate = updateProjectDto.start_date
        ? new Date(updateProjectDto.start_date)
        : project.start_date;
      const endDate = updateProjectDto.end_date
        ? new Date(updateProjectDto.end_date)
        : project.end_date;

      if (endDate <= startDate) {
        throw new BadRequestException(
          'La fecha de finalización debe ser posterior a la fecha de inicio',
        );
      }
    }

    // Regla 1: Validar jerarquía de proyectos
    if (updateProjectDto.parent_id) {
      const parent = await this.projectRepository.findOne({
        where: { id: updateProjectDto.parent_id },
      });

      if (!parent) {
        throw new NotFoundException('Proyecto padre no encontrado');
      }

      if (parent.type !== 'macro') {
        throw new BadRequestException(
          'Un proyecto solo puede tener como padre a un proyecto de tipo "macro"',
        );
      }
    }

    // Regla 5: Validar estado del proyecto
    if (updateProjectDto.status_id) {
      const status = await this.statusRepository.findOne({
        where: { id: updateProjectDto.status_id },
      });

      if (status && status.name === 'Completed') {
        const incompleteTasks = await this.taskRepository
          .createQueryBuilder('task')
          .leftJoin('task.status', 'status')
          .where('task.project_id = :projectId', { projectId: id })
          .andWhere('status.name != :completed', { completed: 'Completed' })
          .getCount();

        if (incompleteTasks > 0) {
          throw new BadRequestException(
            'No se puede marcar el proyecto como "Completed" mientras existan tareas incompletas',
          );
        }
      }
    }

    Object.assign(project, updateProjectDto);
    return await this.projectRepository.save(project);
  }

  async remove(id: number): Promise<void> {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
  }
}