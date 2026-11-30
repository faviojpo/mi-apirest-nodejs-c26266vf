import { authService } from '../services/auth.service.js';

export const authController = {
  login(req, res, next) {
    try {
      const token = authService.login(req.body);
      res.status(200).json({
        tokenType: 'Bearer',
        accessToken: token
      });
    } catch (error) {
      next(error);
    }
  }
};