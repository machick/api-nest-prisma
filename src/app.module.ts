import { Module } from '@nestjs/common';
import { AppController, StoriesController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [AppController, StoriesController],
  providers: [AppService],
})
export class AppModule {}
