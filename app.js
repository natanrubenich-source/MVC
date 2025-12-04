// Importações
const express = require('express');
const editoraController = require('./controller/editoraController')
require('dotenv').config();

// Configurando a API
const app = express();
app.use(express.json());

// ROTAS!
app.get('/editora', editoraController.getAll);

// app.post('/editora', editoraController.create);

// Importando PORT do .env
const PORT = process.env.PORT;

// Iniciando a API (servidor)
app.listen(PORT, () =>{
    console.log(`O servidor está rodando em localhost:${PORT}`);
});