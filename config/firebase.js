import fs from "node:fs";
import path from "node:path";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

/**
 * Limpia y parsea el JSON del Service Account desde una variable de entorno.
 * Maneja comillas externas accidentales y formatos de private_key en producción.
 */
function parseServiceAccountFromEnv(envValue) {
  let cleaned = envValue.trim();

  // Si por error se pegó envuelto en comillas simples o dobles externas, las quita
  if (
    (cleaned.startsWith("'") && cleaned.endsWith("'")) ||
    (cleaned.startsWith('"') && cleaned.endsWith('"'))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    // Si la clave privada tiene saltos de línea reales dentro del string JSON, los escapa
    const normalizedNewlines = cleaned.replace(/\r?\n/g, "\\n");
    parsed = JSON.parse(normalizedNewlines);
  }

  if (typeof parsed.private_key === "string") {
    parsed.private_key = parsed.private_key.replace(/\\n/g, "\n").trim();
  }

  return parsed;
}

/**
 * Obtiene las credenciales de Firebase Admin:
 * 1) En Vercel / producción: usa FIREBASE_SERVICE_ACCOUNT_JSON.
 * 2) En local: usa el archivo JSON del Service Account en la raíz del proyecto.
 */
function getServiceAccount() {
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return parseServiceAccountFromEnv(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }

  const localFileName =
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    "mi-ecommerce-reactjsx-firebase-adminsdk-fbsvc-8a3521e296.json";
  const resolvedPath = path.resolve(process.cwd(), localFileName);
  const rawFile = fs.readFileSync(resolvedPath, "utf8");

  return JSON.parse(rawFile);
}

// Evita reinicializar Firebase Admin en entornos serverless o hot-reload
if (!getApps().length) {
  const serviceAccount = getServiceAccount();

  initializeApp({
    credential: cert(serviceAccount),
    projectId: process.env.FIREBASE_PROJECT_ID || serviceAccount.project_id,
  });
}

export const db = getFirestore();