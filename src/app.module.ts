import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsineraedchebbiModule } from './usineraedchebbi/usineraedchebbi.module';

@Module({
  imports: [UsineraedchebbiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
