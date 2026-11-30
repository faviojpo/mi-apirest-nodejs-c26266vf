import { db } from '../config/firebase.js';

const productsCollection = db.collection('products');

function documentToProduct(doc) {
  return {
    id: doc.id,
    ...doc.data()
  };
}

export const productModel = {
  async findAll() {
    const snapshot = await productsCollection.get();
    return snapshot.docs.map(documentToProduct);
  },

  async findById(id) {
    const doc = await productsCollection.doc(id).get();
    return doc.exists ? documentToProduct(doc) : null;
  },

  async create(product) {
    const now = new Date().toISOString();
    const docRef = await productsCollection.add({
      ...product,
      createdAt: now,
      updatedAt: now
    });
    const createdDoc = await docRef.get();
    return documentToProduct(createdDoc);
  },

  async update(id, changes) {
    const docRef = productsCollection.doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
      return null;
    }

    await docRef.update({
      ...changes,
      updatedAt: new Date().toISOString()
    });

    const updatedDoc = await docRef.get();
    return documentToProduct(updatedDoc);
  },

  async delete(id) {
    const docRef = productsCollection.doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
      return false;
    }

    await docRef.delete();
    return true;
  }
};