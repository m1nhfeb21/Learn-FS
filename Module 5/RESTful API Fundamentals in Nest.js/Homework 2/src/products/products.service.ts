import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PaginationDto } from './dto/pagination.dto.js';
type Product = CreateProductDto & { id: number };
@Injectable()
export class ProductsService {
  private products: Product[] = [];
  private nextId = 1;
  create(createProductDto: CreateProductDto) {
    const product: Product = {
      ...createProductDto,
      id: this.nextId++,
    };

    this.products.push(product);
    return product;
  }

  findAll(query: PaginationDto) {
    const { page, limit, sortBy, sortOrder } = query;

    const offset = (page - 1) * limit;

    const data = [...this.products];

    data.sort((a, b) => {
      if (sortOrder === 'asc') {
        return a[sortBy] - b[sortBy];
      }
      return b[sortBy] - a[sortBy];
    });

    const total = data.length;

    const items = data.slice(offset, offset + limit);

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  findOne(id: number) {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      throw new NotFoundException(`Product ${id} not found`);
    }
    return product;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    const product = this.findOne(id);

    Object.assign(product, updateProductDto);

    return product;
  }

  remove(id: number) {
    this.findOne(id);
    this.products = this.products.filter((item) => item.id !== id);
  }
}
