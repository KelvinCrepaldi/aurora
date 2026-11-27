import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, ValidateIf } from "class-validator";

export class CreateUserDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;
}

export class UserResponse {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;
}

export function toUserResponse(user: {
  id: number;
  name: string;
  email: string;
}): UserResponse {
  return { id: user.id, name: user.name, email: user.email };
}

export class UpdateUserDto {
    @ApiPropertyOptional()
    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @IsNotEmpty()
    name?: string;
  
    @ApiPropertyOptional()
    @ValidateIf((_, value) => value !== undefined)
    @IsEmail()
    @IsNotEmpty()
    email?: string;
  
    @ApiPropertyOptional()
    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @IsNotEmpty()
    password?: string;
  }