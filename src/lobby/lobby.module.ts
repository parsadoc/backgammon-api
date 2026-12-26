import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FriendsModule } from '../friends/friends.module.js';
import { MatchSchema, matchSchemaName } from '../game/match.schema.js';
import { PushService } from '../push/push.service.js';
import { UserSchema, userSchemaName } from '../users/user.schema.js';
import { LobbyGateway } from './lobby.gateway.js';

@Module({
  imports: [
    FriendsModule,
    MongooseModule.forFeature([
      { name: userSchemaName, schema: UserSchema },
      { name: matchSchemaName, schema: MatchSchema },
    ]),
  ],
  providers: [LobbyGateway, PushService],
})
export class LobbyModule {}
