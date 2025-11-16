
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateDocumentDto {
  @IsString()
  @IsNotEmpty()
  clientName: string;

  @IsString()
  @IsNotEmpty()
  clientAddress: string;

  @IsString()
  @IsNotEmpty()
  effectiveDate: string;

  @IsString()
  @IsNotEmpty()
  terms: string;
}
