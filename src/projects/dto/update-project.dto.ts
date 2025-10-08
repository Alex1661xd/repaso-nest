import { PartialType } from '@nestjs/mapped-types';
import { CreateProjectDto } from './create-project.dto';
import { IsString, IsOptional, IsDateString, IsIn, IsNumber } from 'class-validator';

export class UpdateProjectDto {
    @IsString()
    @IsOptional()
    name?: string;
  
    @IsString()
    @IsOptional()
    description?: string;
  
    @IsDateString()
    @IsOptional()
    start_date?: string;
  
    @IsDateString()
    @IsOptional()
    end_date?: string;
  
    @IsString()
    @IsIn(['macro', 'regular'])
    @IsOptional()
    type?: string;
  
    @IsNumber()
    @IsOptional()
    status_id?: number;
  
    @IsNumber()
    @IsOptional()
    parent_id?: number;
  }
  