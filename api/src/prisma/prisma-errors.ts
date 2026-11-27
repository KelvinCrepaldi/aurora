import { ConflictException, NotFoundException } from "@nestjs/common";
import { Prisma } from "../generated/prisma/client";
import { PrismaService } from "./prisma.service";

export async function assertUserExists(prisma: PrismaService, userId: number): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true },
  });
  if (!user) {
    throw new NotFoundException("Usuário não encontrado");
  }
}

export function isPrismaNotFound(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025";
}

export function rethrowPrisma(
  error: unknown,
  messages: { notFound?: string; conflict?: string } = {},
): never {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025" || error.code === "P2003") {
      throw new NotFoundException(messages.notFound ?? "Registro não encontrado");
    }
    if (error.code === "P2002") {
      throw new ConflictException(messages.conflict ?? "Registro já existe");
    }
  }
  throw error;
}
