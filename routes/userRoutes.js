/**
 * Routes - Camada de definição de rotas de usuários
 * Responsável APENAS por:
 *   - Registrar rotas no Express Router
 *   - Aplicar middlewares específicos
 *   - Delegar ao Controller
 *
 * Padrão: Routes Layer (architecture-overview.md)
 * - NÃO possui lógica de negócio
 * - NÃO possui lógica de validação (delega ao middleware)
 */

const { Router } = require('express');
const userController                      = require('../controllers/userController');
const { validateBody }                    = require('../middlewares/validateBody');
const { createUserSchema, updateUserSchema } = require('../validators/userSchemas');

const router = Router();

/**
 * GET /api/users
 * Lista todos os usuários cadastrados
 */
router.get('/', userController.index);

/**
 * GET /api/users/:id
 * Busca um usuário pelo ID
 */
router.get('/:id', userController.show);

/**
 * POST /api/users
 * Cria um novo usuário
 * O middleware validateBody(createUserSchema) valida os dados com Zod
 * antes de chamar o controller — se inválido, responde 400 automaticamente
 */
router.post('/', validateBody(createUserSchema), userController.store);

/**
 * PUT /api/users/:id
 * Atualiza um usuário existente
 * O middleware validateBody(updateUserSchema) valida os dados com Zod
 */
router.put('/:id', validateBody(updateUserSchema), userController.update);

/**
 * DELETE /api/users/:id
 * Remove um usuário pelo ID
 */
router.delete('/:id', userController.destroy);

module.exports = router;
