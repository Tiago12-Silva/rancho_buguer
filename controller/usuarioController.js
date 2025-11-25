const Usuario = require('../models/Usuario');

// Listar todos os usuários
exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({ order: [['nome', 'ASC']] });
    res.json(usuarios);
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    res.status(500).send('Erro ao buscar usuários');
  }
};

// Criar um novo usuário
exports.criarUsuario = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    const novoUsuario = await Usuario.create({ nome, email, senha });
    res.status(201).json(novoUsuario);
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    res.status(500).send('Erro ao criar usuário');
  }
};

// Atualizar usuário
exports.atualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, email, senha } = req.body;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).send('Usuário não encontrado');

    await usuario.update({ nome, email, senha });
    res.status(200).json(usuario);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).send('Erro ao atualizar usuário');
  }
};

// Deletar usuário
exports.deletarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).send('Usuário não encontrado');

    await usuario.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar usuário:', error);
    res.status(500).send('Erro ao deletar usuário');
  }
};
