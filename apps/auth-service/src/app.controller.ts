import { Controller, UnauthorizedException } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { PrismaService } from './prisma/prisma.service';
import { verifySupabaseToken } from './auth/jwt.util';

@Controller()
export class AppController {
  constructor(private prisma: PrismaService) {}

  @MessagePattern('authenticate')
  async authenticate(token: string) {
    try {
      const payload = await verifySupabaseToken(token);

      let profile = await this.prisma.profile.findUnique({
        where: { id: payload.sub },
      });

      if (!profile) {
        profile = await this.prisma.profile.create({
          data: { id: payload.sub, email: payload.email },
        });
      }

      return { userId: payload.sub, email: payload.email, profile };
    } catch (err) {
      console.log('Authentication failed:', err);
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  @MessagePattern('get_profile')
  async getProfile(userId: string) {
    return this.prisma.profile.findUnique({ where: { id: userId } });
  }
}