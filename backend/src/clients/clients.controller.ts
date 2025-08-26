import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete,
  Query,
  HttpStatus,
  HttpCode,
  UsePipes,
  ValidationPipe
} from '@nestjs/common';
import { ClientsService } from './clients.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientResponseDto } from './dto/client-response.dto';

@Controller('clients')
@UsePipes(new ValidationPipe({ transform: true }))
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createClientDto: CreateClientDto): Promise<ClientResponseDto> {
    return await this.clientsService.create(createClientDto);
  }

  @Get()
  async findAll(@Query('gstType') gstType?: string): Promise<ClientResponseDto[]> {
    if (gstType) {
      return await this.clientsService.findByGstType(gstType);
    }
    return await this.clientsService.findAll();
  }

  @Get('search/phone/:phoneNumber')
  async findByPhoneNumber(@Param('phoneNumber') phoneNumber: string): Promise<ClientResponseDto> {
    return await this.clientsService.findByPhoneNumber(phoneNumber);
  }

  @Get('id/:id')
  async findById(@Param('id') id: string): Promise<ClientResponseDto> {
    const clientId = parseInt(id, 10);
    if (isNaN(clientId)) {
      throw new Error('Invalid ID format');
    }
    return await this.clientsService.findById(clientId);
  }

  @Get(':gstin')
  async findOne(@Param('gstin') gstin: string): Promise<ClientResponseDto> {
    return await this.clientsService.findOne(gstin);
  }

  @Patch(':gstin')
  async update(
    @Param('gstin') gstin: string, 
    @Body() updateClientDto: UpdateClientDto
  ): Promise<ClientResponseDto> {
    return await this.clientsService.update(gstin, updateClientDto);
  }

  @Patch('id/:id')
  async updateById(
    @Param('id') id: string,
    @Body() updateClientDto: UpdateClientDto
  ): Promise<ClientResponseDto> {
    const clientId = parseInt(id, 10);
    if (isNaN(clientId)) {
      throw new Error('Invalid ID format');
    }
    return await this.clientsService.updateById(clientId, updateClientDto);
  }

  @Delete(':gstin')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('gstin') gstin: string): Promise<{ message: string }> {
    return await this.clientsService.remove(gstin);
  }

  @Delete('id/:id')
  @HttpCode(HttpStatus.OK)
  async removeById(@Param('id') id: string): Promise<{ message: string }> {
    const clientId = parseInt(id, 10);
    if (isNaN(clientId)) {
      throw new Error('Invalid ID format');
    }
    return await this.clientsService.removeById(clientId);
  }
}
