const express = require('express');
const path = require('path');
const app = express();
const sequelize = require('./config/database');
const Meta = require('./models/Meta');
const metaController = require('./controller/metaController');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, 'public')));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'prefeitura2.html'));
});

app.get('/inicio', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'prefeitura1.html'));
});

app.get('/metas', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'informacoes.html'));
});


app.get('/api/metas', metaController.listarMetas);        
app.post('/api/metas', metaController.criarMeta);          
app.put('/api/metas/:id', metaController.atualizarMeta);   
app.delete('/api/metas/:id', metaController.deletarMeta);  

const usuarioController = require('./controller/usuarioController'); // controller correto

app.get('/api/usuarios', usuarioController.listarUsuarios);
app.post('/api/usuarios', usuarioController.criarUsuario);
app.put('/api/usuarios/:id', usuarioController.atualizarUsuario);
app.delete('/api/usuarios/:id', usuarioController.deletarUsuario);



sequelize.sync()
  .then(() => {
    console.log(' Banco de dados sincronizado com sucesso.');
  })
  .catch((err) => {
    console.error(' Erro ao sincronizar banco de dados:', err);
  });


const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(` Servidor rodando na porta ${PORT}`);
});
