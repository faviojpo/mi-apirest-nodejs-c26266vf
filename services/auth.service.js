import jwt from 'jsonwebtoken';
import { AppError } from './products.service.js';

export const authService = {
  login({ email, password }) {
    if (typeof email !== 'string' || typeof password !== 'string') {
      throw new AppError('Debes enviar email y password.', 400);
    }

    const validEmail = email === process.env.ADMIN_EMAIL;
    const validPassword = password === process.env.ADMIN_PASSWORD;

    if (!validEmail || !validPassword) {
      throw new AppError('Credenciales incorrectas.', 401);
    }

    const token = jwt.sign(
      {
        sub: email,
        role: 'admin'
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    return token;
  }
};