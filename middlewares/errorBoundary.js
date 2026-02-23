const { z } = require('zod');
const { AppError } = require('../errors/AppError');

/**
 * Error Boundary — middleware global de tratamento de erros
 * Padrão: Error Propagation (async-and-errors.md)
 *
 * DEVE ser registrado como o ÚLTIMO app.use() no server.js.
 * Captura todos os erros passados via next(error).
 *
 * Fluxo:
 *   1. ZodError       → 400 com detalhes dos campos inválidos
 *   2. AppError       → statusCode específico (operacional, esperado)
 *   3. Erro genérico  → 500 (não operacional, inesperado — logado em detalhe)
 */
function errorBoundary(err, req, res, next) {
    // ─── Erros de validação Zod (do middleware validateBody) ────────────
    if (err instanceof z.ZodError) {
        return res.status(400).json({
            success: false,
            error: {
                message: 'Dados inválidos. Verifique os campos informados.',
                code: 'VALIDATION_ERROR',
                details: err.errors.map((e) => ({
                    field: e.path.join('.'),
                    message: e.message,
                })),
            },
        });
    }

    // ─── Erros operacionais conhecidos (AppError e subclasses) ──────────
    if (err instanceof AppError && err.isOperational) {
        return res.status(err.statusCode).json({
            success: false,
            error: {
                message: err.message,
                code: err.code,
            },
        });
    }

    // ─── Erro não operacional / desconhecido ────────────────────────────
    // Erros inesperados são logados em detalhe para debugging.
    // Em produção, nunca expor detalhes internos ao cliente.
    console.error('[errorBoundary] Erro não operacional:', {
        name: err.name,
        message: err.message,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method,
    });

    res.status(500).json({
        success: false,
        error: {
            message: 'Erro interno do servidor.',
            code: 'INTERNAL_ERROR',
        },
    });
}

module.exports = { errorBoundary };
