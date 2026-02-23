const userService = require('../services/userService');
const { asyncErrorWrapper } = require('../middlewares/asyncErrorWrapper');

/**
 * Controller - Camada de controle dos usuários
 * Responsável APENAS por:
 *   - Parsear parâmetros da requisição (params, body, query)
 *   - Chamar o Service correspondente
 *   - Formatar e enviar a resposta HTTP
 *
 * Padrão: Controller Layer (architecture-overview.md)
 * - NÃO possui lógica de negócio (delega ao Service)
 * - NÃO acessa dados diretamente (usa Service)
 *
 * Todos os métodos usam asyncErrorWrapper para que qualquer erro
 * seja automaticamente capturado e repassado ao errorBoundary.
 */
const userController = {
    /**
     * GET /api/users
     * Lista todos os usuários ativos
     */
    index: asyncErrorWrapper(async (req, res) => {
        const users = userService.listAll();

        return res.status(200).json({
            success: true,
            count: users.length,
            data: users,
        });
    }),

    /**
     * GET /api/users/:id
     * Busca um usuário pelo ID
     */
    show: asyncErrorWrapper(async (req, res) => {
        const id = parseInt(req.params.id, 10);
        const user = userService.findById(id);

        return res.status(200).json({
            success: true,
            data: user,
        });
    }),

    /**
     * POST /api/users
     * Cria um novo usuário
     *
     * Body esperado (já validado pelo middleware validateBody):
     *   { name: string, email: string, age: number }
     */
    store: asyncErrorWrapper(async (req, res) => {
        const { name, email, age } = req.body;
        const newUser = userService.create({ name, email, age });

        return res.status(201).json({
            success: true,
            message: 'Usuário cadastrado com sucesso!',
            data: newUser,
        });
    }),

    /**
     * PUT /api/users/:id
     * Atualiza um usuário existente
     *
     * Body esperado (já validado pelo middleware validateBody):
     *   { name?: string, email?: string, age?: number }
     */
    update: asyncErrorWrapper(async (req, res) => {
        const id = parseInt(req.params.id, 10);
        const user = userService.update(id, req.body);

        return res.status(200).json({
            success: true,
            message: 'Usuário atualizado com sucesso!',
            data: user,
        });
    }),

    /**
     * DELETE /api/users/:id
     * Remove um usuário pelo ID
     */
    destroy: asyncErrorWrapper(async (req, res) => {
        const id = parseInt(req.params.id, 10);
        userService.remove(id);

        return res.status(200).json({
            success: true,
            message: 'Usuário removido com sucesso!',
        });
    }),
};

module.exports = userController;
