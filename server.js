const express = require('express');
const cors    = require('cors');
const path    = require('path');

const userRoutes             = require('./routes/userRoutes');
const { errorBoundary }      = require('./middlewares/errorBoundary');

const app  = express();
const PORT = 3000;

// ─── Middlewares globais ────────────────────────────────────────────────────
app.use(cors());                          // Permite requisições do front-end
app.use(express.json());                  // Parseia body JSON
app.use(express.static(path.join(__dirname, 'public'))); // Serve o front-end

// ─── Rotas da API ───────────────────────────────────────────────────────────
app.use('/api/users', userRoutes);

// ─── Error Boundary (DEVE ser o último middleware) ──────────────────────────
app.use(errorBoundary);

// ─── Handlers globais para erros não capturados ─────────────────────────────
// Padrão: Unhandled Rejections (async-and-errors.md)
// Captura promises rejeitadas sem handler e exceções não tratadas.
process.on('unhandledRejection', (reason, promise) => {
    console.error('[unhandledRejection] Promise rejeitada sem handler:', {
        reason: reason instanceof Error ? reason.message : reason,
        stack: reason instanceof Error ? reason.stack : undefined,
    });
});

process.on('uncaughtException', (error) => {
    console.error('[uncaughtException] Erro fatal não capturado:', {
        name: error.name,
        message: error.message,
        stack: error.stack,
    });
    process.exit(1);
});

// ─── Inicia o servidor ──────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
    console.log(`📋 API de usuários: http://localhost:${PORT}/api/users`);
    console.log(`🌐 Front-end: http://localhost:${PORT}`);
});
