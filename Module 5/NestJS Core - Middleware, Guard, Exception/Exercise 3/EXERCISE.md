# Bài thực hành 3 — Route-specific Middleware (NestJS)

## Yêu cầu

- Tạo class `AuditMiddleware` implements `NestMiddleware`.
- Cấu hình `AppModule.configure()` để middleware chỉ chạy với POST trên `/inventory` và các đường dẫn con.
- GET không in audit log, POST phù hợp in audit log.

## Vị trí code

- `src/audit/audit.middleware.ts`: ghi HTTP method, `req.originalUrl` và gọi `next()`.
- `src/app.module.ts`: đăng ký bằng `consumer.apply(AuditMiddleware).forRoutes({ path: 'inventory{/*splat}', method: RequestMethod.POST })`.
- `src/inventory/inventory.controller.ts`: cung cấp GET và POST `/inventory` để demo.
- `src/main.ts`: không đăng ký global logger của bài 1 để dễ kiểm tra audit log.

## Chạy và kiểm tra

```bash
npm ci --legacy-peer-deps
npm run start:dev
```

Trong terminal thứ hai:

```bash
curl -i http://localhost:3000/inventory
curl -i -X POST http://localhost:3000/inventory
curl -i -X POST http://localhost:3000/inventory/items
curl -i -X POST http://localhost:3000/users
curl -i -X PUT http://localhost:3000/inventory
curl -i -X POST http://localhost:3000/inventory-other
```

Kết quả đã kiểm tra:

| Request | Status | Audit log |
| --- | --- | --- |
| GET /inventory | 200 | Không |
| POST /inventory | 201 | Có |
| POST /inventory/items | 404 | Có |
| POST /users | 404 | Không |
| PUT /inventory | 404 | Không |
| POST /inventory-other | 404 | Không |

Các route con chưa có controller vẫn có thể đi qua middleware trước khi trả 404. Bài này chỉ demo ghi log, chưa kiểm tra dữ liệu độc hại hay lưu audit log vào cơ sở dữ liệu.

```bash
npm run build
npm test
```
