import { PartialType } from '@nestjs/swagger';
import { CreatePhoneOfDebtorDto } from './create-borrower-phone.dto';

export class UpdatePhoneOfDebtorDto extends PartialType(CreatePhoneOfDebtorDto) {}
