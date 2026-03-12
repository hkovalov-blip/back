import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seeder } from 'nestjs-seeder';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class ProductSeeder implements Seeder {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) { }

    async seed(): Promise<void> {
        const products = [
            { name: 'Smartphone', description: 'Latest smartphone with advanced features', price: 699.99, image: 'https://picsum.photos/seed/phone/400/300', category_id: 1 },
            { name: 'Laptop', description: 'High-performance laptop for work and gaming', price: 1299.99, image: 'https://picsum.photos/seed/laptop/400/300', category_id: 1 },
            { name: 'Headphones', description: 'Noise-cancelling wireless headphones', price: 249.99, image: 'https://picsum.photos/seed/headphones/400/300', category_id: 1 },
            { name: 'Tablet', description: 'Lightweight tablet for everyday use', price: 499.99, image: 'https://picsum.photos/seed/tablet/400/300', category_id: 1 },
            { name: 'T-Shirt', description: 'Cotton t-shirt in various colors', price: 19.99, image: 'https://picsum.photos/seed/tshirt/400/300', category_id: 2 },
            { name: 'Jeans', description: 'Classic denim jeans', price: 49.99, image: 'https://picsum.photos/seed/jeans/400/300', category_id: 2 },
            { name: 'Sneakers', description: 'Comfortable running sneakers', price: 89.99, image: 'https://picsum.photos/seed/sneakers/400/300', category_id: 2 },
            { name: 'JavaScript Guide', description: 'Comprehensive guide to JavaScript', price: 39.99, image: 'https://picsum.photos/seed/jsbook/400/300', category_id: 3 },
            { name: 'TypeScript Handbook', description: 'Learn TypeScript from scratch', price: 34.99, image: 'https://picsum.photos/seed/tsbook/400/300', category_id: 3 },
            { name: 'NestJS in Action', description: 'Building APIs with NestJS', price: 44.99, image: 'https://picsum.photos/seed/nestbook/400/300', category_id: 3 },
            { name: 'Garden Hose', description: 'Flexible garden hose 30m', price: 29.99, image: 'https://picsum.photos/seed/hose/400/300', category_id: 4 },
            { name: 'Plant Pot Set', description: 'Set of 5 ceramic plant pots', price: 24.99, image: 'https://picsum.photos/seed/pots/400/300', category_id: 4 },
            { name: 'Football', description: 'Official size football', price: 29.99, image: 'https://picsum.photos/seed/football/400/300', category_id: 5 },
            { name: 'Yoga Mat', description: 'Non-slip yoga mat', price: 19.99, image: 'https://picsum.photos/seed/yoga/400/300', category_id: 5 },
            { name: 'Dumbbell Set', description: 'Adjustable dumbbell set 20kg', price: 79.99, image: 'https://picsum.photos/seed/dumbbell/400/300', category_id: 5 },
        ];

        await this.productRepository.save(
            products.map((p) => this.productRepository.create(p)),
        );
    }

    async drop(): Promise<void> {
        await this.productRepository.delete({});
    }
}
