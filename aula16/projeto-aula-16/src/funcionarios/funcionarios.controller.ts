import { Body, Controller, Post } from '@nestjs/common';
import { z } from 'zod';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { funcionarioSchema } from '../schemas/funcionario.schema.js';

type Funcionario = z.infer<typeof funcionarioSchema>;

@Controller('funcionarios')
export class FuncionariosController {

  @Post()
  criar(
    @Body(new ZodValidationPipe(funcionarioSchema))
    funcionario: Funcionario,
  ) {
    return {
      mensagem: 'Funcionário cadastrado com sucesso!',
      funcionario,
    };
  }
}