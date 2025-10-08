import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Project } from '../../projects/entities/project.entity';
import { TaskTracking } from '../../task-tracking/entities/task-tracking.entity';

@Entity('status')
export class Status {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  name: string;

  @Column({ type: 'varchar' })
  entity_type: string;

  @OneToMany(() => Project, (project) => project.status)
  projects: Project[];

  @OneToMany(() => TaskTracking, (task) => task.status)
  tasks: TaskTracking[];
}