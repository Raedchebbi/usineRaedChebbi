import { Test, TestingModule } from '@nestjs/testing';
import { UsineController } from './usineraedchebbi.controller';

describe('UsineraedchebbiController', () => {
  let controller: UsineController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsineController],
    }).compile();

    controller = module.get<UsineController>(UsineController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
