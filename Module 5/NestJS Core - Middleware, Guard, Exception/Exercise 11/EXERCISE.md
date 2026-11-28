# Bài thực hành 11 — Rate Limiting cơ bản (NestJS)

## Yêu cầu

- Giới hạn mỗi IP tối đa 10 request trong một cửa sổ 60 giây.
- Dùng Map in-memory lưu IP, count và resetTime.
- Trả HTTP 429 Too Many Requests khi vượt giới hạn.

## Vị trí code

- `src/rate-limit/rate-limit.guard.ts`: lấy IP, quản lý bộ đếm và thời điểm hết hạn, ném HttpException với HTTP 429 khi hết lượt.
- `src/app.module.ts`: đăng ký global guard thông qua APP_GUARD.
- Project sử dụng ProductsApi, endpoint kiểm tra là `GET /products`.

## Chạy và kiểm tra

```bash
npm ci --legacy-peer-deps
npm run start:dev
```

Khởi động lại server để bộ đếm trống, rồi chạy trong terminal khác:

```bash
for i in {1..15}; do
  printf 'Request %s: ' "$i"
  curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/products
done
```

Hoặc lưu GET http://localhost:3000/products vào một Postman Collection, chạy Runner với 15 iterations, delay 0, và chụp ảnh kết quả HTTP 429.

Kết quả kiểm tra thực tế: request 1–10 trả 200, request 11–15 trả 429.

```json
{"statusCode":429,"message":"Too Many Requests"}
```

Kiểm tra build và unit test:

```bash
npm run build
npm test
```

Lưu ý: Map chỉ nằm trong RAM của một process; chưa tự dọn các IP hết hạn không quay lại, chưa xử lý đầy đủ proxy và không chia sẻ bộ đếm giữa các instance. Đây là bản thực hành, không phải cấu hình production.
