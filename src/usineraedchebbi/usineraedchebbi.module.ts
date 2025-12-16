import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineController } from './usineraedchebbi.controller';
import { UsineraedchebbiService } from './usineraedchebbi.service';
import { Usine } from './usineraedchebbi.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usine])],
  controllers: [UsineController],
  providers: [UsineraedchebbiService],
})
export class UsineraedchebbiModule {}
