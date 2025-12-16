import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineRaedChebbiService } from './usine-raed-chebbi.service';
import { UsineRaedChebbiController } from './usine-raed-chebbi.controller';
import { UsineRaedChebbi } from './usine-raed-chebbi.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([UsineRaedChebbi])  // Utiliser l'entité directement sans repository personnalisé
  ],
  providers: [UsineRaedChebbiService],
  controllers: [UsineRaedChebbiController],
})
export class UsineRaedChebbiModule {}
