import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { ClientResponseDto } from './dto/client-response.dto';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async create(createClientDto: CreateClientDto): Promise<ClientResponseDto> {
    try {
      const client = await this.prisma.clients.create({
        data: createClientDto,
      });
      return client;
    } catch (error) {
      if (error.code === 'P2002') {
        // Prisma unique constraint violation
        const field = error.meta?.target?.[0];
        throw new ConflictException(`Client with this ${field} already exists`);
      }
      throw error;
    }
  }

  async findAll(): Promise<ClientResponseDto[]> {
    return await this.prisma.clients.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(gstin: string): Promise<ClientResponseDto> {
    const client = await this.prisma.clients.findUnique({
      where: { gstin },
    });

    if (!client) {
      throw new NotFoundException(`Client with GSTIN ${gstin} not found`);
    }

    return client;
  }

  async findById(id: number): Promise<ClientResponseDto> {
    const client = await this.prisma.clients.findUnique({
      where: { id },
    });

    if (!client) {
      throw new NotFoundException(`Client with ID ${id} not found`);
    }

    return client;
  }

  async update(gstin: string, updateClientDto: UpdateClientDto): Promise<ClientResponseDto> {
    try {
      const client = await this.prisma.clients.update({
        where: { gstin },
        data: updateClientDto,
      });
      return client;
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Client with GSTIN ${gstin} not found`);
      }
      if (error.code === 'P2002') {
        const field = error.meta?.target?.[0];
        throw new ConflictException(`Client with this ${field} already exists`);
      }
      throw error;
    }
  }

  async updateById(id: number, updateClientDto: UpdateClientDto): Promise<ClientResponseDto> {
    try {
      const client = await this.prisma.clients.update({
        where: { id },
        data: updateClientDto,
      });
      return client;
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Client with ID ${id} not found`);
      }
      if (error.code === 'P2002') {
        const field = error.meta?.target?.[0];
        throw new ConflictException(`Client with this ${field} already exists`);
      }
      throw error;
    }
  }

  async remove(gstin: string): Promise<{ message: string }> {
    try {
      await this.prisma.clients.delete({
        where: { gstin },
      });
      return { message: `Client with GSTIN ${gstin} successfully deleted` };
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Client with GSTIN ${gstin} not found`);
      }
      throw error;
    }
  }

  async removeById(id: number): Promise<{ message: string }> {
    try {
      await this.prisma.clients.delete({
        where: { id },
      });
      return { message: `Client with ID ${id} successfully deleted` };
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Client with ID ${id} not found`);
      }
      throw error;
    }
  }

  async findByPhoneNumber(phoneNumber: string): Promise<ClientResponseDto> {
    const client = await this.prisma.clients.findUnique({
      where: { phoneNumber },
    });

    if (!client) {
      throw new NotFoundException(`Client with phone number ${phoneNumber} not found`);
    }

    return client;
  }

  async findByGstType(gstType: string): Promise<ClientResponseDto[]> {
    // Handle mapping for backward compatibility
    let searchTypes: string[] = [gstType];
    
    if (gstType.toLowerCase() === 'customer') {
      searchTypes = ['customer', 'Customer', 'composition', 'Composition'];
    } else if (gstType.toLowerCase() === 'supplier') {
      searchTypes = ['supplier', 'Supplier', 'regular', 'Regular'];
    }

    return await this.prisma.clients.findMany({
      where: { 
        clientType: {
          in: searchTypes
        }
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
