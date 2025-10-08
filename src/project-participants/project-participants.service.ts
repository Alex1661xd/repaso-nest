import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectParticipant } from './entities/project-participant.entity';
import { CreateProjectParticipantDto } from './dto/create-project-participant.dto';
import { UpdateProjectParticipantDto } from './dto/update-project-participant.dto';

@Injectable()
export class ProjectParticipantsService {
  constructor(
    @InjectRepository(ProjectParticipant)
    private projectParticipantRepository: Repository<ProjectParticipant>,
  ) {}

  async create(createDto: CreateProjectParticipantDto): Promise<ProjectParticipant> {
    // La regla 2 se maneja con la restricción UNIQUE en la entidad
    // Si se intenta insertar un duplicado, TypeORM lanzará un error
    const projectParticipant = this.projectParticipantRepository.create(createDto);
    return await this.projectParticipantRepository.save(projectParticipant);
  }

  async findAll(): Promise<ProjectParticipant[]> {
    return await this.projectParticipantRepository.find({
      relations: ['project', 'participant', 'role'],
    });
  }

  async findOne(id: number): Promise<ProjectParticipant> {
    const projectParticipant = await this.projectParticipantRepository.findOne({
      where: { id },
      relations: ['project', 'participant', 'role'],
    });

    if (!projectParticipant) {
      throw new NotFoundException(`Asignación con ID ${id} no encontrada`);
    }

    return projectParticipant;
  }

  async remove(id: number): Promise<void> {
    const projectParticipant = await this.findOne(id);
    await this.projectParticipantRepository.remove(projectParticipant);
  }
}