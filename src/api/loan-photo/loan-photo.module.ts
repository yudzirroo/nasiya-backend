import { Module } from '@nestjs/common';
import { LoanPhotoService } from './loan-photo.service';
import { LoanPhotoController } from './loan-photo.controller';

@Module({
  controllers: [LoanPhotoController],
  providers: [LoanPhotoService],
})
export class LoanPhotoModule {}
