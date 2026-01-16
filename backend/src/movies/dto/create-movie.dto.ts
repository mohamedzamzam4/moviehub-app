import { IsString, IsNumber, Min, Max, IsBoolean, IsOptional } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsNumber()
  @Min(1888)
  @Max(2100)
  year: number;

  @IsString()
  genre: string;

  @IsNumber()
  @Min(0)
  @Max(10)
  rating: number;

  @IsNumber()
  @Min(1)
  duration: number;

  @IsString()
  description: string;

  @IsString()
  @IsOptional()
  poster?: string;

  @IsBoolean()
  @IsOptional()
  favorite?: boolean;
}

export class UpdateMovieDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsNumber()
  @IsOptional()
  year?: number;

  @IsString()
  @IsOptional()
  genre?: string;

  @IsNumber()
  @IsOptional()
  rating?: number;

  @IsNumber()
  @IsOptional()
  duration?: number;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  poster?: string;

  @IsBoolean()
  @IsOptional()
  favorite?: boolean;
}