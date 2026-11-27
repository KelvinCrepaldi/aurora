import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Public } from "@nestjs/authentication";
import { ApiCreatedResponse, ApiNotFoundResponse, ApiOkResponse, ApiParam, ApiTags } from "@nestjs/swagger";
import { AddressResponse, CreateAddressDto, toAddressResponse, UpdateAddressDto } from "./address.dto";
import { AddressService } from "./address.service";

@ApiTags("address")
@Public()
@Controller("user/:userId/address")
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Get()
  @ApiParam({ name: "userId", type: Number })
  @ApiOkResponse({ type: AddressResponse, isArray: true })
  @ApiNotFoundResponse({ description: "Usuário não encontrado" })
  async getAddresses(@Param("userId", ParseIntPipe) userId: number): Promise<AddressResponse[]> {
    const addresses = await this.addressService.getAddresses(userId);
    return addresses.map(toAddressResponse);
  }

  @Get(":id")
  @ApiParam({ name: "userId", type: Number })
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ type: AddressResponse })
  @ApiNotFoundResponse({ description: "Endereço não encontrado" })
  async getAddress(
    @Param("userId", ParseIntPipe) userId: number,
    @Param("id", ParseIntPipe) id: number,
  ): Promise<AddressResponse> {
    return toAddressResponse(await this.addressService.getAddress(userId, id));
  }

  @Post()
  @ApiParam({ name: "userId", type: Number })
  @ApiCreatedResponse({ type: AddressResponse })
  @ApiNotFoundResponse({ description: "Usuário não encontrado" })
  async createAddress(
    @Param("userId", ParseIntPipe) userId: number,
    @Body() body: CreateAddressDto,
  ): Promise<AddressResponse> {
    return toAddressResponse(await this.addressService.createAddress(userId, body));
  }

  @Patch(":id")
  @ApiParam({ name: "userId", type: Number })
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ type: AddressResponse })
  @ApiNotFoundResponse({ description: "Endereço não encontrado" })
  async updateAddress(
    @Param("userId", ParseIntPipe) userId: number,
    @Param("id", ParseIntPipe) id: number,
    @Body() body: UpdateAddressDto,
  ): Promise<AddressResponse> {
    return toAddressResponse(await this.addressService.updateAddress(userId, id, body));
  }

  @Delete(":id")
  @ApiParam({ name: "userId", type: Number })
  @ApiParam({ name: "id", type: Number })
  @ApiOkResponse({ description: "Endereço removido" })
  @ApiNotFoundResponse({ description: "Endereço não encontrado" })
  deleteAddress(
    @Param("userId", ParseIntPipe) userId: number,
    @Param("id", ParseIntPipe) id: number,
  ): Promise<void> {
    return this.addressService.deleteAddress(userId, id);
  }
}
