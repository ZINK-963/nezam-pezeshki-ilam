import { randomBytes, randomInt } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const examplePath = resolve(projectRoot, '.env.example');
const envPath = resolve(projectRoot, '.env');

try {
  await readFile(envPath, 'utf8');
  console.error('.env already exists; refusing to overwrite local settings or secrets.');
  process.exitCode = 1;
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  const example = await readFile(examplePath, 'utf8');
  const adminPassword = randomBytes(32).toString('base64url');
  const jwtSecret = randomBytes(48).toString('base64url');
  const otpSecret = randomBytes(48).toString('base64url');
  const localEnv = example
    .replace('replace-with-a-random-secret-at-least-32-characters', jwtSecret)
    .replace('replace-with-a-different-random-secret-at-least-32-characters', otpSecret)
    .replace(/^ADMIN_SEED_EMAIL=.*$/m, 'ADMIN_SEED_EMAIL=admin@ilam.local')
    .replace(/^ADMIN_SEED_PASSWORD=.*$/m, `ADMIN_SEED_PASSWORD=${adminPassword}`)
    .concat(`\n# Local development only; this setting is disabled in production.\nALLOW_DEV_OTP=true\nDEV_OTP_CODE=${randomInt(100000, 1000000)}\n`);
  if (localEnv.includes('replace-with-')) throw new Error('Could not replace all local secret placeholders in .env.example.');
  await writeFile(envPath, localEnv, { encoding: 'utf8', flag: 'wx', mode: 0o600 });
  console.log('Created ignored .env with unique local secrets and a local-only admin account.');
  console.log('Start Docker Desktop, then run: docker compose up -d mongodb');
  console.log('After MongoDB is ready, run: npm run seed:admin -w server');
}
