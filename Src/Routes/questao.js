const express = require('express');
const router = express.Router();
const questaoController = require('../Controllers/questaoController');

// Rotas existentes para tabelas
router.get('/', questaoController.listar);

// --- ESTAS LINHAS ABAIXO CAUSAM O ERRO (Funções não existem no Controller) ---
// router.get('/completo', questaoController.listarCompleto); 
// router.get('/com-topico', questaoController.listarComTopico);
// router.get('/buscar', questaoController.buscarPorEnunciado);
// router.get('/guerra', questaoController.buscarQuestoesGuerra);
// router.get('/topico/:topicoid', questaoController.buscarPorTopico);
// ----------------------------------------------------------------------------

router.get('/:id', questaoController.buscarPorId);
router.post('/', questaoController.criar);
router.put('/:id', questaoController.atualizar);
router.delete('/:id', questaoController.deletar);

// ============ ROTAS PARA A VIEW ============
router.get('/view/all', questaoController.viewListar);
router.get('/view/detalhada', questaoController.viewDetalhada);
router.get('/view/buscar/disciplina', questaoController.viewBuscarPorDisciplina);
router.get('/view/buscar/topico', questaoController.viewBuscarPorTopico);
router.get('/view/buscar/enunciado', questaoController.viewBuscarPorEnunciado);

module.exports = router;