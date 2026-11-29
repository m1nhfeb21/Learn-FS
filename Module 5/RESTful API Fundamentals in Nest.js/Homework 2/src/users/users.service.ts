import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
  create(dto: CreateUserDto) {
    // Validation demo only: do not return or store the password.
    return { message: 'Dữ liệu đăng ký hợp lệ', phone: dto.phone };
  }
}
