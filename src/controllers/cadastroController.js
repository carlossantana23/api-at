const CadastroModel = require('../models/cadastroModel');
const CadastroView = require('../views/cadastroView');

exports.listar = async (req, res) => {
  try {
    const results = await CadastroModel.listarTodos();
    return CadastroView.sucesso(res, 200, results);
  } catch (err) {
    return CadastroView.erro(res, 500, 'Erro ao listar cadastros');
  }
};

exports.criar = async (req, res) => {
  try {
    const { nome, email } = req.body;
    const result = await CadastroModel.criar(nome, email);
    return CadastroView.sucesso(res, 201, { id: result.insertId, nome, email });
  } catch (err) {
    return CadastroView.erro(res, 500, 'Erro ao criar cadastro');
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email } = req.body;
    const result = await CadastroModel.atualizar(id, nome, email);
    if (result.affectedRows === 0) {
      return CadastroView.erro(res, 404, 'Cadastro não encontrado');
    }
    return CadastroView.mensagem(res, 200, 'Cadastro atualizado com sucesso');
  } catch (err) {
    return CadastroView.erro(res, 500, 'Erro ao atualizar cadastro');
  }
};

exports.deletar = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await CadastroModel.deletar(id);
    if (result.affectedRows === 0) {
      return CadastroView.erro(res, 404, 'Cadastro não encontrado');
    }
    return CadastroView.mensagem(res, 200, 'Cadastro deletado com sucesso');
  } catch (err) {
    return CadastroView.erro(res, 500, 'Erro ao deletar cadastro');
  }
};