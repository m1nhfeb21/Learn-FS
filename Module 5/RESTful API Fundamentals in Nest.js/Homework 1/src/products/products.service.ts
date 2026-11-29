import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto.js";
import { UpdateProductDto } from "./dto/update-product.dto.js";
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

  findAll() {
    return this.products;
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
