import { TypeOrmModule } from '@nestjs/typeorm';
import { seeder } from 'nestjs-seeder';
import { Category } from './categories/entities/category.entity';
import { Product } from './products/entities/product.entity';
import { CategorySeeder } from './seeds/category.seeder';
import { ProductSeeder } from './seeds/product.seeder';

seeder({
    imports: [
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: 'localhost',
            port: 5432,
            username: 'postgres',
            password: 'Sarera',
            database: 'lab_db',
            entities: [Category, Product],
            synchronize: true,
        }),
        TypeOrmModule.forFeature([Category, Product]),
    ],
}).run([CategorySeeder, ProductSeeder]);
