import { IsString, IsNotEmpty, IsDateString, IsOptional, IsIn, IsNumber } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsDateString()
  start_date: string;

  @IsDateString()
  end_date: string;

  @IsString()
  @IsIn(['macro', 'regular'])
  type: string;

  @IsNumber()
  @IsOptional()
  status_id?: number;

  @IsNumber()
  @IsOptional()
  parent_id?: number;
}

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