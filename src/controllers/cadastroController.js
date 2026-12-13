const db = require('../config/db');

exports.criar = async (req, res) => {
  try {
    const { nome, email } = req.body;
    if (!nome || !email) {
      return res.status(400).json({ erro: 'Nome e email são obrigatórios' });
    }
    const [result] = await db.query(
      'INSERT INTO cadastros (nome, email) VALUES (?, ?)',
      [nome, email]
    );
    return res.status(201).json({ id: result.insertId, nome, email });
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao inserir cadastro' });
  }
};

exports.listar = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM cadastros ORDER BY id DESC');
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao listar cadastros' });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { nome, email } = req.body;
    const [result] = await db.query(
      'UPDATE cadastros SET nome = ?, email = ? WHERE id = ?',
      [nome, email, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Cadastro não encontrado' });
    }
    return res.json({ mensagem: 'Cadastro atualizado com sucesso' });
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao atualizar cadastro' });
  }
};

exports.deletar = async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM cadastros WHERE id = ?',
      [req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ erro: 'Cadastro não encontrado' });
    }
    return res.json({ mensagem: 'Cadastro deletado com sucesso' });
  } catch (err) {
    return res.status(500).json({ erro: 'Erro ao deletar cadastro' });
  }
};