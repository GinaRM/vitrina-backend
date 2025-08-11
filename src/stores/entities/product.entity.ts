import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Store } from './store.entity';

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Column({ type: 'decimal', precision: 12, scale: 2, nullable: true })
    price?: number;

    @Column({ nullable: true })
    image?: string;

    @ManyToOne(() => Store, (s) => s.products, { onDelete: 'CASCADE' })
    store: Store;
}
