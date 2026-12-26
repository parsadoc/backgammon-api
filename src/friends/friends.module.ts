import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module.js';
import { UserSchema, userSchemaName } from '../users/user.schema.js';
import { FriendshipSchema, friendSchemaName } from './friend.schema.js';
import { FriendsController } from './friends.controller.js';
import { FriendsService } from './friends.service.js';

@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: friendSchemaName, schema: FriendshipSchema },
      { name: userSchemaName, schema: UserSchema },
    ]),
  ],
  controllers: [FriendsController],
  providers: [FriendsService],
  exports: [FriendsService],
})
export class FriendsModule {}
