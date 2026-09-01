import {
  Body,
  Controller,
  Get,
  Headers,
  Inject,
  Param,
  Patch,
  Post,
  Query,
  UnauthorizedException,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError, firstValueFrom, throwError } from 'rxjs';

type AuthResult = { userId: string; email: string; profile: unknown };

@Controller()
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE') private authClient: ClientProxy,
    @Inject('STORES_SERVICE') private storesClient: ClientProxy,
    @Inject('LISTINGS_SERVICE') private listingsClient: ClientProxy,
  ) {}

  private async authenticate(authHeader?: string): Promise<AuthResult> {
    const token = authHeader?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException('No token provided');

    return firstValueFrom(
      this.authClient
        .send<AuthResult>('authenticate', token)
        .pipe(
          catchError((err) =>
            throwError(() => new UnauthorizedException(err.message)),
          ),
        ),
    );
  }

  private checkAdminSecret(secret?: string) {
    if (secret !== process.env.ADMIN_SECRET) {
      throw new UnauthorizedException('Invalid admin secret');
    }
  }

  // ── AUTH ──────────────────────────────
  @Patch('admin/listings/:id/status')
  async updateListingStatus(
    @Param('id') id: string,
    @Headers('x-admin-secret') secret: string,
    @Body() body: { status: 'APPROVED' | 'REJECTED' },
  ): Promise<unknown> {
    this.checkAdminSecret(secret);
    return firstValueFrom(
      this.listingsClient.send<unknown>('update_listing_status', {
        id,
        status: body.status,
      }),
    );
  }

  @Patch('admin/stores/:id/status')
  async updateStoreStatus(
    @Param('id') id: string,
    @Headers('x-admin-secret') secret: string,
    @Body() body: { status: 'APPROVED' | 'REJECTED' },
  ): Promise<unknown> {
    this.checkAdminSecret(secret);
    return firstValueFrom(
      this.storesClient.send<unknown>('update_store_status', {
        id,
        status: body.status,
      }),
    );
  }
  // ── STORES ──────────────────────────────

  @Post('stores')
  async createStore(
    @Headers('authorization') authHeader: string,
    @Body() body: { name: string; description?: string; location?: string },
  ): Promise<unknown> {
    const { userId } = await this.authenticate(authHeader);
    return firstValueFrom(
      this.storesClient.send<unknown>('create_store', {
        ownerId: userId,
        ...body,
      }),
    );
  }

  @Get('stores/mine')
  async getMyStores(
    @Headers('authorization') authHeader: string,
  ): Promise<unknown> {
    const { userId } = await this.authenticate(authHeader);
    return firstValueFrom(
      this.storesClient.send<unknown>('get_my_stores', userId),
    );
  }

  @Get('stores/:id')
  async getStore(
    @Param('id') id: string,
    @Headers('authorization') authHeader: string,
  ): Promise<unknown> {
    const { userId } = await this.authenticate(authHeader);
    return firstValueFrom(
      this.storesClient.send<unknown>('get_store', { storeId: id, userId }),
    );
  }

  // ── LISTINGS ──────────────────────────────

  @Get('listings')
  async getListings(
    @Query('category') categoryName?: string,
    @Query('storeId') storeId?: string,
    @Query('status') status?: string,
  ): Promise<unknown> {
    return firstValueFrom(
      this.listingsClient.send<unknown>('get_listings', {
        categoryName,
        storeId,
        status,
      }),
    );
  }

  @Get('listings/:id')
  async getListing(@Param('id') id: string): Promise<unknown> {
    return firstValueFrom(this.listingsClient.send<unknown>('get_listing', id));
  }

  @Post('stores/:storeId/listings')
  async createListing(
    @Param('storeId') storeId: string,
    @Headers('authorization') authHeader: string,
    @Body()
    body: {
      title: string;
      description?: string;
      price: number;
      categoryName: string;
      location?: string;
    },
  ): Promise<unknown> {
    const { userId } = await this.authenticate(authHeader);
    return firstValueFrom(
      this.listingsClient.send<unknown>('create_listing', {
        ...body,
        storeId,
        createdBy: userId,
      }),
    );
  }

  @Get('stores/:storeId/listings')
  async getStoreListings(@Param('storeId') storeId: string): Promise<unknown> {
    return firstValueFrom(
      this.listingsClient.send<unknown>('get_store_listings', storeId),
    );
  }
}
