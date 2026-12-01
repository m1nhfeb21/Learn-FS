import { Injectable } from '@nestjs/common';
import { Product } from './product.model.js';
import { CreateProductInput } from './create-product.input.js';
import { ProductStatus } from './product-status.enum.js';
@Injectable()
export class ProductsService {
  private idCounter = 3;
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop Dell',
      price: 25000000,
      description: 'Laptop for developers',
      status: ProductStatus.IN_STOCK,
    },
    {
      id: 2,
      name: 'Keyboard',
      price: 1500000,
      status: ProductStatus.OUT_OF_STOCK,
    },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product | null {
    return this.products.find((product) => product.id === id) ?? null;
  }

  create(input: CreateProductInput): Product {
    const product: Product = {
      id: this.idCounter++,
      ...input,
    };

    this.products.push(product);

    return product;
  }
}
