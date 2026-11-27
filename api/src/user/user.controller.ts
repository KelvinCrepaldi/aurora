import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Public } from "@nestjs/authentication";
import { ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiParam, ApiTags } from "@nestjs/swagger";
import { CreateUserDto, toUserResponse, UpdateUserDto, UserResponse } from "./user.dto";
import { UserService } from "./user.service";

@ApiTags("user")
@Public()
@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOkResponse({ type: UserResponse, isArray: true })
  async getUsers(): Promise<UserResponse[]> {
    const users = await this.userService.getUsers();
    return users.map(toUserResponse);
  }

  @Get(":id")
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ type: UserResponse })
  async getUserById(@Param("id", ParseIntPipe) id: number): Promise<UserResponse | null> {
    const user = await this.userService.getUserById(id);
    return user ? toUserResponse(user) : null;
  }

  @Post()
  @ApiCreatedResponse({ type: UserResponse })
  @ApiConflictResponse({ description: "E-mail já cadastrado" })
  async createUser(@Body() user: CreateUserDto): Promise<UserResponse> {
    return toUserResponse(await this.userService.createUser(user));
  }

  @Patch(":id")
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ type: UserResponse })
  @ApiConflictResponse({ description: "E-mail já cadastrado" })
  async updateUser(
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponse | null> {
    const user = await this.userService.updateUser(id, body);
    return user ? toUserResponse(user) : null;
  }

  @Delete(":id")
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ description: "Usuário removido" })
  @ApiNotFoundResponse({ description: "Usuário não encontrado" })
  deleteUser(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.userService.deleteUser(id);
  }
}
