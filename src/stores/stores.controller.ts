import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { StoresService } from './stores.service';
import { CreateStoreDto } from './dto/create-store.dto';
import { CreateProductDto } from './dto/create-product.dto';

@Controller('api/stores')
export class StoresController {
    constructor(private readonly service: StoresService) {}

    @Get()
    getStores() { return this.service.findAll(); }

    @Get(':id')
    getStore(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

    @Get(':id/products')
    getStoreProducts(@Param('id', ParseIntPipe) id: number) { return this.service.findProductsByStore(id); }

    // endpoints para poblar rápido
    @Post()
    createStore(@Body() dto: CreateStoreDto) { return this.service.createStore(dto); }

    @Post(':id/products')
    addProduct(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateProductDto) {
        return this.service.addProduct(id, dto);
    }
}
