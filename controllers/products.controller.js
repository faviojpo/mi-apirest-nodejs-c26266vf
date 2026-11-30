import { productsService } from '../services/products.service.js';

export const productsController = {
  async getAll(_req, res, next) {
    try {
      const products = await productsService.getAll();
      res.status(200).json({ data: products });
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const product = await productsService.getById(req.params.id);
      res.status(200).json({ data: product });
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const product = await productsService.create(req.body);
      res.status(201).json({ data: product });
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      const product = await productsService.update(req.params.id, req.body);
      res.status(200).json({ data: product });
    } catch (error) {
      next(error);
    }
  },

  async delete(req, res, next) {
    try {
      await productsService.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
};