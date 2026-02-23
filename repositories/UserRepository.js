const db = require('../data/data');

/**
 * Repository - Camada de acesso a dados
 * Responsável APENAS por operações de leitura/escrita nos dados.
 * NÃO contém regras de negócio. NÃO conhece HTTP.
 *
 * Padrão: Error Propagation (async-and-errors.md)
 * Cada operação é envolvida em try-catch para capturar erros
 * de acesso a dados e propagá-los com contexto para a camada superior.
 */

/**
 * Retorna todos os usuários
 * @returns {Array} Lista de usuários
 */
function findAll() {
    try {
        return db.findAll();
    } catch (error) {
        console.error('[UserRepository.findAll] Erro ao buscar usuários:', error);
        throw error;
    }
}

/**
 * Busca usuário por ID
 * @param {number} id - ID do usuário
 * @returns {Object|null} Usuário encontrado ou null
 */
function findById(id) {
    try {
        return db.findById(id);
    } catch (error) {
        console.error(`[UserRepository.findById] Erro ao buscar usuário id=${id}:`, error);
        throw error;
    }
}

/**
 * Busca usuário por e-mail
 * @param {string} email - E-mail do usuário
 * @returns {Object|null} Usuário encontrado ou null
 */
function findByEmail(email) {
    try {
        return db.findByEmail(email);
    } catch (error) {
        console.error(`[UserRepository.findByEmail] Erro ao buscar por email=${email}:`, error);
        throw error;
    }
}

/**
 * Cria um novo usuário
 * @param {Object} data - Dados do usuário { name, email, age }
 * @returns {Object} Usuário criado
 */
function create(data) {
    try {
        return db.create(data);
    } catch (error) {
        console.error('[UserRepository.create] Erro ao criar usuário:', error);
        throw error;
    }
}

/**
 * Atualiza um usuário existente
 * @param {number} id - ID do usuário
 * @param {Object} data - Dados a atualizar
 * @returns {Object|null} Usuário atualizado ou null
 */
function update(id, data) {
    try {
        return db.update(id, data);
    } catch (error) {
        console.error(`[UserRepository.update] Erro ao atualizar usuário id=${id}:`, error);
        throw error;
    }
}

/**
 * Remove um usuário
 * @param {number} id - ID do usuário
 * @returns {Object|null} Usuário removido ou null
 */
function remove(id) {
    try {
        return db.remove(id);
    } catch (error) {
        console.error(`[UserRepository.remove] Erro ao remover usuário id=${id}:`, error);
        throw error;
    }
}

module.exports = { findAll, findById, findByEmail, create, update, remove };
