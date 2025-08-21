import { Module } from '@nestjs/common';
import { BorrowerPhotoService } from './borrower-photo.service';
import { BorrowerPhotoController } from './borrower-photo.controller';

@Module({
  controllers: [BorrowerPhotoController],
  providers: [BorrowerPhotoService],
})
export class BorrowerPhotoModule {}
