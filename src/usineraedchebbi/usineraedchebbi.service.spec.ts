import { Test, TestingModule } from '@nestjs/testing';
import { UsineraedchebbiService } from './usineraedchebbi.service';

describe('UsineraedchebbiService', () => {
  let service: UsineraedchebbiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineraedchebbiService],
    }).compile();

    service = module.get<UsineraedchebbiService>(UsineraedchebbiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
