import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { verifyToken } from '@clerk/backend';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const secretKey = process.env.CLERK_SECRET_KEY;
    const jwtKey = process.env.CLERK_JWT_KEY;

    if (!secretKey && !jwtKey) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const token = this.readBearerToken(request.headers.authorization);
    if (!token) {
      throw new UnauthorizedException('Please log in first.');
    }

    try {
      const payload = await verifyToken(token, {
        secretKey,
        jwtKey,
        authorizedParties: [process.env.CLERK_AUTHORIZED_PARTY ?? 'http://localhost:3000']
      });
      request.user = { clerkUserId: payload.sub };
      return true;
    } catch {
      throw new UnauthorizedException('Your login expired. Please log in again.');
    }
  }

  private readBearerToken(value?: string) {
    if (!value?.startsWith('Bearer ')) return undefined;
    return value.slice('Bearer '.length);
  }
}
