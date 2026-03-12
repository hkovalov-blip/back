import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seeder } from 'nestjs-seeder';
import { Category } from '../categories/entities/category.entity';

@Injectable()
export class CategorySeeder implements Seeder {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) { }

    async seed(): Promise<void> {
        const categories = [
            {
                name: 'Electronics',
                description: 'Electronic devices and gadgets',
                image: 'https://picsum.photos/seed/electronics/400/300',
            },
            {
                name: 'Clothing',
                description: 'Fashion and apparel',
                image: 'https://picsum.photos/seed/clothing/400/300',
            },
            {
                name: 'Books',
                description: 'Books and literature',
                image: 'https://picsum.photos/seed/books/400/300',
            },
            {
                name: 'Home & Garden',
                description: 'Home improvement and garden supplies',
                image: 'https://picsum.photos/seed/home/400/300',
            },
            {
                name: 'Sports',
                description: 'Sports equipment and accessories',
                image: 'https://picsum.photos/seed/sports/400/300',
            },
        ];

        await this.categoryRepository.save(
            categories.map((c) => this.categoryRepository.create(c)),
        );
    }

    async drop(): Promise<void> {
        await this.categoryRepository.delete({});
    }
}
