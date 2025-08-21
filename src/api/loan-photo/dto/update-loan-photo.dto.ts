import { PartialType } from '@nestjs/swagger';
import { CreateImgOfDebtDto } from './create-loan-photo.dto';

export class UpdateImgOfDebtDto extends PartialType(CreateImgOfDebtDto) {}
