import {
  Controller,
  Get,
  Post,
  Param,
  UseGuards,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { ApiKeyGuard } from '../api-key/api-key.guard.js';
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

  @Get(':id')
  @UseGuards(ApiKeyGuard)
  findOne(@Param('id', ParseIntPipe) id: number) {
    if (id !== 1) {
      throw new NotFoundException('Không tìm thấy hàng hóa');
    }
    return {
      id: id,
      name: 'Laptop',
    };
  }
}
