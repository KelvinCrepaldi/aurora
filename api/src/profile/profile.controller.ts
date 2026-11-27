import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Public } from "@nestjs/authentication";
import { ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiParam, ApiTags } from "@nestjs/swagger";
import { Profile } from "../generated/prisma/client";
import { CreateProfileDto, ProfileResponse, UpdateProfileDto } from "./profile.dto";
import { ProfileService } from "./profile.service";

@ApiTags("profile")
@Public()
@Controller("user/:userId/profile")
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  @ApiParam({ name: "userId", type: Number })
  @ApiOkResponse({ type: ProfileResponse })
  @ApiNotFoundResponse({ description: "Usuário ou perfil não encontrado" })
  getProfile(@Param("userId", ParseIntPipe) userId: number): Promise<Profile> {
    return this.profileService.getProfile(userId);
  }

  @Post()
  @ApiParam({ name: "userId", type: Number })
  @ApiCreatedResponse({ type: ProfileResponse })
  @ApiNotFoundResponse({ description: "Usuário não encontrado" })
  @ApiConflictResponse({ description: "Perfil já cadastrado para este usuário" })
  createProfile(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() body: CreateProfileDto,
  ): Promise<Profile> {
    return this.profileService.createProfile(userId, body);
  }

  @Patch()
  @ApiParam({ name: "userId", type: Number })
  @ApiOkResponse({ type: ProfileResponse })
  @ApiNotFoundResponse({ description: "Perfil não encontrado" })
  @ApiConflictResponse({ description: "Documento já cadastrado" })
  updateProfile(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() body: UpdateProfileDto,
  ): Promise<Profile> {
    return this.profileService.updateProfile(userId, body);
  }

  @Delete()
  @ApiParam({ name: "userId", type: Number })
  @ApiOkResponse({ description: "Perfil removido" })
  @ApiNotFoundResponse({ description: "Perfil não encontrado" })
  deleteProfile(@Param("userId", ParseIntPipe) userId: number): Promise<void> {
    return this.profileService.deleteProfile(userId);
  }
}
