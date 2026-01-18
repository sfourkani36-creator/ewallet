import { Test, TestingModule } from '@nestjs/testing';
import { TransfererService } from './transferer.service';

describe('TransfererService', () => {
  let service: TransfererService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TransfererService],
    }).compile();

    service = module.get<TransfererService>(TransfererService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
