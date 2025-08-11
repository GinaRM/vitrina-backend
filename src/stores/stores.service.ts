import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './entities/store.entity';
import { Product } from './entities/product.entity';
import { CreateStoreDto } from './dto/create-store.dto';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class StoresService {
    constructor(
        @InjectRepository(Store) private storesRepo: Repository<Store>,
        @InjectRepository(Product) private productsRepo: Repository<Product>,
    ) {}

    findAll() {
        return this.storesRepo.find({ order: { name: 'ASC' } });
    }

    async findOne(id: number) {
        const s = await this.storesRepo.findOne({ where: { id } });
        if (!s) throw new NotFoundException('Store not found');
        return s;
        }

    async findProductsByStore(id: number) {
        await this.findOne(id);
        return this.productsRepo.find({
        where: { store: { id } },
        order: { id: 'DESC' },
        });
    }

    createStore(dto: CreateStoreDto) {
        const s = this.storesRepo.create(dto);
        return this.storesRepo.save(s);
    }

    async addProduct(storeId: number, dto: CreateProductDto) {
        const store = await this.findOne(storeId);
        const p = this.productsRepo.create({ ...dto, store });
        return this.productsRepo.save(p);
    }
}
