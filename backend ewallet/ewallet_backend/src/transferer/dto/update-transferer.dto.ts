import { PartialType } from '@nestjs/mapped-types';
import { CreateTransfererDto } from './create-transferer.dto';

export class UpdateTransfererDto extends PartialType(CreateTransfererDto) {}
