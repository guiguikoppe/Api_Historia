const Topico = require('../Models/topico');

const topicoController = {
    async listar(req, res) {
        try {
            const topicos = await Topico.findAll();
            res.json(topicos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async buscarPorId(req, res) {
        try {
            const topico = await Topico.findById(req.params.id);
            if (!topico) return res.status(404).json({ error: 'Tópico não encontrado' });
            res.json(topico);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async criar(req, res) {
        try {
            const novoTopico = await Topico.create(req.body);
            res.status(201).json({ success: true, data: novoTopico });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async atualizar(req, res) {
        try {
            const topicoAtualizado = await Topico.update(req.params.id, req.body);
            if (!topicoAtualizado) return res.status(404).json({ error: 'Tópico não encontrado' });
            res.json({ success: true, data: topicoAtualizado });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    async deletar(req, res) {
        try {
            const deletado = await Topico.delete(req.params.id);
            res.json({ success: true, message: 'Tópico e suas questões foram deletados' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = topicoController;