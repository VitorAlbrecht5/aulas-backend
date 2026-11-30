import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';

import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SupervisorMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const role = req.headers['x-user-role'];

    if (role !== 'supervisor') {
      throw new ForbiddenException(
        'Acesso permitido somente para supervisores',
      );
    }

    next();
  }
}
