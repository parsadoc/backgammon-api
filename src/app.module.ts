import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module.js';
import { HttpExceptionFilter } from './common/http-exception.filter.js';
import { ResponseMiddleware } from './common/response.middleware.js';
import { environment } from './const/environment.js';
import { FriendsModule } from './friends/friends.module.js';
import { LobbyModule } from './lobby/lobby.module.js';
import { LaunchCountMiddleware } from './users/launch-count.middleware.js';
import { UsersModule } from './users/users.module.js';
import { APP_FILTER } from '@nestjs/core';

@Module({
  imports: [
    MongooseModule.forRoot(environment.mongoDBUrl, {
      serverSelectionTimeoutMS: 5000,
    }),
    AuthModule,
    UsersModule,
    FriendsModule,
    LobbyModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    LaunchCountMiddleware,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(ResponseMiddleware).forRoutes('{*path}');
    consumer.apply(LaunchCountMiddleware).forRoutes('{*path}');
  }
}
