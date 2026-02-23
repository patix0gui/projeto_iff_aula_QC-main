const userRepository = require('../repositories/UserRepository');
const { NotFoundError, ConflictError } = require('../errors/AppError');

/**
 * Service - Camada de lógica de negócio
 * Regras de negócio e orquestração entre repositórios.
 * NÃO conhece HTTP (req/res).
 *
 * Padrão: Error Propagation (async-and-errors.md)
 * - Erros operacionais (NotFound, Conflict) são lançados diretamente.
 * - Erros inesperados do repository são capturados, logados e re-lançados.
 * - Nunca faz "fire and forget" — sempre propaga ou trata o erro.
 */

/**
 * Lista todos os usuários
 * @returns {Array} Lista de usuários
 */
function listAll() {
    try {
        return userRepository.findAll();
    } catch (error) {
        console.error('[UserService.listAll] Erro ao listar usuários:', error);
        throw error;
    }
}

/**
 * Busca usuário por ID
 * @param {number} id - ID do usuário
 * @returns {Object} Usuário encontrado
 * @throws {NotFoundError} Se o usuário não existir
 */
function findById(id) {
    try {
        const user = userRepository.findById(id);
        if (!user) {
            throw new NotFoundError('Usuário não encontrado.');
        }
        return user;
    } catch (error) {
        // Re-lança erros operacionais (NotFound) sem logar — são esperados
        if (error.isOperational) throw error;
        console.error(`[UserService.findById] Erro inesperado id=${id}:`, error);
        throw error;
    }
}

/**
 * Cria um novo usuário (regra: e-mail único)
 * @param {Object} data - Dados do usuário { name, email, age }
 * @returns {Object} Usuário criado
 * @throws {ConflictError} Se o e-mail já estiver em uso
 */
function create(data) {
    try {
        const existing = userRepository.findByEmail(data.email);
        if (existing) {
            throw new ConflictError('Já existe um usuário cadastrado com este e-mail.');
        }
        return userRepository.create(data);
    } catch (error) {
        if (error.isOperational) throw error;
        console.error('[UserService.create] Erro inesperado:', error);
        throw error;
    }
}

/**
 * Atualiza um usuário existente
 * @param {number} id - ID do usuário
 * @param {Object} data - Dados a atualizar
 * @returns {Object} Usuário atualizado
 * @throws {NotFoundError} Se o usuário não existir
 * @throws {ConflictError} Se o e-mail já estiver em uso por outro
 */
function update(id, data) {
    try {
        // Garante que o usuário existe
        findById(id);

        // Se mudou o e-mail, verifica unicidade
        if (data.email) {
            const existing = userRepository.findByEmail(data.email);
            if (existing && existing.id !== id) {
                throw new ConflictError('Este e-mail já está em uso por outro usuário.');
            }
        }

        return userRepository.update(id, data);
    } catch (error) {
        if (error.isOperational) throw error;
        console.error(`[UserService.update] Erro inesperado id=${id}:`, error);
        throw error;
    }
}

/**
 * Remove um usuário
 * @param {number} id - ID do usuário
 * @returns {Object} Usuário removido
 * @throws {NotFoundError} Se o usuário não existir
 */
function remove(id) {
    try {
        findById(id); // garante que existe
        return userRepository.remove(id);
    } catch (error) {
        if (error.isOperational) throw error;
        console.error(`[UserService.remove] Erro inesperado id=${id}:`, error);
        throw error;
    }
}

module.exports = { listAll, findById, create, update, remove };
