import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { UsineraedchebbiService } from './usineraedchebbi.service';
import { CreateUsineDto } from './dto/create-usine.dto';
import { Usine } from './usineraedchebbi.entity';

@Controller('usines')
export class UsineController {
  constructor(
    private readonly usineService: UsineraedchebbiService,
  ) {}

  // Créer une usine
  @Post()
  async create(
    @Body() createUsineDto: CreateUsineDto,
  ): Promise<Usine> {
    return this.usineService.create(createUsineDto);
  }

  // Récupérer une usine par ID
  @Get(':id')
  async findOne(
    @Param('id') id: string,
  ): Promise<Usine> {
    return this.usineService.findOne(id);
  }
}
