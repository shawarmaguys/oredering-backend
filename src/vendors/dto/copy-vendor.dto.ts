import { IsNotEmpty, IsUUID } from 'class-validator';

export class CopyVendorDto {
  @IsUUID()
  @IsNotEmpty()
  sourceLocationId: string;

  @IsUUID()
  @IsNotEmpty()
  targetLocationId: string;
}
