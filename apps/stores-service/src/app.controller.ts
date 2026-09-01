import {
  Controller,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @MessagePattern('create_store')
  async createStore(data: {
    ownerId: string;
    name: string;
    description?: string;
    location?: string;
  }) {
    const store = await this.prisma.store.create({
      data: {
        ...data,
        members: {
          create: { userId: data.ownerId, role: 'OWNER' },
        },
      },
    });
    return store;
  }

  @MessagePattern('get_my_stores')
  async getMyStores(userId: string) {
    return this.prisma.store.findMany({
      where: { members: { some: { userId } } },
      include: { members: { where: { userId } } },
    });
  }

  @MessagePattern('get_store')
  async getStore(data: { storeId: string; userId: string }) {
    const store = await this.prisma.store.findUnique({
      where: { id: data.storeId },
      include: { members: true },
    });
    if (!store) throw new NotFoundException('Store not found');

    const membership = store.members.find((m) => m.userId === data.userId);
    if (!membership) throw new ForbiddenException('Not a member of this store');

    return { ...store, myRole: membership.role };
  }

  @MessagePattern('update_store_status')
  async updateStoreStatus(data: {
    id: string;
    status: 'APPROVED' | 'REJECTED';
  }) {
    return this.prisma.store.update({
      where: { id: data.id },
      data: { status: data.status },
    });
  }
}
