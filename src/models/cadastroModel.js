const db = require('../config/db');

const CadastroModel = {
  listarTodos: async () => {
    const [rows] = await db.query('SELECT * FROM cadastros');
    return rows;
  },

  criar: async (nome, email) => {
    const [result] = await db.query(
      'INSERT INTO cadastros (nome, email) VALUES (?, ?)',
      [nome, email]
    );
    return result;
  },

  atualizar: async (id, nome, email) => {
    const [result] = await db.query(
      'UPDATE cadastros SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );
    return result;
  },

  deletar: async (id) => {
    const [result] = await db.query(
      'DELETE FROM cadastros WHERE id = ?',
      [id]
    );
    return result;
  }
};

module.exports = CadastroModel;