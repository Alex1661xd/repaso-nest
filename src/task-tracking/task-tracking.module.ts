import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskTrackingService } from './task-tracking.service';
import { TaskTrackingController } from './task-tracking.controller';
import { TaskTracking } from './entities/task-tracking.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TaskTracking])],
  controllers: [TaskTrackingController],
  providers: [TaskTrackingService],
  exports: [TaskTrackingService],
})
export class TaskTrackingModule {}