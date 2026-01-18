import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { RechargeModule } from './recharge/recharge.module';
import { TransfererModule } from './transferer/transferer.module';
import { PayerModule } from './payer/payer.module';

@Module({
  imports: [AuthModule, UserModule, RechargeModule, TransfererModule, PayerModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
