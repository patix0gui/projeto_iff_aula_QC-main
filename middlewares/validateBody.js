/**
 * Middleware reutilizável de validação do body da requisição com Zod.
 *
 * Padrão: Error Propagation (async-and-errors.md)
 * - Se válido: substitui req.body pelo valor parseado (sanitizado) e chama next()
 * - Se inválido: propaga o ZodError via next(error) para o errorBoundary
 *   (princípio DRY — tratamento centralizado no errorBoundary)
 *
 * Uso nas rotas:
 *   router.post('/users', validateBody(createUserSchema), userController.store);
 */
function validateBody(schema) {
    return (req, res, next) => {
        try {
            // parse() valida e transforma (ex: trim, toLowerCase definidos no schema)
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            // Propaga qualquer erro (ZodError ou inesperado) para o errorBoundary
            next(error);
        }
    };
}

module.exports = { validateBody };
