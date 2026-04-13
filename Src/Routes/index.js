const express = require('express');
const router = express.Router();
const questaoRoutes = require('./questao');
const topicoRoutes = require('./topico');

// Rota raiz da API (Boas-vindas e Índice)
router.get('/', (req, res) => {
    res.json({
        message: "API do Sistema de Questões",
        endpoints: {
            topicos: "/api/topicos",
            questoes: "/api/questoes",
            busca_view: "/api/questoes/view/all"
        }
    });
});

// Registrar as outras rotas
router.use('/questoes', questaoRoutes);
router.use('/topicos', topicoRoutes);

module.exports = router;