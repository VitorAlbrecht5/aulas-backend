import { z } from 'zod';

export const funcionarioSchema = z.object({
  nome: z.string().min(3, 'O nome deve ter no mínimo 3 caracteres'),

  email: z.string().email('E-mail inválido'),

  idade: z.number()
    .min(18, 'A idade mínima é 18 anos')
    .max(65, 'A idade máxima é 65 anos'),

  departamento: z.enum(['TI', 'RH', 'Vendas'], {
    message: 'Departamento deve ser TI, RH ou Vendas',
  }),
});