import type { Config } from 'jest';
import { pathsToModuleNameMapper } from 'ts-jest';
import ts from 'typescript';

// Path aliases (e.g. the ones added by `nest g library`) live in tsconfig.json,
// so they are read from there instead of being duplicated here.
const { config: tsconfig } = ts.readConfigFile(
  './tsconfig.json',
  ts.sys.readFile,
);
const paths = tsconfig?.compilerOptions?.paths ?? {};

const config: Config = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testRegex: '.*spec\\.ts$',
  transform: {
    '^.+\\.ts$': '<rootDir>/scripts/ts-jest-transform.cjs',
    '^.+\\.js$': '<rootDir>/scripts/cjs-transformer.cjs',
  },
  transformIgnorePatterns: ['node_modules/(?!.*@nestjs)'],
  moduleNameMapper: {
    ...pathsToModuleNameMapper(paths, { prefix: '<rootDir>/' }),
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  collectCoverageFrom: ['src/**/*.ts', '!src/generated/**'],
  coverageThreshold: {
    global: {
      statements: 95,
      branches: 95,
      functions: 95,
      lines: 95,
    },
  },
  coverageDirectory: './coverage',
  testEnvironment: 'node',
  maxWorkers: 1,
  testTimeout: 60_000,
};

export default config;
