import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsineRaedChebbi } from './usine-raed-chebbi.entity';
import { ObjectId } from 'mongodb';
import { CreateUsineDto } from './dto/create-usine.dto';
import { UpdateUsineDto } from './dto/update-usine.dto';

@Injectable()
export class UsineRaedChebbiService {
  constructor(
    @InjectRepository(UsineRaedChebbi)
    private readonly usineRepository: Repository<UsineRaedChebbi>,
  ) {}

 
  async create(createUsineDto: CreateUsineDto): Promise<UsineRaedChebbi> {
    const usine = this.usineRepository.create(createUsineDto); 
    return this.usineRepository.save(usine);
  }

  
  async findAll(): Promise<UsineRaedChebbi[]> {
    return this.usineRepository.find();
  }

  async findOne(id: string): Promise<UsineRaedChebbi> {
      const appointment = await this.usineRepository.findOneBy({ 
        _id: new ObjectId(id) 
      } as any);
      
      if (!appointment) {
        throw new NotFoundException(`Rendez-vous avec l'id ${id} non trouvé`);
      }
      
      return appointment;
    }
async update(id: string, updateUsineDto: UpdateUsineDto): Promise<UsineRaedChebbi> {
    const usine = await this.findOne(id); 
    Object.assign(usine, updateUsineDto);

    return this.usineRepository.save(usine); 
  }

  
  async remove(id: string): Promise<void> {
    const usine = await this.findOne(id); 

    await this.usineRepository.remove(usine); 
  }
  
}
