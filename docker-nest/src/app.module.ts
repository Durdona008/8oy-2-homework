import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';

import { AppController } from './app.controller';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'nestdb',
      autoLoadEntities: true,
      synchronize: true,
    }),

    MongooseModule.forRoot(
      'mongodb://mongo:27017/nestmongo',
    ),
  ],

  controllers: [AppController],
})
export class AppModule {}