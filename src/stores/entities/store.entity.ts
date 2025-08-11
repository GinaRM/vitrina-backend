import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from './product.entity';

@Entity()
export class Store {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ nullable: true })
    city?: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Column({ nullable: true })
    instagram?: string;

    @Column({ nullable: true })
    whatsapp?: string;

    @Column({ nullable: true })
    coverImage?: string;

    @OneToMany(() => Product, (p) => p.store, { cascade: true })
    products: Product[];
}
