import { Controller, Get, Post } from '@nestjs/common';

@Controller('inventory')
export class InventoryController {
  @Get()
  findAll() {
    return {
      message: 'Danh sách hàng hóa',
    };
  }

  @Post()
  create() {
    return {
      message: 'Thêm hàng hóa thành công',
    };
  }
}
