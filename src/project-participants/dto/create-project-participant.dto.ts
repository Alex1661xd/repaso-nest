import { IsNumber, IsNotEmpty } from 'class-validator';

export class CreateProjectParticipantDto {
    @IsNumber()
    @IsNotEmpty()
    project_id: number;
  
    @IsNumber()
    @IsNotEmpty()
    participant_id: number;
  
    @IsNumber()
    @IsNotEmpty()
    role_id: number;
  }