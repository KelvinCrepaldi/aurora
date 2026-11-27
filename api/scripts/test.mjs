import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2).filter((arg) => arg !== '--');
if (!args.includes('--coverage')) {
  args.push('--coverage');
}

const result = spawnSync(
  process.execPath,
  ['--experimental-vm-modules', './node_modules/jest/bin/jest.js', ...args],
  { stdio: 'inherit' },
);

process.exit(result.status ?? 1);
