import { Controller, Get, Post, Body, Param, Put, Delete, NotFoundException, UseInterceptors } from '@nestjs/common';
import { UsineRaedChebbiService } from './usine-raed-chebbi.service';
import { UsineRaedChebbi } from './usine-raed-chebbi.entity';
import { ObjectId } from 'mongodb';
import { CreateUsineDto } from './dto/create-usine.dto';
import { UpdateUsineDto } from './dto/update-usine.dto';
import { UsineStatusNomPrenomInterceptor } from './usine-raed-chebbi.interceptor';

@Controller('usine-raed-chebbi')

export class UsineRaedChebbiController {
  constructor(private readonly usineService: UsineRaedChebbiService) {}

  // Créer une nouvelle usine
  @Post()
  async create(@Body() createUsineDto: CreateUsineDto): Promise<UsineRaedChebbi> {
    return this.usineService.create(createUsineDto);
  }

  // Récupérer toutes les usines
  @Get()
  async findAll(): Promise<UsineRaedChebbi[]> {
    return this.usineService.findAll();
  }

  @Get(':id')
    async findOne(@Param('id') id: string): Promise<UsineRaedChebbi> {
      return await this.usineService.findOne(id);
    }
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUsineDto: UpdateUsineDto,
  ): Promise<UsineRaedChebbi> {
    return this.usineService.update(id, updateUsineDto);
  }

  // Supprimer une usine
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.usineService.remove(id);
  }
   

}
