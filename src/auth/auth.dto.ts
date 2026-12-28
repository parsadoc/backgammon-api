import {
  IsBoolean,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class DeviceLoginDto {
  @IsString()
  @MinLength(1)
  deviceID: string;

  @IsOptional()
  @IsString()
  holder?: string;

  @IsOptional()
  @IsString()
  fcm?: string;

  @IsOptional()
  @IsString()
  platform?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  appVersion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  appBuild?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  timeZone?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  utcOffsetMinutes?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  launchId?: string;
}

export class EmailLoginDto {
  /// The email Google Sign-In returned. The app sends it as is; this call
  /// does not re-check a Google token.
  @IsEmail()
  @MaxLength(120)
  email: string;

  @IsString()
  @MinLength(1)
  deviceID: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  name?: string;

  @IsOptional()
  @IsString()
  googleId?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsString()
  holder?: string;

  @IsOptional()
  @IsString()
  fcm?: string;

  @IsOptional()
  @IsString()
  platform?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  appVersion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  appBuild?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  timeZone?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  utcOffsetMinutes?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  launchId?: string;
}

export class UpdateMeDto {
  @IsOptional()
  @IsString()
  @MaxLength(30)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  username?: string;

  @IsOptional()
  @IsString()
  fcm?: string;

  @IsOptional()
  @IsString()
  platform?: string;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  appVersion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  appBuild?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  timeZone?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  utcOffsetMinutes?: number;

  @IsOptional()
  @IsString()
  @MaxLength(64)
  launchId?: string;

  @IsOptional()
  matchLength?: number;

  @IsOptional()
  @IsBoolean()
  cubeAllowed?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(200000)
  avatar?: string;
}
