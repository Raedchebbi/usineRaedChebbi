import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Usine } from './usineraedchebbi.entity';
import { CreateUsineDto } from './dto/create-usine.dto';

@Injectable()
export class UsineraedchebbiService {
  constructor(
    @InjectRepository(Usine)
    private readonly usineRepository: MongoRepository<Usine>,
  ) {}

  // Créer et sauvegarder une usine
  async create(createUsineDto: CreateUsineDto): Promise<Usine> {
    const usine = this.usineRepository.create(createUsineDto);
    return await this.usineRepository.save(usine);
  }

  // Retourner une usine par son id
  async findOne(id: string): Promise<Usine> {
    const usine = await this.usineRepository.findOneBy({
      _id: new ObjectId(id),
    } as any);

    if (!usine) {
      throw new NotFoundException(`Usine avec l'id ${id} non trouvée`);
    }

    return usine;
  }

  // Récupérer toutes les usines triées par date de construction croissante
  async findAllSorted(): Promise<Usine[]> {
    return await this.usineRepository.find({
      order: {
        dateconstruction: 'ASC',
      },
    });
  }
}
