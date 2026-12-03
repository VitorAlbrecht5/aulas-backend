import { ArgumentMetadata, Injectable, BadRequestException, PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform { // Todo o Pipe do NestJS implementa PipeTransform
  constructor(private schema: ZodType) {} // Recebe a "lista de regras" (schema) no constructor

  transform(valor: unknown) { // Método que roda Antes do controller receber o Body
    const r = this.schema.safeParse(valor); // Valida o objeto sem explodir a exceção crua (devolve { sucess, data/error })

    if (!r.success) { // Se algum campo falhou nas regras do schema:
      const erros = r.error.issues.map( // Monta um array legível com todos os erros de uma vez
        (i) => `${i.path.join('.')}: ${i.message}`, // Ex: "nome: mínimo 3 letras", "idade: mínimo 18 anos"
      );
      throw new BadRequestException(erros); // Barra na porta com Status 400 Bad Request
    }
    return r.data; // Se passou, entrega o dado limpo e tipado para o controller
  }
}
