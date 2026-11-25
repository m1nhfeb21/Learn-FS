# Bài thực hành 4 — API Key Guard (NestJS)

## Yêu cầu

- Tạo class `ApiKeyGuard` implements `CanActivate`.
- Sử dụng `ExecutionContext` để lấy request HTTP và header `x-api-key`.
- Chỉ cho phép truy cập khi key bằng `12345`; nếu thiếu hoặc sai thì trả `false`, NestJS phản hồi HTTP 403.

## Vị trí code

- `src/api-key/api-key.guard.ts`: kiểm tra API key.
- `src/inventory/inventory.controller.ts`: áp dụng `@UseGuards(ApiKeyGuard)` cho `GET /inventory/:id`, dùng `ParseIntPipe` và dữ liệu giả lập Laptop (ID 1).
- Giữ nguyên các endpoint và middleware của bài trước.

## Chạy và kiểm tra

```bash
npm ci --legacy-peer-deps
npm run start:dev
```

Trong terminal thứ hai:

```bash
curl -i http://localhost:3000/inventory/1
curl -i -H 'x-api-key: 123' http://localhost:3000/inventory/1
curl -i -H 'x-api-key: 12345' http://localhost:3000/inventory/1
curl -i -H 'x-api-key: 12345' http://localhost:3000/inventory/2
curl -i -H 'x-api-key: 12345' http://localhost:3000/inventory/abc
curl -i http://localhost:3000/inventory
```

Kết quả đã kiểm tra:

| Request | API key | Status |
| --- | --- | --- |
| GET /inventory/1 | Thiếu | 403 |
| GET /inventory/1 | Sai | 403 |
| GET /inventory/1 | Đúng | 200 |
| GET /inventory/2 | Đúng | 404 |
| GET /inventory/abc | Đúng | 400 |
| GET /inventory | Thiếu | 200 (không áp dụng guard) |

Response thành công:

```json
{"id": 1, "name": "Laptop"}
```

Kiểm tra build và unit test:

```bash
npm run build
npm test
```

Lưu ý: `12345` là key giả lập theo đề bài, không phải secret thực tế. Khi triển khai thật cần sử dụng key mạnh, quản lý secrets và HTTPS.
