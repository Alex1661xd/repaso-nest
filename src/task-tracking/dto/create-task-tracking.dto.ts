import { IsString, IsNotEmpty, IsOptional, IsDateString, IsNumber } from 'class-validator';

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    title: string;
  
    @IsString()
    @IsOptional()
    description?: string;
  
    @IsDateString()
    @IsOptional()
    due_date?: string;
  
    @IsNumber()
    @IsOptional()
    project_id?: number;
  
    @IsNumber()
    @IsOptional()
    assigned_to?: number;
  
    @IsNumber()
    @IsOptional()
    status_id?: number;
  }