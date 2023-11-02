import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { LinkModule } from './link/link.module';

@Module({
  imports: [AuthModule, UserModule, PrismaModule, LinkModule],
})
export class AppModule {}
