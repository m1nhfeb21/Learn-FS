import { Type } from 'class-transformer';

import { IsInt, Min, Max, IsIn } from 'class-validator';

export class PaginationDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;

  @IsIn(['id', 'price', 'stock'])
  sortBy: 'id' | 'price' | 'stock' = 'id';

  @IsIn(["asc", "desc"])
  sortOrder: "asc" | "desc" = "asc"
}
