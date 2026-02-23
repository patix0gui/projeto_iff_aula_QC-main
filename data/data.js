/**
 * Model - Dados simulados (banco de dados em memória)
 * Responsável por armazenar e gerenciar os dados dos usuários
 */

let users = [
    {
        id: 1,
        name: 'Alice Silva',
        email: 'alice@email.com',
        age: 28,
        created_at: new Date('2024-01-10').toISOString(),
        updated_at: new Date('2024-01-10').toISOString(),
    },
    {
        id: 2,
        name: 'Bruno Souza',
        email: 'bruno@email.com',
        age: 34,
        created_at: new Date('2024-02-15').toISOString(),
        updated_at: new Date('2024-02-15').toISOString(),
    },
];

/** Retorna o próximo ID disponível */
function nextId() {
    return users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
}

/** Retorna todos os usuários */
function findAll() {
    return [...users];
}

/** Busca usuário por ID */
function findById(id) {
    return users.find((u) => u.id === id) || null;
}

/** Busca usuário por e-mail */
function findByEmail(email) {
    return users.find((u) => u.email === email) || null;
}

/** Cria um novo usuário e retorna o objeto criado */
function create({ name, email, age }) {
    const now = new Date().toISOString();
    const newUser = {
        id: nextId(),
        name,
        email,
        age,
        created_at: now,
        updated_at: now,
    };
    users.push(newUser);
    return newUser;
}

/** Atualiza um usuário existente */
function update(id, data) {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    users[index] = {
        ...users[index],
        ...data,
        updated_at: new Date().toISOString(),
    };
    return users[index];
}

/** Remove um usuário pelo ID */
function remove(id) {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    const deleted = users.splice(index, 1);
    return deleted[0];
}

module.exports = { findAll, findById, findByEmail, create, update, remove };
