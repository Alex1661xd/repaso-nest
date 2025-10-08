import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    JoinColumn,
    Unique,
  } from 'typeorm';
  import { Project } from '../../projects/entities/project.entity';
  import { Participant } from '../../participants/entities/participant.entity';
  import { Role } from '../../roles/entities/role.entity';
  
  @Entity('project_participants')
  @Unique(['project_id', 'participant_id', 'role_id']) // Regla 2
  export class ProjectParticipant {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    project_id: number;
  
    @Column()
    participant_id: number;
  
    @Column()
    role_id: number;
  
    @ManyToOne(() => Project, (project) => project.projectParticipants)
    @JoinColumn({ name: 'project_id' })
    project: Project;
  
    @ManyToOne(() => Participant, (participant) => participant.projectParticipants)
    @JoinColumn({ name: 'participant_id' })
    participant: Participant;
  
    @ManyToOne(() => Role, (role) => role.projectParticipants)
    @JoinColumn({ name: 'role_id' })
    role: Role;
  }