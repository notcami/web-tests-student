import { fileURLToPath } from 'node:url';

try {
  process.loadEnvFile(fileURLToPath(new URL('../.env', import.meta.url)));
} catch (error) {
  if (error.code !== 'ENOENT') {
    throw error;
  }
}

export const baseURL = process.env.BASE_URL?.trim() || 'https://testboard.avito.com';

export function loadCredentials() {
  const email = process.env.E2E_USER_EMAIL?.trim();
  const password = process.env.E2E_USER_PASSWORD;

  if (!email || !password) {
    throw new Error('Укажите E2E_USER_EMAIL и E2E_USER_PASSWORD учебного аккаунта в .env.');
  }

  return { email, password };
}
