const express = require('express');
const router = express.Router();
const cadastroController = require('../controllers/cadastroController');

router.get('/', cadastroController.listar);
router.post('/', cadastroController.criar);
router.put('/:id', cadastroController.atualizar);
router.delete('/:id', cadastroController.deletar);

module.exports = router;