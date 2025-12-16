import { Test, TestingModule } from '@nestjs/testing';
import { UsineRaedChebbiController } from './usine-raed-chebbi.controller';

describe('UsineRaedChebbiController', () => {
  let controller: UsineRaedChebbiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsineRaedChebbiController],
    }).compile();

    controller = module.get<UsineRaedChebbiController>(UsineRaedChebbiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
