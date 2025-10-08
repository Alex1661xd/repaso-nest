import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
  } from 'typeorm';
  import { Status } from '../../status/entities/status.entity';
  import { ProjectParticipant } from '../../project-participants/entities/project-participant.entity';
  import { TaskTracking } from '../../task-tracking/entities/task-tracking.entity';
  
  @Entity('projects')
  export class Project {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({ type: 'varchar' })
    name: string;
  
    @Column({ type: 'text', nullable: true })
    description: string;
  
    @Column({ type: 'date' })
    start_date: Date;
  
    @Column({ type: 'date' })
    end_date: Date;
  
    @Column({ type: 'varchar' })
    type: string; // 'macro' o 'regular'
  
    @Column({ nullable: true })
    status_id: number;
  
    @Column({ nullable: true })
    parent_id: number;
  
    @ManyToOne(() => Status, (status) => status.projects)
    @JoinColumn({ name: 'status_id' })
    status: Status;
  
    @ManyToOne(() => Project, (project) => project.children, { nullable: true })
    @JoinColumn({ name: 'parent_id' })
    parent: Project;
  
    @OneToMany(() => Project, (project) => project.parent)
    children: Project[];
  
    @OneToMany(() => ProjectParticipant, (pp) => pp.project)
    projectParticipants: ProjectParticipant[];
  
    @OneToMany(() => TaskTracking, (task) => task.project)
    tasks: TaskTracking[];
  }