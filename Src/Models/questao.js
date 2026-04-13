const pool = require('../Config/database');

class Questao {
    static async getAll() {
        const result = await pool.query('SELECT * FROM questoes ORDER BY idc ASC');
        return result.rows;
    }

    static async getById(id) {
        const result = await pool.query('SELECT * FROM questoes WHERE idc = $1', [id]);
        return result.rows[0];
    }

    static async create(dados) {
        const { topicoid, enunciado, resposta, linkbib } = dados;
        const result = await pool.query(
            `INSERT INTO questoes (topicoid, enunciado, resposta, linkbib, dtinclusao) 
             VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP) RETURNING *`,
            [topicoid, enunciado, resposta, linkbib]
        );
        return result.rows[0];
    }

    static async update(id, dados) {
        const { topicoid, enunciado, resposta, linkbib } = dados;
        const result = await pool.query(
            `UPDATE questoes SET topicoid = $1, enunciado = $2, resposta = $3, linkbib = $4 
             WHERE idc = $5 RETURNING *`,
            [topicoid, enunciado, resposta, linkbib, id]
        );
        return result.rows[0];
    }

    static async delete(id) {
        const result = await pool.query('DELETE FROM questoes WHERE idc = $1 RETURNING *', [id]);
        return result.rowCount > 0;
    }

    static async viewGetAll() {
        const result = await pool.query('SELECT * FROM vw_questoes_completas ORDER BY NOMETOPICO');
        return result.rows;
    }

    static async viewGetByDisciplina(disciplina) {
        const result = await pool.query('SELECT * FROM vw_questoes_completas WHERE NOME_DISCIPLINA ILIKE $1', [`%${disciplina}%`]);
        return result.rows;
    }

    static async viewGetByTopico(topico) {
        const result = await pool.query('SELECT * FROM vw_questoes_completas WHERE NOMETOPICO ILIKE $1', [`%${topico}%`]);
        return result.rows;
    }
static async viewSearchGeral(palavra) {
    // No PostgreSQL usamos $1 para parâmetros e ILIKE para ignorar maiúsculas/minúsculas
    const sql = `
        SELECT * FROM vw_questoes_completas 
        WHERE "enunciado" ILIKE $1 
           OR "resposta" ILIKE $1
    `;
    
    const termo = `%${palavra}%`;
    // Usamos 'pool.query' (que é o que você importou no topo do arquivo)
    const result = await pool.query(sql, [termo]);
    return result.rows;
}
    static async viewDetalhada() {
        const result = await pool.query(`
            SELECT q.idc AS ID_QUESTAO, t.destop AS NOME_TOPICO, q.enunciado AS ENUNCIADO, q.resposta AS RESPOSTA
            FROM questoes q JOIN topico t ON q.topicoid = t.idt ORDER BY q.idc`);
        return result.rows;
    }
}

module.exports = Questao;