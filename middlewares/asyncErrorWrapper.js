/**
 * asyncErrorWrapper — captura erros de handlers async e repassa para next()
 * Padrão: asyncErrorWrapper Utility (async-and-errors.md)
 *
 * Uso nas rotas:
 *   router.get('/users', asyncErrorWrapper(async (req, res) => { ... }));
 *
 * Sem ele, um throw dentro de um handler async não é capturado pelo Express
 * e gera um "unhandled promise rejection". Com ele, o erro vai direto para
 * o errorBoundary.
 */
function asyncErrorWrapper(handler) {
    return async (req, res, next) => {
        try {
            await handler(req, res, next);
        } catch (error) {
            next(error);
        }
    };
}

module.exports = { asyncErrorWrapper };
