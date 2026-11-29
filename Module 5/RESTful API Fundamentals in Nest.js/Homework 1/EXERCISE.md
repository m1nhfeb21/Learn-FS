# Homework 1 — DTO Validation nâng cao

## Yêu cầu
- CreateUserDto sử dụng @Matches() để kiểm tra ít nhất một chữ hoa, một chữ thường và một chữ số.
- Thông báo lỗi bằng tiếng Việt; kiểm tra số điện thoại Việt Nam với @IsPhoneNumber('VN').
- Gửi mật khẩu 123456, nhận HTTP 400.

## Chạy project

```bash
npm ci
npm run start:dev
```

POST http://localhost:3000/users (Body: raw JSON)

```json
{"password":"123456","phone":"0912345678"}
```

Response thực tế (HTTP 400):

```json
{
  "message": ["Mật khẩu phải có ít nhất 1 chữ hoa, 1 chữ thường và 1 chữ số"],
  "error": "Bad Request",
  "statusCode": 400
}
```

Mật khẩu mẫu `Abc123` với số điện thoại trên trả HTTP 201; số điện thoại `123` trả HTTP 400. Đây là demo validation, không lưu tài khoản và không trả mật khẩu. Products API của hands-on lab được giữ nguyên.
