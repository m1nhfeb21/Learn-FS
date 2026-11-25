# Bài thực hành 2 — Built-in HTTP Exception (NestJS)

## Yêu cầu

- Tạo endpoint `GET /test-error` trong controller.
- Ném `NotFoundException('Dữ liệu không tồn tại')`.
- NestJS tự xử lý ngoại lệ và trả HTTP 404 với JSON tương ứng.

## Vị trí code

- `src/app.controller.ts`: phương thức `testError()` sử dụng `@Get('test-error')` và `throw new NotFoundException(...)`.
- Giữ lại functional logging middleware từ bài 1.

## Chạy và kiểm tra

```bash
npm ci --legacy-peer-deps
npm run start:dev
```

Trong terminal thứ hai:

```bash
curl -i http://localhost:3000/test-error
```

Kỳ vọng: HTTP 404 Not Found và body JSON (thứ tự trường không quan trọng):

```json
{
  "statusCode": 404,
  "message": "Dữ liệu không tồn tại",
  "error": "Not Found"
}
```

Kiểm tra build và unit test:

```bash
npm run build
npm test
```
