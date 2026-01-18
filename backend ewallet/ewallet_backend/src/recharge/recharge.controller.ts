import { Controller, Post, Body } from '@nestjs/common';
import { RechargeService } from './recharge.service';

@Controller('recharge')
export class RechargeController {
  constructor(private readonly rechargeService: RechargeService) {}

  @Post()
  create(@Body() body: any) {
    return this.rechargeService.create(body);
  }
}