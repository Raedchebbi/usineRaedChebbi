import { Test, TestingModule } from '@nestjs/testing';
import { UsineRaedChebbiService } from './usine-raed-chebbi.service';

describe('UsineRaedChebbiService', () => {
  let service: UsineRaedChebbiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineRaedChebbiService],
    }).compile();

    service = module.get<UsineRaedChebbiService>(UsineRaedChebbiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
