import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    JoinColumn,
  } from 'typeorm';
  import { Project } from '../../projects/entities/project.entity';
  import { Status } from '../../status/entities/status.entity';
  
  @Entity('task_tracking')
  export class TaskTracking {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ type: 'varchar' })
    title: string;
  
    @Column({ type: 'text', nullable: true })
    description: string;
  
    @Column({ type: 'timestamp' })
    created_at: Date;
  
    @Column({ type: 'date', nullable: true })
    due_date: Date;
  
    @Column({ nullable: true })
    project_id: number;
  
    @Column({ nullable: true })
    assigned_to: number;
  
    @Column({ nullable: true })
    status_id: number;
  
    @ManyToOne(() => Project, (project) => project.tasks)
    @JoinColumn({ name: 'project_id' })
    project: Project;
  
    @ManyToOne(() => Status, (status) => status.tasks)
    @JoinColumn({ name: 'status_id' })
    status: Status;
  }