const { z } = require('zod');

/**
 * Schema de criação de usuário (POST /api/users)
 * Valida: name, email, age
 */
const createUserSchema = z.object({
    name: z
        .string({ required_error: 'Nome é obrigatório' })
        .min(2, { message: 'Nome deve ter no mínimo 2 caracteres' })
        .max(100, { message: 'Nome deve ter no máximo 100 caracteres' })
        .trim(),

    email: z
        .string({ required_error: 'E-mail é obrigatório' })
        .email({ message: 'Informe um e-mail válido' })
        .toLowerCase()
        .trim(),

    age: z
        .number({ required_error: 'Idade é obrigatória', invalid_type_error: 'Idade deve ser um número' })
        .int({ message: 'Idade deve ser um número inteiro' })
        .positive({ message: 'Idade deve ser um número positivo' })
        .max(150, { message: 'Idade inválida' }),
});

/**
 * Schema de atualização de usuário (PUT /api/users/:id)
 * Todos os campos são opcionais
 */
const updateUserSchema = z.object({
    name: z
        .string()
        .min(2, { message: 'Nome deve ter no mínimo 2 caracteres' })
        .max(100, { message: 'Nome deve ter no máximo 100 caracteres' })
        .trim()
        .optional(),

    email: z
        .string()
        .email({ message: 'Informe um e-mail válido' })
        .toLowerCase()
        .trim()
        .optional(),

    age: z
        .number({ invalid_type_error: 'Idade deve ser um número' })
        .int({ message: 'Idade deve ser um número inteiro' })
        .positive({ message: 'Idade deve ser um número positivo' })
        .max(150, { message: 'Idade inválida' })
        .optional(),
});

module.exports = { createUserSchema, updateUserSchema };
