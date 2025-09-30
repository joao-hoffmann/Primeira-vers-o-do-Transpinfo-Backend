const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const register = async ({ name, email, password }) => {
  const existing = await userModel.findByEmail(email);
  if (existing) throw new Error('E-mail já cadastrado');

  const saltRounds = 10;
  const hash = await bcrypt.hash(password, saltRounds);
  const user = await userModel.createUser({ name, email, passwordHash: hash });
  return user;
};

const login = async ({ email, password }) => {
  const user = await userModel.findByEmail(email);
  if (!user) throw new Error('Usuário não encontrado');

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) throw new Error('Credenciais inválidas');

  const payload = { id: user.id, email: user.email };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  return { token, user: { id: user.id, name: user.name, email: user.email } };
};

module.exports = { register, login };
