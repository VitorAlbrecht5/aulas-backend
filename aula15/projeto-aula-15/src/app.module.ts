import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConvidadosController } from './convidados/convidados.controller.js';
import { ConvidadosService } from './convidados/convidados.service.js';
import { ProdutosController } from './produtos/produtos.controller.js';

@Module({
  imports: [],
  controllers: [ProdutosController, AppController, ConvidadosController],
  providers: [AppService, ConvidadosService],
})
export class AppModule {}
