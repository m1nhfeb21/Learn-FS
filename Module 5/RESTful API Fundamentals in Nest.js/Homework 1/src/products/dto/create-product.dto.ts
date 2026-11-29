import {
  IsString,
  IsNumber,
  IsInt,
  IsOptional,
  Min,
  MinLength,
  ValidateNested,
  IsObject,
} from 'class-validator';

import { Type } from 'class-transformer';
import { DimensionsDto } from './dimensions.dto.js';

export class CreateProductDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsInt()
  @Min(0)
  stock: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsObject()
  @ValidateNested()
  @Type(() => DimensionsDto)
  dimensions?: DimensionsDto;
}
