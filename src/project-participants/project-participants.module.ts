import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectParticipantsService } from './project-participants.service';
import { ProjectParticipantsController } from './project-participants.controller';
import { ProjectParticipant } from './entities/project-participant.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectParticipant])],
  controllers: [ProjectParticipantsController],
  providers: [ProjectParticipantsService],
  exports: [ProjectParticipantsService],
})
export class ProjectParticipantsModule {}