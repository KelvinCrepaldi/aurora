import { Injectable, NotFoundException } from "@nestjs/common";
import { Prisma, Profile } from "../generated/prisma/client";
import { assertUserExists, rethrowPrisma } from "../prisma/prisma-errors";
import { PrismaService } from "../prisma/prisma.service";
import { CreateProfileDto, UpdateProfileDto } from "./profile.dto";

@Injectable()
export class ProfileService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: number): Promise<Profile> {
    await assertUserExists(this.prisma, userId);
    const profile = await this.prisma.profile.findUnique({ where: { userId } });
    if (!profile) {
      throw new NotFoundException("Perfil não encontrado");
    }
    return profile;
  }

  async createProfile(userId: number, input: CreateProfileDto): Promise<Profile> {
    await assertUserExists(this.prisma, userId);
    try {
      return await this.prisma.profile.create({
        data: {
          userId,
          displayName: input.displayName,
          bio: input.bio,
          birthDate: input.birthDate ? new Date(input.birthDate) : undefined,
          gender: input.gender,
          phone: input.phone,
          document: input.document,
          avatarUrl: input.avatarUrl,
          jobTitle: input.jobTitle,
          company: input.company,
          website: input.website,
          locale: input.locale,
          timezone: input.timezone,
        },
      });
    } catch (error) {
      rethrowPrisma(error, {
        notFound: "Usuário não encontrado",
        conflict: "Perfil já cadastrado para este usuário",
      });
    }
  }

  async updateProfile(userId: number, input: UpdateProfileDto): Promise<Profile> {
    await this.getProfile(userId);
    const data: Prisma.ProfileUpdateInput = {};
    if (input.displayName !== undefined) data.displayName = input.displayName;
    if (input.bio !== undefined) data.bio = input.bio;
    if (input.birthDate !== undefined) data.birthDate = new Date(input.birthDate);
    if (input.gender !== undefined) data.gender = input.gender;
    if (input.phone !== undefined) data.phone = input.phone;
    if (input.document !== undefined) data.document = input.document;
    if (input.avatarUrl !== undefined) data.avatarUrl = input.avatarUrl;
    if (input.jobTitle !== undefined) data.jobTitle = input.jobTitle;
    if (input.company !== undefined) data.company = input.company;
    if (input.website !== undefined) data.website = input.website;
    if (input.locale !== undefined) data.locale = input.locale;
    if (input.timezone !== undefined) data.timezone = input.timezone;

    try {
      return await this.prisma.profile.update({ where: { userId }, data });
    } catch (error) {
      rethrowPrisma(error, {
        notFound: "Perfil não encontrado",
        conflict: "Documento já cadastrado",
      });
    }
  }

  async deleteProfile(userId: number): Promise<void> {
    await assertUserExists(this.prisma, userId);
    try {
      await this.prisma.profile.delete({ where: { userId } });
    } catch (error) {
      rethrowPrisma(error, { notFound: "Perfil não encontrado" });
    }
  }
}
