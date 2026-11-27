import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Public } from "@nestjs/authentication";
import { ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiParam, ApiTags } from "@nestjs/swagger";
import { CreateProfileDto, ProfileResponse, toProfileResponse, UpdateProfileDto } from "./profile.dto";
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
  async getProfile(@Param("userId", ParseIntPipe) userId: number): Promise<ProfileResponse> {
    return toProfileResponse(await this.profileService.getProfile(userId));
  }

  @Post()
  @ApiParam({ name: "userId", type: Number })
  @ApiCreatedResponse({ type: ProfileResponse })
  @ApiNotFoundResponse({ description: "Usuário não encontrado" })
  @ApiConflictResponse({ description: "Perfil já cadastrado para este usuário" })
  async createProfile(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() body: CreateProfileDto,
  ): Promise<ProfileResponse> {
    return toProfileResponse(await this.profileService.createProfile(userId, body));
  }

  @Patch()
  @ApiParam({ name: "userId", type: Number })
  @ApiOkResponse({ type: ProfileResponse })
  @ApiNotFoundResponse({ description: "Perfil não encontrado" })
  @ApiConflictResponse({ description: "Documento já cadastrado" })
  async updateProfile(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() body: UpdateProfileDto,
  ): Promise<ProfileResponse> {
    return toProfileResponse(await this.profileService.updateProfile(userId, body));
  }

  @Delete()
  @ApiParam({ name: "userId", type: Number })
  @ApiOkResponse({ description: "Perfil removido" })
  @ApiNotFoundResponse({ description: "Perfil não encontrado" })
  deleteProfile(@Param("userId", ParseIntPipe) userId: number): Promise<void> {
    return this.profileService.deleteProfile(userId);
  }
}
