const CadastroView = {
  sucesso: (res, status, dados) => res.status(status).json(dados),
  mensagem: (res, status, texto) => res.status(status).json({ mensagem: texto }),
  erro: (res, status, texto) => res.status(status).json({ erro: texto })
};

module.exports = CadastroView;
