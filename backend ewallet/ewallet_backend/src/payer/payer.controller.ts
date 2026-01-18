import { Controller, Post, Body } from '@nestjs/common';
import { PayerService } from './payer.service';

@Controller('payer')
export class PayerController {
  constructor(private readonly payerService: PayerService) {}

  @Post()
  create(@Body() body: any) {
    return this.payerService.create(body);
  }
}