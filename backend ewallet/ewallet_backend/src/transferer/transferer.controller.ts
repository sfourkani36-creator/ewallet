import { Controller, Post, Body } from '@nestjs/common';
import { TransfererService } from './transferer.service';

@Controller('transferer')
export class TransfererController {
  constructor(private readonly transfererService: TransfererService) {}

  @Post()
  create(@Body() body: any) {
    return this.transfererService.create(body);
  }
}