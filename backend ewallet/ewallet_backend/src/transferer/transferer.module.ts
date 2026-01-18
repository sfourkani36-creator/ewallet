import { Module } from '@nestjs/common';
import { TransfererService } from './transferer.service';
import { TransfererController } from './transferer.controller';

@Module({
  controllers: [TransfererController],
  providers: [TransfererService],
})
export class TransfererModule {}
