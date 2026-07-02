import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './interfaces/product.interface';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      price: 10000000,
      category: 'Elektronik',
      stock: 10,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Mouse',
      price: 150000,
      category: 'Aksesoris',
      stock: 50,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 3,
      name: 'Keyboard',
      price: 300000,
      category: 'Aksesoris',
      stock: 30,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 4,
      name: 'Monitor',
      price: 2500000,
      category: 'Elektronik',
      stock: 15,
      isAvailable: true,
      createdAt: new Date(),
    },
    {
      id: 5,
      name: 'Headset',
      price: 500000,
      category: 'Audio',
      stock: 25,
      isAvailable: false,
      createdAt: new Date(),
    },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);

    if (!product) {
      throw new NotFoundException('Produk tidak ditemukan');
    }

    return product;
  }

  create(data: CreateProductDto): Product {
    const newProduct: Product = {
      id: this.products.length + 1,
      createdAt: new Date(),
      ...data,
    };

    this.products.push(newProduct);

    return newProduct;
  }

  update(id: number, data: UpdateProductDto): Product {
    const product = this.findOne(id);

    Object.assign(product, data);

    return product;
  }

  remove(id: number) {
    const index = this.products.findIndex((p) => p.id === id);

    if (index === -1) {
      throw new NotFoundException('Produk tidak ditemukan');
    }

    return this.products.splice(index, 1);
  }

  findByCategory(category: string): Product[] {
    return this.products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }

  findAvailable(): Product[] {
    return this.products.filter(
      (p) => p.stock > 0 && p.isAvailable,
    );
  }
}