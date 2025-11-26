const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const { jwtSecret, jwtExpiresIn } = require('../config/auth');

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) return res.status(400).send('Email e senha são obrigatórios');

    const usuario = Usuario.buscarPorEmail(email);
    if (!usuario) return res.status(401).send('Credenciais inválidas');

    const ok = await bcrypt.compare(senha, usuario.senha);
    if (!ok) return res.status(401).send('Credenciais inválidas');

    const token = jwt.sign({ id: usuario.id, email: usuario.email }, jwtSecret, { expiresIn: jwtExpiresIn });

    // resposta: token + dados do usuário (sem senha)
    const { senha: _, ...userSafe } = usuario;
    res.json({ token, user: userSafe});
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).send('Erro ao fazer login');
  }
};
