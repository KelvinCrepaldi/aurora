import { Injectable, NotFoundException } from "@nestjs/common";
import { Address, Prisma } from "../generated/prisma/client";
import { assertUserExists, rethrowPrisma } from "../prisma/prisma-errors";
import { PrismaService } from "../prisma/prisma.service";
import { CreateAddressDto, UpdateAddressDto } from "./address.dto";

@Injectable()
export class AddressService {
  constructor(private readonly prisma: PrismaService) {}

  async getAddresses(userId: number): Promise<Address[]> {
    await assertUserExists(this.prisma, userId);
    return this.prisma.address.findMany({
      where: { userId },
      orderBy: [{ isPrimary: "desc" }, { id: "asc" }],
    });
  }

  async getAddress(userId: number, id: number): Promise<Address> {
    await assertUserExists(this.prisma, userId);
    const address = await this.prisma.address.findFirst({ where: { id, userId } });
    if (!address) {
      throw new NotFoundException("Endereço não encontrado");
    }
    return address;
  }

  async createAddress(userId: number, input: CreateAddressDto): Promise<Address> {
    await assertUserExists(this.prisma, userId);
    try {
      return await this.prisma.$transaction(async (tx) => {
        if (input.isPrimary) {
          await tx.address.updateMany({ where: { userId }, data: { isPrimary: false } });
        }
        return tx.address.create({
          data: {
            userId,
            label: input.label ?? "home",
            recipient: input.recipient,
            street: input.street,
            number: input.number,
            complement: input.complement,
            neighborhood: input.neighborhood,
            city: input.city,
            state: input.state,
            postalCode: input.postalCode,
            country: input.country ?? "Brasil",
            reference: input.reference,
            isPrimary: input.isPrimary ?? false,
            latitude: input.latitude,
            longitude: input.longitude,
          },
        });
      });
    } catch (error) {
      rethrowPrisma(error, { notFound: "Usuário não encontrado" });
    }
  }

  async updateAddress(userId: number, id: number, input: UpdateAddressDto): Promise<Address> {
    await this.getAddress(userId, id);
    const data: Prisma.AddressUpdateInput = {};
    if (input.label !== undefined) data.label = input.label;
    if (input.recipient !== undefined) data.recipient = input.recipient;
    if (input.street !== undefined) data.street = input.street;
    if (input.number !== undefined) data.number = input.number;
    if (input.complement !== undefined) data.complement = input.complement;
    if (input.neighborhood !== undefined) data.neighborhood = input.neighborhood;
    if (input.city !== undefined) data.city = input.city;
    if (input.state !== undefined) data.state = input.state;
    if (input.postalCode !== undefined) data.postalCode = input.postalCode;
    if (input.country !== undefined) data.country = input.country;
    if (input.reference !== undefined) data.reference = input.reference;
    if (input.isPrimary !== undefined) data.isPrimary = input.isPrimary;
    if (input.latitude !== undefined) data.latitude = input.latitude;
    if (input.longitude !== undefined) data.longitude = input.longitude;

    try {
      return await this.prisma.$transaction(async (tx) => {
        if (input.isPrimary) {
          await tx.address.updateMany({ where: { userId }, data: { isPrimary: false } });
        }
        return tx.address.update({ where: { id }, data });
      });
    } catch (error) {
      rethrowPrisma(error, { notFound: "Endereço não encontrado" });
    }
  }

  async deleteAddress(userId: number, id: number): Promise<void> {
    await assertUserExists(this.prisma, userId);
    const result = await this.prisma.address.deleteMany({ where: { id, userId } });
    if (result.count === 0) {
      throw new NotFoundException("Endereço não encontrado");
    }
  }
}
