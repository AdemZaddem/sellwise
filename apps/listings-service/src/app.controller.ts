import { Controller, NotFoundException } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PrismaService } from './prisma/prisma.service';
import type { ListingModel } from './generated/prisma/models/Listing';
import type { CategoryModel } from './generated/prisma/models/Category';

type ListingWithCategory = ListingModel & { category: CategoryModel };

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @MessagePattern('create_listing')
  async createListing(data: {
    title: string;
    description?: string;
    price: number;
    storeId: string;
    createdBy: string;
    categoryName: string;
    location?: string;
  }): Promise<ListingModel> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    const category = await this.prisma.category.upsert({
      where: { name: data.categoryName },
      update: {},
      create: { name: data.categoryName },
    });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
    return this.prisma.listing.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        storeId: data.storeId,
        createdBy: data.createdBy,
        location: data.location,
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        categoryId: category.id,
      },
    });
  }

  // listings-service app.controller.ts — update get_listings
  @MessagePattern('get_listings')
  async getListings(filters: {
    categoryName?: string;
    storeId?: string;
    status?: string;
  }): Promise<ListingWithCategory[]> {
    return this.prisma.listing.findMany({
      where: {
        reviewStatus: (filters.status as any) ?? 'APPROVED',
        storeId: filters.storeId,
        category: filters.categoryName
          ? { name: filters.categoryName }
          : undefined,
      },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  @MessagePattern('get_listing')
  async getListing(id: string): Promise<ListingWithCategory> {
    const listing = await this.prisma.listing.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!listing) throw new NotFoundException('Listing not found');
    return listing;
  }

  @MessagePattern('get_store_listings')
  async getStoreListings(storeId: string): Promise<ListingWithCategory[]> {
    return this.prisma.listing.findMany({
      where: { storeId },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  @MessagePattern('update_listing_status')
  async updateListingStatus(data: {
    id: string;
    status: 'APPROVED' | 'REJECTED';
  }) {
    return this.prisma.listing.update({
      where: { id: data.id },
      data: { reviewStatus: data.status },
    });
  }
}
