import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatusModule } from './status/status.module';
import { ProjectsModule } from './projects/projects.module';
import { ParticipantsModule } from './participants/participants.module';
import { RolesModule } from './roles/roles.module';
import { TaskTrackingModule } from './task-tracking/task-tracking.module';
import { ProjectParticipantsModule } from './project-participants/project-participants.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true,
    }),
    StatusModule,
    ProjectsModule,
    ParticipantsModule,
    RolesModule,
    TaskTrackingModule,
    ProjectParticipantsModule,
  ],
})
export class AppModule {}
