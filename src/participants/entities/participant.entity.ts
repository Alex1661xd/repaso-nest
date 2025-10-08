import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { ProjectParticipant } from '../../project-participants/entities/project-participant.entity';

@Entity('participants')
export class Participant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @OneToMany(() => ProjectParticipant, (pp) => pp.participant)
  projectParticipants: ProjectParticipant[];
}