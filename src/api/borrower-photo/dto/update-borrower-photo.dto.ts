import { PartialType } from '@nestjs/swagger';
import { CreateImgOfDebtorDto } from './create-borrower-photo.dto';

export class UpdateImgOfDebtorDto extends PartialType(CreateImgOfDebtorDto) {}
