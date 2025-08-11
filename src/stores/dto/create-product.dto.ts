import { IsNumber, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateProductDto {
    @IsString() name: string;
    @IsOptional() @IsString() description?: string;
    @IsOptional() @IsNumber() price?: number;
    @IsOptional() @IsUrl({ require_protocol: true }) image?: string;
}
