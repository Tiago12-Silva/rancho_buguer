const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/auth');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).send('Token não fornecido');

  const parts = authHeader.split(' ');
  if (parts.length !== 2) return res.status(401).send('Token inválido');

  const [scheme, token] = parts;
  if (!/^Bearer$/i.test(scheme)) return res.status(401).send('Token mal formatado');

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.user = payload; // { id, email, iat, exp }
    next();
  } catch (err) {
    return res.status(401).send('Token inválido ou expirado');
  }
};
