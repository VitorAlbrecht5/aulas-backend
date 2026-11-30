import {
  Module,
  NestModule,
  MiddlewareConsumer,
} from '@nestjs/common';

import { LoggerMiddleware } from './logger/logger.middleware.js';
import { SupervisorMiddleware } from './supervisor/supervisor.middleware.js';

import { AdminController } from './admin/admin.controller.js';

@Module({
  imports: [],
  controllers: [AdminController],
  providers: [],
})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer) {

    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');

    consumer
      .apply(SupervisorMiddleware)
      .forRoutes(AdminController);

  }
}