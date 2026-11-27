import { ConflictException, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { isPrismaNotFound, rethrowPrisma } from './prisma-errors';

function prismaError(code: string) {
  return new Prisma.PrismaClientKnownRequestError('failed', {
    code,
    clientVersion: 'test',
  });
}

describe('prisma errors', () => {
  it('detects a missing record', () => {
    expect(isPrismaNotFound(prismaError('P2025'))).toBe(true);
    expect(isPrismaNotFound(new Error('other'))).toBe(false);
  });

  it('maps known prisma codes and uses the default messages', () => {
    try {
      rethrowPrisma(prismaError('P2002'));
    } catch (error) {
      expect(error).toBeInstanceOf(ConflictException);
      expect((error as ConflictException).message).toBe('Registro já existe');
    }
    try {
      rethrowPrisma(prismaError('P2025'));
    } catch (error) {
      expect((error as NotFoundException).message).toBe('Registro não encontrado');
    }
    expect(() => rethrowPrisma(prismaError('P2003'))).toThrow(NotFoundException);
    expect(() => rethrowPrisma(prismaError('P2002'), { conflict: 'Email already registered' })).toThrow(
      'Email already registered',
    );
  });

  it('rethrows an unknown error', () => {
    const error = new Error('boom');
    expect(() => rethrowPrisma(error)).toThrow(error);
  });
});
