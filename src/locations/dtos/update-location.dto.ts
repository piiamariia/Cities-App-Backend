import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString, MinLength } from 'class-validator';

@InputType()
export class UpdateLocationDto {
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(2)
  description?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  streetAddress?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  coordinates?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  cityId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  categoryId?: string;
}