const express = require('express');
const cors = require('cors');
const cadastroRoutes = require('./routes/cadastroRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/cadastros', cadastroRoutes);

module.exports = app;