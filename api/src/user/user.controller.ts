import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Public } from "@nestjs/authentication";
import { ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiParam, ApiTags } from "@nestjs/swagger";
import { User } from "../generated/prisma/client";
import { CreateUserDto, UpdateUserDto, UserResponse } from "./user.dto";
import { UserService } from "./user.service";

@ApiTags("user")
@Public()
@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @ApiOkResponse({ type: UserResponse, isArray: true })
  getUsers(): Promise<User[]> {
    return this.userService.getUsers();
  }

  @Get(":id")
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ type: UserResponse })
  getUserById(@Param("id", ParseIntPipe) id: number): Promise<User | null> {
    return this.userService.getUserById(id);
  }

  @Post()
  @ApiCreatedResponse({ type: UserResponse })
  @ApiConflictResponse({ description: "E-mail já cadastrado" })
  createUser(@Body() user: CreateUserDto): Promise<User> {
    return this.userService.createUser(user);
  }

  @Patch(":id")
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ type: UserResponse })
  @ApiConflictResponse({ description: "E-mail já cadastrado" })
  updateUser(
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ): Promise<User | null> {
    return this.userService.updateUser(id, body);
  }

  @Delete(":id")
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ description: "Usuário removido" })
  @ApiNotFoundResponse({ description: "Usuário não encontrado" })
  deleteUser(@Param("id", ParseIntPipe) id: number): Promise<void> {
    return this.userService.deleteUser(id);
  }
}
