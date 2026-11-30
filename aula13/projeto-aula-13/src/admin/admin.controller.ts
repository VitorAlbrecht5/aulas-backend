import { Controller, Get } from '@nestjs/common';

@Controller('admin')
export class AdminController {

  @Get()
  inicio() {
    return 'Área do administrador';
  }

  @Get('relatorio')
  relatorio() {
    return 'Relatório administrativo';
  }
}