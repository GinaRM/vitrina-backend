import { IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateStoreDto {
    @IsString() name: string;
    @IsOptional() @IsString() city?: string;
    @IsOptional() @IsString() description?: string;
    @IsOptional() @IsUrl({ require_protocol: true }) instagram?: string;
    @IsOptional() @IsString() whatsapp?: string;
    @IsOptional() @IsUrl({ require_protocol: true }) coverImage?: string;
}
