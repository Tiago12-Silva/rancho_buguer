const express = require('express');
const path = require('path');
const app = express();

const metaController = require('./controller/metaController');
const usuarioController = require('./controller/usuarioController');
const authController = require('./controller/authController');
const authMiddleware = require('./middleware/authMiddleware');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Pasta pública
app.use(express.static(path.join(__dirname, 'public')));

// HTMLs
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'burguer-login.html'));
});

app.get('/inicio', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'burguer-home.html'));
});

app.get('/cadastro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'burguer-cadastro.html'));
});

app.get('/metas', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'informacoes.html'));
});

// Autenticação
app.post('/auth/login', authController.login);

// Rotas de usuário
app.post('/api/usuarios', usuarioController.criarUsuario); // registro público
app.get('/api/usuarios', authMiddleware, usuarioController.listarUsuarios);
app.put('/api/usuarios/:id', authMiddleware, usuarioController.atualizarUsuario);
app.delete('/api/usuarios/:id', authMiddleware, usuarioController.deletarUsuario);

// Rotas de metas
app.get('/api/metas', metaController.listarMetas); // leitura pública
app.post('/api/metas', authMiddleware, metaController.criarMeta);
app.put('/api/metas/:id', authMiddleware, metaController.atualizarMeta);
app.delete('/api/metas/:id', authMiddleware, metaController.deletarMeta);

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
