import { Module } from '@nestjs/common';
import { BorrowerPhoneService } from './borrower-phone.service';
import { BorrowerPhoneController } from './borrower-phone.controller';

@Module({
  controllers: [BorrowerPhoneController],
  providers: [BorrowerPhoneService],
})
export class BorrowerPhoneModule {}
