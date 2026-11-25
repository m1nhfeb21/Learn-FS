import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { InventoryController } from './inventory/inventory.controller.js';
import { AuditMiddleware } from './audit/audit.middleware.js';

@Module({
  imports: [],
  controllers: [AppController, InventoryController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuditMiddleware).forRoutes({
      path: 'inventory{/*splat}',
      method: RequestMethod.POST,
    });
  }
}
