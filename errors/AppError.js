/**
 * Classes de erro customizadas
 * Padrão: Custom Error Types (async-and-errors.md)
 *
 * Permite lançar erros semânticos (NotFound, Conflict, etc.)
 * que são tratados automaticamente pelo errorBoundary.
 */

class AppError extends Error {
    constructor(message, code, statusCode, isOperational = true) {
        super(message);
        this.name = this.constructor.name;
        this.code = code;
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends AppError {
    constructor(message) {
        super(message, 'VALIDATION_ERROR', 400);
    }
}

class NotFoundError extends AppError {
    constructor(message) {
        super(message, 'NOT_FOUND', 404);
    }
}

class ForbiddenError extends AppError {
    constructor(message) {
        super(message, 'FORBIDDEN', 403);
    }
}

class ConflictError extends AppError {
    constructor(message) {
        super(message, 'CONFLICT', 409);
    }
}

module.exports = { AppError, ValidationError, NotFoundError, ForbiddenError, ConflictError };
