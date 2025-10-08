import { IsString, IsNotEmpty } from 'class-validator';

export class CreateStatusDto {
    @IsString()
    @IsNotEmpty()
    name: string;
  
    @IsString()
    @IsNotEmpty()
    entity_type: string;
  }