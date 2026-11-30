import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { applicationDefault, cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

function getFirebaseCredential() {
  const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;

  if (credentialsPath) {
    const resolvedPath = path.resolve(process.cwd(), credentialsPath);
    if (fs.existsSync(resolvedPath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(resolvedPath, 'utf8'));
      return cert(serviceAccount);
    }
  }

  return applicationDefault();
}

const firebaseApp = initializeApp({
  credential: getFirebaseCredential(),
  projectId: process.env.FIREBASE_PROJECT_ID || 'mi-ecommerce-reactjsx'
});

export const db = getFirestore(firebaseApp);
