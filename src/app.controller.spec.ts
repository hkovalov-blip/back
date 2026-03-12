import { Controller, Get } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Paginate, PaginateQuery } from 'nestjs-paginate';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(@Paginate() query: PaginateQuery) {
    return this.productsService.findAll(query);
  }
}