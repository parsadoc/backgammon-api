import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthGuard } from '../auth/auth.guard.js';
import { BootController } from './boot.controller.js';
import { LaunchCountMiddleware } from './launch-count.middleware.js';
import { UserSchema, userSchemaName } from './user.schema.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: userSchemaName, schema: UserSchema }]),
  ],
  controllers: [UsersController, BootController],
  providers: [UsersService, AuthGuard, LaunchCountMiddleware],
  exports: [UsersService, MongooseModule, LaunchCountMiddleware],
})
export class UsersModule {}
