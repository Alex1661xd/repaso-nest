import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { ProjectParticipant } from '../../project-participants/entities/project-participant.entity';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  name: string;

  @OneToMany(() => ProjectParticipant, (pp) => pp.role)
  projectParticipants: ProjectParticipant[];
}