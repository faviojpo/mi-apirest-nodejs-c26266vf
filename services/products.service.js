import { productModel } from '../models/product.model.js';

export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

const allowedFields = ['name', 'description', 'price', 'stock', 'category', 'imageUrl'];

function validateProduct(product, { partial = false } = {}) {
  if (!product || typeof product !== 'object' || Array.isArray(product)) {
    throw new AppError('El body debe ser un objeto JSON.', 400);
  }

  const fields = Object.keys(product);
  const unknownFields = fields.filter((field) => !allowedFields.includes(field));
  if (unknownFields.length > 0) {
    throw new AppError(`Campos no permitidos: ${unknownFields.join(', ')}`, 400);
  }

  if (!partial || Object.hasOwn(product, 'name')) {
    if (typeof product.name !== 'string' || product.name.trim().length === 0) {
      throw new AppError('El campo "name" es obligatorio y debe ser texto.', 400);
    }
  }

  if (!partial || Object.hasOwn(product, 'price')) {
    if (typeof product.price !== 'number' || !Number.isFinite(product.price) || product.price < 0) {
      throw new AppError('El campo "price" debe ser un número mayor o igual a cero.', 400);
    }
  }

  if (Object.hasOwn(product, 'stock')) {
    if (!Number.isInteger(product.stock) || product.stock < 0) {
      throw new AppError('El campo "stock" debe ser un entero mayor o igual a cero.', 400);
    }
  }

  for (const field of ['description', 'category', 'imageUrl']) {
    if (Object.hasOwn(product, field) && typeof product[field] !== 'string') {
      throw new AppError(`El campo "${field}" debe ser texto.`, 400);
    }
  }
}

export const productsService = {
  getAll() {
    return productModel.findAll();
  },

  async getById(id) {
    const product = await productModel.findById(id);
    if (!product) {
      throw new AppError('Producto no encontrado.', 404);
    }
    return product;
  },

  create(product) {
    validateProduct(product);
    return productModel.create(product);
  },

  async update(id, changes) {
    validateProduct(changes, { partial: true });
    if (Object.keys(changes).length === 0) {
      throw new AppError('Debes enviar al menos un campo para actualizar.', 400);
    }

    const product = await productModel.update(id, changes);
    if (!product) {
      throw new AppError('Producto no encontrado.', 404);
    }
    return product;
  },

  async delete(id) {
    const deleted = await productModel.delete(id);
    if (!deleted) {
      throw new AppError('Producto no encontrado.', 404);
    }
  }
};