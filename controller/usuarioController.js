const bcrypt = require('bcrypt');
const Usuario = require('../models/Usuario');

const SALT_ROUNDS = 10;

exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = Usuario.listar();
    res.json(usuarios);
  } catch (error) {
    console.error('Erro ao listar usuários:', error);
    res.status(500).send('Erro ao buscar usuários');
  }
};

exports.criarUsuario = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    if (!nome || !email || !senha) return res.status(400).send('Nome, email e senha são obrigatórios');

    const existing = Usuario.buscarPorEmail(email);
    if (existing) return res.status(409).send('Email já cadastrado');

    const hashed = await bcrypt.hash(senha, SALT_ROUNDS);
    const novo = Usuario.criar({ nome, email, senha: hashed });

    // não retorne a senha
    const { senha: _, ...safe } = novo;
    res.status(201).json(safe);
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    res.status(500).send('Erro ao criar usuário');
  }
};

exports.atualizarUsuario = async (req, res) => {
  try {
    const id = req.params.id;
    const { nome, email, senha } = req.body;

    const usuarioExistente = Usuario.buscarPorId(id);
    if (!usuarioExistente) return res.status(404).send('Usuário não encontrado');

    let hashed = usuarioExistente.senha; // usuárioExistente não tem senha por buscarPorId; vamos buscar raw
    const raw = Usuario.buscarPorEmail(usuarioExistente.email);
    if (raw && raw.senha) hashed = raw.senha;

    let novaSenha = hashed;
    if (senha) {
      novaSenha = await bcrypt.hash(senha, SALT_ROUNDS);
    }

    const atualizado = Usuario.atualizar(id, { nome: nome || usuarioExistente.nome, email: email || usuarioExistente.email, senha: novaSenha });

    res.status(200).json(atualizado);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).send('Erro ao atualizar usuário');
  }
};

exports.deletarUsuario = (req, res) => {
  try {
    const { id } = req.params;

    const usuario = Usuario.buscarPorId(id);
    if (!usuario) return res.status(404).send('Usuário não encontrado');

    Usuario.deletar(id);
    res.status(204).send();
  } catch (error) {
    console.error('Erro ao deletar usuário:', error);
    res.status(500).send('Erro ao deletar usuário');
  }
};
