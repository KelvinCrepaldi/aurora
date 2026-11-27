import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
  IsDateString,
  IsIn,
  IsNotEmpty,
  IsString,
  IsUrl,
  MaxLength,
  ValidateIf,
} from "class-validator";

export const genders = ["female", "male", "non_binary", "other", "undisclosed"] as const;

export class CreateProfileDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  displayName: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(500)
  bio?: string;

  @ApiPropertyOptional({ format: "date-time" })
  @ValidateIf((_, value) => value !== undefined)
  @IsDateString()
  birthDate?: string;

  @ApiPropertyOptional({ enum: genders })
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(genders)
  gender?: (typeof genders)[number];

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(30)
  phone?: string;

  @ApiPropertyOptional({ description: "CPF ou outro documento" })
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(20)
  document?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsUrl()
  avatarUrl?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(80)
  jobTitle?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(80)
  company?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsUrl()
  website?: string;

  @ApiPropertyOptional({ example: "pt-BR" })
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(20)
  locale?: string;

  @ApiPropertyOptional({ example: "America/Sao_Paulo" })
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(60)
  timezone?: string;
}

export class UpdateProfileDto {
  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  displayName?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(500)
  bio?: string;

  @ApiPropertyOptional({ format: "date-time" })
  @ValidateIf((_, value) => value !== undefined)
  @IsDateString()
  birthDate?: string;

  @ApiPropertyOptional({ enum: genders })
  @ValidateIf((_, value) => value !== undefined)
  @IsIn(genders)
  gender?: (typeof genders)[number];

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(30)
  phone?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(20)
  document?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsUrl()
  avatarUrl?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(80)
  jobTitle?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(80)
  company?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsUrl()
  website?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(20)
  locale?: string;

  @ApiPropertyOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MaxLength(60)
  timezone?: string;
}

export class ProfileResponse {
  @ApiProperty()
  id: number;

  @ApiProperty()
  userId: number;

  @ApiProperty()
  displayName: string;

  @ApiPropertyOptional({ nullable: true })
  bio: string | null;

  @ApiPropertyOptional({ nullable: true, format: "date-time" })
  birthDate: Date | null;

  @ApiPropertyOptional({ nullable: true, enum: genders })
  gender: string | null;

  @ApiPropertyOptional({ nullable: true })
  phone: string | null;

  @ApiPropertyOptional({ nullable: true })
  document: string | null;

  @ApiPropertyOptional({ nullable: true })
  avatarUrl: string | null;

  @ApiPropertyOptional({ nullable: true })
  jobTitle: string | null;

  @ApiPropertyOptional({ nullable: true })
  company: string | null;

  @ApiPropertyOptional({ nullable: true })
  website: string | null;

  @ApiPropertyOptional({ nullable: true })
  locale: string | null;

  @ApiPropertyOptional({ nullable: true })
  timezone: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

type ProfileRecord = {
  id: number;
  userId: number;
  displayName: string;
  bio: string | null;
  birthDate: Date | null;
  gender: string | null;
  phone: string | null;
  document: string | null;
  avatarUrl: string | null;
  jobTitle: string | null;
  company: string | null;
  website: string | null;
  locale: string | null;
  timezone: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export function toProfileResponse(profile: ProfileRecord): ProfileResponse {
  return {
    id: profile.id,
    userId: profile.userId,
    displayName: profile.displayName,
    bio: profile.bio,
    birthDate: profile.birthDate,
    gender: profile.gender,
    phone: profile.phone,
    document: profile.document,
    avatarUrl: profile.avatarUrl,
    jobTitle: profile.jobTitle,
    company: profile.company,
    website: profile.website,
    locale: profile.locale,
    timezone: profile.timezone,
    createdAt: profile.createdAt,
    updatedAt: profile.updatedAt,
  };
}
