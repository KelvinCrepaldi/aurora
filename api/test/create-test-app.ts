import { execSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { configureApp } from '../src/app.configure';

export async function createTestApp(): Promise<{
  app: INestApplication;
  close: () => Promise<void>;
}> {
  const directory = mkdtempSync(join(tmpdir(), 'aurora-'));
  const databaseUrl = `file:${join(directory, 'test.sqlite')}`;
  process.env.DATABASE_URL = databaseUrl;

  execSync('pnpm exec prisma db push', {
    cwd: join(__dirname, '..'),
    env: { ...process.env, DATABASE_URL: databaseUrl },
    stdio: 'pipe',
  });

  const { AppModule } = await import('../src/app.module');
  const moduleFixture = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();
  const app = moduleFixture.createNestApplication();
  configureApp(app);
  await app.init();

  return {
    app,
    async close() {
      await app.close();
      rmSync(directory, { recursive: true, force: true });
    },
  };
}
