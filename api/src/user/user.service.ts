import { Injectable } from "@nestjs/common";
import { PasswordHasher } from "@nestjs/authentication";
import { Prisma, User } from "../generated/prisma/client";
import { isPrismaNotFound, rethrowPrisma } from "../prisma/prisma-errors";
import { PrismaService } from "../prisma/prisma.service";
import { CreateUserDto, UpdateUserDto } from "./user.dto";

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasher,
  ) {}

  getUsers(): Promise<User[]> {
    return this.prisma.user.findMany({ orderBy: { id: "asc" } });
  }

  getUserById(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async createUser(input: CreateUserDto): Promise<User> {
    try {
      return await this.prisma.user.create({
        data: {
          name: input.name,
          email: input.email,
          password: await this.passwordHasher.hash(input.password),
        },
      });
    } catch (error) {
      rethrowPrisma(error, { conflict: "E-mail já cadastrado" });
    }
  }

  async updateUser(id: number, input: UpdateUserDto): Promise<User | null> {
    const data: Prisma.UserUpdateInput = {};
    if (input.name !== undefined) data.name = input.name;
    if (input.email !== undefined) data.email = input.email;
    if (input.password !== undefined) {
      data.password = await this.passwordHasher.hash(input.password);
    }

    try {
      return await this.prisma.user.update({ where: { id }, data });
    } catch (error) {
      if (isPrismaNotFound(error)) return null;
      rethrowPrisma(error, { conflict: "E-mail já cadastrado" });
    }
  }

  async deleteUser(id: number): Promise<void> {
    try {
      await this.prisma.user.delete({ where: { id } });
    } catch (error) {
      rethrowPrisma(error, { notFound: "Usuário não encontrado" });
    }
  }
}
