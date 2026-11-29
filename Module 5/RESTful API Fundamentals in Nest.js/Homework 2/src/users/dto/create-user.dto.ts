import { IsString, Matches, IsPhoneNumber } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Mật khẩu phải là chuỗi' })
  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).*$/, {
    message: 'Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số',
  })
  password: string;

  @IsPhoneNumber('VN', {
    message: 'Số điện thoại không đúng định dạng Việt Nam',
  })
  phone: string;
}
