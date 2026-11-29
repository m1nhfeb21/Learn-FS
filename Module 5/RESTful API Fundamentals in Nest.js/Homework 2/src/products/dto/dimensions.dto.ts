import { IsNumber, Min } from 'class-validator';

export class DimensionsDto {
  @IsNumber()
  @Min(0.1)
  width: number;

  @IsNumber()
  @Min(0.1)
  height: number;
}
