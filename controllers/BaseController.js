/**
 * BaseController - Classe base para todos os controllers
 * Centraliza respostas padronizadas de sucesso e erro.
 */
class BaseController {
    /** Resposta de sucesso (200) */
    success(res, data, message = 'Sucesso') {
        return res.status(200).json({ success: true, message, data });
    }

    /** Resposta de criação (201) */
    created(res, data, message = 'Recurso criado com sucesso') {
        return res.status(201).json({ success: true, message, data });
    }

    /** Resposta sem conteúdo (204) — ex: delete */
    noContent(res) {
        return res.status(204).send();
    }
}

module.exports = BaseController;
