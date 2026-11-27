const state = {
  listen: jest.fn().mockResolvedValue(undefined),
};

jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn(async () => ({
      enableShutdownHooks: jest.fn(),
      useGlobalPipes: jest.fn(),
      useGlobalFilters: jest.fn(),
      listen: (...args: unknown[]) => state.listen(...args),
    })),
  },
}));

jest.mock('@nestjs/swagger', () => {
  const actual = jest.requireActual('@nestjs/swagger');
  return {
    ...actual,
    DocumentBuilder: class {
      setTitle() {
        return this;
      }
      setDescription() {
        return this;
      }
      setVersion() {
        return this;
      }
      build() {
        return {};
      }
    },
    SwaggerModule: {
      createDocument: jest.fn(() => ({ paths: {} as Record<string, unknown> })),
      setup: jest.fn((_path: string, _app: unknown, factory: () => void) => {
        factory();
      }),
    },
  };
});

describe('bootstrap', () => {
  async function boot() {
    jest.resetModules();
    state.listen.mockClear();
    await import('./main');
    await new Promise((resolve) => setImmediate(resolve));
  }

  it('listens on the default port', async () => {
    delete process.env.PORT;
    await boot();
    expect(state.listen).toHaveBeenCalledWith(3000);
  });

  it('listens on PORT', async () => {
    process.env.PORT = '4010';
    await boot();
    expect(state.listen).toHaveBeenCalledWith('4010');
    delete process.env.PORT;
  });
});
