import { Controller, Get, NotFoundException } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('test-error')
  testError() {
    throw new NotFoundException('Dữ liệu không tồn tại');
  }
}
