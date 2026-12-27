import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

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
  matchLength?: number;

  @IsOptional()
  @IsBoolean()
  cubeAllowed?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(200000)
  avatar?: string;
}
