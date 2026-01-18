import { Test, TestingModule } from '@nestjs/testing';
import { TransfererController } from './transferer.controller';
import { TransfererService } from './transferer.service';

describe('TransfererController', () => {
  let controller: TransfererController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransfererController],
      providers: [TransfererService],
    }).compile();

    controller = module.get<TransfererController>(TransfererController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
