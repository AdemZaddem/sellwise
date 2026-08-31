import {
  Body,
  Controller,
  Get,
  Headers,
  Inject,
  Param,
  Post,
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
}
